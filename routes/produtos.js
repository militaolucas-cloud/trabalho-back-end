const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '../data/produtos.json');

// Função auxiliar para ler dados
const readData = () => JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'));

// Função auxiliar para escrever dados
const writeData = (data) => fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));

// GET - Listar todos
router.get('/', (req, res) => {
    res.json(readData());
});

// POST - Criar novo
router.post('/', (req, res) => {
    const { nome, preco, categoriaId } = req.body;
    if (!nome || !preco) return res.status(400).json({ erro: "Dados incompletos" });

    const produtos = readData();
    const novo = { id: Date.now(), nome, preco, categoriaId };
    
    produtos.push(novo);
    writeData(produtos);
    res.status(201).json(novo);
});

// DELETE - Remover
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    let produtos = readData();
    const inicialLength = produtos.length;
    
    produtos = produtos.filter(p => p.id != id);
    
    if (produtos.length === inicialLength) return res.status(404).send("Não encontrado");

    writeData(produtos);
    res.status(204).send();
});

module.exports = router;
