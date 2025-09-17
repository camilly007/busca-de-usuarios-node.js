const express = require('express');
const app = express();
const port = 3000;

const usuarios = [
  { id: 1, nome: 'camilly'},
  { id: 2, nome: 'samilly'},
  { id: 3, nome: 'marçal'}
];

app.get('/', (req, res) => {
  res.send('Busca de usuarios:');
});

app.get('/usuarios', (req, res) => {
  res.json(usuarios);
});

app.get('/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const usuario = usuarios.find(l => l.id === id);


  if (usuario) {
    res.json(usuario);
  } else {
    res.status(404).json({ mensagem: "Usuário não encontrado" });
  }
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});