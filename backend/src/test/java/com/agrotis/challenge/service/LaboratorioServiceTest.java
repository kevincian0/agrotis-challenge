package com.agrotis.challenge.service;

import com.agrotis.challenge.dto.LaboratorioAgrupamentoResponseDTO;
import com.agrotis.challenge.entity.Laboratorio;
import com.agrotis.challenge.entity.Produtor;
import com.agrotis.challenge.repository.LaboratorioRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class LaboratorioServiceTest {

    @Mock
    private LaboratorioRepository laboratorioRepository;

    @InjectMocks
    private LaboratorioService laboratorioService;

    private Laboratorio lab1, lab2;
    private Produtor produtor1, produtor2, produtor3;

    @BeforeEach
    void setUp() {
        lab1 = buildLab(1L, "Laboratório Alpha");
        lab2 = buildLab(2L, "Laboratório Beta");

        produtor1 = buildProdutor(1L,
                LocalDateTime.of(2026, 1, 1, 0, 0),
                LocalDateTime.of(2026, 6, 30, 0, 0),
                "soja");
        produtor2 = buildProdutor(2L,
                LocalDateTime.of(2026, 2, 1, 0, 0),
                LocalDateTime.of(2026, 8, 31, 0, 0),
                "milho");
        produtor3 = buildProdutor(3L,
                LocalDateTime.of(2026, 3, 1, 0, 0),
                LocalDateTime.of(2026, 12, 31, 0, 0),
                "cana");

        lab1.setProdutores(List.of(produtor1, produtor2));
        lab2.setProdutores(List.of(produtor3));
    }

    @Test
    void getAgrupamento_withMinProdutores_shouldFilterCorrectly() {
        when(laboratorioRepository.findAllWithProdutores()).thenReturn(List.of(lab1, lab2));

        List<LaboratorioAgrupamentoResponseDTO> result =
                laboratorioService.getAgrupamento(null, null, null, null, null, 2);

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getId()).isEqualTo(1L);
        assertThat(result.get(0).getQuantidadePessoas()).isEqualTo(2L);
    }

    @Test
    void getAgrupamento_withZeroMin_shouldReturnAll() {
        when(laboratorioRepository.findAllWithProdutores()).thenReturn(List.of(lab1, lab2));

        List<LaboratorioAgrupamentoResponseDTO> result =
                laboratorioService.getAgrupamento(null, null, null, null, null, 0);

        assertThat(result).hasSize(2);
    }

    @Test
    void getAgrupamento_nomeUpperCase_shouldBeFormatted() {
        when(laboratorioRepository.findAllWithProdutores()).thenReturn(List.of(lab1));

        List<LaboratorioAgrupamentoResponseDTO> result =
                laboratorioService.getAgrupamento(null, null, null, null, null, 0);

        assertThat(result.get(0).getNome()).isEqualTo("LABORATÓRIO ALPHA");
    }

    @Test
    void getAgrupamento_orderedByQuantidade_descending() {
        when(laboratorioRepository.findAllWithProdutores()).thenReturn(List.of(lab2, lab1));

        List<LaboratorioAgrupamentoResponseDTO> result =
                laboratorioService.getAgrupamento(null, null, null, null, null, 0);

        assertThat(result.get(0).getQuantidadePessoas())
                .isGreaterThanOrEqualTo(result.get(1).getQuantidadePessoas());
    }

    @Test
    void getAgrupamento_withObservacoesFilter_shouldFilterProducers() {
        when(laboratorioRepository.findAllWithProdutores()).thenReturn(List.of(lab1));

        List<LaboratorioAgrupamentoResponseDTO> result =
                laboratorioService.getAgrupamento(null, null, null, null, "soja", 0);

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getQuantidadePessoas()).isEqualTo(1L);
    }

    @Test
    void getAgrupamento_withDataInicialFilter_shouldFilterAndSortByDate() {
        when(laboratorioRepository.findAllWithProdutores()).thenReturn(List.of(lab1, lab2));

        LocalDate filterStart = LocalDate.of(2026, 1, 1);
        LocalDate filterEnd = LocalDate.of(2026, 12, 31);

        List<LaboratorioAgrupamentoResponseDTO> result =
                laboratorioService.getAgrupamento(filterStart, filterEnd, null, null, null, 0);

        assertThat(result).hasSize(2);
        assertThat(result.get(0).getQuantidadePessoas()).isEqualTo(2L);
    }

    @Test
    void calcularPagamento_laboratorio_shouldBeProportionalToProdutores() {
        Laboratorio lab = buildLab(1L, "Lab");
        lab.setProdutores(List.of(produtor1, produtor2, produtor3));

        // 3 produtores × R$ 200,00 = R$ 600,00
        assertThat(lab.calcularPagamento()).isEqualByComparingTo(new BigDecimal("600.00"));
    }

    private Laboratorio buildLab(Long id, String nome) {
        Laboratorio lab = new Laboratorio();
        lab.setId(id);
        lab.setNome(nome);
        lab.setInscricaoFiscal("00.000.000/0001-00");
        lab.setEndereco("Endereço " + id);
        lab.setProdutores(new ArrayList<>());
        return lab;
    }

    private Produtor buildProdutor(Long id, LocalDateTime dataInicial, LocalDateTime dataFinal, String obs) {
        Produtor p = new Produtor();
        p.setId(id);
        p.setNome("Produtor " + id);
        p.setInscricaoFiscal("000.000.000-0" + id);
        p.setEndereco("Rua " + id);
        p.setDataInicial(dataInicial);
        p.setDataFinal(dataFinal);
        p.setObservacoes(obs);
        p.setPropriedades(new ArrayList<>());
        return p;
    }
}
