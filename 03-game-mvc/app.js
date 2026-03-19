const express = require('express');
const sequelize = require('./config/database');
const gameRouter = require('./routes/game');

const app = express();
app.use(express.json());
app.use('/games', gameRouter);

sequelize.sync().then(() => {
  console.log('Base de données prête');
  app.listen(3000, () => {
    console.log('Serveur lancé sur le port 3000');
  });
});