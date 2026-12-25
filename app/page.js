import receitas from '../public/receitas/index.json';
import Busca from './busca';
import { categoriaDe } from './categorias';

export default function Inicio() {
  return (
    <>
      <header className="topo">
        <h1>Receitas da Moni</h1>
      </header>
      <Busca receitas={receitas.map(({ id, titulo, ingredientes }) => ({ id, titulo, ingredientes, categoria: categoriaDe(titulo) }))} />
    </>
  );
}
