package com.agrotis.challenge.controller;

import com.agrotis.challenge.dto.LaboratorioAgrupamentoResponseDTO;
import com.agrotis.challenge.dto.PessoaDTO;
import com.agrotis.challenge.service.LaboratorioService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/laboratorios")
public class LaboratorioController {

    private final LaboratorioService laboratorioService;

    public LaboratorioController(LaboratorioService laboratorioService) {
        this.laboratorioService = laboratorioService;
    }

    @GetMapping
    public ResponseEntity<List<PessoaDTO>> findAll() {
        return ResponseEntity.ok(laboratorioService.findAll());
    }

    @GetMapping("/agrupamento")
    public ResponseEntity<List<LaboratorioAgrupamentoResponseDTO>> getAgrupamento(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataInicialStart,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataInicialEnd,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataFinalStart,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataFinalEnd,
            @RequestParam(required = false) String observacoes,
            @RequestParam(defaultValue = "0") int minProdutores) {

        return ResponseEntity.ok(laboratorioService.getAgrupamento(
                dataInicialStart, dataInicialEnd,
                dataFinalStart, dataFinalEnd,
                observacoes, minProdutores));
    }
}
