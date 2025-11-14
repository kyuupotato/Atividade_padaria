const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const TipoProduto = require('./TipoProduto');

const Produto = sequelize.define('Produto', {
  nome: { type: DataTypes.STRING, allowNull: false },
  unidade_medida: DataTypes.STRING,
  preco: { type: DataTypes.DECIMAL(10,2), allowNull: false }
});

Produto.belongsTo(TipoProduto, { foreignKey: 'tipoId', as: 'tipo' });
TipoProduto.hasMany(Produto, { foreignKey: 'tipoId' });

module.exports = Produto;
