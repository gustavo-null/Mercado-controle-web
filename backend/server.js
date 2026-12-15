const express = require('express');
const path = require('path');
const cors = require('cors');

const conexaoBanco = require('./database/conexao');
const rotasProdutos = require('./rotas/produtos');
const rotasEstoque = require('./rotas/estoque');
const rotasUsuarios = require('./rotas/usuarios');
const rotasVendas = require('./rotas/vendas');
const rotasMovimentacao = require('./rotas/movimentacoes');
const rotasCategorias = require('./rotas/categoria');

async function iniciarBanco(){

    try {

        const conexao = await conexaoBanco();

        await conexao.query('SELECT 1');

        console.log("Banco de dados conectado com sucesso!");

        app.listen(PORT, '0.0.0.0', () => {

            console.log(`Servidor rodando na porta ${PORT}!`);
            console.log(`Acesse: http://localhost:${PORT}`);

        });

    } catch(error){

        console.error(error);
        console.log("Erro ao conectar banco de dados!");
        process.exit(1);

    }

}

const app = express();
const PORT = process.env.PORT || 3000;

if(process.env.RAILWAY_PROJECT_ID){

    app.use(function(req, res, next){

        const usuario = process.env.SITE_USER;
        const senha = process.env.SITE_PASSWORD;

        if(!usuario || !senha){
            return res.status(503).send('Acesso indisponivel!');
        }

        const credenciais = Buffer.from(`${usuario}:${senha}`).toString('base64');

        if(req.headers.authorization === `Basic ${credenciais}`){
            return next();
        }

        res.setHeader('WWW-Authenticate', 'Basic realm="Mercado e Controle"');
        return res.status(401).send('Acesso restrito!');

    });

}

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, '../frontend')));
app.use(rotasProdutos);
app.use(rotasEstoque);
app.use(rotasUsuarios);
app.use(rotasVendas);
app.use(rotasMovimentacao);
app.use(rotasCategorias);

iniciarBanco();