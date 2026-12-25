// Linhas separadas por "|".
const linhas = (t) => (t ? t.split('|') : []);
export const r = (titulo, recortes, ingredientes, preparo = '', notas = '') => ({
  titulo, recortes, ingredientes: linhas(ingredientes), preparo: linhas(preparo), notas: linhas(notas),
});
// Recorte em página deitada (folha dupla), coordenadas na prévia de 1100 px de largura.
export const d = (n, x0, y0, x1, y1) => [n, x0, y0, x1, y1].map((v, i) => (i ? Math.round(v * 2339 / 1100) : v));
