const mysql = require('mysql2/promise');

async function conexaoBanco() {

    const conexao = await mysql.createConnection({

        host:'localhost',
        user:'root',
        password:'',
        database:'mercado'
    });

    return conexao;
}

module.exports = conexaoBanco;
