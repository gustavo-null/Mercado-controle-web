const express = require('express');
const roteador = express.Router();

const conexaoBanco = require('../database/conexao');

roteador.get('/vendas', async (req, res) =>{

    try {

        const conexao = await conexaoBanco();
        const [resultado] = await conexao.query('SELECT venda.id_venda, venda.data_venda, cliente.nome AS cliente, usuario.nome AS funcionario, venda.valor_total FROM venda LEFT JOIN cliente ON venda.id_cliente = cliente.id_cliente LEFT JOIN usuario ON venda.id_usuario = usuario.id_usuario')
        res.json(resultado);
        
    } catch (error) {
        console.error(error);
        res.status(500).send("Error na requisição! ");
        return;
    }

});

module.exports = roteador;