const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Venda = require('./Venda');
const Produto = require('./Produto');

const ItemVenda = sequelize.define('ItemVenda', {
  quantidade: { type: DataTypes.INTEGER, allowNull: false },
  preco_unit: { type: DataTypes.DECIMAL(10,2), allowNull: false }
});

ItemVenda.belongsTo(Venda, { foreignKey: 'vendaId', as: 'venda' });
ItemVenda.belongsTo(Produto, { foreignKey: 'produtoId', as: 'produto' });

Venda.hasMany(ItemVenda, { foreignKey: 'vendaId' });

module.exports = ItemVenda;
