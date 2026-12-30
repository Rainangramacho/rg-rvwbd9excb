// Google Play Games: progresso na nuvem, conquistas e placares. Aqui ficam as regras; quem fala com o Google é o app (app/modules/play-games).
// No navegador nada disto aparece. Os códigos que a Play Console dá para cada conquista e placar ficam em app/play-ids.json, com estas mesmas chaves.
{
const casa = c => s => !!s.dias[c], total = s => Object.keys(s.dias).reduce((v, c) => v + (s.dias[c] - 1), 1);
// pontos: o Google aceita até 1000 somando tudo, em múltiplos de 5
globalThis.CONQUISTAS = {
  primeiro: { pontos: 10, icone: 'prato:paoovo', vale: s => s.est.servidos >= 1, nome: ['Primeiro prato', 'First dish', 'Primer plato'], desc: ['Entregue o seu primeiro pedido', 'Serve your first order', 'Entrega tu primer pedido'] },
  capricho: { pontos: 25, icone: 'coracao', vale: s => s.est.perfeitos >= 10, nome: ['No capricho', 'Made with love', 'Con cariño'], desc: ['Entregue 10 pratos com 3 corações', 'Serve 10 dishes with 3 hearts', 'Entrega 10 platos con 3 corazones'] },
  estrelas: { pontos: 25, icone: 'estrela', vale: s => s.est.dias3 >= 1, nome: ['Dia perfeito', 'Perfect day', 'Día perfecto'], desc: ['Termine um dia com 3 estrelas', 'Finish a day with 3 stars', 'Termina un día con 3 estrellas'] },
  receita: { pontos: 15, icone: 'livro', vale: s => s.receitas.some(r => RECEITAS[r].custo), nome: ['Página nova', 'New page', 'Página nueva'], desc: ['Aprenda uma receita na loja', 'Learn a recipe in the shop', 'Aprende una receta en la tienda'] },
  equipamento: { pontos: 15, icone: 'faca', vale: s => Object.keys(s.melhorias).some(m => MELHORIAS[m].grupo === 'equipamento'), nome: ['Cozinha equipada', 'Better gear', 'Cocina equipada'], desc: ['Compre o seu primeiro equipamento', 'Buy your first piece of equipment', 'Compra tu primer equipo'] },
  equipe: { pontos: 50, icone: 'nina', vale: s => !!(s.melhorias.nina && s.melhorias.tonico), nome: ['Equipe completa', 'Full team', 'Equipo completo'], desc: ['Chame a Nina e o Tonico para ajudar', 'Bring in Nina and Tonico to help', 'Llama a Nina y a Tonico para ayudar'] },
  grelha: { pontos: 50, icone: 'prato:pf', vale: casa('grelha'), nome: ['Ar da serra', 'Hillside air', 'Aire de la sierra'], desc: ['Abra a Grelha da Serra', 'Open the Hillside Grill', 'Abre la Parrilla de la Sierra'] },
  cantina: { pontos: 75, icone: 'prato:sugo', vale: casa('cantina'), nome: ['Vista para o mar', 'Sea view', 'Vista al mar'], desc: ['Abra a Cantina do Porto', 'Open the Harbor Trattoria', 'Abre la Trattoria del Puerto'] },
  oriental: { pontos: 100, icone: 'prato:rolosalmao', vale: casa('oriental'), nome: ['Mão no sushi', 'On a roll', 'Manos al sushi'], desc: ['Abra a Casa do Bambu', 'Open the Bamboo House', 'Abre la Casa del Bambú'] },
  pizzaria: { pontos: 125, icone: 'prato:pizzacalabresa', vale: casa('pizzaria'), nome: ['Forno aceso', 'Fired up', 'Horno encendido'], desc: ['Abra o Forno da Nonna', 'Open Nonna’s Oven', 'Abre el Horno de la Nonna'] },
  mundo: { pontos: 150, icone: 'mapa', vale: casa('mundo'), nome: ['Volta ao mundo', 'Around the world', 'Vuelta al mundo'], desc: ['Abra a Cozinha do Mundo', 'Open the World Kitchen', 'Abre la Cocina del Mundo'] },
  cem: { pontos: 60, icone: 'gente', vale: s => s.est.servidos >= 100, nome: ['Casa cheia', 'Full house', 'Casa llena'], desc: ['Atenda 100 clientes', 'Serve 100 customers', 'Atiende a 100 clientes'] },
  quinhentos: { pontos: 150, icone: 'loja', vale: s => s.est.servidos >= 500, nome: ['Fama na cidade', 'Talk of the town', 'Fama en la ciudad'], desc: ['Atenda 500 clientes', 'Serve 500 customers', 'Atiende a 500 clientes'] },
  cardapio: { pontos: 150, icone: 'prato:lasanha', vale: s => Object.keys(RECEITAS).every(r => s.receitas.includes(r)), nome: ['Cardápio completo', 'The whole menu', 'Menú completo'], desc: ['Aprenda todas as receitas', 'Learn every recipe', 'Aprende todas las recetas'] },
};
globalThis.PLACARES = {
  clientes: { icone: 'gente', valor: s => s.est.servidos, nome: ['Clientes atendidos', 'Customers served', 'Clientes atendidos'] },
  estrelas: { icone: 'estrela', valor: s => s.est.estrelas, nome: ['Estrelas dos dias', 'Stars earned', 'Estrellas ganadas'] },
};

// Junta dois progressos sem perder nada que foi conquistado. As moedas vêm de quem construiu mais (moedas mais tudo o que já comprou),
// porque somar ou pegar o maior número devolveria o que já foi gasto. Apagar o progresso sobe a "era", e a era maior vence sozinha.
const riqueza = s => s.moedas + Object.keys(s.dias).reduce((v, c) => v + (CASAS[c].custo || 0), 0) + s.receitas.reduce((v, r) => v + (RECEITAS[r].custo || 0), 0) + Object.entries(s.melhorias).reduce((v, [m, k]) => v + MELHORIAS[m].custo.slice(0, k).reduce((a, b) => a + b, 0), 0) + Object.entries(s.nivel || {}).reduce((v, [r, n]) => v + (n > 1 ? custoNivel(r, 2) : 0) + (n > 2 ? custoNivel(r, 3) : 0), 0) + (s.est.agrados || 0) - (s.est.devolvido || 0) + (s.decor || []).reduce((v, d) => v + (DECOR[d]?.custo || 0), 0);
const vaivem = s => (s.est.agrados || 0) + (s.est.devolvido || 0); // cresce ao comprar e ao desfazer um agrado: no empate, diz qual progresso é mais novo
const maiores = (a, b) => { const o = { ...a }; for (const k in b) o[k] = Math.max(o[k] || 0, b[k]); return o; };
const juntar = (a, b) => { // a: deste aparelho (os ajustes dele ficam); b: da nuvem
  const { idioma, efeitos, musica, vibrar } = a, meus = { idioma, efeitos, musica, vibrar }, ea = a.era || 0, eb = b.era || 0; if (ea !== eb) return ea > eb ? { ...a } : { ...b, ...meus };
  const ra = riqueza(a), rb = riqueza(b), rico = rb > ra || rb === ra && (vaivem(b) - vaivem(a) || a.moedas - b.moedas) > 0 ? b : a, dias = maiores(a.dias, b.dias), jogos = {};
  for (const c in dias) { const L = [a.jogos[c], b.jogos[c]].filter(j => j && j.dia === dias[c]).sort((x, y) => y.feitos - x.feitos); if (L.length) jogos[c] = L[0]; } // dia parado no meio só serve se ainda for o dia atual do lugar
  const o = { ...b, ...a, dias, jogos, moedas: rico.moedas, casa: a.est.servidos ? a.casa : b.casa, melhorias: maiores(a.melhorias, b.melhorias), est: maiores(a.est, b.est), tut: Math.max(a.tut || 0, b.tut || 0), receitas: Object.keys(RECEITAS).filter(r => a.receitas.includes(r) || b.receitas.includes(r)),
    decor: Object.keys(DECOR).filter(d => a.decor?.includes(d) || b.decor?.includes(d)), usa: { ...b.usa, ...a.usa }, nivel: maiores(a.nivel || {}, b.nivel || {}), amigos: maiores(a.amigos || {}, b.amigos || {}), fav: maiores(a.fav || {}, b.fav || {}), agrado: { ...b.agrado, ...a.agrado } };
  for (const k in b) if (b[k] === true && k !== 'vibrar') o[k] = true; o.dia = total(o); return o;
};
// um progresso de uma versão mais nova do jogo pode ter lugares que esta não conhece; nesse caso é melhor não tocar na nuvem
const conhece = s => s?.v === 1 && s.dias && s.est && Array.isArray(s.receitas) && s.receitas.every(r => RECEITAS[r]) && Object.keys(s.dias).every(c => CASAS[c]) && Object.keys(s.melhorias || {}).every(m => MELHORIAS[m]) && (s.decor || []).every(d => DECOR[d]) && Object.entries(s.nivel || {}).every(([r, n]) => RECEITAS[r] && n <= 3) && Object.keys({ ...s.amigos, ...s.fav }).every(n => FREGUESES.some(f => f.nome === n)) && Object.values(s.agrado || {}).every(a => !a.id || AGRADOS[a.id]);

const manda = (faz, dado) => Plataforma.play(faz, dado); let jogo = null, espera = null, sujo = false, relogio = 0, resolver = false, mandou = false, travado = false, avisado = false; const dadas = new Set(), pontos = {};
const Play = globalThis.Play = {
  juntar, conhece, estado: 'fora', // fora: não há Play Games; saiu: dá para entrar; entrou
  salvo: 0, erro: '', // hora em que a nuvem confirmou e o último erro, para mostrar nos ajustes
  lido: false, // só grava na nuvem depois de ler o que já estava lá
  ligar(j) { jogo = j; if (Plataforma.nativo) manda('comecar'); },
  // respostas do app
  chegou(m) {
    if (m.tipo === 'estado') { const antes = Play.estado; Play.estado = m.estado; if (m.estado === 'entrou' && (antes !== 'entrou' || !Play.lido)) manda('ler'); if (m.estado !== 'entrou') Play.lido = false; if (antes !== m.estado) jogo.redesenhar(); if (m.falhou) jogo.avisar('entrar'); }
    if (m.tipo === 'salvou') { mandou = false; Play.salvo = Date.now(); Play.erro = ''; jogo.nota(); }
    if (m.tipo === 'erro') { Play.erro = m.codigo; jogo.nota(); if (m.onde === 'salvar') { sujo = true; resolver = resolver || mandou; mandou = false; Play.depois(60000); } else if (m.fim) setTimeout(() => { if (Play.estado === 'entrou' && !Play.lido) manda('ler'); }, 60000); }
    if (m.tipo === 'nuvem') { let L; try { L = m.dados.filter(Boolean).map(t => renomear(JSON.parse(t))); } catch { L = [{}]; } if (!L.every(conhece)) { travado = true; Play.erro = 'versao'; jogo.nota(); return; } espera = L; resolver = true; avisado = false; mandou = false; Play.aplicar(); }
  },
  // põe na mesa o que veio da nuvem; no meio de um dia, espera a pessoa sair
  aplicar() {
    if (!espera) return;
    if (jogo.ocupado()) { // aparelho recém-instalado: a pessoa abriu a cozinha antes de o progresso chegar, então ele entra na hora
      if (!espera.some(b => b.est.servidos)) return; if (!jogo.ler().est.servidos) jogo.largar(); else if (!avisado && espera.some(b => b.est.servidos > jogo.ler().est.servidos)) { avisado = true; jogo.avisar('chegou'); } return;
    }
    const L = espera; espera = null; const era = jogo.ler(), n = L.reduce(juntar, { ...era, est: { dias3: 0, ...era.est } }); Play.lido = true;
    const ganhou = Object.keys(n.dias).length > Object.keys(era.dias).length || n.receitas.length > era.receitas.length || n.est.servidos > era.est.servidos; jogo.por({ ...n, nuvem: true }, ganhou); Play.mudou(); Play.agora();
  },
  // chamada a cada gravação do jogo
  mudou() {
    if (Play.estado !== 'entrou' || !jogo) return; const s = jogo.ler(), novas = Object.keys(CONQUISTAS).filter(k => !dadas.has(k) && CONQUISTAS[k].vale(s)); if (novas.length) { novas.forEach(k => dadas.add(k)); manda('conquistas', novas); }
    for (const k in PLACARES) { const v = PLACARES[k].valor(s); if (v > (pontos[k] || 0)) { pontos[k] = v; manda('placar', { qual: k, valor: v }); } }
    sujo = true; Play.depois(20000);
  },
  depois(ms) { if (!relogio) relogio = setTimeout(() => { relogio = 0; Play.agora(); }, ms); },
  agora() { if (!sujo || !Play.lido || travado || espera || Play.estado !== 'entrou') return; sujo = false; mandou = resolver; manda('salvar', { texto: JSON.stringify(jogo.ler()), resolver }); resolver = false; },
  voltou() { if (Plataforma.nativo && jogo) manda('comecar'); }, // o jogo voltou para a frente: a pessoa pode ter entrado ou saído da conta
  entrar() { manda('entrar'); }, ver(o) { manda('ver', o); },
};
}
