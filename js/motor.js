// Regras do jogo, sem desenho nem som. A tela lê o estado do Dia e esvazia p.evs (acontecimentos para efeitos e sons).
{
globalThis.sorteador = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const g = (m, id) => m?.[id] || 0, FILA = 4, LIMITE = 6, conta = (L, id) => L.reduce((n, x) => n + ((x.id || x) === id), 0); // LIMITE: quantos toques ficam guardados
globalThis.graus = g;
globalThis.clientesDoDia = (dia, casa = 'praca') => Math.min(10, 3 + Math.ceil(CASAS[casa].nivel * .7) + Math.ceil(dia * .7));
globalThis.receitasDe = (casa, L) => CASAS[casa].mistura ? L : L.filter(id => RECEITAS[id].casa === casa);
globalThis.usados = receitas => new Set(receitas.flatMap(r => [...RECEITAS[r].itens, RECEITAS[r].bebida].filter(Boolean)));

const MORADORES = {}; FREGUESES.forEach((f, i) => { if (f.casa) (MORADORES[f.casa] ||= []).push(i); });
// Os pedidos do dia saem de um sorteio com semente, então fechar e abrir o jogo não muda nada.
globalThis.montarDia = (dia, receitas, casa = 'praca', agrado = null) => {
  const K = CASAS[casa], d = dia + K.nivel * 2, r = sorteador(dia * 7919 + 13 + K.nivel * 101), pratos = receitas.filter(id => RECEITAS[id].itens.length), L = [], um = a => a[Math.floor(r() * a.length)];
  const nova = !K.mistura && pratos.filter(id => RECEITAS[id].custo).at(-1); let quem, antes = null; const gente = sorteador(dia * 6101 + 7 + K.nivel * 307), N = clientesDoDia(dia, casa) + (agrado?.id === 'musica' ? MAIS_GENTE : 0); // gente: um sorteio só das pessoas, para os pedidos não dependerem de quem vem
  const certos = {}; FREGUESES.forEach((f, k) => { if (f.vem && (gente() < f.vem || dia <= 3)) { const n = clientesDoDia(dia, casa); let v = Math.floor(gente() * n); while (v in certos) v = (v + 1) % n; certos[v] = k; } }); // quem tem presença garantida (vem) só entra por aqui
  for (let i = 0; i < N; i++) {
    if (i in certos) quem = certos[i]; else do { const v = gente(), F = FREGUESES.length, daqui = v < .45 ? null : v < .8 ? MORADORES[casa] : null; quem = v < .45 ? Math.floor(gente() * PRINCIPAIS) : daqui?.length ? daqui[Math.floor(gente() * daqui.length)] : Math.floor(gente() * F); } while (FREGUESES[quem].vem || L.some(c => c.quem === quem)); // quase metade é dos principais, e o resto é mais gente do lugar; ninguém repete no mesmo dia
    let receita;
    if (K.mistura) { // na Cozinha do Mundo, cada cliente pede de uma cozinha diferente da pessoa anterior, todas aparecem no dia, e os pratos só se repetem quando acabam
      const casaDe = x => RECEITAS[x].casa, vezes = x => L.filter(c => casaDe(c.receita) === x).length, todas = [...new Set(pratos.map(casaDe))], outras = todas.filter(x => !antes || x !== casaDe(antes)), C = outras.length ? outras : todas, menos = Math.min(...C.map(vezes));
      const casaJa = um(C.filter(x => vezes(x) <= menos + (r() < .3 ? 1 : 0))), delas = pratos.filter(x => casaDe(x) === casaJa), novos = delas.filter(x => !L.some(c => c.receita === x)); receita = um(novos.length ? novos : delas);
    } else { receita = um(pratos); if (receita === antes && pratos.length > 1) receita = um(pratos.filter(id => id !== antes)); }
    // às vezes a pessoa pede o prato favorito, se o lugar servir e sem quebrar a variedade da Cozinha do Mundo
    const fav = FREGUESES[quem].fav, casaR = x => x && RECEITAS[x].casa; if (gente() < .4 && pratos.includes(fav) && fav !== antes && !(K.mistura && (casaR(fav) === casaR(antes) || L.some(c => c.receita === fav)))) receita = fav;
    if (i === 1 && nova) receita = nova; if (dia === 1 && i < 2 && !K.mistura) receita = pratos[i % pratos.length]; if (agrado?.id === 'prato' && pratos.includes(agrado.prato) && (r() < .5 || conta(L.map(c => c.receita), agrado.prato) + N - i <= 2)) /* pelo menos dois pedidos */ receita = agrado.prato; antes = receita;
    let itens = [...RECEITAS[receita].itens]; const bebida = CASAS[RECEITAS[receita].casa].bebida, c = { quem, receita, mudou: [], ponto: null, bebida, cafe: receitas.includes(bebida) && r() < .45, fala: Math.floor(gente() * FALAS.oi.length * 1.8) }; // passou da lista: usa o cumprimento da própria pessoa
    const meio = itens.filter(x => x !== 'pao' && !INGREDIENTES[x].massa && !INGREDIENTES[x].base), v = r(), tira = meio.filter(x => !INGREDIENTES[x].frita && !INGREDIENTES[x].fixo);
    const sem = () => { const x = um(tira); itens = itens.filter(y => y !== x); c.mudou.push(['sem', x]); }, dobro = () => { const x = um(meio.filter(y => !INGREDIENTES[y].pontos && !INGREDIENTES[y].unico && itens.includes(y))); if (x) { itens.splice(itens.indexOf(x), 0, x); c.mudou.push(['dobro', x]); } };
    if (d > 2 && v < .28 && meio.length > (K.nivel ? 1 : 2) && tira.length) { sem(); if (K.nivel && d > 7 && v < Math.min(.2, .07 * K.nivel)) dobro(); } // nos lugares mais difíceis, às vezes vêm dois pedidos de uma vez
    else if (d > 3 && v > .74) dobro();
    if (d > 4 && itens.some(x => INGREDIENTES[x].pontos) && r() < .55) c.ponto = r() < .5 ? 'ponto' : 'passada';
    // um molho, salada ou tempero a mais, quando a pessoa já tem o pote na bancada
    const casaDela = RECEITAS[receita].casa, extras = d > 4 && !c.mudou.length && RECEITAS[receita].fim !== 'rolo' ? [...usados(receitas.filter(x => RECEITAS[x].casa === casaDela))].filter(x => INGREDIENTES[x].extra && !RECEITAS[receita].itens.includes(x)) : [];
    if (extras.length && r() < .3) { const x = um(extras); itens.splice(CASAS[casaDela].monta === 'sanduiche' ? itens.length - 1 : itens.length, 0, x); c.mudou.push(['mais', x]); }
    L.push({ ...c, n: i, itens });
  }
  return L;
};

globalThis.estadoDe = (id, t) => { const P = PONTO[id]; return t < P.ponto ? 'crua' : t < P.passada ? 'ponto' : t < P.queima ? 'passada' : 'queimada'; };
// 0 a 1: quanto o tempo na frigideira agrada. Sem preferência, ao ponto e bem passada valem igual.
const notaLado = (id, t, quer) => {
  const P = PONTO[id], de = quer === 'passada' ? P.passada : P.ponto, ate = quer === 'ponto' ? P.passada : P.queima;
  return t < de ? Math.max(0, 1 - (de - t) / de * 1.4) : t <= ate ? 1 : Math.max(0, 1 - (t - ate) / 6);
};
const notaPonto = (p, ponto) => p.lados.reduce((s, t) => s + notaLado(p.id, t, INGREDIENTES[p.id].pontos ? ponto : null), 0) / p.lados.length;
const boa = p => !!p.lados && p.lados.every(t => ['ponto', 'passada'].includes(estadoDe(p.id, t))), crua = p => p.lados.some(t => estadoDe(p.id, t) === 'crua'); // boa: nem crua nem queimada, então dá para guardar
// Compara o que foi servido com o pedido. Devolve de 1 a 3 corações e o que saiu diferente.
globalThis.avaliar = (c, prato, copo, espera = 0) => {
  const falta = [...c.itens], sobra = [], nos = [], fim = RECEITAS[c.receita]?.fim, veio = prato.fim; let n = 1;
  for (const p of prato) { const i = falta.indexOf(p.id); if (i < 0) sobra.push(p.id); else falta.splice(i, 1); }
  for (const x of falta) { n -= .2; nos.push(['faltou', x]); }
  for (const x of sobra) { n -= .15; nos.push(['sobrou', x]); }
  // onde a comida é empilhada, a ordem do pedido conta. Trocar a ordem custa um coração, uma vez só
  if (CASAS[RECEITAS[c.receita]?.casa]?.monta !== 'prato') { const sem = (L, fora) => { L = [...L]; for (const x of fora) L.splice(L.lastIndexOf(x), 1); return L; }, A = sem(c.itens, falta), B = sem(prato.map(p => p.id), sobra), i = A.findIndex((x, k) => x !== B[k]); if (i >= 0) { n -= .15; nos.push(['ordem', B[i]]); } }
  for (const p of prato) if (p.lados) { const q = notaPonto(p, c.ponto); if (q < .85) { n -= .12 + (1 - q) * .4; nos.push(['ponto', p.id]); } }
  if (fim && veio?.tipo !== fim) { n -= .3; nos.push([fim === 'rolo' ? 'semrolo' : 'cru']); } else if (!fim && veio) { n -= .15; nos.push(['demais']); }
  if (fim === 'assado' && veio?.tipo === fim) { const q = notaLado('forno', veio.t, null); if (q < .85) { n -= .12 + (1 - q) * .4; nos.push(['forno']); } }
  if (copo && copo !== true && c.cafe && copo !== c.bebida) { n -= .11; nos.push(['sobrou', copo]); copo = false; }
  if (c.cafe && !copo) { n -= .2; nos.push(['faltou', c.bebida || 'cafe']); }
  if (!c.cafe && copo) { n -= .11; nos.push(['sobrou', copo === true ? c.bebida || 'cafe' : copo]); }
  n -= Math.min(.08, Math.max(0, espera - 75) / 60 * .08); // esperar sozinho nunca tira um coração
  return { nota: n, coracoes: n >= .9 ? 3 : n >= .62 ? 2 : 1, nos };
};
globalThis.estrelasDo = (cor, n) => { const m = cor / n; return m >= 2.75 ? 3 : m >= 2 ? 2 : 1; };

globalThis.Dia = class {
  maq = {}; // bebida saindo em cada máquina, de 0 a 1
  get cafe() { return this.maq[this.bebida] ?? null; } set cafe(v) { this.maq[this.bebida] = v; }
  constructor({ dia, receitas, melhorias = {}, casa = 'praca', nivel = {}, agrado = null }) {
    const K = CASAS[casa]; this.receitas = receitas; this.estacoes = K.mistura ? Object.keys(CASAS).filter(e => receitas.some(r => RECEITAS[r].casa === e && RECEITAS[r].itens.length)) : [casa]; this.bancada(this.estacoes[0]);
    Object.assign(this, { casa, calor: 1 + Math.min(.3, .08 * K.nivel), forno: null, dia, melhorias, nivel, agrado, extra: 0, gorjetas: 0, pedidos: montarDia(dia, receitas, casa, agrado), t: 0, feitos: 0, chegaram: 0, proximo: .6, fila: [], saindo: [], toques: [], acao: null, prato: [], copo: false, tabua: null, potes: Object.fromEntries(Object.keys(INGREDIENTES).filter(x => INGREDIENTES[x].corta).map(x => [x, 0])), ganhos: 0, coracoes: 0, perfeitos: 0, tNina: 0, estufa: [], marmitas: 0, marmita: 0, foco: null, vagas: 1 + g(melhorias, 'balcao'), prontos: [], evs: [], estado: 'aberto' });
    this.bocas = Array.from({ length: 1 + g(melhorias, 'boca') }, () => null); this.cortes = g(melhorias, 'processador') ? 1 : 4 - g(melhorias, 'faca'); this.rende = 3 + g(melhorias, 'potes');
  }
  // arruma a bancada com os ingredientes de um lugar. Só a Cozinha do Mundo troca no meio do dia
  bancada(est) { const K = CASAS[est]; Object.assign(this, { est, monta: K.monta, bebida: K.bebida, L: { ...LUGAR, ...K.lugar }, tem: usados(this.receitas.filter(r => RECEITAS[r].casa === est)) }); }
  nivelDe(c) { return this.treino ? 1 : g(this.nivel, c?.receita) || 1; }
  get cabem() { return 3 + g(this.melhorias, 'bandeja'); } // quantas sobras a bandeja guarda
  get B() { return this.bocas.length > 2 ? BOCAS3 : BOCAS; } // onde fica cada boca do fogão
  // para a campainha: 'cru', 'certo' (no ponto que o cliente quer) ou 'corre' (falta pouco para queimar)
  sinal(id, t) { const P = PONTO[id], c = this.cliente(), alvo = INGREDIENTES[id]?.pontos && c?.ponto === 'passada' && c.itens.includes(id) ? P.passada : P.ponto; return t < alvo || t >= P.queima ? 'cru' : t > P.queima - 3 ? 'corre' : 'certo'; }
  toca(x, id, t, b) { if (!g(this.melhorias, 'timer')) return; const s = this.sinal(id, t); if (s !== x.sinal) { x.sinal = s; if (s !== 'cru') this.ev('campainha', { b, corre: s === 'corre' }); } }
  ev(tipo, extra) { if (this.evs.length < 200) this.evs.push({ tipo, ...extra }); }
  // quem está sendo atendido agora. Com o balcão para dois, foco diz qual, e o prato do outro fica guardado em c.guarda
  cliente() { return this.fila.includes(this.foco) ? this.foco : this.fila.find(c => c.chegou >= 1) || null; }
  focar(c) {
    if (c === this.foco || c.chegou < 1) return; const era = this.fila.includes(this.foco) && this.foco, o = c.guarda; if (era) era.guarda = { prato: this.prato, copo: this.copo, est: this.est }; this.foco = c; c.guarda = null;
    if (o) { this.prato = o.prato; this.copo = o.copo; if (o.prato.length && o.est !== this.est) { this.bancada(o.est); this.ev('estacao'); } } else if (era) { this.prato = []; this.copo = false; }
    if (era) this.ev('foco', { c });
  }
  // o pedido ainda leva isto? Conta o que já está no prato e o que foi ao forno. Sem ninguém no balcão, devolve null
  precisa(id) { const c = this.cliente(); return c ? conta(c.itens, id) > conta(this.prato, id) + (this.forno && (!this.forno.de || this.forno.de === c.id) ? conta(this.forno.prato, id) : 0) : null; }
  // comida pronta que não é deste pedido fica na bandeja de sobras (estufa) para outro. Quando enche, a mais antiga vira marmita
  estocar(x) { this.estufa.push({ id: x.id, lados: x.lados }); this.ev('guardou', { id: x.id }); if (this.estufa.length > this.cabem) { this.estufa.shift(); this.embalar(); } }
  embalar() { const v = this.treino || this.marmitas >= 6 ? 0 : 2 + CASAS[this.casa].nivel; this.marmitas++; this.marmita += v; this.ganhos += v; this.ev('marmita', { valor: v }); }
  // cada toque vira uma ação das mãos, uma de cada vez. id: ingrediente ou lugar; i: qual frigideira
  tocar(id, i = 0) { if (this.estado !== 'aberto' || this.toques.length >= LIMITE) return false; this.toques.push([id, i]); return true; }
  nao(por) { this.ev('nao', { por }); return null; }
  aberto() { return this.prato.length > 0 && !(this.prato.length > 1 && this.prato.at(-1).id === 'pao'); } // sanduíche: tem a base e ainda não tem a tampa
  // dá para pôr isto no prato agora?
  cabe(id) { const I = INGREDIENTES[id]; return this.prato.length < 14 && !this.prato.fim && (this.monta === 'tigela' || this.monta === 'forno' ? this.prato.length ? !I.so : !!(I.base || I.frita) : this.monta === 'prato' || (this.monta === 'massa' ? this.prato.some(x => INGREDIENTES[x.id].massa) || !!INGREDIENTES[id].frita : id === 'pao' ? !this.prato.length || this.aberto() : this.aberto())); }
  naoPrato() { return this.nao(this.prato.fim ? 'pronto' : this.prato.length >= 14 ? 'lotado' : this.monta === 'tigela' || this.monta === 'forno' ? this.prato.length ? 'soprimeiro' : 'basenova' : this.monta === 'massa' ? 'basemassa' : this.prato.length ? 'fechado' : 'base'); }

  // Decide o que as mãos fazem agora. de/para: pontos do mundo; pega: o que vai na mão; solta: efeito ao pegar; faz: efeito ao chegar.
  resolver([id, i]) {
    const L = this.L, I = id !== 'cafe' && INGREDIENTES[id], A = (tipo, mao, de, para, pega, dur, faz, x) => ({ tipo, mao, de, para, pega, dur, faz, t: 0, ...x });
    if (id === 'estacao') { if (i === this.est || !this.estacoes.includes(i)) return null; if (this.prato.length) return this.nao('trocar'); this.bancada(i); this.ev('estacao'); return null; }
    if (I && !this.tem.has(id)) return null;
    if (id === 'prato' && this.monta === 'tigela') { // enrola o sushi
      const P = this.prato; if (P[0]?.id !== 'alga' || P.fim) return null; if (P.length < 3) return this.nao('rolovazio');
      return A('enrolar', 'd', L.prato, L.prato, null, .85, () => { P.fim = { tipo: 'rolo' }; this.ev('enrolou'); });
    }
    if ((id === 'forno' || id === 'prato') && L.forno) {
      const f = this.forno; if (f) { const dono = f.de && this.fila.find(c => c.id === f.de); if (dono) this.focar(dono); if (this.prato.length) return this.nao('pratocheio'); return A('desenfornar', 'd', L.forno, L.prato, { prato: f.prato }, .85, () => { this.prato = f.prato; this.ev('desenfornou'); }, { solta: () => { f.prato.fim = { tipo: 'assado', t: f.t }; this.forno = null; } }); }
      const P = this.prato; if (!P.length) return this.nao('fornovazio'); if (P.fim) return this.nao('pronto'); if (!INGREDIENTES[P[0].id].assa || P.length < 2) return this.nao('naoassa');
      return A('assar', 'd', L.prato, L.forno, { prato: P }, .85, () => { this.forno = { prato: P, t: 0, de: this.cliente()?.id }; this.ev('assar'); }, { solta: () => { this.prato = []; } });
    }
    if (id === 'tabua') return this.tabua ? this.cortar(this.tabua.id) : this.nao('tabua');
    if (I?.corta) {
      if (this.potes[id] > 0 && !I.frita) { if (!this.cabe(id)) return this.naoPrato(); return A('por', 'e', L[id], L.prato, { id }, .62, () => this.por({ id }), { solta: () => { this.potes[id]--; } }); }
      if (!(this.potes[id] > 0)) { if (this.tabua) return this.tabua.id === id ? this.cortar(id) : this.nao('ocupada'); return A('buscar', 'e', L[id], L.tabua, { id, inteiro: true }, .62, () => { this.tabua = { id, n: 0 }; this.ev('tabua', { id }); }); }
    }
    if (I?.frita) {
      const b = this.bocas.findIndex(x => !x); if (b < 0) return this.nao('cheia');
      return A('fritar', 'd', L[id], this.B[b], { id, cru: true }, .66, () => { this.bocas[b] = { id, lado: 0, lados: Array(I.lados).fill(0) }; this.ev('fritar', { id, b, massa: I.massa }); }, { boca: b, solta: I.corta ? () => { this.potes[id]--; } : null });
    }
    if (id === 'cafe') {
      if (!this.tem.has(this.bebida)) return null;
      if (this.cafe == null) return this.copo ? this.nao('copo') : A('ligar', 'd', L.cafe, L.cafe, null, .5, () => { this.cafe = 0; this.ev('cafe'); });
      if (this.cafe < 1) return this.nao('passando');
      return A('pegarcafe', 'd', L.cafe, L.copo, { id: this.bebida }, .75, () => { this.copo = this.bebida; this.ev('copo'); }, { solta: () => { this.cafe = null; } });
    }
    if (I) { // o resto vai direto para o prato
      if (!this.cabe(id)) return this.naoPrato();
      return A('por', L[id][0] > 640 ? 'd' : 'e', L[id], L.prato, { id, concha: I.concha, topo: id === 'pao' && this.prato.length > 0 }, .6, () => this.por({ id }));
    }
    if (id === 'boca') {
      const b = this.bocas[i], F = this.B[i]; if (!b) return null;
      if (b.lado < b.lados.length - 1) return A('virar', 'd', F, F, { espatula: true }, .55, () => { b.lado++; b.virou = this.t; this.ev('virar', { b: i }); }, { boca: i });
      if (this.precisa(b.id) === false) { // não é deste pedido
        if (crua(b)) return this.nao('esperaponto'); const x = { id: b.id, lados: b.lados }, serve = boa(b);
        return A('tirar', 'd', F, serve ? L.estufa : L.lixo, { ...x, espatula: true }, .75, () => serve ? this.estocar(x) : this.ev('lixo'), { boca: i, solta: () => { this.bocas[i] = null; } });
      }
      if (!this.cabe(b.id)) return this.naoPrato();
      return A('tirar', 'd', F, L.prato, { id: b.id, lados: b.lados, espatula: true }, .75, () => this.por({ id: b.id, lados: b.lados }), { boca: i, solta: () => { this.bocas[i] = null; } });
    }
    if (id === 'estufa') { // guarda o que foi para o prato por engano, ou pega o que o pedido precisa
      const c = this.cliente(), P = this.prato, u = P.at(-1), E = this.estufa; if (u && !P.fim && boa(u) && c && conta(P, u.id) > conta(c.itens, u.id)) return this.resolver(['desfazer']);
      if (!E.length) return this.nao('estufavazia'); if (!c) return this.nao('ninguem'); const x = this.daEstufa(c)[0]; if (!x) return this.nao('estufanada'); if (!this.cabe(x.id)) return this.naoPrato();
      return A('tirar', 'd', L.estufa, L.prato, { id: x.id, lados: x.lados, espatula: true }, .75, () => this.por({ id: x.id, lados: x.lados, guardada: true }), { solta: () => { E.splice(E.indexOf(x), 1); } });
    }
    if (id === 'desfazer') { // o último item volta para onde estava: a comida do fogo volta para o fogo ou vai para a estufa, e a fatia volta para o pote
      const P = this.prato, x = P.at(-1); if (!x) return this.nao('vazio');
      if (P.fim) return P.fim.tipo === 'assado' ? this.nao('assou') : A('enrolar', 'd', L.prato, L.prato, null, .6, () => { delete P.fim; P.solto = true; this.ev('desfez', { id: 'alga' }); });
      const J = INGREDIENTES[x.id], b = J.frita ? this.bocas.findIndex(y => !y) : -1, c = this.cliente();
      if (J.frita && boa(x) && (b < 0 || x.guardada || c && conta(P, x.id) > conta(c.itens, x.id))) return A('desfazer', 'd', L.prato, L.estufa, { ...x, espatula: true }, .55, () => { this.estocar(x); this.ev('desfez', { id: x.id }); }, { solta: () => { this.prato.pop(); } });
      if (J.frita && b < 0) return this.nao('semvolta');
      const para = J.frita ? this.B[b] : L[x.id]; return A('desfazer', para[0] > 640 ? 'd' : 'e', L.prato, para, { ...x, concha: J.concha, espatula: J.frita, topo: x.id === 'pao' && this.prato.length > 1 }, .55, () => { if (J.frita) this.bocas[b] = { id: x.id, lado: x.lados.length - 1, lados: x.lados }; else if (J.corta) this.potes[x.id]++; this.ev('desfez', { id: x.id }); }, { solta: () => { this.prato.pop(); } });
    }
    if (id === 'lixo') return this.prato.length || this.copo ? A('lixo', 'd', L.prato, L.lixo, { prato: this.prato }, .85, () => this.ev('lixo'), { solta: () => { if (!this.prato.fim) this.prato.filter(boa).forEach(x => this.estocar(x)); this.prato = []; this.copo = false; } }) : null;
    if (id === 'foco' || id === 'cliente' && i) { const o = this.fila.find(c => c.id === i); if (o && o !== this.cliente()) { this.focar(o); return null; } if (id === 'foco') return null; }
    if (id === 'cliente' || id === 'sino') {
      const c = this.cliente(); if (!c) return this.nao('ninguem'); if (!this.prato.length) return this.nao('vazio');
      return A('servir', 'd', L.prato, [640 + this.lado(c) * 205, 385], { prato: this.prato, copo: this.copo }, 1, () => this.entregar(), { solta: a => { a.servido = [this.prato, this.copo]; this.prato = []; this.copo = false; } });
    }
    return null;
  }
  cortar(id) {
    const T = LUGAR.tabua; return { tipo: 'cortar', mao: 'd', de: T, para: T, pega: { faca: true }, dur: .3, t: 0, faz: () => {
      if (!this.tabua) return; this.tabua.n++; this.ev('corte', { id });
      if (this.tabua.n >= this.cortes) { this.potes[id] += this.rende; this.tabua = null; this.ev('fatiou', { id, n: this.rende }); }
    } };
  }
  lado(c) { return c.lugar > .5 ? 1 : 0; } // em qual dos dois lugares do balcão a pessoa está
  // o que há na estufa para este pedido, começando pelo que entra primeiro no prato e pelo ponto que ele quer
  daEstufa(c) { return this.estufa.filter(x => this.precisa(x.id)).sort((a, b) => c.itens.indexOf(a.id) - c.itens.indexOf(b.id) || notaPonto(b, c.ponto) - notaPonto(a, c.ponto)); }
  // esteira de mestre: o sushi está igual ao pedido? Quem desfez o rolo (solto) decide sozinho quando enrolar de novo
  enrolaSo() { const c = this.cliente(), P = this.prato; return !!c && this.monta === 'tigela' && RECEITAS[c.receita].fim === 'rolo' && !P.fim && !P.solto && P.map(x => x.id).join() === c.itens.join(); }
  por(x) { this.prato.solto = false; this.prato.push(x); this.ev('por', { id: x.id }); }
  entregar() {
    const c = this.cliente(), [prato, copo] = this.acao.servido, a = avaliar(c, prato, copo, g(this.melhorias, 'tonico') ? 0 : c.espera);
    const A = this.agrado, mais = A?.id === 'flores' && a.coracoes === 3 || A?.id === 'prato' && A.prato === c.receita ? 1.2 : 1, preco = precoDe(c.receita, this.nivelDe(c)) + (c.cafe && copo ? RECEITAS[c.bebida].preco : 0) + c.mudou.filter(m => m[0] !== 'sem').length * (3 + CASAS[this.casa].nivel * 2), base = this.treino ? 0 : preco * (CASAS[this.casa].mistura ? 1.4 : 1) * [0, .6, 1, 1.35][a.coracoes], v = Math.round(base * mais), frias = prato.filter(x => x.guardada).length, menos = frias && v ? Math.max(1, Math.round(v * (g(this.melhorias, 'termica') ? Math.min(.2, frias * .1) : Math.min(.5, frias * .25)))) : 0; // comida da bandeja está fria: vale menos moedas, mas não tira coração. A tampa térmica segura o calor
    this.fila.splice(this.fila.indexOf(c), 1); this.foco = null; this.prontos.push(c.n);
    this.extra += A?.id === 'musica' ? c.n >= clientesDoDia(this.dia, this.casa) ? v - menos : 0 : v - Math.round(base); // o que o agrado do dia rendeu
    const gorjeta = g(this.melhorias, 'tonico') && a.coracoes === 3 && v ? Math.max(1, Math.round((v - menos) * GORJETA)) : 0; this.gorjetas += gorjeta; // o Tonico anima a fila, e quem sai feliz deixa um extra
    this.ganhos += v - menos + gorjeta; this.coracoes += a.coracoes; this.feitos++; if (a.coracoes === 3) this.perfeitos++;
    Object.assign(c, { sai: 0, lado: this.lado(c), prato, copo, monta: this.monta, ...a, valor: v - menos + gorjeta, menos, gorjeta, frase: (this.dia + this.feitos) % FALAS[a.coracoes].length }); this.saindo.push(c);
    this.ev('servir', { c, coracoes: a.coracoes, valor: v - menos + gorjeta, menos, gorjeta, nos: a.nos });
  }

  passo(dt) {
    if (this.estado !== 'aberto') return; this.t += dt;
    if (this.chegaram < this.pedidos.length && this.fila.length < FILA && (this.proximo -= dt * (this.fila.length ? 1 : 3)) <= 0) {
      this.fila.push({ ...this.pedidos[this.chegaram++], id: this.chegaram, chegou: 0, espera: 0, lugar: this.fila.length + 1.5 }); this.proximo = Math.max(11, 20 - this.dia * .6); this.ev('chegou');
    }
    // o próximo só encosta depois que o anterior provar e sair do lugar dele
    const livres = [0, 1, 2, 3, 4, 5].filter(l => !this.saindo.some(c => c.sai < 2.4 && c.lado === l));
    this.fila.forEach((c, i) => {
      c.lugar += (livres[i] - c.lugar) * Math.min(1, dt * 2.6); if (i >= this.vagas) return;
      if (c.chegou < 1) { if (c.lugar < this.vagas - .88 && Math.abs(c.lugar - livres[i]) < .12 && (c.chegou += dt * 2.5) >= 1) this.ev('pediu', { c }); } else c.espera += dt;
    });
    if (!this.foco) { const c = this.fila.find(x => x.chegou >= 1); if (c) this.focar(c); }
    for (const c of this.saindo) c.sai += dt; this.saindo = this.saindo.filter(c => c.sai < 4);
    this.bocas.forEach((b, i) => {
      if (!b) return; const P = PONTO[b.id], a = b.lados[b.lado], n = a + dt * (a > P.ponto ? this.calor : 1) * (g(this.melhorias, 'ferro') && a > P.ponto + 3 ? .7 : 1);
      if (a < P.ponto && n >= P.ponto) this.ev('ponto', { b: i }); if (a < P.queima && n >= P.queima) this.ev('queimou', { b: i, massa: INGREDIENTES[b.id].massa }); b.lados[b.lado] = n; this.toca(b, b.id, n, i);
    });
    for (const b in this.maq) if (this.maq[b] != null && this.maq[b] < 1 && (this.maq[b] += dt / (6 - 2 * g(this.melhorias, 'maquina'))) >= 1) { this.maq[b] = 1; this.ev('cafepronto'); }
    if (this.forno) { const P = PONTO.forno, a = this.forno.t, n = this.forno.t = a + dt * (a > P.ponto ? this.calor * (g(this.melhorias, 'pedra') ? .5 : 1) : 1); if (a < P.ponto && n >= P.ponto) this.ev('fornopronto'); if (a < P.queima && n >= P.queima) this.ev('fornoqueimou'); this.toca(this.forno, 'forno', n); }
    if (g(this.melhorias, 'nina') && (this.tNina += dt) > 13) {
      const id = Object.keys(this.potes).filter(x => this.tem.has(x) && this.potes[x] < 2).sort((a, b) => this.potes[a] - this.potes[b])[0]; if (id) { this.potes[id]++; this.tNina = 0; this.ev('nina', { id }); }
    }
    while (!this.acao && this.toques.length) this.acao = this.resolver(this.toques.shift());
    if (!this.acao && g(this.melhorias, 'mestre') && this.enrolaSo()) this.acao = this.resolver(['prato']);
    const a = this.acao; if (a) {
      a.t += dt / a.dur * (1 + .15 * g(this.melhorias, 'avental')); if (a.solta && a.t >= .42) { a.solta(a); a.solta = null; } if (a.faz && a.t >= .86) { a.faz(); a.faz = null; } if (a.t >= 1) this.acao = null;
    }
    if (this.feitos >= this.pedidos.length && !this.saindo.length && !this.acao) { while (this.estufa.length) { this.estufa.pop(); this.embalar(); } this.estado = 'fechado'; this.estrelas = estrelasDo(this.coracoes, this.feitos); this.ev('fim'); }
  }

  // Próximo passo certo, para o tutorial e para o robô de testes. Devolve [lugar, frigideira] ou null para esperar.
  guia() {
    const c = this.cliente(); if (!c) return null; const falta = [...c.itens], P = this.prato, livre = this.monta === 'prato', R = RECEITAS[c.receita], volta = () => [P.fim ? P.fim.tipo === 'rolo' ? 'desfazer' : 'lixo' : INGREDIENTES[P.at(-1).id].frita && !boa(P.at(-1)) ? 'lixo' : 'desfazer'];
    if (R.casa !== this.est && this.estacoes.length > 1) return P.length ? volta() : ['estacao', R.casa];
    if (!P.length && this.copo && this.copo !== true && !(c.cafe && this.copo === c.bebida)) return ['lixo'];
    const bebe = () => c.cafe && !this.copo && (this.cafe == null || this.cafe >= 1) ? ['cafe'] : null;
    if (P.fim && P.fim.tipo !== R.fim) return volta(); if (this.forno && R.fim === 'assado' && !P.fim) return P.length ? volta() : this.forno.t >= PONTO.forno.ponto + .4 ? ['forno'] : bebe();
    for (const p of P) { const i = livre ? falta.indexOf(p.id) : falta[0] === p.id ? 0 : -1; if (i < 0) return volta(); falta.splice(i, 1); }
    const pao = this.monta === 'sanduiche', vez = id => livre ? falta.includes(id) : falta[0] === id; // vez: já é a hora deste no prato?
    const seg = id => PONTO[id] && (INGREDIENTES[id].pontos && c.ponto === 'passada' ? PONTO[id].passada : PONTO[id].ponto) + .4, resta = b => Math.max(0, seg(b.id) - b.lados[b.lado]) + (b.lados.length - 1 - b.lado) * seg(b.id);
    const cedo = id => !livre && Math.max(0, ...this.bocas.filter(b => b && falta.indexOf(b.id) >= 0 && falta.indexOf(b.id) < falta.indexOf(id)).map(resta)) > seg(id) * INGREDIENTES[id].lados + 3; // ficaria pronto muito antes da vez dele
    const pronto = id => this.estufa.filter(x => x.id === id && notaPonto(x, c.ponto) >= .85).length; if (falta.some(id => pronto(id) && vez(id) && this.cabe(id)) && vez(this.daEstufa(c)[0].id)) return ['estufa'];
    for (const [i, b] of this.bocas.entries()) if (b) {
      const q = PONTO[b.id], alvo = INGREDIENTES[b.id].pontos && c.ponto === 'passada' ? q.passada : q.ponto;
      if (b.lados[b.lado] >= alvo + .4 && (b.lado < b.lados.length - 1 || this.cabe(b.id) && vez(b.id))) return ['boca', i];
    }
    const corta = id => INGREDIENTES[id].corta && !this.potes[id], fogo = [...new Set(falta)].filter(id => INGREDIENTES[id].frita && falta.filter(x => x === id).length > this.bocas.filter(b => b?.id === id).length + pronto(id)).sort((a, b) => !!INGREDIENTES[b].massa - !!INGREDIENTES[a].massa);
    if (this.bocas.includes(null)) { const id = fogo.find(x => !corta(x) && !cedo(x)); if (id) return [id]; } else if (fogo.length) { const i = this.bocas.findIndex(b => !falta.includes(b.id) && (b.lado < b.lados.length - 1 ? b.lados[b.lado] > PONTO[b.id].ponto : !crua(b))); if (i >= 0) return ['boca', i]; } // sobrou algo de outro pedido no fogo
    if (pao && !P.length) return ['pao'];
    for (const id of falta) if (id !== 'pao' && (INGREDIENTES[id].frita ? corta(id) && !pronto(id) : corta(id) || this.cabe(id) && vez(id))) return [this.tabua && corta(id) ? 'tabua' : id];
    if (!falta.length && R.fim && !P.fim) return [R.fim === 'rolo' ? 'prato' : 'forno'];
    if (bebe()) return bebe();
    if (falta.some(x => x !== 'pao')) return null; if (falta.length) return ['pao'];
    return c.cafe && !this.copo ? null : ['cliente'];
  }
  // Ponto de retomada: tirado depois de cada cliente. Ao voltar, os que faltam chegam de novo.
  guardar() { return { v: 1, casa: this.casa, dia: this.dia, receitas: this.receitas, feitos: this.feitos, ganhos: this.ganhos, coracoes: this.coracoes, perfeitos: this.perfeitos, potes: { ...this.potes }, estufa: [...this.estufa], prontos: [...this.prontos], marmitas: this.marmitas, marmita: this.marmita, agrado: this.agrado, extra: this.extra, gorjetas: this.gorjetas }; }
  retomar(o) { const L = this.pedidos, f = o.prontos || L.slice(0, o.feitos).map(c => c.n); this.pedidos = [...f.map(n => L.find(c => c.n === n)).filter(Boolean), ...L.filter(c => !f.includes(c.n))]; Object.assign(this, { prontos: [...f], estufa: [...o.estufa || []], marmitas: o.marmitas || 0, marmita: o.marmita || 0, extra: o.extra || 0, gorjetas: o.gorjetas || 0 });
    Object.assign(this, { feitos: o.feitos, chegaram: o.feitos, ganhos: o.ganhos, coracoes: o.coracoes, perfeitos: o.perfeitos, potes: { ...this.potes, ...o.potes } }); }
};
}
