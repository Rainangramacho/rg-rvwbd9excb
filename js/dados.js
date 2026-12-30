// Tudo o que se balanceia no jogo. Textos sempre em [português, inglês, espanhol].
// O mundo tem 1280 x 720. O tampo do balcão começa em y = 345, e dali para baixo é a sua bancada.
globalThis.LARGURA = 1280; globalThis.ALTURA = 720;

// onde fica o que existe em todos os lugares: [x, y, raio do toque, tamanho do pote se for diferente da escala do lugar]. Cada lugar completa com os ingredientes dele.
globalThis.LUGAR = { tabua: [432, 596, 88], prato: [655, 570, 100], copo: [556, 462, 46], cafe: [1190, 425, 72], lixo: [1232, 632, 58], estufa: [1222, 531, 50], sino: [752, 366, 40], cliente: [630, 215, 135] };
globalThis.BOCAS = [[890, 565, 78], [1062, 565, 78]];
globalThis.BOCAS3 = [[855, 565, 58, .72], [975, 565, 58, .72], [1095, 565, 58, .72]]; // com a terceira boca, no mesmo fogão: o último número é o tamanho das panelas

// Lugares, comprados com moedas. monta: como o prato é montado (sanduiche: pão embaixo e em cima; prato: cada coisa num canto; massa: a massa vem primeiro).
// nivel: quanto o lugar é mais difícil (mais clientes, pedidos exigentes mais cedo, fogo mais forte). escala: tamanho dos potes.
const F1 = 434, F2 = 590, MEIO = [652, 432, 44, .8]; // MEIO: o tempero, logo acima do prato
globalThis.CASAS = {
  praca: { custo: 0, nivel: 0, monta: 'sanduiche', bebida: 'cafe', escala: .84, nome: ['Lanchonete da Praça', 'Corner Diner', 'Lonchería de la Plaza'], desc: ['Sanduíches quentinhos para quem passa pela praça', 'Warm sandwiches for everyone passing by', 'Sándwiches calentitos para quien pasa por la plaza'],
    lugar: { pao: [98, 438, 66, .94], queijo: [222, F1, 56], alface: [336, F1, 56], picles: [448, F1, 54], tomate: [104, F2, 68, .95], cebola: [248, F2, 66, .95], carne: [796, 424, 42, .74], ovo: [880, 422, 42, .74], frango: [962, 424, 42, .74], maionese: [1038, 424, 38, .74], barbecue: [1108, 424, 38, .74] } },
  grelha: { custo: 500, nivel: 1, monta: 'prato', bebida: 'suco', escala: .84, nome: ['Grelha da Serra', 'Hillside Grill', 'Parrilla de la Sierra'], desc: ['Frango, bife e linguiça na chapa, com arroz, feijão e batata frita', 'Grilled chicken, steak and sausage with rice, beans and fries', 'Pollo, bistec y salchicha a la plancha, con arroz, frijoles y papas fritas'],
    lugar: { arroz: [92, F1, 56], feijao: [208, F1, 56], farofa: [324, F1, 56], alface: [440, F1, 56], tomate: [76, F2, 50, .74], batata: [178, F2, 50, .74], vinagrete: [280, F2, 50, .74], chimichurri: MEIO, frango: [800, 422, 49], bife: [898, 422, 49], linguica: [996, 422, 49], ovo: [1090, 420, 47] } },
  cantina: { custo: 1500, nivel: 2, monta: 'massa', bebida: 'limonada', escala: .84, nome: ['Cantina do Porto', 'Harbor Trattoria', 'Trattoria del Puerto'], desc: ['Massas fresquinhas, molhos, almôndegas e camarão perto do mar', 'Fresh pasta, sauces, meatballs and shrimp by the sea', 'Pastas frescas, salsas, albóndigas y camarones junto al mar'],
    lugar: { espaguete: [92, F1, 56], penne: [208, F1, 56], parmesao: [324, F1, 56], manjericao: [440, F1, 56], cogumelo: [76, F2, 50, .74], tiras: [178, F2, 50, .74], rucula: [280, F2, 50, .74], pimenta: MEIO, molho: [792, 424, 40, .7], branco: [872, 424, 40, .7], pesto: [952, 424, 40, .7], almondega: [1032, 424, 40, .7], camarao: [1112, 424, 40, .7] } },
  oriental: { custo: 3000, nivel: 3, monta: 'tigela', bebida: 'cha', escala: .7, nome: ['Casa do Bambu', 'Bamboo House', 'Casa del Bambú'], desc: ['Sushi enrolado na hora, lámen, yakisoba e guioza', 'Hand-rolled sushi, ramen, yakisoba and gyoza', 'Sushi enrollado al momento, ramen, yakisoba y gyozas'],
    lugar: { alga: [78, F1, 48], gohan: [174, F1, 48], cebolinha: [270, F1, 48], gergelim: [366, F1, 48], teriyaki: [462, F1, 46], pepino: [76, F2, 50], salmao: [178, F2, 50], acelga: [280, F2, 50], shoyu: MEIO, caldo: [792, 424, 40], soba: [872, 424, 40], frango: [952, 424, 40], camarao: [1032, 424, 40], gyoza: [1112, 424, 40] } },
  pizzaria: { custo: 5000, nivel: 4, monta: 'forno', bebida: 'soda', escala: .7, nome: ['Forno da Nonna', 'Nonna’s Oven', 'Horno de la Nonna'], desc: ['Pizzas e lasanha assadas no forno, e nhoque fresquinho', 'Oven-baked pizzas and lasagna, plus fresh gnocchi', 'Pizzas y lasaña al horno, y ñoquis frescos'],
    lugar: { disco: [78, F1, 48], folhas: [174, F1, 48], mussarela: [270, F1, 48], parmesao: [366, F1, 48], manjericao: [462, F1, 46], tomate: [72, F2, 48], calabresa: [170, F2, 48], cogumelo: [268, F2, 48], oregano: MEIO, molho: [792, 424, 40], branco: [872, 424, 40], nhoque: [952, 424, 40], moida: [1032, 424, 40], camarao: [1112, 424, 40], forno: [985, 694, 62] } },
  // mistura: usa as receitas que a pessoa já aprendeu em todos os outros lugares, trocando de bancada
  mundo: { custo: 8000, nivel: 5, mistura: true, monta: 'sanduiche', bebida: 'cafe', escala: 1, lugar: {}, nome: ['Cozinha do Mundo', 'World Kitchen', 'Cocina del Mundo'], desc: ['Os clientes pedem qualquer receita que você já aprendeu, e você troca de bancada', 'Customers order any recipe you’ve learned, and you switch counters', 'Los clientes piden cualquier receta que ya aprendiste, y tú cambias de barra'] },
};

// corta: passa pela tábua. frita: vai ao fogo, e com os dois juntos corta primeiro e frita depois. lados: quantas vezes frita antes de tirar.
// pontos: o cliente pode escolher o ponto [menos, mais]. massa: cozinha na água e é a base do prato. concha: servido com concha. fixo: ninguém pede sem.
const PASSADO = [['ao ponto', 'medium', 'al punto'], ['bem passado', 'well done', 'bien hecho']], COZIDA = [['al dente', 'al dente', 'al dente'], ['bem macio', 'extra soft', 'bien blando']];
// base: por onde o prato começa. so: só pode ser a base. assa: vai ao forno. unico: ninguém pede em dobro. extra: o cliente pode pedir a mais em outro prato. garrafa: vai virada em cima do prato.
globalThis.INGREDIENTES = {
  pao: { nome: ['Pão', 'Bun', 'Pan'] },
  queijo: { nome: ['Queijo', 'Cheese', 'Queso'] },
  alface: { nome: ['Alface', 'Lettuce', 'Lechuga'] },
  tomate: { corta: true, nome: ['Tomate', 'Tomato', 'Tomate'] },
  cebola: { corta: true, nome: ['Cebola', 'Onion', 'Cebolla'] },
  carne: { frita: true, lados: 2, pontos: [['ao ponto', 'medium', 'al punto'], ['bem passada', 'well done', 'bien hecha']], nome: ['Carne', 'Patty', 'Carne'] },
  ovo: { frita: true, lados: 1, nome: ['Ovo', 'Egg', 'Huevo'] },
  frango: { frita: true, lados: 2, nome: ['Frango', 'Chicken', 'Pollo'] },
  arroz: { nome: ['Arroz', 'Rice', 'Arroz'] },
  feijao: { concha: true, nome: ['Feijão', 'Beans', 'Frijoles'] },
  farofa: { nome: ['Farofa', 'Farofa', 'Farofa'] },
  batata: { corta: true, frita: true, lados: 1, nome: ['Batata frita', 'Fries', 'Papas fritas'] },
  bife: { frita: true, lados: 2, pontos: PASSADO, nome: ['Bife', 'Steak', 'Bistec'] },
  linguica: { frita: true, lados: 2, nome: ['Linguiça', 'Sausage', 'Salchicha'] },
  espaguete: { frita: true, massa: true, lados: 1, pontos: COZIDA, nome: ['Espaguete', 'Spaghetti', 'Espagueti'] },
  penne: { frita: true, massa: true, lados: 1, pontos: COZIDA, nome: ['Penne', 'Penne', 'Penne'] },
  molho: { concha: true, fixo: true, nome: ['Molho sugo', 'Red sauce', 'Salsa roja'] },
  branco: { concha: true, fixo: true, nome: ['Molho branco', 'White sauce', 'Salsa blanca'] },
  parmesao: { nome: ['Parmesão', 'Parmesan', 'Parmesano'] },
  manjericao: { nome: ['Manjericão', 'Basil', 'Albahaca'] },
  cogumelo: { corta: true, nome: ['Cogumelo', 'Mushrooms', 'Champiñones'] },
  tiras: { corta: true, frita: true, lados: 1, nome: ['Frango em tiras', 'Chicken strips', 'Tiras de pollo'] },
  almondega: { frita: true, lados: 2, nome: ['Almôndegas', 'Meatballs', 'Albóndigas'] },
  camarao: { frita: true, lados: 1, nome: ['Camarão', 'Shrimp', 'Camarones'] },
  alga: { base: true, nome: ['Alga', 'Seaweed', 'Alga'] },
  gohan: { base: true, nome: ['Arroz japonês', 'Sushi rice', 'Arroz japonés'] },
  cebolinha: { nome: ['Cebolinha', 'Scallions', 'Cebollín'] },
  gergelim: { nome: ['Gergelim', 'Sesame', 'Sésamo'] },
  teriyaki: { concha: true, fixo: true, nome: ['Molho teriyaki', 'Teriyaki sauce', 'Salsa teriyaki'] },
  pepino: { corta: true, nome: ['Pepino', 'Cucumber', 'Pepino'] },
  salmao: { corta: true, nome: ['Salmão', 'Salmon', 'Salmón'] },
  caldo: { concha: true, fixo: true, unico: true, nome: ['Caldo', 'Broth', 'Caldo'] },
  soba: { base: true, so: true, frita: true, massa: true, lados: 1, nome: ['Macarrão', 'Noodles', 'Fideos'] },
  gyoza: { base: true, so: true, frita: true, lados: 2, nome: ['Guioza', 'Gyoza', 'Gyoza'] },
  disco: { base: true, so: true, assa: true, nome: ['Massa de pizza', 'Pizza dough', 'Masa de pizza'] },
  folhas: { base: true, assa: true, nome: ['Massa de lasanha', 'Lasagna sheets', 'Láminas de lasaña'] },
  nhoque: { base: true, so: true, frita: true, massa: true, lados: 1, nome: ['Nhoque', 'Gnocchi', 'Ñoquis'] },
  mussarela: { fixo: true, nome: ['Mussarela', 'Mozzarella', 'Mozzarella'] },
  calabresa: { corta: true, nome: ['Calabresa', 'Pepperoni', 'Pepperoni'] },
  moida: { frita: true, lados: 1, nome: ['Carne moída', 'Ground beef', 'Carne molida'] },
  maionese: { extra: true, garrafa: true, nome: ['Maionese', 'Mayo', 'Mayonesa'] },
  barbecue: { extra: true, garrafa: true, nome: ['Molho barbecue', 'BBQ sauce', 'Salsa barbacoa'] },
  picles: { extra: true, nome: ['Picles', 'Pickles', 'Pepinillos'] },
  vinagrete: { extra: true, nome: ['Vinagrete', 'Tomato salsa', 'Pico de gallo'] },
  chimichurri: { extra: true, concha: true, nome: ['Chimichurri', 'Chimichurri', 'Chimichurri'] },
  pesto: { concha: true, fixo: true, nome: ['Molho pesto', 'Pesto', 'Pesto'] },
  rucula: { extra: true, nome: ['Rúcula', 'Arugula', 'Rúcula'] },
  pimenta: { extra: true, garrafa: true, nome: ['Pimenta calabresa', 'Chili flakes', 'Chile en hojuelas'] },
  acelga: { base: true, nome: ['Acelga', 'Napa cabbage', 'Col china'] },
  shoyu: { extra: true, garrafa: true, nome: ['Shoyu', 'Soy sauce', 'Salsa de soja'] },
  oregano: { extra: true, garrafa: true, nome: ['Orégano', 'Oregano', 'Orégano'] },
  cha: { bebida: true, pede: ['E um chá verde', 'And a green tea', 'Y un té verde'], nome: ['Chá', 'Tea', 'Té'] },
  soda: { bebida: true, pede: ['E uma soda italiana', 'And an Italian soda', 'Y una soda italiana'], nome: ['Soda', 'Soda', 'Soda'] },
  cafe: { bebida: true, pede: ['E um café', 'And a coffee', 'Y un café'], nome: ['Café', 'Coffee', 'Café'] },
  suco: { bebida: true, pede: ['E um suco de laranja', 'And an orange juice', 'Y un jugo de naranja'], nome: ['Suco', 'Juice', 'Jugo'] },
  limonada: { bebida: true, pede: ['E uma limonada', 'And a lemonade', 'Y una limonada'], nome: ['Limonada', 'Lemonade', 'Limonada'] },
};
// segundos de cada lado no fogo: antes de "ponto" está crua, e depois de "queima" passou da hora
globalThis.PONTO = {
  carne: { ponto: 5, passada: 10.5, queima: 17 }, ovo: { ponto: 5, passada: 13, queima: 19 }, frango: { ponto: 6.5, passada: 13, queima: 18 },
  bife: { ponto: 4.5, passada: 10, queima: 16 }, linguica: { ponto: 5.5, passada: 12, queima: 17 }, batata: { ponto: 7, passada: 13, queima: 18 },
  espaguete: { ponto: 7, passada: 12.5, queima: 19 }, penne: { ponto: 8, passada: 13.5, queima: 20 }, almondega: { ponto: 5, passada: 11, queima: 16 }, tiras: { ponto: 6, passada: 12, queima: 17 }, camarao: { ponto: 4, passada: 8, queima: 12 },
  soba: { ponto: 6, passada: 12, queima: 18 }, gyoza: { ponto: 5, passada: 11, queima: 16 }, nhoque: { ponto: 5, passada: 11, queima: 17 }, moida: { ponto: 6, passada: 12, queima: 18 }, forno: { ponto: 9, passada: 15, queima: 21 },
};

// fim: o último passo, 'rolo' (enrolar na esteira) ou 'assado' (levar ao forno). itens: de baixo para cima. dia: em que dia do lugar ela aparece para comprar.
globalThis.RECEITAS = {
  paoovo: { casa: 'praca', preco: 9, dia: 1, custo: 0, itens: ['pao', 'ovo', 'pao'], nome: ['Pão com ovo', 'Egg sandwich', 'Pan con huevo'] },
  burger: { casa: 'praca', preco: 13, dia: 1, custo: 0, itens: ['pao', 'carne', 'queijo', 'pao'], nome: ['Hambúrguer', 'Cheeseburger', 'Hamburguesa'] },
  natural: { casa: 'praca', preco: 14, dia: 2, custo: 45, itens: ['pao', 'queijo', 'alface', 'tomate', 'pao'], nome: ['Sanduíche natural', 'Garden sandwich', 'Sándwich natural'] },
  xsalada: { casa: 'praca', preco: 19, dia: 3, custo: 90, itens: ['pao', 'carne', 'queijo', 'alface', 'tomate', 'pao'], nome: ['X-salada', 'Salad burger', 'Hamburguesa con ensalada'] },
  cafe: { casa: 'praca', preco: 6, dia: 4, custo: 110, itens: [], bebida: 'cafe', nome: ['Café passado', 'Fresh coffee', 'Café recién hecho'] },
  xpicles: { casa: 'praca', preco: 25, dia: 4, custo: 140, itens: ['pao', 'carne', 'queijo', 'picles', 'maionese', 'pao'], nome: ['X-picles', 'Pickle burger', 'Hamburguesa con pepinillos'] },
  xfrango: { casa: 'praca', preco: 21, dia: 5, custo: 150, itens: ['pao', 'frango', 'queijo', 'alface', 'pao'], nome: ['X-frango', 'Chicken burger', 'Hamburguesa de pollo'] },
  xegg: { casa: 'praca', preco: 22, dia: 4, custo: 120, itens: ['pao', 'carne', 'queijo', 'ovo', 'pao'], nome: ['X-egg', 'Egg burger', 'Hamburguesa con huevo'] },
  horta: { casa: 'praca', preco: 25, dia: 5, custo: 160, itens: ['pao', 'maionese', 'alface', 'tomate', 'picles', 'cebola', 'pao'], nome: ['Sanduíche da horta', 'Veggie sandwich', 'Sándwich de la huerta'] },
  xtudo: { casa: 'praca', preco: 29, dia: 6, custo: 220, itens: ['pao', 'carne', 'queijo', 'ovo', 'alface', 'tomate', 'cebola', 'pao'], nome: ['X-tudo', 'The Works', 'Hamburguesa completa'] },
  frangobbq: { casa: 'praca', preco: 30, dia: 7, custo: 240, itens: ['pao', 'frango', 'barbecue', 'queijo', 'cebola', 'pao'], nome: ['Frango barbecue', 'BBQ chicken burger', 'Pollo barbacoa'] },
  duplo: { casa: 'praca', preco: 33, dia: 8, custo: 260, itens: ['pao', 'carne', 'queijo', 'carne', 'queijo', 'pao'], nome: ['Duplo burger', 'Double burger', 'Doble hamburguesa'] },

  frangoarroz: { casa: 'grelha', preco: 23, dia: 1, custo: 0, itens: ['arroz', 'frango', 'alface'], nome: ['Frango grelhado', 'Grilled chicken', 'Pollo a la plancha'] },
  pf: { casa: 'grelha', preco: 26, dia: 1, custo: 0, itens: ['arroz', 'feijao', 'bife', 'alface'], nome: ['Prato feito', 'House plate', 'Plato del día'] },
  linguicachapa: { casa: 'grelha', preco: 29, dia: 2, custo: 140, itens: ['arroz', 'farofa', 'linguica', 'tomate'], nome: ['Linguiça na chapa', 'Sausage plate', 'Salchicha a la plancha'] },
  frangofritas: { casa: 'grelha', preco: 33, dia: 3, custo: 200, itens: ['frango', 'batata', 'alface', 'tomate'], nome: ['Frango com fritas', 'Chicken and fries', 'Pollo con papas'] },
  bifevinagrete: { casa: 'grelha', preco: 35, dia: 3, custo: 210, itens: ['arroz', 'farofa', 'bife', 'vinagrete'], nome: ['Bife com vinagrete', 'Steak with salsa', 'Bistec con pico de gallo'] },
  suco: { casa: 'grelha', preco: 8, dia: 4, custo: 160, itens: [], bebida: 'suco', nome: ['Suco de laranja', 'Orange juice', 'Jugo de naranja'] },
  linguicafritas: { casa: 'grelha', preco: 38, dia: 4, custo: 240, itens: ['linguica', 'batata', 'ovo', 'tomate'], nome: ['Linguiça com fritas', 'Sausage and fries', 'Salchicha con papas'] },
  saladafrango: { casa: 'grelha', preco: 36, dia: 5, custo: 260, itens: ['alface', 'tomate', 'frango', 'vinagrete'], nome: ['Salada com frango', 'Chicken salad', 'Ensalada con pollo'] },
  cavalo: { casa: 'grelha', preco: 40, dia: 5, custo: 300, itens: ['arroz', 'feijao', 'bife', 'ovo', 'batata'], nome: ['Bife a cavalo', 'Steak and egg', 'Bistec a caballo'] },
  chimi: { casa: 'grelha', preco: 45, dia: 6, custo: 340, itens: ['arroz', 'bife', 'chimichurri', 'batata'], nome: ['Bife ao chimichurri', 'Chimichurri steak', 'Bistec al chimichurri'] },
  misto: { casa: 'grelha', preco: 52, dia: 7, custo: 420, itens: ['arroz', 'farofa', 'bife', 'frango', 'linguica', 'tomate'], nome: ['Churrasco misto', 'Mixed grill', 'Parrillada mixta'] },
  executivo: { casa: 'grelha', preco: 57, dia: 8, custo: 480, itens: ['arroz', 'feijao', 'frango', 'ovo', 'batata', 'alface'], nome: ['Prato executivo', 'Deluxe plate', 'Plato ejecutivo'] },

  sugo: { casa: 'cantina', preco: 31, dia: 1, custo: 0, itens: ['espaguete', 'molho', 'manjericao'], nome: ['Espaguete ao sugo', 'Spaghetti al sugo', 'Espagueti al sugo'] },
  pennebranco: { casa: 'cantina', preco: 33, dia: 1, custo: 0, itens: ['penne', 'branco', 'parmesao'], nome: ['Penne ao molho branco', 'Creamy penne', 'Penne en salsa blanca'] },
  almondegas: { casa: 'cantina', preco: 43, dia: 2, custo: 260, itens: ['espaguete', 'molho', 'almondega', 'parmesao'], nome: ['Espaguete com almôndegas', 'Spaghetti and meatballs', 'Espagueti con albóndigas'] },
  pennefrango: { casa: 'cantina', preco: 47, dia: 3, custo: 340, itens: ['penne', 'branco', 'tiras', 'manjericao'], nome: ['Penne com frango', 'Chicken penne', 'Penne con pollo'] },
  pennepesto: { casa: 'cantina', preco: 42, dia: 3, custo: 300, itens: ['penne', 'pesto', 'parmesao'], nome: ['Penne ao pesto', 'Pesto penne', 'Penne al pesto'] },
  limonada: { casa: 'cantina', preco: 10, dia: 4, custo: 260, itens: [], bebida: 'limonada', nome: ['Limonada', 'Lemonade', 'Limonada'] },
  funghi: { casa: 'cantina', preco: 45, dia: 4, custo: 320, itens: ['penne', 'branco', 'cogumelo', 'parmesao'], nome: ['Penne ao funghi', 'Mushroom penne', 'Penne ai funghi'] },
  arrabiata: { casa: 'cantina', preco: 46, dia: 5, custo: 360, itens: ['espaguete', 'molho', 'pimenta', 'manjericao'], nome: ['Espaguete apimentado', 'Spicy spaghetti', 'Espagueti picante'] },
  camaroes: { casa: 'cantina', preco: 57, dia: 5, custo: 480, itens: ['espaguete', 'branco', 'camarao', 'manjericao'], nome: ['Espaguete com camarão', 'Shrimp spaghetti', 'Espagueti con camarones'] },
  pennechef: { casa: 'cantina', preco: 62, dia: 6, custo: 500, itens: ['penne', 'molho', 'almondega', 'cogumelo', 'parmesao'], nome: ['Penne do chef', 'Chef’s penne', 'Penne del chef'] },
  rustico: { casa: 'cantina', preco: 66, dia: 6, custo: 540, itens: ['penne', 'pesto', 'tiras', 'rucula', 'parmesao'], nome: ['Penne rústico', 'Rustic penne', 'Penne rústico'] },
  dacasa: { casa: 'cantina', preco: 74, dia: 7, custo: 650, itens: ['espaguete', 'molho', 'almondega', 'tiras', 'cogumelo', 'parmesao', 'manjericao'], nome: ['Massa da casa', 'House pasta', 'Pasta de la casa'] },
  portomar: { casa: 'cantina', preco: 80, dia: 8, custo: 720, itens: ['espaguete', 'branco', 'camarao', 'cogumelo', 'tiras', 'parmesao'], nome: ['Espaguete do porto', 'Harbor spaghetti', 'Espagueti del puerto'] },

  guioza: { casa: 'oriental', preco: 46, dia: 1, custo: 0, itens: ['gyoza', 'teriyaki', 'cebolinha'], nome: ['Guioza', 'Gyoza', 'Gyozas'] },
  rolopepino: { casa: 'oriental', preco: 44, dia: 1, custo: 0, itens: ['alga', 'gohan', 'pepino'], fim: 'rolo', nome: ['Sushi de pepino', 'Cucumber roll', 'Sushi de pepino'] },
  rolosalmao: { casa: 'oriental', preco: 54, dia: 2, custo: 420, itens: ['alga', 'gohan', 'salmao', 'gergelim'], fim: 'rolo', nome: ['Sushi de salmão', 'Salmon roll', 'Sushi de salmón'] },
  teriyakibowl: { casa: 'oriental', preco: 60, dia: 3, custo: 520, itens: ['gohan', 'frango', 'teriyaki', 'gergelim'], nome: ['Frango teriyaki', 'Teriyaki chicken', 'Pollo teriyaki'] },
  saladabambu: { casa: 'oriental', preco: 56, dia: 3, custo: 480, itens: ['acelga', 'pepino', 'shoyu', 'gergelim'], nome: ['Salada oriental', 'Bamboo salad', 'Ensalada oriental'] },
  cha: { casa: 'oriental', preco: 13, dia: 4, custo: 400, itens: [], bebida: 'cha', nome: ['Chá verde', 'Green tea', 'Té verde'] },
  lamen: { casa: 'oriental', preco: 68, dia: 4, custo: 620, itens: ['soba', 'caldo', 'frango', 'alga', 'cebolinha'], nome: ['Lámen de frango', 'Chicken ramen', 'Ramen de pollo'] },
  arrozcamarao: { casa: 'oriental', preco: 64, dia: 5, custo: 600, itens: ['gohan', 'camarao', 'shoyu', 'cebolinha'], nome: ['Arroz com camarão', 'Shrimp rice bowl', 'Arroz con camarones'] },
  yakisoba: { casa: 'oriental', preco: 72, dia: 5, custo: 720, itens: ['soba', 'frango', 'camarao', 'teriyaki', 'cebolinha'], nome: ['Yakisoba', 'Yakisoba', 'Yakisoba'] },
  poke: { casa: 'oriental', preco: 74, dia: 6, custo: 800, itens: ['gohan', 'salmao', 'pepino', 'camarao', 'teriyaki', 'gergelim'], nome: ['Tigela de salmão', 'Salmon bowl', 'Tazón de salmón'] },
  saladasalmao: { casa: 'oriental', preco: 76, dia: 6, custo: 820, itens: ['acelga', 'salmao', 'pepino', 'shoyu', 'cebolinha'], nome: ['Salada de salmão', 'Salmon salad', 'Ensalada de salmón'] },
  roloespecial: { casa: 'oriental', preco: 86, dia: 7, custo: 950, itens: ['alga', 'gohan', 'salmao', 'pepino', 'camarao', 'gergelim'], fim: 'rolo', nome: ['Sushi especial', 'Special roll', 'Sushi especial'] },

  marguerita: { casa: 'pizzaria', preco: 62, dia: 1, custo: 0, itens: ['disco', 'molho', 'mussarela', 'tomate', 'manjericao'], fim: 'assado', nome: ['Pizza marguerita', 'Margherita pizza', 'Pizza margarita'] },
  nhoquesugo: { casa: 'pizzaria', preco: 50, dia: 1, custo: 0, itens: ['nhoque', 'molho', 'parmesao'], nome: ['Nhoque ao sugo', 'Gnocchi al sugo', 'Ñoquis al sugo'] },
  pizzacalabresa: { casa: 'pizzaria', preco: 68, dia: 2, custo: 620, itens: ['disco', 'molho', 'mussarela', 'calabresa'], fim: 'assado', nome: ['Pizza de calabresa', 'Pepperoni pizza', 'Pizza de pepperoni'] },
  pizzafunghi: { casa: 'pizzaria', preco: 74, dia: 3, custo: 740, itens: ['disco', 'branco', 'mussarela', 'cogumelo', 'parmesao'], fim: 'assado', nome: ['Pizza de cogumelos', 'Mushroom pizza', 'Pizza de champiñones'] },
  soda: { casa: 'pizzaria', preco: 15, dia: 4, custo: 550, itens: [], bebida: 'soda', nome: ['Soda italiana', 'Italian soda', 'Soda italiana'] },
  napolitana: { casa: 'pizzaria', preco: 80, dia: 4, custo: 800, itens: ['disco', 'molho', 'mussarela', 'tomate', 'parmesao', 'oregano'], fim: 'assado', nome: ['Pizza napolitana', 'Neapolitan pizza', 'Pizza napolitana'] },
  lasanha: { casa: 'pizzaria', preco: 88, dia: 4, custo: 900, itens: ['folhas', 'molho', 'moida', 'folhas', 'branco', 'mussarela'], fim: 'assado', nome: ['Lasanha', 'Lasagna', 'Lasaña'] },
  nhoquebolonhesa: { casa: 'pizzaria', preco: 78, dia: 5, custo: 820, itens: ['nhoque', 'molho', 'moida', 'parmesao', 'manjericao'], nome: ['Nhoque à bolonhesa', 'Gnocchi bolognese', 'Ñoquis a la boloñesa'] },
  nhoquemar: { casa: 'pizzaria', preco: 82, dia: 6, custo: 860, itens: ['nhoque', 'branco', 'camarao', 'oregano'], nome: ['Nhoque com camarão', 'Shrimp gnocchi', 'Ñoquis con camarones'] },
  pizzamar: { casa: 'pizzaria', preco: 94, dia: 6, custo: 1000, itens: ['disco', 'branco', 'mussarela', 'camarao', 'tomate', 'manjericao'], fim: 'assado', nome: ['Pizza de camarão', 'Shrimp pizza', 'Pizza de camarones'] },
  pizzanonna: { casa: 'pizzaria', preco: 104, dia: 7, custo: 1200, itens: ['disco', 'molho', 'mussarela', 'calabresa', 'cogumelo', 'manjericao'], fim: 'assado', nome: ['Pizza da nonna', 'Nonna’s pizza', 'Pizza de la nonna'] },
};

// custo: um valor por grau. Tudo ajuda um pouco, mas quem cozinha continua sendo a pessoa.
// Equipamentos e ajudantes acompanham a pessoa em todos os lugares. dia: conta os dias somados de todos eles.
globalThis.MELHORIAS = {
  boca: { grupo: 'equipamento', dia: 2, custo: [70, 900], nome: ['Bocas do fogão', 'Stove burners', 'Fuegos de la cocina'], desc: ['Cada grau põe mais uma boca no fogão, até ter três', 'Each grade adds a burner to the stove, up to three', 'Cada grado suma un fuego, hasta tener tres'] },
  faca: { grupo: 'equipamento', dia: 3, custo: [60, 140], nome: ['Faca afiada', 'Sharp knife', 'Cuchillo afilado'], desc: ['Cada grau tira um corte na hora de fatiar', 'Each grade takes one cut off your slicing', 'Cada grado quita un corte al rebanar'] },
  potes: { grupo: 'equipamento', dia: 4, custo: [80, 160], nome: ['Potes maiores', 'Bigger tubs', 'Botes más grandes'], desc: ['Tudo o que você fatia rende mais 1 porção', 'Everything you slice gives 1 more portion', 'Todo lo que rebanas rinde 1 porción más'] },
  balcao: { grupo: 'equipamento', dia: 4, custo: [150], nome: ['Balcão para dois', 'Counter for two', 'Barra para dos'], desc: ['Atenda duas pessoas ao mesmo tempo, cada uma com o seu prato', 'Serve two people at once, each with their own plate', 'Atiende a dos personas a la vez, cada una con su plato'] },
  ferro: { grupo: 'equipamento', dia: 5, custo: [130], nome: ['Frigideira de ferro', 'Cast-iron pan', 'Sartén de hierro'], desc: ['A comida demora mais para queimar depois de pronta', 'Food takes longer to burn once it is ready', 'La comida tarda más en quemarse cuando ya está lista'] },
  timer: { grupo: 'equipamento', dia: 6, custo: [320], nome: ['Campainha do ponto', 'Kitchen timer', 'Timbre de cocina'], desc: ['Toca quando a comida chega ao ponto do pedido, e de novo antes de queimar', 'Rings when food is cooked the way the customer wants, and again before it burns', 'Suena cuando la comida está como la pidieron, y otra vez antes de quemarse'] },
  termica: { grupo: 'equipamento', dia: 8, custo: [450], nome: ['Tampa térmica', 'Warming lid', 'Tapa térmica'], desc: ['A comida da bandeja de sobras quase não esfria e perde bem menos valor', 'Food on the leftovers tray stays warm and loses far less value', 'La comida de la bandeja de sobras casi no se enfría y pierde mucho menos valor'] },
  bandeja: { grupo: 'equipamento', dia: 6, custo: [300, 700], nome: ['Bandeja maior', 'Bigger tray', 'Bandeja más grande'], desc: ['Cada grau guarda mais uma sobra, até ter cinco', 'Each grade holds one more leftover, up to five', 'Cada grado guarda una sobra más, hasta tener cinco'] },
  maquina: { grupo: 'equipamento', dia: 7, custo: [350, 900], nome: ['Máquina de bebidas rápida', 'Fast drink machine', 'Máquina de bebidas rápida'], desc: ['A bebida sai em 4 segundos, e no segundo grau em 2', 'Drinks pour in 4 seconds, and in 2 at the second grade', 'La bebida sale en 4 segundos, y con el segundo grado en 2'] },
  avental: { grupo: 'equipamento', dia: 10, custo: [1000, 2500], nome: ['Roupa de chef', 'Chef’s jacket', 'Chaqueta de chef'], desc: ['Cada grau deixa as suas mãos 15% mais rápidas, em tudo', 'Each grade makes your hands 15% faster at everything', 'Cada grado hace tus manos un 15% más rápidas, en todo'] },
  // pede: outro equipamento que precisa estar no último grau. casas: só aparece para quem tem um destes lugares
  processador: { grupo: 'equipamento', dia: 12, custo: [1800], pede: 'faca', nome: ['Processador', 'Food processor', 'Procesador'], desc: ['Fatia tudo com um toque só. Precisa da Faca afiada no segundo grau', 'Slices everything with a single tap. Needs the Sharp knife at its second grade', 'Rebana todo con un solo toque. Necesita el Cuchillo afilado en su segundo grado'] },
  mestre: { grupo: 'equipamento', dia: 1, custo: [1500], casas: ['oriental', 'mundo'], nome: ['Esteira de mestre', 'Master’s mat', 'Esterilla de maestro'], desc: ['O sushi se enrola sozinho quando está igual ao pedido', 'Sushi rolls itself once it matches the order', 'El sushi se enrolla solo cuando está igual al pedido'] },
  pedra: { grupo: 'equipamento', dia: 1, custo: [800], casas: ['pizzaria', 'mundo'], nome: ['Pedra de forno', 'Baking stone', 'Piedra para horno'], desc: ['Pizza e lasanha demoram bem mais para queimar depois de prontas', 'Pizza and lasagna take much longer to burn once they are ready', 'La pizza y la lasaña tardan mucho más en quemarse cuando ya están listas'] },
  nina: { grupo: 'ajudante', dia: 5, custo: [180], nome: ['Nina', 'Nina', 'Nina'], desc: ['Vai fatiando os ingredientes aos poucos, enquanto você cuida do resto', 'Slowly slices ingredients while you handle the rest', 'Va rebanando los ingredientes poco a poco, mientras te ocupas del resto'] },
  tonico: { grupo: 'ajudante', dia: 7, custo: [240], nome: ['Tonico', 'Tonico', 'Tonico'], desc: ['Anima a fila, e cada prato com 3 corações rende 10% de gorjeta', 'Cheers up the line, and every dish with 3 hearts earns a 10% tip', 'Anima la fila, y cada plato con 3 corazones deja un 10% de propina'] },
};

// Receitas sobem até o nível 3. Cada nível rende 25% a mais e deixa o prato mais bonito (Arte.capricho).
globalThis.GORJETA = .1; // do Tonico, nos pratos com 3 corações
const PASSO5 = v => Math.max(5, Math.round(v / 5) * 5);
globalThis.precoDe = (id, nivel = 1) => Math.round(RECEITAS[id].preco * (1 + .25 * (nivel - 1)));
globalThis.custoNivel = (id, nivel) => PASSO5(RECEITAS[id].preco * (nivel === 2 ? 4 : 9)); // nivel: para qual vai subir
// Agrados do dia: um por dia em cada lugar, comprado antes de abrir. O preço acompanha o cardápio, então pesa igual no começo e no fim do jogo.
globalThis.AGRADOS = {
  flores: { nome: ['Flores no balcão', 'Counter flowers', 'Flores en la barra'], desc: ['Cada prato com 3 corações rende 20% a mais', 'Every dish that gets 3 hearts earns 20% more', 'Cada plato con 3 corazones da un 20% más'] },
  musica: { nome: ['Vitrola tocando', 'Record player', 'Tocadiscos'], desc: ['A música atrai mais gente, e hoje vêm 2 clientes a mais', 'Music draws a crowd, so 2 more customers come today', 'La música atrae a la gente, y hoy vienen 2 clientes más'] },
  prato: { nome: ['Prato do dia', 'Dish of the day', 'Especial del día'], desc: ['Muito mais gente pede o prato escolhido, que rende 20% a mais', 'Many more people order the dish you pick, and it earns 20% more', 'Mucha más gente pide el plato elegido, que da un 20% más'] },
};
globalThis.DIA_AGRADO = 4; globalThis.MAIS_GENTE = 2;
globalThis.custoAgrado = (id, { dia, receitas, casa, nivel = {}, prato }) => { const L = receitas.filter(r => RECEITAS[r].itens.length), medio = L.reduce((s, r) => s + precoDe(r, nivel[r]), 0) / L.length, n = clientesDoDia(dia, casa); return PASSO5((CASAS[casa].mistura ? 1.4 : 1) * (id === 'musica' ? medio * 2 : id === 'flores' ? medio * n * .18 : n * (medio * .12 + .5 * Math.max(0, precoDe(prato, nivel[prato]) - medio)))); }; // prato do dia mais caro que a média do cardápio custa mais, senão o mais caro seria sempre a melhor escolha

// Decoração: só muda o visual. Compra uma vez e usa em qualquer lugar; cada lugar guarda a sua escolha.
// tema: troca as cores e o padrão de TEMAS, em arte.js. Os desenhos dos padrões, da louça e dos bichos estão em js/decoracao.js.
globalThis.TIPOS_DECOR = { parede: ['Parede', 'Walls', 'Pared'], balcao: ['Balcão', 'Counter', 'Barra'], prato: ['Pratos', 'Plates', 'Platos'], bicho: ['Bichinho da janela', 'Window pet', 'Mascota de la ventana'], lembranca: ['Lembrança no balcão', 'Counter keepsake', 'Recuerdo en la barra'] };
globalThis.DECOR = {
  bolinhas: { tipo: 'parede', custo: 250, nome: ['Bolinhas', 'Polka dots', 'Lunares'], tema: { parede: '#d98f86', lista: '#f3cdbd', padrao: 'bolinhas', toldo: '#5f97a0' } },
  azulejo: { tipo: 'parede', custo: 450, nome: ['Azulejo azul', 'Blue tiles', 'Azulejo azul'], tema: { parede: '#f2ecdc', lista: '#4f86a8', padrao: 'azulejo', toldo: '#3f6f8f', madeira: ['#3f6480', '#50789a', '#6f97b5'] } },
  folhagem: { tipo: 'parede', custo: 700, nome: ['Folhagem', 'Leafy', 'Follaje'], tema: { parede: '#2f5a48', lista: '#4f8a63', padrao: 'folhagem', toldo: '#e9a93a' } },
  estrelas: { tipo: 'parede', custo: 1200, nome: ['Noite estrelada', 'Starry night', 'Noche estrellada'], tema: { parede: '#2c3560', lista: '#f3d27a', padrao: 'estrelas', toldo: '#8c5f9c', madeira: ['#3a2f52', '#4d3f6b', '#6d5a8f'] } },
  nogueira: { tipo: 'balcao', custo: 300, nome: ['Nogueira', 'Walnut', 'Nogal'], tema: { tampo: '#9a6a48', linha: '#7b5032', borda: ['#4d2f22', '#6b4430'], pano: '#e9a93a' } },
  pintado: { tipo: 'balcao', custo: 500, nome: ['Madeira pintada', 'Painted wood', 'Madera pintada'], tema: { tampo: '#b5d3c6', linha: '#8fb5a6', borda: ['#4f7f78', '#6f9f96'], pano: '#4f7f78' } },
  marmore: { tipo: 'balcao', custo: 800, nome: ['Mármore', 'Marble', 'Mármol'], tema: { tampo: '#e9e6e1', linha: '#a9acb5', borda: ['#5a5f6b', '#7f8693'], pano: '#5a5f6b', pedra: 'marmore' } },
  granilite: { tipo: 'balcao', custo: 1400, nome: ['Granilite', 'Terrazzo', 'Terrazo'], tema: { tampo: '#f1dfd0', linha: '#d9bfae', borda: ['#a4553d', '#c9785a'], pano: '#c9503f', pedra: 'granilite' } },
  porcelana: { tipo: 'prato', custo: 150, nome: ['Porcelana azul', 'Blue china', 'Porcelana azul'], louca: { prato: '#fdfcf8', lado: '#c5cfd8', anel: '#3f6f9f', fundo: '#e6edf2', enfeite: 'riscos' } },
  florido: { tipo: 'prato', custo: 300, nome: ['Florido', 'Floral', 'Floreado'], louca: { prato: '#fff6ee', lado: '#dcc3b4', anel: '#e8a5a0', fundo: '#f7e6da', enfeite: 'flores' } },
  barro: { tipo: 'prato', custo: 500, nome: ['Barro artesanal', 'Handmade clay', 'Barro artesanal'], louca: { prato: '#cf8a62', lado: '#9c5d3e', anel: '#f3dcc0', fundo: '#dda17c', enfeite: 'pintas' } },
  dourado: { tipo: 'prato', custo: 900, nome: ['Azul e dourado', 'Navy and gold', 'Azul y dorado'], louca: { prato: '#34466f', lado: '#22304f', anel: '#e9b93f', fundo: '#46598a', enfeite: 'borda' } },
  gato: { tipo: 'bicho', custo: 0, nome: ['Gatinho', 'Cat', 'Gatito'] }, // grátis em todos os lugares, e já vem na praça
  cachorro: { tipo: 'bicho', custo: 400, nome: ['Cachorro caramelo', 'Caramel dog', 'Perrito caramelo'] },
  papagaio: { tipo: 'bicho', custo: 700, nome: ['Papagaio', 'Parrot', 'Loro'] },
  coelho: { tipo: 'bicho', custo: 1100, nome: ['Coelho', 'Bunny', 'Conejo'] },
  capivara: { tipo: 'bicho', custo: 2000, nome: ['Capivara', 'Capybara', 'Capibara'] },
  // presente: não se compra. Quem dá é a pessoa, no último nível de amizade (js/historias.js)
  torto: { tipo: 'prato', presente: 'Otto', nome: ['Prato torto', 'Wonky plate', 'Plato torcido'], louca: { prato: '#e6d3ae', lado: '#b89a6c', anel: '#6f9a72', fundo: '#efe0c2', enfeite: 'torto', pinta: '#c9785a' } },
  tartaruga: { tipo: 'bicho', presente: 'Zeca', nome: ['Tartaruga', 'Turtle', 'Tortuga'] },
  maca: { tipo: 'lembranca', presente: 'Cida', nome: ['Maçã de porcelana', 'Porcelain apple', 'Manzana de porcelana'] },
  relogio: { tipo: 'lembranca', presente: 'Jorge', nome: ['Relógio parado', 'Stopped clock', 'Reloj parado'] },
  girassol: { tipo: 'lembranca', presente: 'Bia', nome: ['Vaso de girassol', 'Potted sunflower', 'Maceta de girasol'] },
  caminhao: { tipo: 'lembranca', presente: 'Raul', nome: ['Caminhãozinho de madeira', 'Wooden truck', 'Camioncito de madera'] },
  partitura: { tipo: 'lembranca', presente: 'Davi', nome: ['Partitura emoldurada', 'Framed sheet music', 'Partitura enmarcada'] },
  luminaria: { tipo: 'lembranca', presente: 'Lara', nome: ['Luminária de papel', 'Paper lamp', 'Lámpara de papel'] },
  quadro: { tipo: 'lembranca', presente: 'Megan', nome: ['Quadro da cozinha', 'Kitchen drawing', 'Cuadro de la cocina'] },
  farol: { tipo: 'lembranca', presente: 'Amina', nome: ['Farol em miniatura', 'Mini lighthouse', 'Faro en miniatura'] },
  croche: { tipo: 'lembranca', presente: 'Mila', nome: ['Gatinho de crochê', 'Crochet kitty', 'Gatito de croché'] },
};

// jeito de cada freguês. cor: cabelo (ou lenço), cab: penteado, ro: roupa, ex: acessório
// Clientes. Os onze primeiros (PRINCIPAIS) têm história e aparecem em todo lugar; quem tem casa mora perto dela, e os outros viajam.
// cab: cabelo ou chapéu (ch: cor do chapéu). ex: acessórios, separados por espaço. rp: tipo de roupa (r2: segunda cor). w: largura do corpo. e: tamanho. fav: prato favorito. vem: presença garantida nos três primeiros dias de cada lugar e, depois, nesta parte dos dias. oi: o cumprimento só dela, que termina no nome do prato, com até 28 letras
globalThis.PRINCIPAIS = 11;
globalThis.FREGUESES = [
  { nome: 'Cida', fav: 'paoovo', pele: '#8d5a3c', cor: '#d9d0ca', cab: 'coque', ro: '#d9764a', ex: 'oculos colar', oi: ['Boa noite, turma! Quero', 'Evening, class! I’ll have', '¡Buenas, clase! Quiero'] },
  { nome: 'Jorge', fav: 'sugo', pele: '#c98d63', cor: '#7b7470', cab: 'curto', ro: '#4f7f8f', ex: 'bigode', rp: 'colete', r2: '#7a5a3c', oi: ['Perdi a hora! Quero', 'Is it dinner yet? I’ll have', '¡Perdí la hora! Quiero'] },
  { nome: 'Bia', fav: 'horta', pele: '#f0c19c', cor: '#a4502d', cab: 'longo', ro: '#e3b23c', ex: 'sardas', rp: 'macacao', r2: '#5d8a5a', oi: ['Hoje reguei tudo! Me vê', 'All watered! I’ll have', '¡Ya regué todo! Quiero'] },
  { nome: 'Davi', fav: 'frangofritas', pele: '#6b4029', cor: '#241a1c', cab: 'black', ro: '#5d9a72', oi: ['Saí do ensaio agora! Quero', 'Done rehearsing! I’ll have', '¡Salí del ensayo! Quiero'] },
  { nome: 'Megan', fav: 'marguerita', pele: '#f3cfa9', cor: '#2b2430', cab: 'chanel', ro: '#c65b6c', rp: 'listras', r2: '#f3e3d0', oi: ['Posso desenhar? Quero', 'Can I draw you? I’ll have', '¿Puedo dibujar? Quiero'] },
  { nome: 'Raul', fav: 'pf', pele: '#e2ab80', cor: '#4a2f22', cab: 'bone', ro: '#7a6aa8', ex: 'barba', w: 1.1, rp: 'xadrez', r2: '#5a4a86', oi: ['Estacionei ali fora! Quero', 'Truck’s parked! I’ll have', '¡Ya estacioné! Quiero'] },
  { nome: 'Lara', fav: 'lamen', pele: '#a86d47', cor: '#33201b', cab: 'cachos', ro: '#efe0c6', ex: 'brinco', oi: ['Já vou pro turno! Quero', 'Night shift fuel! I’ll have', '¡Voy al turno! Quiero'] },
  { nome: 'Otto', fav: 'lasanha', pele: '#f5d0b5', cor: '#d9a441', cab: 'curto', ro: '#b4483c', ex: 'oculos', rp: 'gravata', r2: '#2f4f6a', oi: ['Vou anotar tudo! Quero', 'I’m taking notes! I’d like', '¡Voy a tomar nota! Quiero'] },
  { nome: 'Amina', fav: 'pennepesto', pele: '#b57a50', cor: '#3f7f86', cab: 'lenco', ro: '#8b5a7c', oi: ['A balsa atracou! Quero', 'Ferry’s docked! I’ll have', '¡Llegó la balsa! Quiero'] },
  { nome: 'Zeca', fav: 'xtudo', pele: '#7d4c31', cor: '#2a1d1b', cab: 'careca', ro: '#dd8f3d', ex: 'barba', oi: ['Que fome de leão! Quero', 'Hungry as a lion! I’ll have', '¡Hambre de león! Quiero'] },
  { nome: 'Mila', vem: .7, fav: 'pizzamar', pele: '#925a3a', cor: '#33212a', cab: 'crespo', ro: '#f2b41f', ex: 'fino delineado espiral', rp: 'bordado', r2: '#fffaf0', oi: ['Ganhei a causa! Quero', 'Won my case! I’ll have', '¡Gané el caso! Quiero'] },
  // praça
  { nome: 'Nilza', fav: 'natural', casa: 'praca', pele: '#a86d47', cor: '#8a8078', cab: 'ondas', ro: '#5f9a6a', ex: 'flor brinco', w: 1.1, rp: 'bolinhas', r2: '#cfe6c8', oi: ['Vendi as rosas! Quero', 'Sold all my roses! I’ll have', '¡Vendí las rosas! Quiero'] },
  { nome: 'Tião', fav: 'burger', casa: 'praca', pele: '#5f3a26', cor: '#cfc8c2', cab: 'calvo', ro: '#c8432f', ex: 'bigode', rp: 'listras', r2: '#fbf3e2', oi: ['Pausa da pipoca! Me vê', 'Popcorn break! I’ll have', '¡Hora de cenar! Quiero'] },
  { nome: 'Caio', fav: 'xsalada', casa: 'praca', pele: '#e2ab80', cor: '#5a3a28', cab: 'touca', ch: '#e3b23c', ro: '#4a5a6a', rp: 'capuz', w: .92, oi: ['Vim de skate! Vou querer', 'Skated all the way! I’d like', '¡Vine en patineta! Quiero'] },
  { nome: 'Dora', fav: 'xegg', casa: 'praca', pele: '#f0c19c', cor: '#3a2a26', cab: 'rabo', ro: '#e3b23c', ex: 'sardas', rp: 'gola', oi: ['Entreguei tudo! Quero', 'Last letter’s in! I’ll have', '¡Última carta! Quiero'] },
  { nome: 'Beto', fav: 'duplo', casa: 'praca', pele: '#b57a50', cor: '#2a1d1b', cab: 'boina', ch: '#6a5a4a', ro: '#fbf3e2', ex: 'cavanhaque', w: 1.12, rp: 'colete', r2: '#4a4a55', oi: ['Deixei o táxi ali! Quero', 'My cab’s outside! I’ll have', '¡Dejé el taxi! Quiero'] },
  // serra
  { nome: 'Ivone', fav: 'saladafrango', casa: 'grelha', pele: '#f5d0b5', cor: '#e6ddd6', cab: 'chapeu', ch: '#e3c27a', ro: '#d9a441', ex: 'oculos', oi: ['Colhi mel hoje! Quero', 'The bees say hi! I’ll have', '¡Traje miel! Quiero'] },
  { nome: 'Chico', fav: 'linguicachapa', casa: 'grelha', pele: '#8d5a3c', cor: '#2a1d1b', cab: 'dreads', ro: '#7a8a4a', rp: 'casaco', r2: '#efe0c6', e: 1.05, oi: ['Subi o morro todo! Quero', 'Hiked the hill! I’d like', '¡Subí el cerro! Quiero'] },
  { nome: 'Malu', fav: 'bifevinagrete', casa: 'grelha', pele: '#c98d63', cor: '#7a2f3a', cab: 'coques', ro: '#8a6a9a', ex: 'argola', rp: 'macacao', r2: '#c98a5c', oi: ['Tem argila em mim? Quero', 'Is there clay on me? I’d like', '¿Tengo barro? Quiero'] },
  { nome: 'Nonato', fav: 'cavalo', casa: 'grelha', pele: '#7d4c31', cor: '#4a4040', cab: 'chapeu', ch: '#8a5630', ro: '#c65b3c', ex: 'bigode', w: 1.08, rp: 'gola', oi: ['Toquei sanfona! Quero', 'Played all day! I’d like', '¡Toqué mucho! Quiero'] },
  { nome: 'Tainá', fav: 'frangoarroz', casa: 'grelha', pele: '#b87a4e', cor: '#1f1a1e', cab: 'franja', ro: '#4f7a4a', ex: 'colar', rp: 'gola', oi: ['Vi um tucano hoje! Quero', 'Saw a toucan! I’d like', '¡Hoy vi un tucán! Quiero'] },
  // porto
  { nome: 'Sarah', fav: 'camaroes', casa: 'cantina', pele: '#d9a077', cor: '#c9803a', cab: 'trancas', ro: '#f3e3a0', ex: 'sardas', rp: 'macacao', r2: '#3f6a8a', oi: ['O mar ajudou! Quero', 'Good fishing! I’ll have', '¡Buena pesca! Quiero'] },
  { nome: 'Enzo', fav: 'almondegas', casa: 'cantina', pele: '#f3cfa9', cor: '#3a2a26', cab: 'topete', ro: '#f3b8c0', w: 1.06, rp: 'listras', r2: '#fbf3e2', ex: 'bigode', oi: ['Chega de sorvete! Quero', 'No ice cream! I’ll have', '¡Basta de helado! Quiero'] },
  { nome: 'Olga', fav: 'portomar', casa: 'cantina', pele: '#f5d0b5', cor: '#d8d8dc', cab: 'raspado', ro: '#2f5a7a', ex: 'argola', rp: 'capuz', e: 1.05, oi: ['Mergulhei hoje! Quero', 'I saw a seahorse! I’ll have', '¡Hoy buceé mucho! Quiero'] },
  { nome: 'Samir', fav: 'arrabiata', casa: 'cantina', pele: '#a86d47', cor: '#2a2020', cab: 'turbante', ch: '#d9764a', ro: '#e6dcc8', ex: 'barba', rp: 'casaco', r2: '#5f8a92', oi: ['Remendei a rede! Quero', 'Nets are mended! I’ll have', '¡Cosí las redes! Quiero'] },
  { nome: 'Isabel', fav: 'pennebranco', casa: 'cantina', pele: '#c98d63', cor: '#e6c06a', cab: 'ondas', ro: '#3fa0a0', ex: 'sol', w: .94, oi: ['Peguei onda hoje! Quero', 'Surfed all day! I’ll have', '¡Hoy surfeé! Quiero'] },
  // bambu
  { nome: 'Kenji', fav: 'guioza', casa: 'oriental', pele: '#f0c8a0', cor: '#c8c2be', cab: 'curto', ro: '#5a7a5a', ex: 'cavanhaque', rp: 'colete', r2: '#3a4a3a', oi: ['Podei o bonsai! Quero', 'Bonsai’s trimmed! I’d like', '¡Podé el bonsái! Quiero'] },
  { nome: 'Mei', fav: 'rolopepino', casa: 'oriental', pele: '#f3cfa9', cor: '#2b2430', cab: 'coques', ro: '#e8a0a8', ex: 'laco', rp: 'bolinhas', r2: '#fff3ee', w: .94, oi: ['Dobrei mil tsurus! Quero', 'Folded 1,000 cranes! I’d like', '¡Hice mil grullas! Quiero'] },
  { nome: 'Haru', fav: 'yakisoba', casa: 'oriental', pele: '#e8b88e', cor: '#4a6ab0', cab: 'espetado', ro: '#33333f', ex: 'fones', rp: 'capuz', w: .92, oi: ['Acabou a prova! Vou de', 'Exams are over! I’ll have', '¡Adiós, examen! Quiero'] },
  { nome: 'Lin', fav: 'teriyakibowl', casa: 'oriental', pele: '#e2ab80', cor: '#1f1a1e', cab: 'rabo', ro: '#b8563c', ex: 'pinta', rp: 'macacao', r2: '#6a5040', oi: ['Terminei uma cadeira! Quero', 'I built a chair! I’ll have', '¡Terminé una silla! Quiero'] },
  { nome: 'Tadeu', fav: 'saladabambu', casa: 'oriental', pele: '#6b4029', cor: '#e6ddd6', cab: 'calvo', ro: '#7a9a6a', ex: 'oculos barba', w: 1.1, oi: ['Já provei 90 chás! Quero', '90 teas so far! I’ll have', '¡Ya probé 90 tés! Quiero'] },
  // colina da nonna
  { nome: 'Rosa', fav: 'nhoquesugo', casa: 'pizzaria', pele: '#f0c19c', cor: '#5f97a0', cab: 'lenco', ro: '#d9808a', ex: 'brinco', w: 1.14, rp: 'bolinhas', r2: '#fbe3e0', oi: ['Já assei meu pão! Quero', 'Bread’s baking! I’ll have', '¡Mi pan se hornea! Quiero'] },
  { nome: 'Gino', fav: 'pizzafunghi', casa: 'pizzaria', pele: '#e2ab80', cor: '#5a4a42', cab: 'boina', ch: '#8c3a3a', ro: '#f3e3bd', ex: 'bigode', w: 1.16, rp: 'colete', r2: '#6a5a3a', oi: ['O queijo ficou bom! Quero', 'Cheese is ready! I’ll have', '¡Probé mi queso! Quiero'] },
  { nome: 'Pietra', fav: 'napolitana', casa: 'pizzaria', pele: '#8d5a3c', cor: '#33201b', cab: 'trancas', ro: '#e8703a', ex: 'sol', rp: 'listras', r2: '#33333f', w: .92, oi: ['Pedalei 40 km! Mereço', 'Biked 25 miles! I’d like', '¡Pedaleé 40 km! Merezco'] },
  { nome: 'Téo', fav: 'pizzacalabresa', casa: 'pizzaria', pele: '#5f3a26', cor: '#1f1719', cab: 'black', ro: '#33406a', ex: 'oculos', rp: 'gola', oi: ['O céu está limpo! Quero', 'Clear skies tonight! I’d like', '¡Noche de estrellas! Quiero'] },
  { nome: 'Fabi', fav: 'nhoquebolonhesa', casa: 'pizzaria', pele: '#f5d0b5', cor: '#c8502d', cab: 'franja', ro: '#33333f', ex: 'laco sardas', rp: 'gola', w: .94, oi: ['Troquei as cordas! Me vê', 'New violin strings! I’d like', '¡Toqué el violín! Quiero'] },
  // de passagem
  { nome: 'Max', fav: 'xpicles', pele: '#e8b88e', cor: '#c98a3a', cab: 'moicano', ro: '#5f7a4a', ex: 'barba argola', rp: 'casaco', r2: '#d9b27a', oi: ['Vim de mochilão! Quero', 'Just backpacked in! I’d like', '¡Llegué de mochila! Quiero'] },
  { nome: 'Zuri', fav: 'poke', pele: '#54321f', cor: '#1a1416', cab: 'turbante', ch: '#e3b23c', ro: '#c8432f', ex: 'argola colar', oi: ['Que luz linda hoje! Quero', 'What lovely light! I’d like', '¡Qué linda luz hoy! Quiero'] },
  { nome: 'Igor', fav: 'roloespecial', pele: '#f3d8c4', cor: '#241a1c', cab: 'cartola', ch: '#3a3048', ro: '#5a3a6a', ex: 'cavanhaque', rp: 'gravata', r2: '#d2553d', e: 1.04, oi: ['Nada nesta manga! Quero', 'Abracadabra! I’d like', '¡Nada en la manga! Quiero'] },
  { nome: 'Lola', fav: 'pizzanonna', pele: '#d9a077', cor: '#d95a8a', cab: 'cachos', ro: '#f3b23c', ex: 'pinta laco', rp: 'bolinhas', r2: '#d2553d', oi: ['O circo chegou! Hoje quero', 'The circus is here! I’d like', '¡Llegó el circo! Quiero'] },
  { nome: 'Elias', fav: 'funghi', pele: '#8d5a3c', cor: '#3a2a26', cab: 'touca', ch: '#8a4a3a', ro: '#7a5a3c', ex: 'cachecol barba', r2: '#e9b13f', oi: ['Pousei o balão! Quero', 'Landed my balloon! I’d like', '¡Aterricé mi globo! Quiero'] },
];
// quem mudou de nome: a amizade é guardada pelo nome, então o progresso antigo passa para o novo
globalThis.NOMES_ANTIGOS = { Yumi: 'Megan', Marina: 'Sarah', Pilar: 'Isabel' };
globalThis.renomear = s => { for (const k of ['amigos', 'fav']) if (s?.[k]) { const o = {}; for (const n in s[k]) { const v = NOMES_ANTIGOS[n] || n; o[v] = Math.max(o[v] || 0, s[k][n]); } s[k] = o; } return s; };
globalThis.FALAS = {
  oi: [['Oi! Hoje eu quero', 'Hi! Today I’d like', '¡Hola! Hoy quiero'], ['Que cheiro bom! Me vê', 'Smells great! Can I get', '¡Qué bien huele! Quiero'], ['Boa noite! Vim comer', 'Good evening! I’ll have', '¡Buenas noches! Quiero'], ['Sem pressa, tá? Quero', 'No rush at all, I’ll have', 'Sin prisa, ¿sí? Yo quiero'], ['Voltei! Hoje vou de', 'I’m back! Today I’ll have', '¡Volví! Hoy quiero'], ['Sonhei com este prato:', 'I dreamed about this:', 'Soñé con este plato:'], ['Me indicaram este:', 'A friend told me to try', 'Me recomendaron:'], ['O dia foi longo! Quero', 'What a day! I’ll have', '¡Qué día largo! Quiero'], ['Adoro vir aqui! Me vê', 'Love it here! I’ll have', '¡Amo venir aquí! Quiero'], ['Hoje eu mereço! Quero', 'I deserve a treat! I’d like', '¡Me lo merezco! Quiero'], ['Pensei muito e escolhi', 'I’ve decided! I’ll have', 'Lo pensé mucho y elegí'], ['Pode caprichar! Quero', 'Make it special! I’d like', '¡Con cariño, eh! Quiero']],
  3: [['Ficou perfeito, dá para ver o capricho!', 'It’s perfect, I can taste the care!', '¡Quedó perfecto, se nota el cariño!'], ['Nossa, que delícia! Amanhã eu volto', 'Wow, delicious! I’ll be back tomorrow', '¡Qué delicia! Mañana vuelvo'], ['Era disso que eu precisava hoje', 'That’s just what I needed today', 'Justo lo que necesitaba hoy'], ['Vou contar para todo mundo!', 'I’m telling everyone!', '¡Se lo voy a contar a todos!'], ['Fechei até os olhos para comer', 'I had to close my eyes for that one', 'Hasta cerré los ojos para comer'], ['Tem gosto de casa', 'It tastes like home', 'Sabe a casa'], ['Raspei o prato e nem disfarcei', 'I scraped the plate, no shame', 'Dejé el plato limpio, sin vergüenza'], ['Você tem mão boa, hein?', 'You’ve got the touch!', '¡Qué buena mano tienes!'], ['Meu dia acabou de melhorar', 'My day just got better', 'Mi día acaba de mejorar'], ['Dá até pena de ter acabado', 'I’m sad it’s already gone', 'Da pena que se haya acabado']],
  2: [['Tá gostoso, valeu!', 'Tasty, thank you!', '¡Está rico, gracias!'], ['Gostei, só faltou um detalhe', 'I liked it, just one small detail off', 'Me gustó, solo faltó un detalle'], ['Bom! Quase do jeitinho que eu pedi', 'Good! Almost how I asked for it', '¡Bueno! Casi como lo pedí'], ['Matou a minha fome, valeu mesmo', 'That hit the spot, thanks a lot', 'Me quitó el hambre, muchas gracias'], ['Comi tudo, então está aprovado', 'I ate it all, so it passes', 'Me lo comí todo, así que aprobado']],
  1: [['Não era bem isso, mas eu como mesmo assim', 'Not quite what I asked for, but I’ll eat it anyway', 'No era justo eso, pero me lo como igual'], ['Hum, ficou diferente, mas tudo bem', 'Hmm, that’s different, but it’s all right', 'Mmm, quedó diferente, pero está bien'], ['Acho que esse era de outra pessoa', 'I think this was someone else’s', 'Creo que este era de otra persona'], ['Foi uma surpresa! Amanhã a gente tenta de novo', 'That was a surprise! Let’s try again tomorrow', '¡Fue una sorpresa! Mañana lo intentamos otra vez']],
};
