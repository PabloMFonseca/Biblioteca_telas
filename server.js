

require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(express.static('public'));


const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306
});

const db = pool.promise();

db.query('SELECT 1')
  .then(() => console.log('✅ Conectado ao MySQL'))
  .catch((err) => console.error('Erro na conexão com MySQL:', err));


app.post('/api/usuario', async (req, res) => {
  const { nome, email } = req.body;
  try {
    const [result] = await db.query('INSERT INTO Usuario (nome, email) VALUES (?, ?)', [nome, email]);
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/livro', async (req, res) => {
  const { titulo, autor, categoria, ano_publicacao } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO Livro (titulo, autor, categoria, ano_publicacao) VALUES (?, ?, ?, ?)',
      [titulo, autor, categoria, ano_publicacao]
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/emprestimo', async (req, res) => {
  const { id_usuario, id_livro, data_emprestimo, data_prevista_devolucao } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO Emprestimo (id_usuario, id_livro, data_emprestimo, data_prevista_devolucao) VALUES (?, ?, ?, ?)',
      [id_usuario, id_livro, data_emprestimo, data_prevista_devolucao]
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


app.get('/api/emprestimos/:status', async (req, res) => {
  const { status } = req.params;
  try {
    const [rows] = await db.query(
      `SELECT e.id_emprestimo, u.nome AS usuario, l.titulo AS livro,
              e.data_emprestimo, e.data_prevista_devolucao, e.status
         FROM Emprestimo e
         JOIN Usuario u ON e.id_usuario = u.id_usuario
         JOIN Livro l ON e.id_livro = l.id_livro
        WHERE e.status = ?`,
      [status]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/emprestimo/:id/status', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    await db.query('UPDATE Emprestimo SET status = ? WHERE id_emprestimo = ?', [status, id]);
    res.json({ message: 'Status atualizado com sucesso' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/emprestimo/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM Emprestimo WHERE id_emprestimo = ?', [id]);
    res.json({ message: 'Empréstimo excluído com sucesso' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});