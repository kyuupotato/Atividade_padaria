const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Cliente = require('./Cliente');
const Funcionario = require('./Funcionario');

const Venda = sequelize.define('Venda', {
  data_hora: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  forma_pagamento: { type: DataTypes.ENUM('dinheiro','cartão','pix','fiado'), allowNull: false }
});

Venda.belongsTo(Cliente, { foreignKey: 'clienteId', as: 'cliente' });
Venda.belongsTo(Funcionario, { foreignKey: 'funcionarioId', as: 'funcionario' });

module.exports = Venda;
