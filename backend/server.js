const express = require('express');
const path = require('path');
const cors = require('cors');

const conexaoBanco = require('./database/conexao');
const rotasProdutos = require('./rotas/produtos');
const rotasEstoque = require('./rotas/estoque');
const rotasUsuarios = require('./rotas/usuarios');
const rotasVendas = require('./rotas/vendas');
const rotasMovimentacao = require('./rotas/movimentacoes');

async function iniciarBanco() {

    try{
        await conexaoBanco();
        console.log("Banco de dados conectado com sucesso! ");
        app.listen(PORT, '0.0.0.0', () => {
        console.log(`Servidor rodando na porta ${PORT}!`);
        console.log(`Acesse: http://localhost:${PORT}`);
    });

    }

    catch(error){
        console.error(error);
        console.log("Erro ao conectar banco de dados! ");
        return;
    }
    
}

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, '../frontend')));
app.use(rotasProdutos);
app.use(rotasEstoque);
app.use(rotasUsuarios);
app.use(rotasVendas);
app.use(rotasMovimentacao);

iniciarBanco();