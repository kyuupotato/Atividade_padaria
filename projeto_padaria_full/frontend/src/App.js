import React from 'react';
import Produtos from './pages/Produtos';
import Clientes from './pages/Clientes';
import Vendas from './pages/Vendas';

export default function App() {
  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Padaria - Sistema</h1>
      <div style={{ display: 'flex', gap: 20 }}>
        <div style={{ flex: 1 }}>
          <h2>Produtos</h2>
          <Produtos />
        </div>
        <div style={{ flex: 1 }}>
          <h2>Clientes</h2>
          <Clientes />
        </div>
        <div style={{ flex: 1 }}>
          <h2>Vendas</h2>
          <Vendas />
        </div>
      </div>
    </div>
  );
}
