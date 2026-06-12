package com.agrotis.challenge.repository;

import com.agrotis.challenge.entity.Laboratorio;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LaboratorioRepository extends JpaRepository<Laboratorio, Long> {

    @Query("SELECT DISTINCT l FROM Laboratorio l LEFT JOIN FETCH l.produtores")
    List<Laboratorio> findAllWithProdutores();
}
