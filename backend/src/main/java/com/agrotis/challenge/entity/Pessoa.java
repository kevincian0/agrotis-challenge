package com.agrotis.challenge.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;

import java.math.BigDecimal;

@Entity
@Inheritance(strategy = InheritanceType.JOINED)
@DiscriminatorColumn(name = "tipo", discriminatorType = DiscriminatorType.STRING)
@Table(name = "pessoa")
public abstract class Pessoa {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Nome é obrigatório")
    @Column(nullable = false)
    private String nome;

    @Column(name = "inscricao_fiscal")
    private String inscricaoFiscal;

    @Column
    private String endereco;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public String getInscricaoFiscal() { return inscricaoFiscal; }
    public void setInscricaoFiscal(String inscricaoFiscal) { this.inscricaoFiscal = inscricaoFiscal; }

    public String getEndereco() { return endereco; }
    public void setEndereco(String endereco) { this.endereco = endereco; }

    /**
     * Cada subclasse implementa sua própria lógica de pagamento via polimorfismo,
     * eliminando condicionais (if/else ou switch).
     */
    public abstract BigDecimal calcularPagamento();
}
