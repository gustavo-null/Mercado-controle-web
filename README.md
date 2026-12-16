
# MERCADO & CONTROLE

### Sistema de gerenciamento de estoque e vendas para pequenos mercados

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Railway](https://img.shields.io/badge/Railway-131415?style=flat-square&logo=railway&logoColor=white)

---

## Sobre o projeto

O **Mercado & Controle** é um sistema web full-stack desenvolvido como projeto acadêmico do curso de Engenharia de Software — Turma 1.

O sistema tem como objetivo facilitar o gerenciamento de pequenos mercados, centralizando o cadastro de produtos, o controle de estoque, o registro de movimentações, a simulação de vendas e a geração de relatórios.

O projeto utiliza uma arquitetura com frontend, backend e banco de dados relacional, integrados por meio de uma API REST.

## Links do projeto

- [Aplicação hospedada no Railway](https://mercado-controle-web-production.up.railway.app)
- [Repositório GitHub](https://github.com/gustavo-null/Mercado-controle-web)
- [API — Consulta de produtos](https://mercado-controle-web-production.up.railway.app/produtos)
- [Protótipo no Figma](https://www.figma.com/design/4swyWj2wJvoBT9KZvCVYl1/entrega-final?node-id=13-30)

> O código-fonte está disponível publicamente. A aplicação hospedada e sua API possuem acesso restrito por autenticação HTTP Basic.

## Funcionalidades

### Usuários

- Cadastro e login de usuários.
- Hash de senhas com bcrypt.
- Identificação do usuário durante a utilização do sistema.

### Dashboard

- Total de produtos cadastrados.
- Valor total das vendas do mês.
- Histórico de atividades recentes.
- Atalhos para as principais funcionalidades.
- Saudação personalizada.

### Gerenciamento de produtos

- CRUD completo: cadastro, consulta, edição e exclusão.
- Pesquisa dinâmica por nome ou código.
- Carregamento de categorias diretamente do banco de dados.
- Formulários de cadastro e edição em modal.
- Confirmação de exclusão.
- Notificações de sucesso e erro.

### Controle de estoque

- Consulta de quantidades disponíveis.
- Controle de estoque mínimo.
- Monitoramento de datas de validade.
- Identificação de produtos em falta, com estoque baixo, vencidos ou próximos do vencimento.
- Filtros e pesquisa de produtos.
- Registro automático de entradas e saídas ao alterar quantidades pela tela de produtos.

### Vendas

- Pesquisa e adição de produtos ao carrinho.
- Controle de quantidade e validação de estoque disponível.
- Cálculo automático de preços e subtotais.
- Aplicação de descontos.
- Remoção de itens do carrinho.
- Simulação de pagamentos em dinheiro, cartão e Pix.
- Registro de vendas simuladas no banco de dados.

### Relatórios

- Relatório de produtos.
- Relatório de estoque.
- Relatório de vendas.
- Relatório de movimentações.
- Filtros por período nos relatórios aplicáveis.

## Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| HTML5 | Estrutura das interfaces |
| CSS3 | Estilização e identidade visual |
| JavaScript | Interatividade e integração com a API |
| Node.js | Ambiente de execução do backend |
| Express | Desenvolvimento da API REST |
| MySQL | Banco de dados relacional |
| mysql2 | Integração entre Node.js e MySQL |
| bcrypt | Hash de senhas |
| dotenv | Configuração de variáveis de ambiente |
| Lucide Icons | Ícones da interface |
| Git e GitHub | Versionamento e colaboração |
| Figma | Prototipação das interfaces |
| Railway | Hospedagem da aplicação e do banco de dados |

## Arquitetura do sistema

```text
Frontend
HTML / CSS / JavaScript
          │
          │ HTTP / JSON
          ▼
API REST
Node.js / Express
          │
          │ mysql2
          ▼
Banco de dados
MySQL
```

O frontend realiza requisições HTTP à API utilizando a Fetch API do JavaScript.

O backend recebe as requisições, valida os dados, executa as operações no banco de dados e retorna as respostas ao frontend.

## Implementações técnicas

- API REST organizada em módulos de rotas.
- Operações CRUD integradas ao MySQL.
- Consultas SQL parametrizadas.
- Relacionamentos entre tabelas e utilização de JOINs.
- Validação de dados no backend.
- Utilização de códigos de status HTTP.
- Gerenciamento de conexões com MySQL por meio de connection pool.
- Transações para garantir a consistência entre atualizações de quantidade e movimentações de estoque.
- Utilização de COMMIT e ROLLBACK.
- Bloqueio de registros com SELECT FOR UPDATE durante transações.
- Configuração de credenciais por variáveis de ambiente.
- Autenticação HTTP Basic no ambiente hospedado.
- Manipulação dinâmica do DOM e requisições assíncronas.

## API REST

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/produtos` | Consulta de produtos |
| POST | `/produtos` | Cadastro de produtos |
| PUT | `/produtos/:id` | Atualização de quantidade |
| PUT | `/produtos/:id/detalhes` | Edição completa e registro de movimentação quando a quantidade é alterada |
| DELETE | `/produtos/:id` | Exclusão de produtos |
| GET | `/categorias` | Consulta de categorias |
| GET | `/estoque` | Consulta de estoque |
| POST | `/usuarios` | Cadastro de usuários |
| POST | `/login` | Login de usuários |
| GET | `/vendas` | Consulta de vendas |
| POST | `/vendas` | Registro de vendas |
| GET | `/movimentacoes` | Consulta de movimentações |

## Banco de dados

O banco de dados foi desenvolvido utilizando o modelo relacional e possui as seguintes tabelas:

- `categoria`
- `cliente`
- `usuario`
- `produto`
- `venda`
- `item_venda`
- `movimentacao_estoque`

A estrutura inicial e os dados demonstrativos estão disponíveis no arquivo `Banco.sql`.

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
│   │   └── conexao.js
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

Execute o arquivo `Banco.sql` no MySQL.

Para habilitar também o registro de novos cadastros de produtos nas atividades recentes, execute os comandos abaixo caso a coluna `data_cadastro` ainda não exista:

```sql
ALTER TABLE produto
ADD COLUMN data_cadastro DATETIME DEFAULT NULL;

ALTER TABLE produto
MODIFY COLUMN data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP;
```

Crie um arquivo `.env` na raiz do projeto:

```env
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=mercado
DB_PORT=3306
PORT=3000
```

Utilize as credenciais do seu ambiente e nunca compartilhe o arquivo `.env`.

### 4. Inicie o servidor

```bash
npm start
```

Acesse: http://localhost:3000

### 5. Cadastre um usuário

Utilize a tela de cadastro para criar um usuário com uma senha armazenada por meio do bcrypt.

Os usuários demonstrativos do arquivo SQL possuem senhas de exemplo e não são compatíveis com a autenticação atual por bcrypt.

## Equipe de desenvolvimento

Estudantes de **Engenharia de Software — Turma 1**.

| Integrante | Contribuições |
|---|---|
| [Gustavo](https://github.com/gustavo-null) | Backend, API REST, banco de dados, integração das funcionalidades com JavaScript, interface de estoque e deploy |
| [Letícia](https://github.com/LeticiaCelestina) | Interfaces de login, cadastro de usuários, recuperação de senha e tela inicial |
| [Esther](https://github.com/silvasesther84-maker) | Interface de relatórios |
| [Hana](https://github.com/hanabarbara35-ui) | Interface de produtos |
| [Cristina](https://github.com/alvescris605-oss) | Interface de vendas |

## Limitações e melhorias futuras

O projeto possui finalidade acadêmica e demonstrativa.

- Os pagamentos são simulados, sem integração com instituições financeiras.
- O registro de vendas não realiza baixa automática de estoque.
- As movimentações automáticas são registradas pela rota de edição completa de produtos.
- A recuperação de senha possui interface visual, mas ainda não está integrada ao backend.
- A autenticação individual das rotas da API poderá ser aprimorada.
- A aplicação hospedada permanece com acesso restrito.

## Objetivo acadêmico

Aplicar conhecimentos de engenharia de software, desenvolvimento web, programação, arquitetura cliente-servidor, banco de dados relacionais, integração de APIs, versionamento e trabalho colaborativo na construção de um sistema funcional.

---

**MERCADO & CONTROLE**

*Organização e praticidade para pequenos mercados.*
