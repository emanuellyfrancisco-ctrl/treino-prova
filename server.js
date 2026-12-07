const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Minha primeira API!');
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000!');
});