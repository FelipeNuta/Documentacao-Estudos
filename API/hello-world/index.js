const express = require('express');
const app = express();

//Verbo HTTP
app.get('/', (req, res) => {
    let mensagem = {mensagem: 'Olá, Mundo!!'};
    res.json(mensagem);
});

// Protocolo HTTP
app.listen(8080, () => {
    let data = new Date();
    console.log('Servidor node iniciado em: ' + data);
});