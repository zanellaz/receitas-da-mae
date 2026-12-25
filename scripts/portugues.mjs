// Corrige erros de português no site (pedido da dona). Os arquivos em dados/ ficam como no caderno.
const L = String.raw`(?<![\p{L}])`, R = String.raw`(?![\p{L}])`;

// Trechos corrigidos inteiros (concordância, crase, palavras juntas).
const frases = `
TOALHA FEOPUDA>Toalha felpuda
COBERTURA>Cobertura
menos a ameixas fazer bolinhas e colocar dentro da ameixa.>menos as ameixas), fazer bolinhas e colocar dentro da ameixa.
o resto das ingredientes>o resto dos ingredientes
todos os ingrediente>todos os ingredientes
colocar por cima dos suspiro>colocar por cima dos suspiros
sobre as uvas>sobre as uvas
separada as clara>claras separadas
3 ou 4 gotas>3 ou 4 gotas
2 ou 3 fruto de>2 ou 3 frutos de
1 ou duas linguiça frita (Reserve)>1 ou 2 linguiças fritas (reserve)
2 ovos cozido picado>2 ovos cozidos picados
2 ovos inteiro>2 ovos inteiros
ovo inteiro ligeiramente>ovo ligeiramente
10 bombons picado>10 bombons picados
2 folhas média>2 folhas médias
batatas ainda quente>batatas ainda quentes
em 2 forma e>em 2 formas e
no saco plasticos>em sacos plásticos
por sobre as>pôr sobre as
mais1>mais 1
cucas pequena>cucas pequenas
chuchus cozido>chuchus cozidos
sopa cheia de>sopa cheias de
sopa bem cheia de>sopa bem cheias de
creme leite>creme de leite
café sal>café de sal
gotas essencia>gotas de essencia
gotas essência>gotas de essência
gotas baunilha>gotas de baunilha
vinagre maçã>vinagre de maçã
azeite Oliva>azeite de oliva
azeite oliva>azeite de oliva
Pão-de-lo>Pão de ló
pitada raspa>pitada de raspa
colocar assar>colocar para assar
elevar ao forno>levar ao forno
a geladeira>à geladeira
colocar gelar>colocar para gelar
por gelar>pôr para gelar
por para congelar>pôr para congelar
por caramelizar>para caramelizar
dentro balde>dentro do balde
à gosto>a gosto
de cha de>de chá de
em cima>em cima
emcima>em cima
encima>em cima
na baixar>não baixar
chantili e fios de ovos>chantili e fios de ovos
1 semana tem gás>Em 1 semana tem gás
Vai virar Sabão rapido>Vai virar sabão rápido
ou +>ou mais
+ se preferir>mais se preferir
`.trim().split('\n').map((l) => l.split('>'));

const palavras = `
abacaxi acrecentar:acrescentar acrecentando:acrescentando acrecente:acrescente acucar:açúcar açucar:açúcar açucar:açúcar açúca:açúcar
agoa:água agua:água alcool:álcool amasadas:amassadas amôniaco:amoníaco amoniaco:amoníaco amendoa:amêndoa
até:até ate:até bém:bem bicabonato:bicarbonato biologico:biológico café:café cébola:cebola cerejas
cochinha:coxinha côco:coco crecer:crescer creber:crescer curuja:coruja depois desimpedrar:desempedrar desmachar:desmanchar
dixar:deixar duzia:dúzia engrosar:engrossar enpanar:empanar enrrolar:enrolar escencia:essência essencia:essência exencia:essência
feramento:fermento fôrma:forma frizer:freezer fúba:fubá fuba:fubá girasol:girassol glage:glacê glas:glacê glase:glacê
glucose:glicose glutem:glúten gluten:glúten glutén:glúten lazanha:lasanha mácia:macia maisena:maisena maizena:maisena
maquina:máquina marmore:mármore maça:maçã mechendo:mexendo mecher:mexer mexher:mexer média:média media:média moida:moída moido:moído
monosodio:monossódico muida:moída mussi:musse nescal:Nescau pascoal:Pascoal penera:peneira pessego:pêssego plasticos:plásticos
puchando:puxando puchar:puxar quizer:quiser rapido:rápido rapidos:rápidos risólis:risoles risolis:risoles salmora:salmoura
semente sirlange:Sirlange ultimo:último umidecer:umedecer vajem:vagem xicara:xícara xicaras:xícaras yogurte:iogurte
ervadoce:erva-doce quimico:químico nona cacarola:caçarola oleo:óleo tijela:tigela brigadeirão birorô
`.split(/\s+/).filter((p) => p.includes(':')).map((p) => p.split(':'));

const maiuscula = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// Depois de medida vem "de": "2 xícaras trigo" -> "2 xícaras de trigo".
const ingredientes = 'trigo|farinha|açúcar|leite|água|azeite|óleo|manteiga|margarina|banha|gordura|fermento|sal(?! a )|maisena|chocolate|nescau|Nescau|coco|fubá|polvilho|amido|amendoim|milho|arroz|queijo|creme|suco|caldo|glicose|agar|essência|royal|pó|erva|canela|cravo|nós|chia|linhaça|linhaça|gergelim|emustab|liga|baunilha|goma|polenta|nata|vinagre|achocolatado|rum|cachaça|extrato|sabor|frutas|uvas|mel|gelatina|abacaxi|soda|sabão|limão|goiabada|nozes|polentina|maionese|iogurte|bicarbonato|café|sal-amoníaco|álcool|clara|batata|aipim|semente|Quinoa|queijo';
const medida = String.raw`(?:colher(?:es)?(?: (?:rasas?|cheias?))?(?: de (?:sopa|chá|café|sobremesa))?(?: (?:rasas?|cheias?|bem cheias?))?|colherinhas?(?: de café)?|xícaras?(?: grande| pequena)?(?: de chá)?|xícaras? chá|copos?|latas?|litros?|pitad(?:inh)?as?|pacotes?|vidros?|pratos?|tabletes?|saquinhos?|envelope|garrafa|punhado|metade|\d ?(?:g|Kg|ml))`;
const semDe = new RegExp(`(${medida}) (?=(?:${ingredientes})${R})`, 'gu');

const compostos = [
  [/(colher(?:es)?) (sopa|chá|sobremesa)(?![\p{L}])/gu, '$1 de $2'],
  [/(colher(?:es)?) café(?= de sal)/gu, '$1 de café'],
  [/(xícaras?) chá(?![\p{L}])/gu, '$1 de chá'],
  [/(farinha) (milho|arroz|linhaça|trigo|rosca)(?![\p{L}])/giu, '$1 de $2'],
  [/(amido) milho/gu, '$1 de milho'],
  [/(leite) coco/gu, '$1 de coco'],
  [/(leite|sabão|fermento) pó(?![\p{L}])/giu, '$1 em pó'],
  [/(suco) (limão|laranja|maracujá)/giu, '$1 de $2'],
  [/(caldo) (galinha|limão|laranja)/giu, '$1 de $2'],
  [/(extrato) tomate/gu, '$1 de tomate'],
  [/(fermento) (pão|bolo)(?![\p{L}])/gu, '$1 de $2'],
  [/(clara|claras) neve/gu, '$1 em neve'],
  [/(raspa|raspas) (de )?casca laranja/giu, '$1 de casca de laranja'],
  [/(raspa|raspas) laranja/giu, '$1 de laranja'],
];

// Plural quando a quantidade é 2 ou mais.
const plurais = { colher: 'colheres', colherinha: 'colherinhas', copo: 'copos', lata: 'latas', xícara: 'xícaras', pacote: 'pacotes',
  peito: 'peitos', cebola: 'cebolas', chuchu: 'chuchus', manga: 'mangas', caixa: 'caixas', cuca: 'cucas', bauru: 'baurus',
  litro: 'litros', vidro: 'vidros', gema: 'gemas', clara: 'claras' };
const plural = new RegExp(String.raw`(?<![\p{L}\/,\d])((?:[2-9]|[1-9]\d+)(?:½| e ½| e meia)?|[2-9] a \d) (${Object.keys(plurais).join('|')})${R}`, 'gu');

export function corrigir(texto) {
  let t = texto;
  for (const [de, para] of frases) t = t.replace(new RegExp(`${L}${de.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}${/\p{L}$/u.test(de) ? R : ''}`, 'gu'), () => para);
  for (const [de, para] of palavras) {
    t = t.replace(new RegExp(L + de + R, 'giu'), (m) => (m[0] !== m[0].toLowerCase() ? maiuscula(para) : para));
  }
  t = t.replace(plural, (_, q, p) => `${q} ${plurais[p]}`);
  for (const [re, para] of compostos) t = t.replace(re, para);
  t = t.replace(semDe, '$1 de ')
    // "por" como verbo leva acento.
    .replace(/(?<![\p{L}])([Pp])or(?= (?:o |a |os |as |um |uma |em |no |na |coco|sal|farofa|pedaços))(?<!polvilhar por)/gu, '$1ôr')
    .replace(/\((vera|titi|cleusa|mãe\))/g, (m, n) => `(${maiuscula(n)}`)
    .replace(/\(Mãe\)/g, '(mãe)');
  return /^\p{Ll}/u.test(t) ? maiuscula(t) : t;
}
