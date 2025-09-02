const express = require('express')
const app = express();
const PORT = 3000;
const fs = require("fs");

app.get("/usuarios", (req, res) => {
    try {
        const { nome } = req.query; 
    
        const data = fs.readFileSync('./Usuarios.json', 'utf-8');
        let usuarios = JSON.parse(data);

        
        if (nome) {
            usuarios = usuarios.filter(u =>
                u.nome.toLowerCase().includes(nome.toLowerCase())
            );
        }

        res.status(200).json(usuarios);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON:", error);
        res.status(500).send("Erro interno no servidor!");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
