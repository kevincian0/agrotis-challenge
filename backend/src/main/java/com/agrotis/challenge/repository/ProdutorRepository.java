package com.agrotis.challenge.repository;

import com.agrotis.challenge.entity.Produtor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProdutorRepository extends JpaRepository<Produtor, Long> {

    @Query("SELECT DISTINCT p FROM Produtor p LEFT JOIN FETCH p.propriedades LEFT JOIN FETCH p.laboratorio")
    List<Produtor> findAllWithAssociations();

    @Query("SELECT p FROM Produtor p LEFT JOIN FETCH p.propriedades LEFT JOIN FETCH p.laboratorio WHERE p.id = :id")
    Optional<Produtor> findByIdWithAssociations(Long id);
}
