// Escreve por extenso as abreviações (pedido da dona). Os arquivos em dados/ ficam como no caderno.
// Quantidade antes da unidade: "2", "½", "1½", "1 e ½", "1/2", "1 e meia", "meia".
const QTD = String.raw`((?:\d+\s*e\s*(?:½|meia|1\/2)|\d+\/½|\d+\/\d+|\d+(?:,\d+)?(?:\s?[½¼¾])?|[½¼¾⅓]|\b[Mm]eia\b))`;
const plural = (q) => !/\//.test(q) && parseFloat(q) >= 2;
const fim = String.raw`(?![\p{L}])`;

// [abreviação, singular, plural]; a ordem importa (as mais longas primeiro).
const unidades = [
  [String.raw`c\s?\/\s?(?:de )?sobremesa`, 'colher de sobremesa', 'colheres de sobremesa'],
  [String.raw`c\s?\/\s?(?:de )?caf[ée]`, 'colher de café', 'colheres de café'],
  [String.raw`c\s?\/\s?ch[áa]`, 'colher de chá', 'colheres de chá'],
  [String.raw`c\s?\/\s?(?:sopa|s)(?:\.(?=\s\p{Ll}))?`, 'colher de sopa', 'colheres de sopa'],
  [String.raw`c\s?\/(?=\s(?:margarina|a[çc][úu]car))`, 'colher', 'colheres'],
  [String.raw`x\s?\/\s?ch[áa]`, 'xícara de chá', 'xícaras de chá'],
  [String.raw`x\s?\/(?:c${fim}|(?=grande))?`, 'xícara', 'xícaras'],
  [String.raw`(?:x[ií]c\.?|x\.|x)`, 'xícara', 'xícaras'],
  [String.raw`c\.?(?!\/)`, 'colher', 'colheres'],
  [String.raw`tab\.`, 'tablete', 'tabletes'],
  [String.raw`pit\.`, 'pitada', 'pitadas'],
  [String.raw`l\.(?= creme)`, 'lata', 'latas'],
  [String.raw`(?:hs|h)`, 'hora', 'horas'],
  [String.raw`(?:mins?\.|mins?|minº|mi|m\.|m)`, 'minuto', 'minutos'],
].map(([a, um, varios]) => [new RegExp(`${QTD}(\\s?)(?:${a})${fim}`, 'gu'), um, varios]);

const palavras = [
  [String.raw`M\.F\.`, 'Modo de fazer:'],
  [String.raw`(?:f\.|far\.)(?: de)?`, 'farinha de'],
  [String.raw`marg\.`, 'margarina'],
  [String.raw`cond(?:ens)?(?![\p{L}])\.?`, 'condensado'],
  [String.raw`choc\.`, 'chocolate'],
  [String.raw`(?:liquid\.|liq\.)`, 'liquidificador'],
  [String.raw`pacot\.`, 'pacote'],
  [String.raw`ing\.`, 'ingredientes'],
  [String.raw`D\.(?= J)`, 'Dona'],
  [String.raw`p\/`, 'para'],
  [String.raw`p\.(?= pincelar)`, 'para'],
  [String.raw`s\/`, 'sem'],
  [String.raw`c\/`, 'com'],
  [String.raw`ñ`, 'não'],
  [String.raw`qdo`, 'quando'],
  [String.raw`tbém`, 'também'],
  [String.raw`Obs[.\-]`, 'Observação:'],
].map(([a, por]) => [new RegExp(`(?<![\\p{L}])${a}`, 'gu'), por]);

export function porExtenso(texto) {
  let t = texto;
  // "½ c leite" pode ser colher ou copo: fica como está.
  t = t.replace(/½ c leite/g, '½ \u0001 leite');
  for (const [re, um, varios] of unidades) t = t.replace(re, (_, q) => `${q} ${plural(q) ? varios : um}`);
  for (const [re, por] of palavras) t = t.replace(re, (m, i, s) => por + (/\p{L}/u.test(s[i + m.length] ?? '') ? ' ' : ''));
  return t
    .replace(/(\d)\s?(?:grs?)(?![\p{L}])/gu, '$1g')
    .replace(/([\d½¼¾])\s?K(?![\p{L}])/gu, '$1 Kg')
    .replace(/(?:\+\s?-|±)(\)?)\s?/g, (_, p) => (p ? 'mais ou menos) ' : 'mais ou menos '))
    .replace(/(xícaras?|colher(?:es)?)\/?\s?(?=ch[áa](?![\p{L}]))/gu, '$1 de ')
    .replace(/(xícaras?)\/(?=grande)/g, '$1 ')
    .replace(/(mais ou menos\)) $/, '$1')
    .replace(/\u0001/g, 'c');
}
