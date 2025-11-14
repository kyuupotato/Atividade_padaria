import React, { useState, useEffect } from 'react';
import api from '../services/api';

export default function Clientes() {
  const [nome, setNome] = useState('');
  const [limite, setLimite] = useState('');
  const [clientes, setClientes] = useState([]);

  useEffect(() => { fetchClientes(); }, []);

  async function fetchClientes() {
    const res = await api.get('/clientes');
    setClientes(res.data || []);
  }

  async function salvar() {
    await api.post('/clientes', { nome, limite_fiado: limite });
    setNome(''); setLimite('');
    fetchClientes();
  }

  return (
    <div>
      <input placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} />
      <input placeholder="Limite fiado" value={limite} onChange={e => setLimite(e.target.value)} />
      <button onClick={salvar}>Salvar</button>
      <ul>
        {clientes.map(c => <li key={c.id}>{c.nome} - limite R$ {c.limite_fiado}</li>)}
      </ul>
    </div>
  );
}
