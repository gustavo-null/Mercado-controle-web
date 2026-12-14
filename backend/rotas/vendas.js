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

roteador.post('/vendas', async (req, res) =>{

    const valorTotal = req.body.valor_total;
    const idUsuario = req.body.id_usuario;

    if(typeof valorTotal !== 'number' || valorTotal < 0 || !Number.isFinite(valorTotal)){
        res.status(400).send('Valor da venda invalido!');
        return;

    }

    if(!Number.isInteger(idUsuario) || idUsuario <= 0){
        res.status(400).send('Usuario invalido! ');
        return;
    }

    try {

        const conexao = await conexaoBanco();
        await conexao.query(
            'INSERT INTO venda(data_venda, valor_total, id_usuario) VALUES(NOW(), ?, ?)',
            [valorTotal, idUsuario]

        );
        res.status(201).send('Venda registrada com sucesso! ');

    } catch (error) {

        console.error(error);
        res.status(500).send('Erro ao registrar venda!');
        return;
    }


});

module.exports = roteador;