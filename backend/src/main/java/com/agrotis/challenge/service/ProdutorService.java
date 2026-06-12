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
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class ProdutorService {

    private final ProdutorRepository produtorRepository;
    private final LaboratorioRepository laboratorioRepository;
    private final PropriedadeRepository propriedadeRepository;

    public ProdutorService(ProdutorRepository produtorRepository,
                            LaboratorioRepository laboratorioRepository,
                            PropriedadeRepository propriedadeRepository) {
        this.produtorRepository = produtorRepository;
        this.laboratorioRepository = laboratorioRepository;
        this.propriedadeRepository = propriedadeRepository;
    }

    public List<ProdutorResponseDTO> findAll() {
        return produtorRepository.findAllWithAssociations().stream()
                .map(this::toResponseDTO)
                .collect(Collectors.toList());
    }

    public ProdutorResponseDTO findById(Long id) {
        Produtor produtor = produtorRepository.findByIdWithAssociations(id)
                .orElseThrow(() -> new ResourceNotFoundException("Produtor não encontrado: " + id));
        return toResponseDTO(produtor);
    }

    @Transactional
    public ProdutorResponseDTO create(ProdutorRequestDTO dto) {
        validate(dto);
        Produtor produtor = new Produtor();
        applyDTO(produtor, dto);
        return toResponseDTO(produtorRepository.save(produtor));
    }

    @Transactional
    public ProdutorResponseDTO update(Long id, ProdutorRequestDTO dto) {
        Produtor produtor = produtorRepository.findByIdWithAssociations(id)
                .orElseThrow(() -> new ResourceNotFoundException("Produtor não encontrado: " + id));
        validate(dto);
        applyDTO(produtor, dto);
        return toResponseDTO(produtorRepository.save(produtor));
    }

    @Transactional
    public void delete(Long id) {
        if (!produtorRepository.existsById(id)) {
            throw new ResourceNotFoundException("Produtor não encontrado: " + id);
        }
        produtorRepository.deleteById(id);
    }

    private void applyDTO(Produtor produtor, ProdutorRequestDTO dto) {
        produtor.setNome(dto.getNome());
        produtor.setInscricaoFiscal(dto.getInscricaoFiscal());
        produtor.setEndereco(dto.getEndereco());
        produtor.setDataInicial(dto.getDataInicial());
        produtor.setDataFinal(dto.getDataFinal());
        produtor.setObservacoes(dto.getObservacoes());

        Laboratorio laboratorio = laboratorioRepository.findById(dto.getLaboratorio().getId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Laboratório não encontrado: " + dto.getLaboratorio().getId()));
        produtor.setLaboratorio(laboratorio);

        List<Propriedade> propriedades = new ArrayList<>();
        if (dto.getPropriedades() != null) {
            for (PessoaDTO ref : dto.getPropriedades()) {
                Propriedade prop = propriedadeRepository.findById(ref.getId())
                        .orElseThrow(() -> new ResourceNotFoundException(
                                "Propriedade não encontrada: " + ref.getId()));
                propriedades.add(prop);
            }
        }
        produtor.setPropriedades(propriedades);
    }

    private void validate(ProdutorRequestDTO dto) {
        if (dto.getDataInicial() != null && dto.getDataFinal() != null
                && dto.getDataFinal().isBefore(dto.getDataInicial())) {
            throw new IllegalArgumentException("Data Final não pode ser anterior à Data Inicial");
        }
    }

    private ProdutorResponseDTO toResponseDTO(Produtor produtor) {
        PessoaDTO labDTO = new PessoaDTO(
                produtor.getLaboratorio().getId(),
                produtor.getLaboratorio().getNome(),
                produtor.getLaboratorio().getInscricaoFiscal(),
                produtor.getLaboratorio().getEndereco()
        );

        List<PessoaDTO> propsDTO = produtor.getPropriedades().stream()
                .map(p -> new PessoaDTO(p.getId(), p.getNome(), p.getInscricaoFiscal(), p.getEndereco()))
                .collect(Collectors.toList());

        return new ProdutorResponseDTO(
                produtor.getId(),
                produtor.getNome(),
                produtor.getInscricaoFiscal(),
                produtor.getEndereco(),
                produtor.getDataInicial(),
                produtor.getDataFinal(),
                produtor.getObservacoes(),
                labDTO,
                propsDTO,
                produtor.calcularPagamento()
        );
    }
}
