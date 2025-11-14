const express = require('express');
const router = express.Router();
const Produto = require('../models/Produto');
const TipoProduto = require('../models/TipoProduto');

router.post('/', async (req, res) => {
  try {
    const { nome, tipoId, unidade_medida, preco } = req.body;
    const produto = await Produto.create({ nome, tipoId, unidade_medida, preco });
    res.json(produto);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const produtos = await Produto.findAll({ include: 'tipo' });
    res.json(produtos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
