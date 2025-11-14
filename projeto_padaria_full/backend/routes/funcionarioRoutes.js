const express = require('express');
const router = express.Router();
const Funcionario = require('../models/Funcionario');

router.post('/', async (req, res) => {
  try {
    const f = await Funcionario.create(req.body);
    res.json(f);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const list = await Funcionario.findAll();
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
