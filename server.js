const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

// Rota principal que carrega a página visual
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Lógica de comunicação
io.on('connection', (socket) => {
    console.log('--- Um dispositivo se conectou ---');
    
    // Recebe o print da tela vindo do PC alvo
    socket.on('frame', (data) => {
        io.emit('frame', data); // Envia para o painel visual
    });
});

http.listen(3000, () => {
    console.log('Servidor ativo em http://localhost:3000');
});
