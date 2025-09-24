const express = require('express');
const router = express.Router();

const usuarios = [
  { id: 1, nome: 'Ana', email: 'ana@ex.com' },
  { id: 2, nome: 'Carlos', email: 'carlos@ex.com' }
];

router.get('/', (req, res) => {
  res.json(usuarios);
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const user = usuarios.find(u => u.id === id);
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
  res.json(user);
});

module.exports = router;
