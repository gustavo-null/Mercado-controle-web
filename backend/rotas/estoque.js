const express = require('express');
const roteador = express.Router();

const conexaoBanco = require('../database/conexao');

roteador.get('/estoque', async (req, res) =>{

    try {

        const conexao = await conexaoBanco();
        const [resultado] = await conexao.query('SELECT p.nome AS nome_produto, p.codigo, p.quantidade, p.validade, p.estoque_minimo, c.nome AS nome_categoria FROM produto AS p INNER JOIN categoria AS c ON p.id_categoria = c.id_categoria ')
        res.json(resultado);
        
    } catch (error) {
        console.error(error);
        res.status(500).send("Error na requisição! ");
        return;
    }

});

module.exports = roteador;