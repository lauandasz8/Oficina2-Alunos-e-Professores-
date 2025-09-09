const express = require('express');
const app = express();

// Rotas
const alunosRoutes = require('./routes/alunosRoutes');
const professoresRoutes = require('./routes/professoresRoutes');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/alunos', alunosRoutes);
app.use('/professores', professoresRoutes);

// Servidor
const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => console.log(`Servidor rodando em http://localhost:${PORT}`));
