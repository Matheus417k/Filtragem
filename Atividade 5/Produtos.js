const express = require('express')
const app = express();
const PORTA = 3000;
const fs = require("fs");

app.get("/produtos/:pagina", (req, res) => {
    try {
        const { pagina } = req.params;
        const numeroPagina = parseInt(pagina);

        
        const dados = fs.readFileSync('./produtos.json', 'utf-8');
        const produtos = JSON.parse(dados);

        let resultado = [];

        if (numeroPagina === 1) {
            resultado = produtos.slice(0, 10);   // produtos da pagina 1 a 10;
        } else if (numeroPagina === 2) {
            resultado = produtos.slice(10, 20);  // produtos da pagina 11 a 20;
        } else if (numeroPagina === 3) {
            resultado = produtos.slice(20, 30);  // produtos da pagina 21 a 30;
        } else {
            return res.status(404).send("Página não encontrada");
        }

        res.status(200).json(resultado);

    } catch (erro) {
        console.error("Erro ao ler o arquivo JSON:", erro);
        res.status(500).send("Erro interno no servidor!");
    }
});

app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});


