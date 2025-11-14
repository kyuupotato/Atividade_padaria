const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const TipoProduto = sequelize.define('TipoProduto', {
  nome: { type: DataTypes.STRING, allowNull: false }
});

module.exports = TipoProduto;
