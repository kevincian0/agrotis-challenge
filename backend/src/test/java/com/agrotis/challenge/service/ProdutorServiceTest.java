package com.agrotis.challenge.service;

import com.agrotis.challenge.dto.PessoaDTO;
import com.agrotis.challenge.dto.ProdutorRequestDTO;
import com.agrotis.challenge.dto.ProdutorResponseDTO;
import com.agrotis.challenge.entity.Laboratorio;
import com.agrotis.challenge.entity.Propriedade;
import com.agrotis.challenge.entity.Produtor;
import com.agrotis.challenge.exception.ResourceNotFoundException;
import com.agrotis.challenge.repository.LaboratorioRepository;
import com.agrotis.challenge.repository.PropriedadeRepository;
import com.agrotis.challenge.repository.ProdutorRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProdutorServiceTest {

    @Mock
    private ProdutorRepository produtorRepository;
    @Mock
    private LaboratorioRepository laboratorioRepository;
    @Mock
    private PropriedadeRepository propriedadeRepository;

    @InjectMocks
    private ProdutorService produtorService;

    private Laboratorio laboratorio;
    private Propriedade propriedade;

    @BeforeEach
    void setUp() {
        laboratorio = new Laboratorio();
        laboratorio.setId(1L);
        laboratorio.setNome("Lab Teste");
        laboratorio.setInscricaoFiscal("11.222.333/0001-44");
        laboratorio.setEndereco("Rua A, 1");
        laboratorio.setProdutores(new ArrayList<>());

        propriedade = new Propriedade();
        propriedade.setId(10L);
        propriedade.setNome("Fazenda Teste");
        propriedade.setInscricaoFiscal("123.456.789-00");
        propriedade.setEndereco("BR 101, Km 10");
    }

    @Test
    void findAll_shouldReturnListOfDTOs() {
        Produtor produtor = buildProdutor(1L, "Manoel", laboratorio, List.of(propriedade));
        when(produtorRepository.findAllWithAssociations()).thenReturn(List.of(produtor));

        List<ProdutorResponseDTO> result = produtorService.findAll();

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getNome()).isEqualTo("Manoel");
        assertThat(result.get(0).getLaboratorio().getNome()).isEqualTo("Lab Teste");
        assertThat(result.get(0).getPropriedades()).hasSize(1);
    }

    @Test
    void findById_whenExists_shouldReturnDTO() {
        Produtor produtor = buildProdutor(1L, "Manoel", laboratorio, List.of());
        when(produtorRepository.findByIdWithAssociations(1L)).thenReturn(Optional.of(produtor));

        ProdutorResponseDTO result = produtorService.findById(1L);

        assertThat(result.getId()).isEqualTo(1L);
        assertThat(result.getNome()).isEqualTo("Manoel");
    }

    @Test
    void findById_whenNotFound_shouldThrow() {
        when(produtorRepository.findByIdWithAssociations(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> produtorService.findById(99L))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("99");
    }

    @Test
    void create_withValidData_shouldPersistAndReturnDTO() {
        ProdutorRequestDTO dto = buildRequestDTO("Joao", 1L, List.of(10L));
        Produtor saved = buildProdutor(5L, "Joao", laboratorio, List.of(propriedade));

        when(laboratorioRepository.findById(1L)).thenReturn(Optional.of(laboratorio));
        when(propriedadeRepository.findById(10L)).thenReturn(Optional.of(propriedade));
        when(produtorRepository.save(any(Produtor.class))).thenReturn(saved);

        ProdutorResponseDTO result = produtorService.create(dto);

        assertThat(result.getId()).isEqualTo(5L);
        verify(produtorRepository, times(1)).save(any(Produtor.class));
    }

    @Test
    void create_withInvalidLaboratorio_shouldThrow() {
        ProdutorRequestDTO dto = buildRequestDTO("Joao", 99L, List.of());
        when(laboratorioRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> produtorService.create(dto))
                .isInstanceOf(ResourceNotFoundException.class);
    }

    @Test
    void create_withDataFinalBeforeDataInicial_shouldThrow() {
        ProdutorRequestDTO dto = buildRequestDTO("Joao", 1L, List.of());
        dto.setDataInicial(LocalDateTime.of(2026, 6, 10, 0, 0));
        dto.setDataFinal(LocalDateTime.of(2026, 1, 1, 0, 0));
        // validate() throws before any repository call

        assertThatThrownBy(() -> produtorService.create(dto))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Data Final");
    }

    @Test
    void delete_whenExists_shouldCallRepository() {
        when(produtorRepository.existsById(1L)).thenReturn(true);
        doNothing().when(produtorRepository).deleteById(1L);

        produtorService.delete(1L);

        verify(produtorRepository, times(1)).deleteById(1L);
    }

    @Test
    void delete_whenNotFound_shouldThrow() {
        when(produtorRepository.existsById(99L)).thenReturn(false);

        assertThatThrownBy(() -> produtorService.delete(99L))
                .isInstanceOf(ResourceNotFoundException.class);
    }

    @Test
    void calcularPagamento_shouldReturnFivePercentPerProperty() {
        Produtor produtor = buildProdutor(1L, "Manoel", laboratorio, List.of(propriedade, propriedade));

        BigDecimal pagamento = produtor.calcularPagamento();

        // 2 propriedades × R$ 1.000,00 × 5% = R$ 100,00
        assertThat(pagamento).isEqualByComparingTo(new BigDecimal("100.00"));
    }

    private Produtor buildProdutor(Long id, String nome, Laboratorio lab, List<Propriedade> props) {
        Produtor p = new Produtor();
        p.setId(id);
        p.setNome(nome);
        p.setInscricaoFiscal("000.000.000-00");
        p.setEndereco("Rua X");
        p.setLaboratorio(lab);
        p.setPropriedades(new ArrayList<>(props));
        return p;
    }

    private ProdutorRequestDTO buildRequestDTO(String nome, Long labId, List<Long> propIds) {
        ProdutorRequestDTO dto = new ProdutorRequestDTO();
        dto.setNome(nome);
        dto.setInscricaoFiscal("000.000.000-00");
        dto.setEndereco("Rua X");

        PessoaDTO labRef = new PessoaDTO();
        labRef.setId(labId);
        dto.setLaboratorio(labRef);

        List<PessoaDTO> refs = propIds.stream().map(id -> {
            PessoaDTO ref = new PessoaDTO();
            ref.setId(id);
            return ref;
        }).toList();
        dto.setPropriedades(refs);
        return dto;
    }
}
