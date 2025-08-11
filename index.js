const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.json());

// Configurer la connexion MySQL
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',      // Mets ton mot de passe MySQL ici
  database: 'testdb' // Mets le nom de ta base ici
});

// Test de connexion
db.getConnection((err, connection) => {
  if (err) {
    console.error('Erreur de connexion à la base MySQL:', err);
  } else {
    console.log('Connecté à la base MySQL');
    connection.release();
  }
});

// Route racine
app.get('/', (req, res) => {
  res.json({ message: 'Bienvenue sur l\'API utilisateur avec MySQL' });
});

// GET /users - récupérer tous les utilisateurs
app.get('/users', (req, res) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET /users/:id - récupérer un utilisateur par id
app.get('/users/:id', (req, res) => {
  db.query('SELECT * FROM users WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.json(results[0]);
  });
});

// POST /users - ajouter un utilisateur
app.post('/users', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: 'Le nom et l\'email sont obligatoires.' });
  }
  db.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: results.insertId, name, email });
  });
});

// PUT /users/:id - modifier un utilisateur
app.put('/users/:id', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: 'Le nom et l\'email sont obligatoires.' });
  }
  db.query(
    'UPDATE users SET name = ?, email = ? WHERE id = ?',
    [name, email, req.params.id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      if (results.affectedRows === 0) return res.status(404).json({ message: 'Utilisateur non trouvé' });
      res.json({ id: req.params.id, name, email });
    }
  );
});

// DELETE /users/:id - supprimer un utilisateur
app.delete('/users/:id', (req, res) => {
  db.query('DELETE FROM users WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.affectedRows === 0) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.status(204).send();
  });
});

// Gestion d’erreur simple (optionnel)
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).json({ error: 'Une erreur est survenue!' });
// });

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
