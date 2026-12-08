const mysql = require('mysql2/promise');
const dotenv = require('dotenv').config();

async function conexaoBanco() {

    const conexao = await mysql.createConnection({

        process.env.DB_HOST,
        process.env.DB_USER,
        process.env.DB_PASSWORD,
        process.env.DB_NAME
    });

    return conexao;
}

module.exports = conexaoBanco;
