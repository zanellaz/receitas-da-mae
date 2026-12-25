import { r, d } from './util.mjs';
export const paginasLidas = [112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123];
const caseiro = ['1 ovo, 4 c/s cheia açúcar|1 c/s margarina, 4 c/s azeite|½ colher chá sal, 1 x grande|leite morno, farinha'];
const pudim = ['4 ovos|500 ml leite|7 colheres açúcar|1 pão d\'agua.', '(Bater no liq.)|- Banho maria.'];
const salgada = ['5 ovos|1 e ½ x. óleo|1 e ½ x. leite|3 xícaras de farinha|1 c/s fermento|1 caldo de galinha', '- Recheio à gosto.'];
export default [
  r('Sabão (Mãe)', [[112, 90, 885]], '3 K gordura|2 litros alcool|1 litro água|500g soda. (desmachar na água)', '- Colocar a gordura morna depois o alcool, água com a soda desmanchada, mecher até sair bastante fumaça e fazer fio.'),
  r('Polenta temperada', [[112, 880, 1300]], 'Cebola, alho (fritar tudo)|1 caldo de galinha|2 copos de água|3 colheres farinha milho.'),
  r('Suco - emagrecedor', [[113, 130, 780]], '6 grãos - uva rubi|2 folhas média - couve (1)|1 ramo c/ talo - agrião|4 folhas espinafre|1 punhado - alfafa|1 copo - água|1 c/ sopa - linhaça dourada do Canadá ou linhaça normal.'),
  r('Sabão limão', [[113, 790, 1320]], '1 litro limão|3 óleo|500g soda', 'mexher +- 30 minº até esfriar'),
  r('Refri limão', [[114, 70, 565]], '2K açucar ou + se preferir|3 copos limão|20 litros água', '48 horas dentro balde colocar nas garrafas|1 semana tem gás|Dura 3 anos'),
  r('Pão Caseiro', [d(115, 0, 190, 1100, 640)], ...caseiro, '', 'Foto desfocada do mesmo papel da página 116.'),
  r('Pão Caseiro', [d(116, 0, 230, 1100, 660)], ...caseiro),
  r('Panquecas', [[117, 85, 460]], '1 copo leite|1 copo trigo|2 ovos|1 pitada de sal', '- Bater no liquidificador'),
  r('Cuca de azeite', [[117, 465, 1060]], '3 ovos|3 xícaras de açúcar|2 xícaras de leite|3 xícaras de trigo|5 colheres de azeite|2 colheres de sopa de fermento|1 pitada de sal.', '- fazer uma farofa e colocar em cima.'),
  r('Bolo de fuba cremoso', [[118, 110, 680]], '3 ovos|2 xícaras de açúcar|2 xícaras de fúba|2 colheres de trigo|1 pacote de côco|1 colher de royal|1 litro de leite', '- Bater tudo no liquidificador.'),
  r('Bolo de coco c/ chocolate', [[118, 685, 1320]], '3 ovos (neve)|2 c/s margarina|1 pitada de sal|1 x. grande de açúcar|1 x. leite|1 pacote de côco|1 colher de fermento - farinha', '- tirar um pouco da massa colocar chocolate e fazer camadas.'),
  r('Pudim de pão', [[119, 130, 545]], ...pudim, 'Foto fraca da mesma folha da página 120.'),
  r('Torta salgada', [[119, 540, 1045]], ...salgada, 'Foto fraca da mesma folha da página 120.'),
  r('Pudim de pão', [[120, 130, 560]], ...pudim),
  r('Torta salgada', [[120, 555, 1060]], ...salgada),
  r('Creme Chocolate (D. Judit)', [[121, 110, 540]], '2 ovos inteiros|500 ml leite|1 e meia de colheres maizena (ñ muito cheia)|2 colheres chocolate|6 colheres açúcar'),
  r('Rapadura leite', [[121, 575, 1060]], '1 Kg açúcar|½ copo leite|1 saquinho de leite em pó|500g de amendoim torrado e triturado.', 'colocar na panela até levantar fervura|Colocar na forma untada'),
  r('Torta preguiçosa de Banana', [[122, 140, 925]], '5 colheres de azeite|1 xícara de trigo|1 xícara açúcar|1 c/s fermento.|(+- 3 bananas)', '- fazer uma farofa colocar a metade na forma colocar as bananas picadas e o resto da farofa|- Bater: 2 ovos inteiro 2 colheres leite 2 colheres açúcar colocar em cima, e canela moida.'),
  r('Pizza liquidificador', [[123, 120, 755]], '1 x/chá leite|1 ovo|1 c/chá sal|1 c/chá açúca|1 c/sopa margarina|1 e ½ x/chá trigo|1 c/ de sobremesa fermento', '- Bater tudo no liq. levar ao forno 20 m. desfriar e colocar molho e recheio.'),
  r('Bolo de limão', [[123, 765, 1465]], '3 ovos|1 yogurte natural|½ x. óleo|1 x. e meia de açúcar|1 c/s fermento|2 x e meia trigo|Suco de 1 limão|Raspa de um limão', '- Bater tudo no liq.|Cobertura: 1 leite cond. Suco de 2 limões, bater com garfo e colocar em cima.'),
];
