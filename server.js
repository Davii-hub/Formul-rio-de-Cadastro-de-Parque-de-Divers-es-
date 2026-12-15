// server.js
const express = require('express');
const cors = require('cors');
const pool = require('./db'); // importa o pool do db.js

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // substitui body-parser
app.use(express.static(__dirname));

// 🔹 Rota para cadastrar visitante
app.post('/visitantes', async (req, res) => {
  try {
    const {
      nome,
      data_nascimento,
      genero,
      cpf_rg,
      endereco,
      telefone,
      email,
      acompanhantes,
      observacao,
      redesocial,
      restricaosaude,
      estacionamento
    } = req.body;

    // Log para depuração
    console.log('Body recebido:', req.body);

    const sql = `
      INSERT INTO visitantes
      (nome, data_nascimento, genero, cpf_rg, endereco, telefone, email, acompanhantes, observacao, redesocial, restricaosaude, estacionamento)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
    `;

    await pool.query(sql, [
      nome,
      data_nascimento,
      genero,
      cpf_rg,
      endereco,
      telefone,
      email,
      acompanhantes,
      observacao,
      redesocial,
      restricaosaude,
      estacionamento
    ]);

    res.status(200).json({ message: '✅ Visitante cadastrado com sucesso!' });
  } catch (err) {
    console.error('❌ Erro ao salvar visitante:', err);
    res.status(500).json({ message: 'Erro ao salvar no banco.' });
  }
});

// 🔹 Rota para listar visitantes
app.get('/visitantes', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM visitantes ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error('❌ Erro ao listar visitantes:', err);
    res.status(500).json({ message: 'Erro ao listar visitantes.' });
  }
});

// Inicializa o servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
