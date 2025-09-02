const express = require('express')
const app = express();
const PORT = 3000;
const fs = require("fs");

app.get("/eventos", (req, res) => {
    try {
        const { data } = req.query; 

        
        const dados = fs.readFileSync('./eventos.json', 'utf-8');
        let eventos = JSON.parse(dados);

        
        if (data) {
            eventos = eventos.filter(e => e.data === data);
        }

        res.status(200).json(eventos);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON:", error);
        res.status(500).send("Erro interno no servidor!");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

//http://localhost:3000/eventos?data=2025-08-10
