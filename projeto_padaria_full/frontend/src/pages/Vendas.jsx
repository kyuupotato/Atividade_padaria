import React, { useState, useEffect } from 'react';
import api from '../services/api';

export default function Vendas() {
  const [clienteId, setClienteId] = useState('');
  const [funcionarioId, setFuncionarioId] = useState('');
  const [itens, setItens] = useState([{ produtoId: '', quantidade: 1, preco_unit: 0 }]);
  const [mensagem, setMensagem] = useState('');

  async function registrar() {
    try {
      const res = await api.post('/vendas/registrar', { clienteId, funcionarioId, forma_pagamento: 'fiado', itens });
      setMensagem('Venda registrada. id: ' + res.data.vendaId);
    } catch (err) {
      setMensagem('Erro: ' + (err.response?.data?.error || err.message));
    }
  }

  function atualizarItem(idx, field, value) {
    const copy = [...itens];
    copy[idx][field] = value;
    setItens(copy);
  }

  function addItem() {
    setItens([...itens, { produtoId: '', quantidade: 1, preco_unit: 0 }]);
  }

  return (
    <div>
      <input placeholder="ClienteId" value={clienteId} onChange={e => setClienteId(e.target.value)} />
      <input placeholder="FuncionarioId" value={funcionarioId} onChange={e => setFuncionarioId(e.target.value)} />
      <div>
        {itens.map((it, i) => (
          <div key={i}>
            <input placeholder="ProdutoId" value={it.produtoId} onChange={e => atualizarItem(i, 'produtoId', e.target.value)} />
            <input placeholder="Quantidade" value={it.quantidade} onChange={e => atualizarItem(i, 'quantidade', e.target.value)} />
            <input placeholder="Preço unit" value={it.preco_unit} onChange={e => atualizarItem(i, 'preco_unit', e.target.value)} />
          </div>
        ))}
      </div>
      <button onClick={addItem}>Adicionar Item</button>
      <button onClick={registrar}>Registrar Venda (fiado)</button>
      <div>{mensagem}</div>
    </div>
  );
}
