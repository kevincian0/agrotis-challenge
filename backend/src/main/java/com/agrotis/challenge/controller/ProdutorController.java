package com.agrotis.challenge.controller;

import com.agrotis.challenge.dto.ProdutorRequestDTO;
import com.agrotis.challenge.dto.ProdutorResponseDTO;
import com.agrotis.challenge.service.ProdutorService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/produtores")
public class ProdutorController {

    private final ProdutorService produtorService;

    public ProdutorController(ProdutorService produtorService) {
        this.produtorService = produtorService;
    }

    @GetMapping
    public ResponseEntity<List<ProdutorResponseDTO>> findAll() {
        return ResponseEntity.ok(produtorService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProdutorResponseDTO> findById(@PathVariable Long id) {
        return ResponseEntity.ok(produtorService.findById(id));
    }

    @PostMapping
    public ResponseEntity<ProdutorResponseDTO> create(@Valid @RequestBody ProdutorRequestDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(produtorService.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProdutorResponseDTO> update(
            @PathVariable Long id,
            @Valid @RequestBody ProdutorRequestDTO dto) {
        return ResponseEntity.ok(produtorService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        produtorService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
