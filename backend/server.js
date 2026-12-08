const express = require('express');
const conexaoBanco = require('./database/conexao');
const rotasProdutos = require('./rotas/produtos');

async function iniciarBanco() {

    try{
        await conexaoBanco();
        console.log("Banco de dados conectado com sucesso! ");
        app.listen(3000, () =>{
        console.log("Servidor rodando na porta 3000!")
});
    }

    catch(error){
        console.log("Erro ao conectar banco de dados! ");
        return;
    }
    
}

const app = express();

app.use(express.json());
app.use(rotasProdutos);


iniciarBanco();