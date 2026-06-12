package com.agrotis.challenge.service;

import com.agrotis.challenge.dto.PessoaDTO;
import com.agrotis.challenge.entity.Propriedade;
import com.agrotis.challenge.exception.ResourceNotFoundException;
import com.agrotis.challenge.repository.PropriedadeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class PropriedadeService {

    private final PropriedadeRepository propriedadeRepository;

    public PropriedadeService(PropriedadeRepository propriedadeRepository) {
        this.propriedadeRepository = propriedadeRepository;
    }

    public List<PessoaDTO> findAll() {
        return propriedadeRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public PessoaDTO findById(Long id) {
        Propriedade prop = propriedadeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Propriedade não encontrada: " + id));
        return toDTO(prop);
    }

    @Transactional
    public PessoaDTO create(PessoaDTO dto) {
        Propriedade prop = new Propriedade();
        prop.setNome(dto.getNome());
        prop.setInscricaoFiscal(dto.getInscricaoFiscal());
        prop.setEndereco(dto.getEndereco());
        return toDTO(propriedadeRepository.save(prop));
    }

    private PessoaDTO toDTO(Propriedade prop) {
        return new PessoaDTO(prop.getId(), prop.getNome(), prop.getInscricaoFiscal(), prop.getEndereco());
    }
}
