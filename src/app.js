const express = require('express');
const path = require('path');
const { sumarGastos } = require('./gastos');

const app = express();
const PORT = 3000;

const gastos = [50, 80, 70];
const total = sumarGastos(gastos);

app.use(express.static(path.join(__dirname, '../public')));

app.get('/api/gastos', (req, res) => {
    res.json({
        gastos,
        total
    });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado en puerto ${PORT}`);
});