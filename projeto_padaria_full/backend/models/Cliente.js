const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cliente = sequelize.define('Cliente', {
  nome: { type: DataTypes.STRING, allowNull: false },
  endereco: DataTypes.STRING,
  telefone: DataTypes.STRING,
  status: { type: DataTypes.ENUM('bom','médio','ruim'), defaultValue: 'bom' },
  limite_fiado: { type: DataTypes.DECIMAL(10,2), defaultValue: 0 }
});

module.exports = Cliente;
