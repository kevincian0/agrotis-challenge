package com.agrotis.challenge.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class ProdutorResponseDTO {

    private Long id;
    private String nome;
    private String inscricaoFiscal;
    private String endereco;
    private LocalDateTime dataInicial;
    private LocalDateTime dataFinal;
    private String observacoes;
    private PessoaDTO laboratorio;
    private List<PessoaDTO> propriedades;
    private BigDecimal valorPagamento;

    public ProdutorResponseDTO() {}

    public ProdutorResponseDTO(Long id, String nome, String inscricaoFiscal, String endereco,
                                LocalDateTime dataInicial, LocalDateTime dataFinal, String observacoes,
                                PessoaDTO laboratorio, List<PessoaDTO> propriedades, BigDecimal valorPagamento) {
        this.id = id;
        this.nome = nome;
        this.inscricaoFiscal = inscricaoFiscal;
        this.endereco = endereco;
        this.dataInicial = dataInicial;
        this.dataFinal = dataFinal;
        this.observacoes = observacoes;
        this.laboratorio = laboratorio;
        this.propriedades = propriedades;
        this.valorPagamento = valorPagamento;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public String getInscricaoFiscal() { return inscricaoFiscal; }
    public void setInscricaoFiscal(String inscricaoFiscal) { this.inscricaoFiscal = inscricaoFiscal; }

    public String getEndereco() { return endereco; }
    public void setEndereco(String endereco) { this.endereco = endereco; }

    public LocalDateTime getDataInicial() { return dataInicial; }
    public void setDataInicial(LocalDateTime dataInicial) { this.dataInicial = dataInicial; }

    public LocalDateTime getDataFinal() { return dataFinal; }
    public void setDataFinal(LocalDateTime dataFinal) { this.dataFinal = dataFinal; }

    public String getObservacoes() { return observacoes; }
    public void setObservacoes(String observacoes) { this.observacoes = observacoes; }

    public PessoaDTO getLaboratorio() { return laboratorio; }
    public void setLaboratorio(PessoaDTO laboratorio) { this.laboratorio = laboratorio; }

    public List<PessoaDTO> getPropriedades() { return propriedades; }
    public void setPropriedades(List<PessoaDTO> propriedades) { this.propriedades = propriedades; }

    public BigDecimal getValorPagamento() { return valorPagamento; }
    public void setValorPagamento(BigDecimal valorPagamento) { this.valorPagamento = valorPagamento; }
}
