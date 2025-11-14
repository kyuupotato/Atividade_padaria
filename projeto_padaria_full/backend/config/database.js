const { Sequelize } = require('sequelize');

// Ajuste as credenciais conforme seu ambiente local
const sequelize = new Sequelize(process.env.DB_NAME || 'padaria', process.env.DB_USER || 'root', process.env.DB_PASS || '', {
  host: process.env.DB_HOST || '127.0.0.1',
  dialect: 'mysql',
  logging: false
});

module.exports = sequelize;
