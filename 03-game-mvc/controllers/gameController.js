const Game = require('../models/game');

exports.getAllGames = async (req, res) => {
  const games = await Game.findAll();
  res.json(games);
};

exports.getGameById = async (req, res) => {
  const game = await Game.findByPk(req.params.id);
  if (!game) {
    return res.status(404).json({ message: 'Jeu non trouvé' });
  }
  res.json(game);
};

exports.createGame = async (req, res) => {
  const game = await Game.create({
    title: req.body.title,
    genre: req.body.genre,
    score: req.body.score,
  });
  res.status(201).json(game);
};

exports.updateGame = async (req, res) => {
  const game = await Game.findByPk(req.params.id);
  if (!game) {
    return res.status(404).json({ message: 'Jeu non trouvé' });
  }
  game.title = req.body.title;
  game.genre = req.body.genre;
  game.score = req.body.score;
  await game.save();
  res.json(game);
};

exports.deleteGame = async (req, res) => {
  const game = await Game.findByPk(req.params.id);
  if (!game) {
    return res.status(404).json({ message: 'Jeu non trouvé' });
  }
  await game.destroy();
  res.json({ message: 'Jeu supprimé' });
};