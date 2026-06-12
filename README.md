# Agrotis Full Stack Challenge

## Pré-requisitos
- **Java 17+** e **Maven 3.8+**
- **Node.js 18+** e **npm 9+**

---

## Back-End (Spring Boot)

```bash
cd backend
mvn spring-boot:run
```

A API sobe em `http://localhost:8080`.  
Console H2: `http://localhost:8080/h2-console` (URL: `jdbc:h2:mem:agrotisdb`, user: `sa`, sem senha).

### Rodar os testes
```bash
cd backend
mvn test
```

### Endpoints principais

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/produtores` | Lista todos os produtores |
| GET | `/api/produtores/{id}` | Busca produtor por ID |
| POST | `/api/produtores` | Cria produtor |
| PUT | `/api/produtores/{id}` | Atualiza produtor |
| DELETE | `/api/produtores/{id}` | Remove produtor |
| GET | `/api/propriedades` | Lista propriedades (dropdown) |
| GET | `/api/laboratorios` | Lista laboratórios (dropdown) |
| GET | `/api/laboratorios/agrupamento` | Agrupamento com filtros |

#### Query params do agrupamento
| Param | Tipo | Obrigatório |
|-------|------|-------------|
| `minProdutores` | int | ✅ |
| `dataInicialStart` | ISO date (yyyy-MM-dd) | ❌ |
| `dataInicialEnd` | ISO date (yyyy-MM-dd) | ❌ |
| `dataFinalStart` | ISO date (yyyy-MM-dd) | ❌ |
| `dataFinalEnd` | ISO date (yyyy-MM-dd) | ❌ |
| `observacoes` | string | ❌ |

---

## Front-End (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173`.

---

## Arquitetura OO

### Herança com JPA JOINED
```
Pessoa (tabela: pessoa)
├── Produtor  (tabela: produtor)  — N Propriedades + 1 Laboratório
├── Propriedade (tabela: propriedade)
└── Laboratorio (tabela: laboratorio)
```

### Polimorfismo de Pagamento
Método `calcularPagamento()` é `abstract` em `Pessoa`. Cada subclasse implementa sua lógica sem nenhum `if/else`:

| Entidade | Lógica |
|----------|--------|
| `Produtor` | `nPropriedades × R$1.000 × 5%` |
| `Propriedade` | Taxa fixa de `R$500,00` |
| `Laboratorio` | `nProdutores × R$200,00` |
