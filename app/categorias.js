// Categoria deduzida do título; a primeira regra que casar vale.
const regras = [
  ['salgados', /^(empad|pizza|pastel(?! doce)|massa |salgad|coxinha|risol|croquete|torta (salgada|de sobras)|panqueca|lasanha|mocot|polenta|salpic|molho|bauru|cachorro|esfirra|ricota|requeij|catchup|pão de queijo|pãozinho de queijo|bolinho de (queijo|polenta)|argolas)/],
  ['bolos', /^(bolo|cuca|nega|nego|broa|broinha|rocambole|muffins|pão de ló|cobertura|glacê)/],
  ['paes', /^(pão|pãezinhos|rosca|rosquinha|biscoito|bolacha|cueca|cavaco|cavaquinho|bolinho|panetone|colomba|brevidade|birorô|palitinhos|sonho)/],
  ['outros', /^(sabão|suco|refri|cappuccino|goma$)/],
];

export const categorias = [
  ['todas', 'Todas'],
  ['bolos', 'Bolos e cucas'],
  ['paes', 'Pães e biscoitos'],
  ['doces', 'Doces'],
  ['salgados', 'Salgados'],
  ['outros', 'Outros'],
];

export const categoriaDe = (titulo) => regras.find(([, re]) => re.test(titulo.toLowerCase()))?.[0] ?? 'doces';
