# 🚗 Sistema CRUD de Veículos

Sistema web para gerenciamento de veículos com cálculo automático de preço de venda baseado na categoria. Desenvolvido como avaliação prática do Curso Técnico em Desenvolvimento de Sistemas — SENAI/SC.

---

## 📋 Descrição

O sistema permite cadastrar, listar, consultar e excluir veículos. Ao cadastrar um veículo, o **preço de venda é calculado automaticamente** com base na categoria:

| Categoria | Markup sobre o Preço de Fábrica |
|-----------|----------------------------------|
| Popular   | + 15%                            |
| Sedan     | + 20%                            |
| Luxo      | + 25%                            |

---

## 🛠️ Tecnologias Utilizadas

- **Node.js** — ambiente de execução do backend
- **Express** — framework para criação da API REST
- **Sequelize** — ORM para comunicação com o banco de dados
- **MySQL** — banco de dados relacional
- **HTML / CSS / JavaScript** — interface do usuário (frontend)

---

## ⚙️ Funcionalidades

- ✅ Cadastrar veículo (com cálculo automático do preço de venda)
- ✅ Listar todos os veículos (em formato de tabela)
- ✅ Consultar veículo por ID (em formato de tabela)
- ✅ Deletar veículo por ID
- ✅ Navegação acessível pelo topo da página

---

## 📁 Estrutura do Projeto

```
projeto/
├── backend/
│   ├── controller/
│   │   └── veiculoController.js
│   ├── db/
│   ├── models/
│   ├── node_modules/
│   ├── .gitignore
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
└── frontend/
    ├── css/
    │   ├── style.css
    │   ├── styleCadastro.css
    │   └── styleListar.css
    ├── html/
    │   ├── apagVeiculos.html
    │   ├── cadastVeiculos.html
    │   ├── consultVeiculos.html
    │   └── listVeiculos.html
    └── js/
        ├── apagarVeiculos.js
        ├── cadastrarVeiculos.js
        ├── consultarVeiculos.js
        └── listarVeiculos.js
```

---

## 🚀 Como Rodar o Projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado
- [MySQL](https://www.mysql.com/) instalado e rodando

### Passo a passo

**1. Clone o repositório**
```bash
git clone https://github.com/seu-usuario/seu-repositorio.git
```

**2. Acesse a pasta do backend**
```bash
cd backend
```

**3. Instale as dependências**
```bash
npm install
```

**4. Crie o banco de dados** 

**5. Inicie o servidor**
```bash
node index.js
```

O servidor estará disponível em `http://localhost:3000`.

---

## 🗄️ Banco de Dados

- **Nome do banco:** `db_crud`
- O banco **deve ser criado manualmente** antes de rodar o projeto
- O Sequelize com `sync()` cria as tabelas automaticamente ao iniciar o servidor

```sql
CREATE DATABASE db_crud;
```

> Configure as credenciais de conexão (usuário, senha e host) no arquivo dentro da pasta `db/`.

### Dados de teste

| Código | Nome  | Marca     | Categoria | Ano  | Preço Fábrica | Preço Venda |
|--------|-------|-----------|-----------|------|---------------|-------------|
| 1      | Mobi  | Fiat      | Popular   | 2026 | R$ 60.000     | R$ 69.000   |
| 2      | Onix  | Chevrolet | Sedan     | 2026 | R$ 105.000    | R$ 126.000  |
| 3      | Civic | Honda     | Luxo      | 2026 | R$ 220.000    | R$ 275.000  |

---

## 📡 Exemplos de Requisição

### Criar veículo
```http
POST /veiculo
Content-Type: application/json

{
  "nome": "Civic",
  "marca": "Honda",
  "categoria": "luxo",
  "ano": 2026,
  "precoFab": 220000
}
```

**Resposta esperada:**
```json
{
  "id": 3,
  "nome": "Civic",
  "marca": "Honda",
  "categoria": "luxo",
  "ano": 2026,
  "precoFab": 220000,
  "precoVenda": 275000
}
```

### Listar todos os veículos
```http
GET /veiculo
```

### Consultar veículo por ID
```http
GET /veiculo/:id
```

### Deletar veículo
```http
DELETE /veiculo/:id
```

---

## 📌 Observações

- O campo `precoVenda` é calculado automaticamente pelo backend — não é necessário enviá-lo no corpo da requisição
- Os valores aceitos para `categoria` são: `popular`, `sedan` ou `luxo` (insensível a maiúsculas)
- As operações de consultar e apagar são realizadas pelo `id` único do veículo no banco
