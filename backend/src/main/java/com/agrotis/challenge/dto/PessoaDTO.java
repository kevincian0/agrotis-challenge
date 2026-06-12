package com.agrotis.challenge.dto;

public class PessoaDTO {

    private Long id;
    private String nome;
    private String inscricaoFiscal;
    private String endereco;

    public PessoaDTO() {}

    public PessoaDTO(Long id, String nome, String inscricaoFiscal, String endereco) {
        this.id = id;
        this.nome = nome;
        this.inscricaoFiscal = inscricaoFiscal;
        this.endereco = endereco;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public String getInscricaoFiscal() { return inscricaoFiscal; }
    public void setInscricaoFiscal(String inscricaoFiscal) { this.inscricaoFiscal = inscricaoFiscal; }

    public String getEndereco() { return endereco; }
    public void setEndereco(String endereco) { this.endereco = endereco; }
}
