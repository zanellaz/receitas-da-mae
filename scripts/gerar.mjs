// Gera public/receitas/ (uma pasta por receita + index.json) a partir de dados/ e receitas.pdf.
// Com --so-texto, só reescreve textos e índice (usado pelo editor local).
import fs from 'node:fs';
import * as mupdf from 'mupdf';
import sharp from 'sharp';
import { porExtenso } from './abreviacoes.mjs';
import { corrigir } from './portugues.mjs';

const soTexto = process.argv.includes('--so-texto');
const lotes = await Promise.all(
  fs.readdirSync('dados').filter((f) => f.startsWith('paginas-')).sort().map((f) => import(`../dados/${f}`)),
);
const receitas = lotes.flatMap((l) => l.default);
const paginasLidas = lotes.flatMap((l) => l.paginasLidas);
const correcoes = JSON.parse(fs.readFileSync('dados/correcoes.json', 'utf8'));
const anterior = soTexto ? JSON.parse(fs.readFileSync('public/receitas/index.json', 'utf8')) : [];
const pdf = soTexto ? null : mupdf.Document.openDocument(fs.readFileSync('receitas.pdf'), 'application/pdf');

// Recorte: [página, esquerda, topo, direita, base] a 200 dpi, ou [página, topo, base] na prévia de 1100 px.
const caixa = (c) => {
  if (c.length === 5) return c;
  const k = 1653 / 1100;
  // Largura inteira da folha, para não cortar texto nas margens.
  return [c[0], 0, Math.round(c[1] * k), 1653, Math.min(2339, Math.round(c[2] * k))];
};

const cache = new Map();
function pagina(n) {
  if (!cache.has(n)) {
    const escala = 200 / 72;
    const png = pdf.loadPage(n - 1).toPixmap(mupdf.Matrix.scale(escala, escala), mupdf.ColorSpace.DeviceRGB, false).asPNG();
    cache.clear();
    cache.set(n, Buffer.from(png));
  }
  return cache.get(n);
}

// A chave não depende do título, para a correção continuar valendo se o título mudar.
const chaveDe = (r) => `p${r.recortes[0][0]}-${r.recortes[0].at(-2 - (r.recortes[0].length === 5))}`;
const finais = receitas.map((r) => {
  const f = { ...r, chave: chaveDe(r), ...correcoes[chaveDe(r)] };
  const texto = (s) => corrigir(porExtenso(s));
  const extenso = (linhas) => linhas.map(texto);
  return { ...f, titulo: texto(f.titulo), ingredientes: extenso(f.ingredientes), preparo: extenso(f.preparo), notas: extenso(f.notas) };
});

const normal = (t) => t.toLowerCase().replace(/\s+/g, ' ').trim();
const total = {};
for (const r of finais) total[normal(r.titulo)] = (total[normal(r.titulo)] || 0) + 1;
const vistos = {};
const slugDe = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

if (!soTexto) fs.rmSync('public/receitas', { recursive: true, force: true });
const indice = [];
for (const [i, r] of finais.entries()) {
  const chaveTitulo = normal(r.titulo);
  const titulo = total[chaveTitulo] > 1 ? `${r.titulo} (${(vistos[chaveTitulo] = (vistos[chaveTitulo] || 0) + 1)})` : r.titulo;
  // Editando, a pasta (e o endereço da página) não muda.
  const antes = anterior.find((a) => a.chave === r.chave);
  const id = antes?.id ?? `${String(i + 1).padStart(3, '0')}-${slugDe(titulo)}`;
  const pasta = `public/receitas/${id}`;
  fs.mkdirSync(pasta, { recursive: true });

  let { largura, altura } = antes ?? {};
  if (!soTexto) {
    const partes = [];
    for (const [n, x0, y0, x1, y1] of r.recortes.map(caixa)) {
      // r.giro: graus (sentido horário) para endireitar uma página fotografada de lado.
      let buf = await sharp(pagina(n)).extract({ left: x0, top: y0, width: x1 - x0, height: y1 - y0 }).png().toBuffer();
      if (r.giro) buf = await sharp(buf).rotate(r.giro).png().toBuffer();
      const [w, h] = r.giro % 180 ? [y1 - y0, x1 - x0] : [x1 - x0, y1 - y0];
      partes.push({ buf, largura: w, altura: h });
    }
    largura = Math.max(...partes.map((p) => p.largura));
    altura = partes.reduce((s, p) => s + p.altura, 0);
    let topo = 0;
    const camadas = partes.map((p) => {
      const c = { input: p.buf, left: 0, top: topo };
      topo += p.altura;
      return c;
    });
    await sharp({ create: { width: largura, height: altura, channels: 3, background: '#fff' } })
      .composite(camadas)
      .jpeg({ quality: 75, mozjpeg: true })
      .toFile(`${pasta}/imagem.jpg`);
  }

  const paginas = [...new Set(r.recortes.map((c) => c[0]))];
  const lista = (nome, linhas) => (linhas.length ? `\n${nome}:\n${linhas.join('\n')}\n` : '');
  fs.writeFileSync(
    `${pasta}/receita.txt`,
    `${titulo}\nPágina(s): ${paginas.join(', ')}\n` +
      lista('Ingredientes', r.ingredientes) + lista('Modo de preparo', r.preparo) + lista('Notas', r.notas),
  );
  indice.push({
    id, chave: r.chave, titulo, tituloBase: r.titulo, paginas, largura, altura,
    pasta: `receitas/${id}`, imagem: `/receitas/${id}/imagem.jpg`,
    ingredientes: r.ingredientes, preparo: r.preparo, notas: r.notas,
  });
}
if (new Set(indice.map((r) => r.chave)).size !== indice.length) throw new Error('chave repetida');
fs.writeFileSync('public/receitas/index.json', JSON.stringify(indice, null, 2));
console.log(`${indice.length} receitas, ${new Set(paginasLidas).size} páginas transcritas`);
