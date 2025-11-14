const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const sequelize = require('./config/database');

// models (to initialize associations)
const Cliente = require('./models/Cliente');
const Funcionario = require('./models/Funcionario');
const TipoProduto = require('./models/TipoProduto');
const Produto = require('./models/Produto');
const Venda = require('./models/Venda');
const ItemVenda = require('./models/ItemVenda');

// routes
const clienteRoutes = require('./routes/clienteRoutes');
const produtoRoutes = require('./routes/produtoRoutes');
const vendaRoutes = require('./routes/vendaRoutes');
const funcionarioRoutes = require('./routes/funcionarioRoutes');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/clientes', clienteRoutes);
app.use('/produtos', produtoRoutes);
app.use('/vendas', vendaRoutes);
app.use('/funcionarios', funcionarioRoutes);

// sync db and start
const PORT = process.env.PORT || 3001;
sequelize.sync({ alter: true }).then(() => {
  console.log('Banco sincronizado');
  app.listen(PORT, () => console.log('Servidor rodando na porta', PORT));
}).catch(err => {
  console.error('Erro ao conectar com o banco:', err);
});
