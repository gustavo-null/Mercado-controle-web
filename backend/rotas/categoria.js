const express = require('express');
const roteador = express.Router();
const conexaoBanco = require('../database/conexao');

roteador.get('/categorias', async (req, res) => {

    try {

        const conexao = await conexaoBanco();

        const [resultado] = await conexao.query(
            'SELECT id_categoria, nome FROM categoria ORDER BY nome'
        );

        res.json(resultado);

    } catch(error){

        console.error(error);
        res.status(500).send('Erro ao consultar categorias!');

    }

});

module.exports = roteador;