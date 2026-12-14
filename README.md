
# MERCADO & CONTROLE

### Sistema de gerenciamento de estoque e vendas para pequenos mercados

---

## Sobre o projeto

O **Mercado & Controle** é um projeto acadêmico desenvolvido por estudantes do curso de Engenharia de Software — Turma 1.

O sistema tem como objetivo facilitar o gerenciamento de pequenos mercados, permitindo organizar produtos, controlar o estoque, registrar vendas simuladas e consultar relatórios.

## Links do projeto

- [Aplicação hospedada no Railway](https://mercado-controle-web-production.up.railway.app)
- [Repositório GitHub](https://github.com/gustavo-null/Mercado-controle-web)
- [API — Consulta de produtos](https://mercado-controle-web-production.up.railway.app/produtos)
- [Protótipo no Figma](https://www.figma.com/design/4swyWj2wJvoBT9KZvCVYl1/entrega-final?node-id=13-30)

A aplicação e o repositório possuem acesso restrito.

## Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| HTML5 e CSS3 | Estrutura e estilização das interfaces |
| JavaScript | Interatividade e integração com a API |
| Node.js e Express | Desenvolvimento do backend |
| MySQL | Banco de dados relacional |
| bcrypt | Hash de senhas |
| Lucide Icons | Ícones da interface |
| Git e GitHub | Versionamento de código |
| Figma | Prototipação |
| Railway | Hospedagem |

## Funcionalidades

- Cadastro e autenticação de usuários.
- Dashboard com indicadores e atividades recentes.
- Cadastro e gerenciamento de produtos.
- Consulta de estoque e controle de validade.
- Pesquisa e filtros de produtos.
- Carrinho de compras com cálculo automático e descontos.
- Simulação de pagamentos e registro de vendas.
- Relatórios de produtos, estoque, vendas e movimentações.

As vendas possuem finalidade demonstrativa, sem processamento real de pagamentos ou baixa automática no estoque.

## API

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/produtos` | Consulta de produtos |
| POST | `/produtos` | Cadastro de produtos |
| PUT | `/produtos/:id` | Atualização de quantidade |
| DELETE | `/produtos/:id` | Exclusão de produtos |
| GET | `/estoque` | Consulta de estoque |
| POST | `/usuarios` | Cadastro de usuários |
| POST | `/login` | Login |
| GET | `/vendas` | Consulta de vendas |
| POST | `/vendas` | Registro de vendas |
| GET | `/movimentacoes` | Consulta de movimentações |

## Estrutura do projeto

```text
Mercado-controle-web/
│
├── frontend/
│   ├── css/
│   ├── js/
│   ├── imagens/
│   └── páginas HTML
│
├── backend/
│   ├── rotas/
│   ├── database/
│   └── server.js
│
├── Banco.sql
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Como executar o projeto

**Pré-requisitos:** Node.js, npm, MySQL e Git.

### 1. Clone o repositório

```bash
git clone https://github.com/gustavo-null/Mercado-controle-web.git
cd Mercado-controle-web
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure o banco de dados

Execute o arquivo `Banco.sql` no MySQL e crie um arquivo `.env` na raiz do projeto:

```env
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=mercado
DB_PORT=3306
PORT=3000
```

Utilize as credenciais do seu ambiente e não compartilhe o arquivo `.env`.

### 4. Inicie o servidor

```bash
npm start
```

Acesse: http://localhost:3000

## Equipe de desenvolvimento

Estudantes de **Engenharia de Software — Turma 1**.

- Gustavo
- Letícia
- Esther
- Hana
- Cristina

## Objetivo acadêmico

Aplicar conhecimentos de desenvolvimento web, programação, banco de dados, integração de APIs e trabalho colaborativo na construção de um sistema funcional.

---

**MERCADO & CONTROLE**

*Organização e praticidade para pequenos mercados.*
