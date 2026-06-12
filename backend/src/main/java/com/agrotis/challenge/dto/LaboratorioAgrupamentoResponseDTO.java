package com.agrotis.challenge.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;

import java.math.BigDecimal;
import java.time.LocalDate;

public class LaboratorioAgrupamentoResponseDTO {

    private Long id;
    private String nome;
    private Long quantidadePessoas;
    private BigDecimal valorPagamento;

    @JsonIgnore
    private LocalDate minDataInicial;

    public LaboratorioAgrupamentoResponseDTO() {}

    public LaboratorioAgrupamentoResponseDTO(Long id, String nome, Long quantidadePessoas,
                                              BigDecimal valorPagamento, LocalDate minDataInicial) {
        this.id = id;
        this.nome = nome;
        this.quantidadePessoas = quantidadePessoas;
        this.valorPagamento = valorPagamento;
        this.minDataInicial = minDataInicial;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public Long getQuantidadePessoas() { return quantidadePessoas; }
    public void setQuantidadePessoas(Long quantidadePessoas) { this.quantidadePessoas = quantidadePessoas; }

    public BigDecimal getValorPagamento() { return valorPagamento; }
    public void setValorPagamento(BigDecimal valorPagamento) { this.valorPagamento = valorPagamento; }

    public LocalDate getMinDataInicial() { return minDataInicial; }
    public void setMinDataInicial(LocalDate minDataInicial) { this.minDataInicial = minDataInicial; }
}
