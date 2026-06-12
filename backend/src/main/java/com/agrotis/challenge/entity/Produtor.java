package com.agrotis.challenge.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "produtor")
@DiscriminatorValue("PRODUTOR")
public class Produtor extends Pessoa {

    @Column(name = "data_inicial")
    private LocalDateTime dataInicial;

    @Column(name = "data_final")
    private LocalDateTime dataFinal;

    @Column(columnDefinition = "TEXT")
    private String observacoes;

    @NotNull(message = "Laboratório é obrigatório")
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "laboratorio_id", nullable = false)
    private Laboratorio laboratorio;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "produtor_propriedade",
            joinColumns = @JoinColumn(name = "produtor_id"),
            inverseJoinColumns = @JoinColumn(name = "propriedade_id")
    )
    private List<Propriedade> propriedades = new ArrayList<>();

    public LocalDateTime getDataInicial() { return dataInicial; }
    public void setDataInicial(LocalDateTime dataInicial) { this.dataInicial = dataInicial; }

    public LocalDateTime getDataFinal() { return dataFinal; }
    public void setDataFinal(LocalDateTime dataFinal) { this.dataFinal = dataFinal; }

    public String getObservacoes() { return observacoes; }
    public void setObservacoes(String observacoes) { this.observacoes = observacoes; }

    public Laboratorio getLaboratorio() { return laboratorio; }
    public void setLaboratorio(Laboratorio laboratorio) { this.laboratorio = laboratorio; }

    public List<Propriedade> getPropriedades() { return propriedades; }
    public void setPropriedades(List<Propriedade> propriedades) { this.propriedades = propriedades; }

    /**
     * Comissão de produção: 5% sobre R$ 1.000,00 por propriedade vinculada.
     */
    @Override
    public BigDecimal calcularPagamento() {
        return BigDecimal.valueOf(propriedades.size())
                .multiply(new BigDecimal("1000.00"))
                .multiply(new BigDecimal("0.05"));
    }
}
