const express = require('express');

const roteador = express.Router();
const conexaoBanco = require('../database/conexao');

roteador.get('/produtos', async (req, res) => {

    try{

        const conexao = await conexaoBanco();
        
        const [resultado] = await conexao.query(`
        SELECT produto.*, categoria.nome AS nome_categoria
        FROM produto
        LEFT JOIN categoria
        ON produto.id_categoria = categoria.id_categoria
    `);
        res.json(resultado)
    }

    catch(error){
        console.error(error);
        res.status(500).send("Error na conexao! ");
        return;
    }

});

roteador.post('/produtos', async (req, res) =>{


     if(typeof req.body.nome !== "string" || req.body.nome.trim() === ""){
        res.status(400).send("Nome invalidos! ");
        return;
    }

    else if(typeof req.body.preco !== "number" || req.body.preco < 0 || isNaN(req.body.preco)){
        res.status(400).send("Valor invalido! ");
        return;
    }

    else if(typeof req.body.quantidade !== "number" || req.body.quantidade < 0 || isNaN(req.body.quantidade)){
        res.status(400).send("Quantidade invalida! ");
        return;
    }

    else if(typeof req.body.codigo !== "string" || req.body.codigo.trim() === ""){
        res.status(400).send("codigo invalido! ");
        return;
    }

    else if(typeof req.body.estoque_minimo !== "number" || req.body.estoque_minimo < 0 || !Number.isInteger(req.body.estoque_minimo)){
        res.status(400).send("valor invalido! ");
        return;
    }

    else if(!req.body.validade || isNaN(new Date(req.body.validade).getTime())) {
        res.status(400).send("Data de validade invalida!");
        return;
    }

    else if(!req.body.id_categoria || typeof req.body.id_categoria !== "number" || !Number.isInteger(req.body.id_categoria) || req.body.id_categoria <= 0){
        res.status(400).send("Id invalido! ");
        return;
    }

    else{

        try{
            const conexao = await conexaoBanco();
            const [resultado] = await conexao.query('SELECT * FROM categoria WHERE id_categoria = ?', [req.body.id_categoria]);
            
            if(resultado.length > 0){

            }
            
            else{
                res.status(400).send("Categoria nao encontrada! ");
                return;
            }

            const [resultadoInsert] = await conexao.query('INSERT INTO produto (nome, preco, quantidade, codigo, estoque_minimo, validade, id_categoria) VALUES (?,?,?,?,?,?,?)',
                 [req.body.nome, req.body.preco, req.body.quantidade, req.body.codigo, req.body.estoque_minimo, req.body.validade, req.body.id_categoria]);

            res.status(201).send("Produto recebido com sucesso! ");

        }

        catch(error){
            console.error(error);
            res.status(500).send("Error no servidor! ")
            return;

            }

        }

    }

);

roteador.put('/produtos/:id', async (req, res) =>{

    const id = Number(req.params.id);

    if(typeof req.body.quantidade !== 'number' || req.body.quantidade < 0 || !Number.isInteger(req.body.quantidade)){
        res.status(400).send("Quantidade invalida! ");
        return;
    }

    else if(!Number.isInteger(id) || id <= 0){
        res.status(400).send("Id invalido! ");
        return;
    }

    try {
        
        const conexao = await conexaoBanco();

        const [resultado] = await conexao.query('UPDATE produto SET quantidade = ? WHERE id_produto = ?',
            [req.body.quantidade, id]
        )

        if(resultado.affectedRows > 0){
            res.status(200).send("Atualizaçao realizada! ");
        }
        else{

            res.status(404).send("Produto não encontrado ou nenhuma alteração realizada! ")
        }

    } catch (error) {
        console.error(error);
        res.status(500).send("Error na consulta! ");
        return;
        
    }

});

roteador.delete('/produtos/:id', async (req, res) =>{

    const id = Number(req.params.id);

    if(id <= 0 || !Number.isInteger(id)){
        res.status(400).send("ID invalido! ");
        return;
    }

    try{
        const conexao = await conexaoBanco();

        const [resultado] = await conexao.query('DELETE FROM produto WHERE id_produto = ?',
            [id]
        )

        if(resultado.affectedRows > 0){
            res.status(200).send("Produto excluido com suceeso! ");
        }

        else{
            res.status(404).send("Produto não encontrado! ");
        }
    }

    catch(error){
        console.error(error);
        res.status(500).send("Error na consulta! ");
        return;
    }

});


module.exports = roteador;