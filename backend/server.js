const express = require('express');
const conexaoBanco = require('./database/conexao')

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

app.post('/produtos', async (req, res) =>{

    if(typeof req.body.nome !== "string" || req.body.nome.trim() === ""){
        res.status(400).send("Dados invalidos! ");
    }

    else if(typeof req.body.preco !== "number" || req.body.preco < 0 || isNaN(req.body.preco)){
        res.status(400).send("Valor invalido! ");
    }

    else if(typeof req.body.quantidade !== "number" || req.body.quantidade <= 0 || isNaN(req.body.quantidade)){
        res.status(400).send("Quantidade invalida! ");
    }

    else if(typeof req.body.codigo !== "string" || req.body.codigo.trim() === ""){
        res.status(400).send("codigo invalido! ");
    }

    else if(typeof req.body.estoque_minimo !== "number" || req.body.estoque_minimo < 0 || !Number.isInteger(req.body.estoque_minimo)){
        res.status(400).send("valor invalido! ");
    }

    else if(!req.body.validade || isNaN(new Date(req.body.validade).getTime())) {
        res.status(400).send("Data de validade invalida!");
    }

    else if(!req.body.id_categoria || typeof req.body.id_categoria !== "number" || !Number.isInteger(req.body.id_categoria) || req.body.id_categoria <= 0){
        res.status(400).send("Id invalido! ");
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

        }

        catch(error){
            res.status(500).send("Error no servidor! ")
            return;

            }

        }

        res.status(201).send("Produto recebido com sucesso! ");
    }

);

app.get('/produtos', async (req, res) =>{

    try{
        const conexao = await conexaoBanco();
        const [resultado] = await conexao.query('SELECT * FROM PRODUTO');
        res.json(resultado)
    }

    catch(error){
        res.status(500).send("Error na conexao! ");
    }

});

iniciarBanco();