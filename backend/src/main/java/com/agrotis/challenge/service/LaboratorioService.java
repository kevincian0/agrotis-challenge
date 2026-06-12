package com.agrotis.challenge.service;

import com.agrotis.challenge.dto.LaboratorioAgrupamentoResponseDTO;
import com.agrotis.challenge.dto.PessoaDTO;
import com.agrotis.challenge.entity.Laboratorio;
import com.agrotis.challenge.entity.Produtor;
import com.agrotis.challenge.exception.ResourceNotFoundException;
import com.agrotis.challenge.repository.LaboratorioRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class LaboratorioService {

    private final LaboratorioRepository laboratorioRepository;

    public LaboratorioService(LaboratorioRepository laboratorioRepository) {
        this.laboratorioRepository = laboratorioRepository;
    }

    public List<PessoaDTO> findAll() {
        return laboratorioRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public PessoaDTO findById(Long id) {
        Laboratorio lab = laboratorioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Laboratório não encontrado: " + id));
        return toDTO(lab);
    }

    @Transactional
    public PessoaDTO create(PessoaDTO dto) {
        Laboratorio lab = new Laboratorio();
        lab.setNome(dto.getNome());
        lab.setInscricaoFiscal(dto.getInscricaoFiscal());
        lab.setEndereco(dto.getEndereco());
        return toDTO(laboratorioRepository.save(lab));
    }

    public List<LaboratorioAgrupamentoResponseDTO> getAgrupamento(
            LocalDate dataInicialStart,
            LocalDate dataInicialEnd,
            LocalDate dataFinalStart,
            LocalDate dataFinalEnd,
            String observacoes,
            int minProdutores) {

        boolean hasDataInicialFilter = dataInicialStart != null || dataInicialEnd != null;

        List<LaboratorioAgrupamentoResponseDTO> result = laboratorioRepository.findAllWithProdutores()
                .stream()
                .map(lab -> buildAgrupamentoDTO(lab, dataInicialStart, dataInicialEnd,
                        dataFinalStart, dataFinalEnd, observacoes))
                .filter(dto -> dto.getQuantidadePessoas() >= minProdutores)
                .collect(Collectors.toList());

        result.sort(buildComparator(hasDataInicialFilter));
        return result;
    }

    private LaboratorioAgrupamentoResponseDTO buildAgrupamentoDTO(
            Laboratorio lab,
            LocalDate dataInicialStart, LocalDate dataInicialEnd,
            LocalDate dataFinalStart, LocalDate dataFinalEnd,
            String observacoes) {

        List<Produtor> filtered = lab.getProdutores().stream()
                .filter(p -> matchesFilters(p, dataInicialStart, dataInicialEnd, dataFinalStart, dataFinalEnd, observacoes))
                .collect(Collectors.toList());

        LocalDate minDataInicial = filtered.stream()
                .map(Produtor::getDataInicial)
                .filter(Objects::nonNull)
                .map(dt -> dt.toLocalDate())
                .min(Comparator.naturalOrder())
                .orElse(null);

        return new LaboratorioAgrupamentoResponseDTO(
                lab.getId(),
                lab.getNome().toUpperCase(),
                (long) filtered.size(),
                lab.calcularPagamento(),
                minDataInicial
        );
    }

    private boolean matchesFilters(
            Produtor p,
            LocalDate dataInicialStart, LocalDate dataInicialEnd,
            LocalDate dataFinalStart, LocalDate dataFinalEnd,
            String observacoes) {

        if (dataInicialStart != null && p.getDataInicial() != null
                && p.getDataInicial().toLocalDate().isBefore(dataInicialStart)) return false;
        if (dataInicialEnd != null && p.getDataInicial() != null
                && p.getDataInicial().toLocalDate().isAfter(dataInicialEnd)) return false;
        if (dataFinalStart != null && p.getDataFinal() != null
                && p.getDataFinal().toLocalDate().isBefore(dataFinalStart)) return false;
        if (dataFinalEnd != null && p.getDataFinal() != null
                && p.getDataFinal().toLocalDate().isAfter(dataFinalEnd)) return false;
        if (observacoes != null && !observacoes.isBlank()) {
            if (p.getObservacoes() == null
                    || !p.getObservacoes().toLowerCase().contains(observacoes.toLowerCase())) return false;
        }
        return true;
    }

    private Comparator<LaboratorioAgrupamentoResponseDTO> buildComparator(boolean hasDataInicialFilter) {
        Comparator<LaboratorioAgrupamentoResponseDTO> comparator =
                Comparator.comparingLong(LaboratorioAgrupamentoResponseDTO::getQuantidadePessoas).reversed();

        if (hasDataInicialFilter) {
            comparator = comparator.thenComparing(
                    Comparator.comparing(
                            LaboratorioAgrupamentoResponseDTO::getMinDataInicial,
                            Comparator.nullsLast(Comparator.naturalOrder())
                    )
            );
        }
        return comparator;
    }

    private PessoaDTO toDTO(Laboratorio lab) {
        return new PessoaDTO(lab.getId(), lab.getNome(), lab.getInscricaoFiscal(), lab.getEndereco());
    }
}
