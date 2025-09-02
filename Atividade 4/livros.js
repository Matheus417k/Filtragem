const express = require('express')
const app = express();
const PORT = 3000;
const fs = require("fs");

app.get("/livros", (req, res) => {
    try {
        const { titulo, autor, ano } = req.query;

        
        const data = fs.readFileSync('./livros.json', 'utf-8');
        let livros = JSON.parse(data);

        if (titulo) {
            livros = livros.filter(l =>
                l.titulo.toLowerCase().includes(titulo.toLowerCase())
            );
        }

        if (autor) {
            livros = livros.filter(l =>
                l.autor.toLowerCase().includes(autor.toLowerCase())
            );
        }

        
        if (ano) {
            const anoNum = parseInt(ano);
            livros = livros.filter(l => l.ano >= anoNum);
        }

        res.status(200).json(livros);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON:", error);
        res.status(500).send("Erro interno no servidor!");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
