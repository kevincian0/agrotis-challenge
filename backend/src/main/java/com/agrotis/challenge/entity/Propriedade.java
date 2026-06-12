package com.agrotis.challenge.entity;

import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name = "propriedade")
@DiscriminatorValue("PROPRIEDADE")
public class Propriedade extends Pessoa {

    /**
     * Taxa operacional fixa: R$ 500,00.
     */
    @Override
    public BigDecimal calcularPagamento() {
        return new BigDecimal("500.00");
    }
}
