'use client';
import Link from 'next/link';
import { useState } from 'react';
import { categorias } from './categorias';
import { memoria } from './memoria';

const simples = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const nome = (r) => r.titulo.replace(/^[^\p{L}]+/u, '');

export default function Busca({ receitas }) {
  const [termo, setTermo] = useState(memoria.termo);
  const [categoria, setCategoria] = useState(memoria.categoria);
  const mudar = (t, c) => {
    setTermo(t);
    setCategoria(c);
    Object.assign(memoria, { termo: t, categoria: c });
  };

  const palavras = simples(termo).split(/\s+/).filter(Boolean);
  const grupos = new Map();
  let total = 0;
  for (const r of [...receitas].sort((a, b) => nome(a).localeCompare(nome(b), 'pt', { numeric: true }))) {
    if (categoria !== 'todas' && r.categoria !== categoria) continue;
    const texto = simples([r.titulo, ...r.ingredientes].join(' '));
    if (!palavras.every((p) => texto.includes(p))) continue;
    const letra = simples(nome(r))[0].toUpperCase();
    grupos.set(letra, [...(grupos.get(letra) ?? []), r]);
    total++;
  }

  return (
    <>
      <input className="busca" type="search" value={termo} onChange={(e) => mudar(e.target.value, categoria)} enterKeyHint="search"
        onKeyDown={(e) => e.key === 'Enter' && e.target.blur()}
        placeholder="Nome ou ingrediente…" aria-label="Buscar por nome ou ingrediente" />
      <div className="filtros" role="group" aria-label="Categorias">
        {categorias.map(([id, rotulo]) => (
          <button key={id} type="button" aria-pressed={categoria === id} onClick={() => mudar(termo, id)}>{rotulo}</button>
        ))}
      </div>
      <div className="indice">
        <p className="contagem" aria-live="polite">{total} {total === 1 ? 'receita' : 'receitas'}</p>
        {[...grupos].map(([letra, lista]) => (
          <section key={letra} className="grupo">
            <h2>{letra}</h2>
            <ul className="lista">
              {lista.map((r) => (
                <li key={r.id}><Link href={`/receita/${r.id}`} onClick={() => { memoria.daLista = true; }}>{r.titulo}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {total === 0 && (
        <div className="vazio">
          <p>Nenhuma receita encontrada.</p>
          <button type="button" className="botao" onClick={() => mudar('', 'todas')}>Limpar busca</button>
        </div>
      )}
    </>
  );
}
