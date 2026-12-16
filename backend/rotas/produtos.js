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

        res.json(resultado);
    }

    catch(error){
        console.error(error);
        res.status(500).send("Error na conexao! ");
        return;
    }

});

roteador.post('/produtos', async (req, res) => {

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

    else if(!req.body.validade || isNaN(new Date(req.body.validade).getTime())){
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

            const [resultado] = await conexao.query(
                'SELECT * FROM categoria WHERE id_categoria = ?',
                [req.body.id_categoria]
            );

            if(resultado.length > 0){

            }

            else{
                res.status(400).send("Categoria nao encontrada! ");
                return;
            }

            const [resultadoInsert] = await conexao.query(
                'INSERT INTO produto (nome, preco, quantidade, codigo, estoque_minimo, validade, id_categoria) VALUES (?,?,?,?,?,?,?)',
                [
                    req.body.nome,
                    req.body.preco,
                    req.body.quantidade,
                    req.body.codigo,
                    req.body.estoque_minimo,
                    req.body.validade,
                    req.body.id_categoria
                ]
            );

            res.status(201).send("Produto recebido com sucesso! ");

        }

        catch(error){
            console.error(error);
            res.status(500).send("Error no servidor! ");
            return;
        }

    }

});

roteador.put('/produtos/:id', async (req, res) => {

    const id = Number(req.params.id);

    if(typeof req.body.quantidade !== 'number' || req.body.quantidade < 0 || !Number.isInteger(req.body.quantidade)){
        res.status(400).send("Quantidade invalida! ");
        return;
    }

    else if(!Number.isInteger(id) || id <= 0){
        res.status(400).send("Id invalido! ");
        return;
    }

    try{

        const conexao = await conexaoBanco();

        const [resultado] = await conexao.query(
            'UPDATE produto SET quantidade = ? WHERE id_produto = ?',
            [req.body.quantidade, id]
        );

        if(resultado.affectedRows > 0){
            res.status(200).send("Atualizaçao realizada! ");
        }

        else{
            res.status(404).send("Produto não encontrado ou nenhuma alteração realizada! ");
        }

    } catch(error){

        console.error(error);
        res.status(500).send("Error na consulta! ");
        return;

    }

});

roteador.put('/produtos/:id/detalhes', async (req, res) => {

    const id = Number(req.params.id);

    const {
        nome,
        codigo,
        preco,
        quantidade,
        estoque_minimo,
        validade,
        id_categoria,
        id_usuario
    } = req.body;

    if(!Number.isInteger(id) || id <= 0){
        return res.status(400).send('ID invalido!');
    }

    if(typeof nome !== 'string' || nome.trim() === ''){
        return res.status(400).send('Nome invalido!');
    }

    if(typeof codigo !== 'string' || codigo.trim() === ''){
        return res.status(400).send('Codigo invalido!');
    }

    if(!Number.isFinite(preco) || preco < 0){
        return res.status(400).send('Preco invalido!');
    }

    if(!Number.isInteger(quantidade) || quantidade < 0){
        return res.status(400).send('Quantidade invalida!');
    }

    if(!Number.isInteger(estoque_minimo) || estoque_minimo < 0){
        return res.status(400).send('Estoque minimo invalido!');
    }

    if(typeof validade !== 'string' || !validade ||
        isNaN(new Date(validade).getTime())){
        return res.status(400).send('Validade invalida!');
    }

    if(!Number.isInteger(id_categoria) || id_categoria <= 0){
        return res.status(400).send('Categoria invalida!');
    }

    let conexao;

    try{

        const pool = await conexaoBanco();
        conexao = await pool.getConnection();

        await conexao.beginTransaction();

        const [produtos] = await conexao.query(
            'SELECT quantidade FROM produto WHERE id_produto = ? FOR UPDATE',
            [id]
        );

        if(produtos.length === 0){

            await conexao.rollback();

            return res.status(404).send('Produto nao encontrado!');
        }

        const quantidadeAnterior = produtos[0].quantidade;
        const diferenca = quantidade - quantidadeAnterior;

        const [categorias] = await conexao.query(
            'SELECT id_categoria FROM categoria WHERE id_categoria = ?',
            [id_categoria]
        );

        if(categorias.length === 0){

            await conexao.rollback();

            return res.status(400).send('Categoria nao encontrada!');
        }

        if(diferenca !== 0){

            if(!Number.isInteger(id_usuario) || id_usuario <= 0){

                await conexao.rollback();

                return res.status(400).send('Usuario invalido!');
            }

            const [usuarios] = await conexao.query(
                'SELECT id_usuario FROM usuario WHERE id_usuario = ?',
                [id_usuario]
            );

            if(usuarios.length === 0){

                await conexao.rollback();

                return res.status(400).send('Usuario nao encontrado!');
            }

        }

        await conexao.query(`
            UPDATE produto
            SET nome = ?,
                codigo = ?,
                preco = ?,
                quantidade = ?,
                estoque_minimo = ?,
                validade = ?,
                id_categoria = ?
            WHERE id_produto = ?
        `, [
            nome,
            codigo,
            preco,
            quantidade,
            estoque_minimo,
            validade,
            id_categoria,
            id
        ]);

        if(diferenca !== 0){

            const tipo = diferenca > 0 ? 'ENTRADA' : 'SAIDA';

            await conexao.query(`
                INSERT INTO movimentacao_estoque
                (id_produto, id_usuario, tipo, quantidade,
                data_movimentacao, observacao)
                VALUES (?, ?, ?, ?, NOW(), ?)
            `, [
                id,
                id_usuario,
                tipo,
                Math.abs(diferenca),
                'Alteracao de quantidade pela tela de produtos'
            ]);

        }

        await conexao.commit();

        res.status(200).send('Produto atualizado com sucesso!');

    } catch(error){

        if(conexao){

            try{
                await conexao.rollback();
            }
            catch(erroRollback){
                console.error(erroRollback);
            }

        }

        console.error(error);

        res.status(500).send('Erro ao atualizar produto!');

    } finally{

        if(conexao){
            conexao.release();
        }

    }

});

roteador.delete('/produtos/:id', async (req, res) => {

    const id = Number(req.params.id);

    if(id <= 0 || !Number.isInteger(id)){
        res.status(400).send("ID invalido! ");
        return;
    }

    try{

        const conexao = await conexaoBanco();

        const [resultado] = await conexao.query(
            'DELETE FROM produto WHERE id_produto = ?',
            [id]
        );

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