-- Script de criação das tabelas (MySQL)
CREATE DATABASE IF NOT EXISTS padaria;
USE padaria;

CREATE TABLE IF NOT EXISTS tipo_produto (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS produto (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  tipoId INT NOT NULL,
  unidade_medida VARCHAR(20),
  preco DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (tipoId) REFERENCES tipo_produto(id)
);

CREATE TABLE IF NOT EXISTS cliente (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  endereco VARCHAR(150),
  telefone VARCHAR(20),
  status ENUM('bom','médio','ruim') DEFAULT 'bom',
  limite_fiado DECIMAL(10,2) DEFAULT 0
);

CREATE TABLE IF NOT EXISTS funcionario (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  cargo VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS venda (
  id INT AUTO_INCREMENT PRIMARY KEY,
  data_hora DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  clienteId INT NOT NULL,
  funcionarioId INT NOT NULL,
  forma_pagamento ENUM('dinheiro','cartão','pix','fiado') NOT NULL,
  FOREIGN KEY (clienteId) REFERENCES cliente(id),
  FOREIGN KEY (funcionarioId) REFERENCES funcionario(id)
);

CREATE TABLE IF NOT EXISTS item_venda (
  id INT AUTO_INCREMENT PRIMARY KEY,
  vendaId INT NOT NULL,
  produtoId INT NOT NULL,
  quantidade INT NOT NULL,
  preco_unit DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (vendaId) REFERENCES venda(id),
  FOREIGN KEY (produtoId) REFERENCES produto(id)
);
