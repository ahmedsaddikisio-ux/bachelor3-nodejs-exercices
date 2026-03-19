const express = require('express');
const app = express();

app.use(express.json());

const charactersRouter = require('./routes/characters');
app.use('/characters', charactersRouter);

app.listen(3000, () => {
  console.log('Serveur lancé sur le port 3000');
});