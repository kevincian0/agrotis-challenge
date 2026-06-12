package com.agrotis.challenge.config;

import com.agrotis.challenge.entity.Laboratorio;
import com.agrotis.challenge.entity.Produtor;
import com.agrotis.challenge.entity.Propriedade;
import com.agrotis.challenge.repository.LaboratorioRepository;
import com.agrotis.challenge.repository.PropriedadeRepository;
import com.agrotis.challenge.repository.ProdutorRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

@Component
public class DataInitializer implements ApplicationRunner {

    private final LaboratorioRepository laboratorioRepository;
    private final PropriedadeRepository propriedadeRepository;
    private final ProdutorRepository produtorRepository;

    public DataInitializer(LaboratorioRepository laboratorioRepository,
                            PropriedadeRepository propriedadeRepository,
                            ProdutorRepository produtorRepository) {
        this.laboratorioRepository = laboratorioRepository;
        this.propriedadeRepository = propriedadeRepository;
        this.produtorRepository = produtorRepository;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (laboratorioRepository.count() > 0) return;

        Laboratorio lab1 = createLab("Laboratório Modelo 1", "11.222.333/0001-44", "Av. Central, 100");
        Laboratorio lab2 = createLab("Laboratório Regional Norte", "22.333.444/0001-55", "Rua Norte, 200");
        createLab("Laboratório Sul", "33.444.555/0001-66", "Av. Sul, 300");

        Propriedade prop1 = createProp("Fazenda Sol Nascente", "123.456.789-00", "Rodovia BR 101, Km 45");
        Propriedade prop2 = createProp("Fazenda Vista Alegre", "987.654.321-11", "Estrada Municipal, Km 12");
        Propriedade prop3 = createProp("Sítio Bela Vista", "456.789.012-22", "Estrada do Campo, Km 8");
        Propriedade prop4 = createProp("Fazenda Horizonte", "789.012.345-33", "BR 376, Km 100");

        createProdutor("Manoel da Silva Ribeiro", "111.222.333-44", "Rua das Flores, 10",
                LocalDateTime.of(2026, 1, 10, 8, 0), LocalDateTime.of(2026, 6, 30, 18, 0),
                "Produtor de soja e milho", lab1, List.of(prop1, prop2));

        createProdutor("João Pereira Santos", "222.333.444-55", "Av. Colheita, 45",
                LocalDateTime.of(2026, 2, 15, 9, 0), LocalDateTime.of(2026, 8, 31, 18, 0),
                "Iniciando testes de integração", lab1, List.of(prop3));

        createProdutor("Maria Costa Ferreira", "333.444.555-66", "Travessa do Campo, 7",
                LocalDateTime.of(2026, 3, 1, 7, 30), LocalDateTime.of(2026, 9, 15, 17, 0),
                "Cultivo de cana-de-açúcar", lab2, List.of(prop2, prop4));

        createProdutor("Carlos Eduardo Mota", "444.555.666-77", "BR 277, Km 35",
                LocalDateTime.of(2026, 4, 5, 6, 0), LocalDateTime.of(2026, 12, 20, 20, 0),
                "Pecuária de corte", lab2, List.of(prop1, prop3, prop4));
    }

    private Laboratorio createLab(String nome, String fiscal, String endereco) {
        Laboratorio lab = new Laboratorio();
        lab.setNome(nome);
        lab.setInscricaoFiscal(fiscal);
        lab.setEndereco(endereco);
        return laboratorioRepository.save(lab);
    }

    private Propriedade createProp(String nome, String fiscal, String endereco) {
        Propriedade prop = new Propriedade();
        prop.setNome(nome);
        prop.setInscricaoFiscal(fiscal);
        prop.setEndereco(endereco);
        return propriedadeRepository.save(prop);
    }

    private void createProdutor(String nome, String fiscal, String endereco,
                                  LocalDateTime dataInicial, LocalDateTime dataFinal,
                                  String observacoes, Laboratorio lab, List<Propriedade> props) {
        Produtor p = new Produtor();
        p.setNome(nome);
        p.setInscricaoFiscal(fiscal);
        p.setEndereco(endereco);
        p.setDataInicial(dataInicial);
        p.setDataFinal(dataFinal);
        p.setObservacoes(observacoes);
        p.setLaboratorio(lab);
        p.setPropriedades(props);
        produtorRepository.save(p);
    }
}
