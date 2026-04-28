const express = require('express');
const app = express();
const produtosRoutes = require('./routes/produtos');

app.use(express.json()); // Para entender JSON no corpo das requisições
app.use(express.static('public')); // Serve o front-end

// Rotas
app.use('/produtos', produtosRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
