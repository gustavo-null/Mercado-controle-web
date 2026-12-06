const express = require('express');
const app = express();

app.use(express.json());

app.listen(3000, () =>{
    console.log("Servidor rodando na porta 3000!")
});

app.post('/produto', (req, res) =>{
    if(typeof req.body.nome !== "string" || req.body.nome.trim() === ""){
        res.status(400).send("Dados invalidos! ");
    }

    else if(typeof req.body.preco !== "number" || req.body.preco < 0 || isNaN(req.body.preco)){
        res.status(400).send("Valor invalido! ");
    }

    else if(typeof req.body.quantidade !== "number" || req.body.quantidade <= 0 || isNaN(req.body.quantidade)){
        res.status(400).send("Quantidade invalida! ");
    }

    else{
        res.status(201).send("Produto recebido com sucesso! ");
    }

});