const express = require('express');
const router = express.Router();

let characters = [
  { id: 1, name: 'Mario', level: 10 },
  { id: 2, name: 'Luigi', level: 8 },
];

router.get('/', (req, res) => {
  res.json(characters);
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const character = characters.find(c => c.id === id);
  if (!character) {
    return res.status(404).json({ message: 'Personnage non trouvé' });
  }
  res.json(character);
});

router.post('/', (req, res) => {
  const newCharacter = {
    id: characters.length + 1,
    name: req.body.name,
    level: req.body.level,
  };
  characters.push(newCharacter);
  res.status(201).json(newCharacter);
});

router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const character = characters.find(c => c.id === id);
  if (!character) {
    return res.status(404).json({ message: 'Personnage non trouvé' });
  }
  character.name = req.body.name;
  character.level = req.body.level;
  res.json(character);
});

router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  characters = characters.filter(c => c.id !== id);
  res.json({ message: 'Personnage supprimé' });
});

module.exports = router;