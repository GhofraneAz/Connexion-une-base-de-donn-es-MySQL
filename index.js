const express = require('express');
const app = express();

app.use(express.json());

// Données en mémoire (exemple de tâches)
let tasks = [
  { id: 1, title: "Faire les courses", done: false },
  { id: 2, title: "Faire le ménage", done: true }
];

// Route racine
app.get('/', (req, res) => {
  res.send('Bienvenue sur l\'API Tasks');
});

// GET /tasks - liste toutes les tâches
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// GET /tasks/:id - récupère une tâche par id
app.get('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ message: 'Tâche non trouvée' });
  res.json(task);
});

// POST /tasks - crée une nouvelle tâche
app.post('/tasks', (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    done: req.body.done || false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT /tasks/:id - modifie une tâche
app.put('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ message: 'Tâche non trouvée' });

  task.title = req.body.title || task.title;
  if (typeof req.body.done === 'boolean') {
    task.done = req.body.done;
  }

  res.json(task);
});

// DELETE /tasks/:id - supprime une tâche
app.delete('/tasks/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Tâche non trouvée' });

  tasks.splice(index, 1);
  res.status(204).send();
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
