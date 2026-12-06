
const express = require('express');

const app = express();
const port = 3000;

// Prima API REST
app.get('/', (req, res) => {
    res.json({ message: 'Hello World' });
});

// Seconda API REST
app.get('/client', (req, res) => {
    res.json({ message: 'Hello Client' });
});

// Avvio server
const server = app.listen(port, () => {
    console.log("Server avviato sulla porta", port);
});

// Funzione per chiudere il server
const close = () => {
    return new Promise((resolve, reject) => {
        server.close(err => {
            if (err) reject(err);
            else resolve();
        });
    });
};

module.exports = { app, close };
