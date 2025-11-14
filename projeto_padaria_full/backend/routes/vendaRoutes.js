const express = require('express');
const router = express.Router();
const Venda = require('../models/Venda');
const ItemVenda = require('../models/ItemVenda');
const Cliente = require('../models/Cliente');
const Produto = require('../models/Produto');

// registrar venda com itens e checagem de limite fiado
router.post('/registrar', async (req, res) => {
  try {
    const { clienteId, funcionarioId, forma_pagamento, itens } = req.body;

    if (!itens || !Array.isArray(itens) || itens.length === 0) {
      return res.status(400).json({ error: 'Itens da venda são necessários' });
    }

    // calcula total
    let total = 0;
    for (const it of itens) {
      total += Number(it.quantidade) * Number(it.preco_unit);
    }

    if (forma_pagamento === 'fiado') {
      const cliente = await Cliente.findByPk(clienteId);
      if (!cliente) return res.status(404).json({ error: 'Cliente não encontrado' });
      if (Number(total) > Number(cliente.limite_fiado)) {
        return res.status(400).json({ error: 'Limite de fiado excedido' });
      }
    }

    const venda = await Venda.create({ clienteId, funcionarioId, forma_pagamento });
    for (const it of itens) {
      await ItemVenda.create({
        vendaId: venda.id,
        produtoId: it.produtoId,
        quantidade: it.quantidade,
        preco_unit: it.preco_unit
      });
    }

    res.json({ message: 'Venda registrada', vendaId: venda.id, total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// obter vendas com itens
router.get('/', async (req, res) => {
  try {
    const vendas = await Venda.findAll();
    res.json(vendas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
