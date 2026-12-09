const express = require('express');
const bcrypt = require('bcrypt');
const roteador = express.Router();

const conexaoBanco = require('../database/conexao');

roteador.post('/usuarios', async (req, res) =>{

    if(typeof req.body.nome !== 'string' || req.body.nome.trim() === ''){

        res.status(400).send('Nome invalido!');
        return;
    }

    else if(typeof req.body.login !== 'string' || req.body.login.trim() === '' || !req.body.login.includes('@') || req.body.login.length > 50){

        res.status(400).send("Email invalido! ");
        return;
    }

    else if(typeof req.body.senha !== 'string' || req.body.senha.trim() === '' || req.body.senha.length < 5 ){

        res.status(400).send("Senha invalida! ");
        return;
    }

    try {

        const conexao = await conexaoBanco();
        const email = req.body.login.trim().toLowerCase();  

        const [resultado] = await conexao.query('SELECT id_usuario FROM usuario WHERE login = ?',
            [email]
        )

        if(resultado.length > 0){
            res.status(409).send("Email ja cadastrado ");
            return;
        }
        const senhaHash = await bcrypt.hash(req.body.senha, 10);
        await conexao.query('INSERT INTO usuario(nome, login, senha, perfil) VALUES(?, ?, ?, ?)',
            [req.body.nome, email, senhaHash, 'usuario']
        )

        res.status(201).send("Cadastro realizado");
        
    } catch (error) {
        console.error(error);
        res.status(500).send("Error na requisição");
        return;
        
    }

});

roteador.post('/login', async (req, res) =>{

    if(typeof req.body.login !== 'string' || req.body.login.trim() === ''){

        res.status(400).send('Email invalido');
        return;
    }

    else if(typeof req.body.senha !== 'string' || req.body.senha.trim() === ''){

        res.status(400).send('Senha invalida');
        return;
    }

    try {

        const conexao = await conexaoBanco();
        const email = req.body.login.trim().toLowerCase();
        
        const [resultado] = await conexao.query('SELECT id_usuario, nome, login, senha, perfil FROM usuario WHERE login = ?',
            [email]
        )

        if(resultado.length === 0){
            res.status(401).send('Email ou senha incorretos');
            return;
        }

        const senhaCorreta = await bcrypt.compare(req.body.senha, resultado[0].senha);

        if(senhaCorreta === false){
            res.status(401).send('Email ou senha incorretos');
            return;
        }

        else{

            res.status(200).json({                
            id_usuario: resultado[0].id_usuario,
            nome: resultado[0].nome,
            login: resultado[0].login,
            perfil: resultado[0].perfil            
            });
        }

    } catch (error) {
        console.error(error);
        res.status(500).send('Error na requisição');
        return;
    }

});

module.exports = roteador;

