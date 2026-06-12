package com.agrotis.challenge.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;
import java.util.List;

public class ProdutorRequestDTO {

    @NotBlank(message = "Nome é obrigatório")
    private String nome;

    private String inscricaoFiscal;
    private String endereco;

    private LocalDateTime dataInicial;
    private LocalDateTime dataFinal;
    private String observacoes;

    @NotNull(message = "Laboratório é obrigatório")
    private PessoaDTO laboratorio;

    private List<PessoaDTO> propriedades;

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
}
