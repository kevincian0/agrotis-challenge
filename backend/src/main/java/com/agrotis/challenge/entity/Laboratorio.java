package com.agrotis.challenge.entity;

import jakarta.persistence.*;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "laboratorio")
@DiscriminatorValue("LABORATORIO")
public class Laboratorio extends Pessoa {

    @OneToMany(mappedBy = "laboratorio", fetch = FetchType.LAZY)
    private List<Produtor> produtores = new ArrayList<>();

    public List<Produtor> getProdutores() { return produtores; }
    public void setProdutores(List<Produtor> produtores) { this.produtores = produtores; }

    /**
     * Taxa territorial: R$ 200,00 por produtor vinculado.
     */
    @Override
    public BigDecimal calcularPagamento() {
        return BigDecimal.valueOf(produtores.size())
                .multiply(new BigDecimal("200.00"));
    }
}
