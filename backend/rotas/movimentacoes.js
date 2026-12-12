const express = require('express');
const roteador = express.Router();

const conexaoBanco = require('../database/conexao');

roteador.get('/movimentacoes', async (req, res) =>{

    try {
        const conexao = await conexaoBanco();

        const [resultado] = await conexao.query('SELECT m.id_movimentacao, p.nome AS produto, u.nome AS funcionario, m.tipo, m.quantidade, m.data_movimentacao FROM movimentacao_estoque AS m INNER JOIN produto AS p ON m.id_produto = p.id_produto INNER JOIN usuario AS u ON m.id_usuario = u.id_usuario; ')
        res.json(resultado)
        
    } catch (error) {

        console.error(error);
        res.status(500).send("Error na requisição! ");
        return;
        
    }

});

module.exports = roteador;