const express = require('express');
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
        app.listen(3000, () =>{
        console.log("Servidor rodando na porta 3000!")
});
    }

    catch(error){
        console.error(error);
        console.log("Erro ao conectar banco de dados! ");
        return;
    }
    
}

const app = express();

app.use(express.json());
app.use(cors());
app.use(rotasProdutos);
app.use(rotasEstoque);
app.use(rotasUsuarios);
app.use(rotasVendas);
app.use(rotasMovimentacao);

iniciarBanco();