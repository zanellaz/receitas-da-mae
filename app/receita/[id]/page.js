import Voltar from './voltar';
import Foto from './foto';
import { categorias, categoriaDe } from '../../categorias';
import receitas from '../../../public/receitas/index.json';

export const dynamicParams = false;
export const generateStaticParams = () => receitas.map(({ id }) => ({ id }));

const achar = async (params) => {
  const { id } = await params;
  return receitas.find((r) => r.id === id);
};
export async function generateMetadata({ params }) {
  return { title: (await achar(params)).titulo };
}

export default async function Receita({ params }) {
  const r = await achar(params);
  // Linhas terminadas em ":" são subtítulos (Massa:, Recheio:).
  const item = (l, i) => l.endsWith(':')
    ? <li key={i} className="parte">{l.slice(0, -1)}</li>
    : <li key={i}>{l.replace(/^[-*]\s*/, '')}</li>;
  return (
    <article>
      <Voltar />
      <header className="cabecalho">
        <h1>{r.titulo}</h1>
        <span className="etiqueta">{categorias.find(([id]) => id === categoriaDe(r.titulo))[1]}</span>
      </header>
      <div className="colunas">
        {r.ingredientes.length > 0 && (
          <section className="ingredientes">
            <h2>Ingredientes</h2>
            <ul>{r.ingredientes.map(item)}</ul>
          </section>
        )}
        {r.preparo.length > 0 && (
          <section>
            <h2>Modo de preparo</h2>
            <ol className="passos">{r.preparo.map(item)}</ol>
          </section>
        )}
      </div>
      {r.notas.length > 0 && (
        <aside className="notas">{r.notas.map((l, i) => <p key={i}>{l}</p>)}</aside>
      )}
      <Foto key={r.id} src={r.imagem} largura={r.largura} altura={r.altura} alt={`Página manuscrita: ${r.titulo}`} />
    </article>
  );
}
