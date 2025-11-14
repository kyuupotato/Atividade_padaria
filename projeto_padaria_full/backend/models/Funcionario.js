const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Funcionario = sequelize.define('Funcionario', {
  nome: { type: DataTypes.STRING, allowNull: false },
  cargo: DataTypes.STRING
});

module.exports = Funcionario;
