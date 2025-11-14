import React, { useState, useEffect } from 'react';
import api from '../services/api';

export default function Produtos() {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [produtos, setProdutos] = useState([]);

  useEffect(() => { fetchProdutos(); }, []);

  async function fetchProdutos() {
    const res = await api.get('/produtos');
    setProdutos(res.data || []);
  }

  async function salvar() {
    await api.post('/produtos', { nome, preco, tipoId: 1, unidade_medida: 'un' });
    setNome(''); setPreco('');
    fetchProdutos();
  }

  return (
    <div>
      <input placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} />
      <input placeholder="Preço" value={preco} onChange={e => setPreco(e.target.value)} />
      <button onClick={salvar}>Salvar</button>
      <ul>
        {produtos.map(p => <li key={p.id}>{p.nome} - R$ {p.preco}</li>)}
      </ul>
    </div>
  );
}
