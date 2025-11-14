# Projeto Padaria (Backend + Frontend)

## Backend
- Pasta: backend
- Instalar dependências: `npm install`
- Configurar conexão com MySQL via variáveis de ambiente:
  - DB_NAME, DB_USER, DB_PASS, DB_HOST
- Rodar: `npm start` (servidor na porta 3001 por padrão)
- Endpoints principais:
  - POST /clientes
  - GET /clientes
  - POST /produtos
  - GET /produtos
  - POST /funcionarios
  - GET /funcionarios
  - POST /vendas/registrar

## Frontend
- Pasta: frontend
- Instalar dependências: `npm install`
- Rodar: `npm start` (porta 3000)
- Ajustar baseURL em frontend/src/services/api.js se necessário

## Observações
- O Sequelize fará sync({ alter: true }) ao iniciar; para produção use migrações.
- Arquivo SQL com as instruções está em backend/create_tables.sql
