// Desenha a partida em camadas: restaurante, clientes, bancada, comida, mãos e efeitos.
{
const A = Arte, { TAU, em, ci, li, sv, bx } = A, suave = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const LARGO = 340, ALTURA_COMIDA = { por: -40, tirar: -46, fritar: -26, buscar: -20 };
const Q = i => ({ x: 630 + (i <= 0 ? i * 90 : 205 + (i - 1) * 128), e: 1.12 - Math.max(0, Math.min(3, i)) * .13, y: 350 - Math.max(0, Math.min(3, i)) * 6 }); // lugar na fila
const entre = i => { const a = Math.floor(i), k = i - a, p = Q(a), q = Q(a + 1); return { x: mix(p.x, q.x, k), y: mix(p.y, q.y, k), e: mix(p.e, q.e, k) }; };
const qual = (copo, p) => copo === true ? p.bebida : copo; // que bebida está no copo
globalThis.Tela = class {
  constructor(cv) { this.cv = cv; this.g = cv.getContext('2d'); this.t = 0; this.fx = []; this.maos = { e: { x: 470, y: 700, ini: null, pose: 'aberta' }, d: { x: 800, y: 705, ini: null, pose: 'aberta' } }; this.caiu = 9; this.antes = null; }
  medir(p) {
    const w = this.cv.clientWidth || innerWidth, h = this.cv.clientHeight || innerHeight, d = Math.min(2, devicePixelRatio || 1); this.cv.width = Math.round(w * d); this.cv.height = Math.round(h * d);
    const e = Math.min(w / LARGURA, h / ALTURA); Object.assign(this, { w, h, d, e, x: (w - LARGURA * e) / 2, y: (h - ALTURA * e) * .7 }); this.fundoY = (h - this.y) / e;
    this.L = p.L; this.B = p.B; A.louca = p.decor?.prato; A.avental = p.melhorias.avental; A.mestre = p.melhorias.mestre; const camada = f => { const c = A.canvas(this.cv.width, this.cv.height), g = c.getContext('2d'); this.mundoEm(g); f(g, p); return c; }; this.camada = camada; this.fundo = camada(A.parede); this.balcao = camada(A.bancada);
  }
  trocar(p) { this.L = p.L; this.balcao = this.camada(A.bancada); } // só a bancada muda
  mundoEm(g) { g.setTransform(this.e * this.d, 0, 0, this.e * this.d, this.x * this.d, this.y * this.d); }
  mundo(px, py) { return { x: (px - this.x) / this.e, y: (py - this.y) / this.e }; }
  naTela(x, y) { return { x: this.x + x * this.e, y: this.y + y * this.e }; }
  // o que está debaixo do dedo: o mais próximo, entre os que o toque alcança
  pessoaEm(c) { return entre(c.lugar).x; }
  alvo(p, px, py) {
    const { x, y } = this.mundo(px, py); let m = null, md = 1; const ve = (id, [a, b, r], i) => { const d = Math.hypot(x - a, (y - b) * 1.15) / r; if (d < md) { md = d; m = [id, i]; } };
    for (const id in p.L) if ((id === 'cafe' ? p.tem.has(p.bebida) : !INGREDIENTES[id] || p.tem.has(id)) && (id !== 'tabua' || p.tabua) && id !== 'copo' && !(id === 'cliente' && p.vagas > 1 && p.cliente()) && (id !== 'prato' || p.prato.length && (p.monta === 'tigela' && p.prato[0].id === 'alga' || p.L.forno && INGREDIENTES[p.prato[0].id].assa) && !p.prato.fim)) ve(id, p.L[id]); p.bocas.forEach((b, i) => ve('boca', p.B[i], i));
    if (p.vagas > 1) for (const c of p.fila) if (c.chegou >= 1) { ve('cliente', [this.pessoaEm(c), 205, 108], c.id); ve('cliente', [this.pessoaEm(c) + 8, 356, 46], c.id); } // com o balcão para dois, o toque diz qual pessoa
    return m;
  }
  add(dur, f, atraso = 0) { if (this.fx.length < 120) this.fx.push({ t: -atraso, dur, f }); }
  texto(x, y, txt, cor, tam = 30) { this.add(1.3, (g, k) => { g.globalAlpha = Math.min(1, 3 - k * 3); g.font = `800 ${tam}px Grandstander,sans-serif`; g.textAlign = 'center'; g.lineWidth = 8; g.strokeStyle = A.tinta; g.lineJoin = 'round'; g.strokeText(txt, x, y - k * 46); g.fillStyle = cor; g.fillText(txt, x, y - k * 46); }); }
  pingos(x, y, n, cor, f = 60, r = 5) { for (let i = 0; i < n; i++) { const a = -Math.random() * Math.PI, v = f * (.5 + Math.random()), vx = Math.cos(a) * v, vy = Math.sin(a) * v; this.add(.55, (g, k) => { g.globalAlpha = 1 - k; g.fillStyle = cor; g.beginPath(); g.arc(x + vx * k, y + vy * k + 90 * k * k, r * (1 - k * .5), 0, TAU); g.fill(); }); } }
  fumaca(x, y, cor = '#ffffff', a = .3, r = 16) { const s = Math.random() * 6; this.add(1.7, (g, k) => { g.globalAlpha = Math.max(0, a * 2.2 * Math.sin(Math.min(1, k * 1.1) * Math.PI)); A.brilho(g, x + Math.sin(k * 4 + s) * 12, y - k * 90, r * (1.1 + k * 1.6), cor.length < 7 ? '#ffffff' : cor); }); }
  evento(e) {
    const B = e.b != null && this.B[e.b], T = LUGAR.tabua, P = LUGAR.prato;
    if (e.tipo === 'por') { this.caiu = 0; if (A.PINGO[e.id]) this.pingos(P[0], P[1] - 34, 7, A.PINGO[e.id], 46, 4); } if (e.tipo === 'foco') this.troca = { t: 0, x: this.pessoaEm(e.c) }; if (e.tipo === 'guardou') this.anel(LUGAR.estufa[0], LUGAR.estufa[1] - 6, 60, '#bfe3ea');
    if (e.tipo === 'marmita') { const [x, y] = LUGAR.estufa, n = this.fx.filter(f => f.marmita).length; this.add(1.3, (g, k) => { g.globalAlpha = Math.min(1, 3 - k * 3); em(g, x, y - 30 - k * 70, 0, .8, () => A.marmita(g)); }, n * .35); this.fx.at(-1).marmita = 1; if (e.valor) this.texto(x, y - 62, '+' + e.valor, '#ffd766', 26); }
    if (e.tipo === 'corte') { this.pingos(T[0] - 10, T[1] - 20, 4, A.CORTE[e.id][1], 50, 4); this.bate = .12; } if (e.tipo === 'fatiou' || e.tipo === 'nina') { const L = this.L[e.id]; this.texto(L[0], L[1] - 60, '+' + (e.n || 1), '#ffe9b8'); }
    if (e.massa && e.tipo === 'fritar') this.pingos(B[0], B[1] - 40, 9, '#d5f0f0', 80, 4.5); else if (e.tipo === 'fritar' || e.tipo === 'virar') { this.pingos(B[0], B[1] - 14, 9, '#ffe2a0', 80, 3.6); for (let i = 0; i < 3; i++) this.fumaca(B[0] + i * 26 - 26, B[1] - 24); } if (e.tipo === 'ponto') this.anel(B[0], B[1] - 8, 88, '#9ed070'); if (e.tipo === 'queimou' && !e.massa) for (let i = 0; i < 5; i++) this.fumaca(B[0] + i * 16 - 32, B[1] - 24, '#5a5050', .5, 20);
    if (e.tipo === 'enrolou') this.anel(P[0], P[1], 130, '#9ed070'); if (this.L.forno) { const [x, y] = this.L.forno; if (e.tipo === 'fornopronto') this.anel(x, y, 150, '#9ed070'); if (e.tipo === 'fornoqueimou') for (let i = 0; i < 6; i++) this.fumaca(x + i * 30 - 75, y - 40, '#5a5050', .5, 20); if (e.tipo === 'desenfornou') for (let i = 0; i < 4; i++) this.fumaca(P[0] + i * 30 - 45, P[1] - 30); }
    if (e.tipo === 'cafepronto') this.anel(LUGAR.cafe[0], LUGAR.cafe[1], 80, '#9ed070'); if (e.tipo === 'lixo') this.pingos(LUGAR.lixo[0], LUGAR.lixo[1] - 26, 6, '#d6a067', 60, 5);
    if (e.tipo === 'servir') { const cor = ['#dd4f39', '#e9705a']; for (let i = 0; i < e.coracoes; i++) { const x = Q(e.c.lado).x + (i - (e.coracoes - 1) / 2) * 62; this.add(1.7, (g, k) => { const s = suave(k * 5) * (1 + Math.sin(k * 14) * .05); g.globalAlpha = Math.min(1, 3 - k * 3); em(g, x, 66 - k * 42, 0, .62 * s, () => A.coracao(g, cor[0], 5)); }, .9 + i * .2); } if (e.valor) setTimeout(() => this.texto(790 + e.c.lado * 160, 330, '+' + e.valor, '#ffd766', 40), 900); }
  }
  anel(x, y, r, cor) { this.add(.6, (g, k) => { g.globalAlpha = 1 - k; g.strokeStyle = cor; g.lineWidth = 9 * (1 - k) + 1; g.beginPath(); g.ellipse(x, y, r * (.7 + k * .5), r * .5 * (.7 + k * .5), 0, 0, TAU); g.stroke(); }); }

  // ---- mãos ----
  moverMaos(p, dt) {
    const a = p.acao, M = this.maos, solta = Math.min(1, dt * 7), Y = Math.max(0, this.fundoY - 720) * .5; M.e.pega = M.d.pega = null;
    if (a !== this.antes) { this.antes = a; if (a) for (const k of ['e', 'd']) M[k].ini = [M[k].x, M[k].y]; }
    const volta = (m, x, y, v = solta) => { m.x += (x - m.x) * v; m.y += (y - m.y) * v; }, desc = k => k === 'e' ? [470, 712 + Y] : [806, 716 + Y], oscila = Math.sin(this.t * 1.6) * 3;
    for (const k of ['e', 'd']) {
      const m = M[k], meu = a && (a.mao === k || a.tipo === 'servir' || a.tipo === 'enrolar'); if (!meu) { m.pose = 'aberta'; if (a?.tipo === 'cortar' && k === 'e') { volta(m, LUGAR.tabua[0] - 66, LUGAR.tabua[1] + 10, dt * 16); m.pose = 'pega'; } else volta(m, desc(k)[0], desc(k)[1] + oscila * (k === 'e' ? 1 : -1)); continue; }
      const t = a.t, [ix, iy] = m.ini, lado = a.tipo === 'servir' || a.tipo === 'enrolar' ? (k === 'e' ? -104 : 104) : 0;
      if (a.tipo === 'cortar') { const T = LUGAR.tabua, n = p.tabua?.n || 0, x = T[0] + 84 - n * 16, c = t < .5 ? mix(iy > T[1] + 40 ? 0 : 0, -46, suave(t * 2)) : mix(-46, 6, suave((t - .5) * 2.6)); volta(m, x, T[1] + c, Math.min(1, dt * 24)); m.pose = 'punho'; m.pega = { faca: true }; continue; }
      if (a.tipo === 'virar') { const [fx, fy] = a.de, k2 = suave(t / .4), g = t > .4 ? Math.sin((t - .4) / .6 * Math.PI) : 0; m.x = mix(ix, fx + 30, k2); m.y = mix(iy, fy + 92, k2) - g * 34; m.pose = 'punho'; m.pega = { espatula: true, gira: -g * .5 }; continue; }
      const esp = a.pega?.espatula || a.pega?.concha, massa = INGREDIENTES[a.pega?.id]?.massa, dy = esp ? 86 : a.tipo === 'servir' || a.tipo === 'lixo' ? 34 : 34, d1 = [a.de[0] + lado, a.de[1] + dy], d2 = [a.para[0] + lado, a.para[1] + dy + (ALTURA_COMIDA[a.tipo] || 0)];
      if (t < .4) { const q = suave(t / .4); m.x = mix(ix, d1[0], q); m.y = mix(iy, d1[1], q); m.pose = esp ? 'punho' : 'aberta'; } else { const q = suave((t - .42) / .44); m.x = mix(d1[0], d2[0], q); m.y = mix(d1[1], d2[1], q) - Math.sin(q * Math.PI) * (a.tipo === 'servir' ? 10 : a.tipo === 'enrolar' ? 24 : 46); m.pose = esp ? 'punho' : t < .86 ? 'pega' : 'aberta'; }
      if (a.tipo === 'ligar') m.pose = 'aberta'; if (esp) m.pega = { espatula: a.pega.espatula, concha: a.pega.concha, massa }; if (t >= .42 && t < .86 && a.pega && !(a.tipo === 'servir' && k === 'e')) m.pega = { ...a.pega, tipo: a.tipo, massa, vira: a.tipo === 'por' && INGREDIENTES[a.pega.id]?.garrafa ? suave((t - .58) / .16) : 0 };
    }
  }
  mao(g, k, p) {
    const m = this.maos[k], ox = (k === 'e' ? 330 : 960) + (m.x - (k === 'e' ? 470 : 806)) * .42, oy = Math.max(this.fundoY + 90, m.y + 250), r = Math.atan2(m.y - oy, m.x - ox) + Math.PI / 2, x = m.pega, s = k === 'e' ? -1 : 1;
    const dentro = f => em(g, m.x, m.y, r * .8, 1, () => { g.scale(s, 1); f(); });
    if (x?.prato) { const px = m.x - (x.tipo === 'servir' ? 104 : 0), py = m.y - 34; em(g, px, py, 0, x.tipo === 'servir' ? 1 : .9, () => { if (x.tipo === 'servir') { A.pratoVazio(g); A.capricho(g, p.nivelDe(p.cliente())); } A.montar(g, p.monta, x.prato); }); if (x.copo) em(g, px - 116, py - 12, 0, .8, () => A.ITENS[qual(x.copo, p)](g)); }
    dentro(() => A.maoAtras(g, m.pose)); if (x?.concha) em(g, m.x, m.y, 0, 1, () => A.concha(g, x.id)); else if (x?.espatula) em(g, m.x, m.y, x.gira || 0, 1, () => { (x.massa ? A.escumadeira : A.espatula)(g); if (x.id) em(g, 0, -84, 0, .96, () => A.desenhaItem(g, x)); }); else if (x?.faca) em(g, m.x, m.y - 14, -.16, 1, () => A.faca(g)); else if (x?.id && A.FRASCO[x.id]) em(g, m.x, m.y - 40, -2.3 * x.vira, .8, () => A.FRASCO[x.id](g)); else if (x?.id) em(g, m.x, m.y - (INGREDIENTES[x.id].bebida ? 26 : 44), 0, x.inteiro || x.cru && x.id === 'ovo' ? 1 : .92, () => A.desenhaItem(g, x));
    A.braco(g, m.x, m.y, ox, oy); dentro(() => A.maoFrente(g, m.pose));
  }

  // ---- partida ----
  boca(g, p, i) {
    const b = p.bocas[i], [x, y, , tam = 1] = p.B[i]; em(g, x, y, 0, tam, () => {
      for (let k = 0; b && k < 9; k++) { const a = k * TAU / 9, h = 9 + Math.sin(this.t * 13 + k * 2) * 3; ci(g, '#6fb7e8', Math.cos(a) * 62, 12 + Math.sin(a) * 28, 5, h, 0); } if (b && INGREDIENTES[b.id].massa) { A.panela(g, this.t + i, { id: b.id, lados: b.lados }); return; } A.frigideira(g, p.melhorias.ferro);
      if (!b) return; const v = b.virou != null ? Math.min(1, (p.t - b.virou) / .35) : 1, sobe = Math.sin(v * Math.PI) * 46, t = b.lado && b.lados.length > 1 ? Math.max(b.lados[0], b.lados[1] * .5) : b.lados[0] * (b.lados.length > 1 ? .55 : 1); // o lado de cima só muda de cor depois de virar
      g.save(); g.translate(0, -8 - sobe + Math.sin(this.t * 30) * .5); g.scale(.92, v < 1 ? Math.max(.15, Math.abs(Math.cos(v * Math.PI))) : .92); A.desenhaItem(g, { id: b.id, lados: [t] }); g.restore();
      for (let k = 0; k < 6; k++) { const f = (this.t * 2.4 + k * .37) % 1, a = k * 1.05 + Math.floor(this.t * 2.4 + k * .37); g.globalAlpha = 1 - f; ci(g, '#ffe9b0', Math.cos(a) * 64, -6 + Math.sin(a) * 30, 2.5 + f * 3, 2 + f * 2, 0); } g.globalAlpha = 1;
    });
    if (b && Math.random() < (INGREDIENTES[b.id].massa ? .08 : .035)) this.fumaca(x + (Math.random() - .5) * 50, y - 26, !INGREDIENTES[b.id].massa && estadoDe(b.id, b.lados[b.lado]) === 'queimada' ? '#5a5050' : '#fff');
  }
  relogio(g, p, i, b = p.bocas[i], onde = p.B[i]) { // mostrador do ponto: cru, ao ponto, bem passada e queimada
    if (!b) return; const [mx, my, , tam = 1] = onde; g.save(); g.translate(mx, my); g.scale(tam < 1 ? .82 : 1, tam < 1 ? .9 : 1); const x = 0, y = 0, P = PONTO[b.id], fim = P.queima + 4, t = Math.min(fim, b.lados[b.lado]), w = 122, X = v => x - w / 2 + v / fim * w, Y = y - 92; bx(g, '#fbf3e2', x - w / 2 - 8, Y - 13, w + 16, 26, 13, 3.4); const F = !INGREDIENTES[b.id]?.pontos ? [[0, P.ponto, '#efc9a0'], [P.ponto, P.queima, '#8fc466'], [P.queima, fim, '#5a4038']] : [[0, P.ponto, '#efa593'], [P.ponto, P.passada, '#8fc466'], [P.passada, P.queima, '#c98a45'], [P.queima, fim, '#5a4038']];
    g.save(); g.beginPath(); g.roundRect(x - w / 2, Y - 6, w, 12, 6); g.clip(); for (const [a, c, cor] of F) { g.fillStyle = cor; g.fillRect(X(a), Y - 6, X(c) - X(a), 12); } g.restore(); sv(g, A.tinta, `M${X(t)} ${Y + 5}L${X(t) - 9} ${Y - 16}H${X(t) + 9}Z`, 0); if (b.lados.length > 1) for (const k of [0, 1]) ci(g, k < b.lado ? '#8fc466' : k === b.lado ? '#e9a93a' : '#fbf3e2', x - 9 + k * 18, Y + 23, 6, 6, 2.6);
    if (p.melhorias.timer) { const s = p.sinal(b.id, b.lados[b.lado]); if (s !== 'cru') em(g, x + w / 2 - 4, Y - 24, Math.sin(this.t * (s === 'corre' ? 30 : 16)) * .25, 1.15, () => A.campainha(g, 1, s === 'corre' ? '#e8604a' : '#e9b13f')); } g.restore();
  }
  // o que passa lá fora, só dentro dos quatro vidros da janela: vizinhos que não estão na fila, pássaros, pétalas ou balões
  la(g, p, t) {
    const casa = p.casa, k = Math.floor(t / 11), u = t / 11 % 1, F = FREGUESES.length, vai = k % 2 ? 1 : -1; g.save(); g.beginPath(); for (const x of [312, 562]) { g.rect(x, 18, 238, 51); g.rect(x, 80, 238, 120); } g.clip();
    for (let i = 0; i < 3; i++) { const q = (t * .035 + i * .37 + k * 0) % 1, x = 280 + q * 560, y = 44 + i * 15 + Math.sin(t * 1.3 + i) * 7, a = Math.sin(t * 9 + i * 2) * 6; if (casa === 'mundo') { if (i < 2) em(g, 800 - q * 480, 62 + i * 34 + Math.sin(t * .7 + i) * 5, 0, .5, () => { sv(g, ['#d2553d', '#5f97a0'][i], 'M-24 -4C-34 -50 34 -50 24 -4L8 14H-8Z'); bx(g, '#8a5630', -8, 20, 16, 12, 3, 2.6); li(g, A.tinta, 'M-7 14V20M7 14V20', 2, 0); }); } else if (casa === 'oriental') { const y2 = 20 + (t * 16 + i * 63) % 190; for (const d of [0, 250]) em(g, 330 + d + i * 74 + Math.sin(t + i) * 16, y2, t + i, 1, () => sv(g, '#f3a8b8', 'M0 -6C6 -4 6 4 0 7C-6 4 -6 -4 0 -6Z', 1.6)); } else li(g, casa === 'cantina' ? '#fbf3e2' : '#3a3048', `M${x - 11} ${y - a}Q${x - 5} ${y - 5} ${x} ${y}Q${x + 5} ${y - 5} ${x + 11} ${y - a}`, 3.4, casa === 'cantina' ? 1.6 : 0); }
    const fora = [...p.fila, ...p.saindo].map(c => c.quem); let n = (k * 7 + p.dia * 3 + casa.length) % F; while (fora.includes(n)) n = (n + 1) % F; if (casa !== 'mundo' && u < .62) { const s = u / .62, para = s > .4 && s < .6 && k % 3 === 0, z = para ? .5 : s > .6 || k % 3 ? s : s < .4 ? s * 1.25 : s; em(g, 556 + vai * (z - .5) * 640, 226 - (para ? 0 : Math.abs(Math.sin(t * 6)) * 4), 0, .5, () => { if (para) A.acena(g, FREGUESES[n], t); A.pessoa(g, FREGUESES[n], t, para ? 'feliz' : 'normal', { olha: para ? 0 : vai }); }); }
    g.restore(); A.planta(g, 376, 196, .62);
  }
  desenhar(p, dt, op = {}) {
    this.t += dt; this.caiu += dt * 4; const g = this.g, t = this.t; this.moverMaos(p, dt); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(this.fundo, 0, 0); this.mundoEm(g); g.globalAlpha = 1;
    this.la(g, p, t); // rua e céu, atrás do vidro
    // rabo do gato
    if (A.BICHOS[p.decor?.bicho]) em(g, 748, 205, 0, 1, () => { g.scale(-1, 1); A.BICHOS[p.decor.bicho](g, t); }); /* de cabeça para a direita, para o cliente não tapar */ else if (p.casa === 'praca' && !p.decor) li(g, '#e39a4f', `M784 200Q806 ${204 + Math.sin(t * 1.3) * 4} ${806 + Math.sin(t * 1.3) * 6} ${226 + Math.sin(t * 1.3 + 1) * 5}`, 9, 3);
    if (p.melhorias.nina) em(g, 330, 352, 0, .84, () => { const c = Math.abs(Math.sin(t * 4)) * 10; A.pessoa(g, A.NINA, t, 'normal', { avental: '#5f97a0' }); li(g, A.NINA.pele, `M58 -34Q74 ${-10 - c} 34 ${-8 - c}`, 17); }); if (p.melhorias.tonico) em(g, 1190, 340, 0, .74, () => { A.acena(g, A.TONICO, t); A.pessoa(g, A.TONICO, t, p.saindo.some(c => c.gorjeta && c.sai > 1.1) ? 'feliz' : 'normal', { avental: '#d2553d', olha: -1 }); });
    const saiu = c => { const k = suave((c.sai - 2.7) / 1.3), x = Q(c.lado).x - k * (700 + c.lado * 205), hum = c.sai < .5 ? 'normal' : c.sai < 1.1 ? 'come' : c.coracoes > 1 ? 'feliz' : 'hm'; em(g, x, 350 - (k > 0 ? Math.abs(Math.sin(t * 9)) * 9 : 0), 0, 1.12, () => { A.pessoa(g, FREGUESES[c.quem], t, k > 0 && hum === 'feliz' ? 'normal' : hum); if (c.sai < 1.1 && c.sai > .3) for (const s of [-1, 1]) li(g, FREGUESES[c.quem].pele, `M${s * 74} -20Q${s * 70} -76 ${s * 40} -96`, 20); }); };
    for (const c of p.saindo) if (c.lado) saiu(c); // quem estava no segundo lugar passa por trás do primeiro
    for (let i = p.fila.length - 1; i >= 0; i--) { const c = p.fila[i], q = entre(c.lugar), anda = Math.abs(c.lugar - i) > .08; em(g, q.x, q.y - (anda ? Math.abs(Math.sin(t * 9)) * 9 : 0), anda ? Math.sin(t * 9) * .02 : 0, q.e, () => { if (i < p.vagas && c.chegou >= 1 && c.espera < 1.5) A.acena(g, FREGUESES[c.quem], t); // quem chega ao balcão acena
      // na fila, os dois primeiros que esperam conversam, um de cada vez
      const j = i - p.vagas, v = Math.floor(t / 2.4) % 5, papo = !anda && j >= 0 && j < 2 && p.fila.length > p.vagas + 1 && v < 4, fala = papo && v % 2 === j; A.pessoa(g, FREGUESES[c.quem], t, fala ? 'fala' : papo && v === 3 ? 'feliz' : 'normal', { olha: papo ? j ? -1 : 1 : i >= p.vagas ? -1 : 0 }); }); }
    for (const c of p.saindo) if (!c.lado) saiu(c);
    // com o balcão para dois, uma setinha mostra quem está sendo atendido
    if (p.vagas > 1 && p.fila.filter(c => c.chegou >= 1).length > 1) { const c = p.cliente(), q = entre(c.lugar), y = q.y - 262 * q.e + Math.sin(t * 4) * 4; sv(g, '#e9a93a', `M${q.x} ${y + 22}l-19 -23h11v-17h16v17h11Z`, 4); }
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(this.balcao, 0, 0); this.mundoEm(g);
    if (A.LEMBRANCAS[p.decor?.lembranca]) em(g, 470, 354, 0, 1, () => { A.sombra(g, 4, 0, 46, 9); A.LEMBRANCAS[p.decor.lembranca](g, t); });
    if (p.agrado) { em(g, 1016, 352, 0, 1, () => A.AGRADOS[p.agrado.id](g, p.agrado.prato)); if (p.agrado.id === 'musica') for (let i = 0; i < 3; i++) { const k = (this.t * .28 + i / 3) % 1; g.save(); g.globalAlpha = Math.sin(k * Math.PI); em(g, 994 - k * 26 + Math.sin(k * 9 + i) * 9, 262 - k * 74, Math.sin(k * 7) * .2, .8, () => { A.li(g, A.tinta, 'M5 0V-24L18 -20', 4, 0); A.ci(g, A.tinta, 0, 0, 6.5, 5, 0); }); g.restore(); } }
    // o prato que o cliente recebeu
    for (const c of p.saindo) { const k = suave((c.sai - 2.7) / 1.3), come = suave((c.sai - .15) / .3), x = 640 + c.lado * 205 - k * (700 + c.lado * 205); em(g, x, 378 - come * 78 + (c.sai > 1.1 ? 78 * suave((c.sai - 1.1) / .3) : 0), 0, .72, () => { if (c.sai < .2 || c.sai > 1.35) { A.pratoVazio(g); if (c.sai < .2) A.capricho(g, p.nivelDe(c)); } if (c.sai < 1.2) A.montar(g, c.monta || p.monta, c.prato); else A.ci(g, '#d8944a', 12, -8, 6, 3, 0); }); if (c.copo) em(g, x - 96, 380, 0, .72, () => A.ITENS[qual(c.copo, p)](g, { nivel: Math.max(0, 1 - c.sai) })); }
    // o prato de quem espera a vez fica na frente da pessoa
    if (this.troca && (this.troca.t += dt * 4.5) >= 1) this.troca = null;
    if (p.vagas > 1) for (const c of p.fila) if (c.chegou >= 1 && c !== p.cliente()) { const x = this.pessoaEm(c) + 8, o = c.guarda, k = this.troca && this.troca.x !== this.pessoaEm(c) ? 1 - suave(this.troca.t) : 0; em(g, mix(x, LUGAR.prato[0], k), mix(362, LUGAR.prato[1], k), 0, mix(.46, 1, k), () => { A.pratoVazio(g); A.capricho(g, p.nivelDe(c)); if (o?.prato.length) A.montar(g, CASAS[o.est].monta, o.prato); }); if (o?.copo) em(g, x + 64, 366, 0, .5, () => A.ITENS[qual(o.copo, p)](g)); }
    // potes de fatias, ao lado do ingrediente inteiro
    for (const id in p.potes) if (p.tem.has(id) && p.potes[id] > 0) { const [x, y] = p.L[id]; em(g, x + 4, y + 34, 0, 1, () => { ci(g, '#fbf3e2', 0, 6, 46, 20); for (let i = 0; i < Math.min(4, p.potes[id]); i++) em(g, 0, 3 - i * 6, 0, .52, () => A.ITENS[id](g, { t: 0 })); }); ci(g, '#43261f', x + 46, y + 50, 16, 16, 0); g.font = '800 22px Nunito'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText(p.potes[id], x + 46, y + 58); }
    const T = LUGAR.tabua; if (p.tabua) { this.bate = Math.max(0, (this.bate || 0) - dt); em(g, T[0] - 14, T[1] - 4 + this.bate * 20, 0, 1, () => { const { id, n } = p.tabua, [casca, miolo, centro] = A.CORTE[id], cy = { tomate: -10, cebola: -5, batata: -14, cogumelo: -8, tiras: -3, pepino: -6, salmao: -6, calabresa: -8 }[id], X = 38 - 68 * n / p.cortes; g.save(); g.beginPath(); g.rect(-60, -70, n ? 60 + X : 120, 120); g.clip(); A.ITENS[id + 'int'](g); g.restore(); if (n) { const R = 34 * Math.sqrt(1 - (X / 39) ** 2); ci(g, miolo, X, cy, 8, R * (id === 'tiras' ? .75 : 1), 3); ci(g, centro, X, cy, 4, R * .55, 0); } for (let i = 0; i < n; i++) em(g, 72 - i * 17, 6, 0, .5, () => { g.rotate(.2); ci(g, casca, 0, 0, 26, 52); ci(g, miolo, 6, 0, 24, 48, 0); }); }); for (let i = 0; i < p.cortes; i++) ci(g, i < p.tabua.n ? '#8fc466' : '#fbf3e2', T[0] + (i - (p.cortes - 1) / 2) * 19, T[1] - 76, 6.5, 6.5, 2.6); }
    if (p.tem.has(p.bebida)) em(g, LUGAR.cafe[0], LUGAR.cafe[1], 0, 1, () => { p.bebida === 'cafe' ? A.cafeteira(g, t, p.cafe) : A.suqueira(g, t, p.cafe, p.bebida); A.turbo(g, p.melhorias.maquina); }); if (p.L.forno) A.forno(g, t, p.forno, this.fundoY, p.melhorias.pedra); p.bocas.forEach((b, i) => this.boca(g, p, i)); em(g, LUGAR.estufa[0], LUGAR.estufa[1], 0, 1, () => A.estufa(g, p.estufa, p.melhorias.termica, p.cabem));
    const servindo = p.acao?.tipo === 'servir' && p.acao.t >= .42; const kt = this.troca ? suave(this.troca.t) : 1; if (!servindo) em(g, mix(this.troca?.x || 0, LUGAR.prato[0], kt), mix(362, LUGAR.prato[1], kt), 0, mix(.46, 1, kt), () => { A.pratoVazio(g); A.capricho(g, p.nivelDe(p.cliente())); A.montar(g, p.monta, p.prato, Math.min(1, this.caiu)); }); if (p.copo) { em(g, LUGAR.copo[0], LUGAR.copo[1], 0, .8, () => A.ITENS[qual(p.copo, p)](g)); if (qual(p.copo, p) === 'cafe' && Math.random() < .03) this.fumaca(LUGAR.copo[0], LUGAR.copo[1] - 36, '#fff', .25, 9); }
    if (op.guia) this.apontar(g, p, op.guia); this.mao(g, 'e', p); this.mao(g, 'd', p);
    this.fx = this.fx.filter(f => (f.t += dt) < f.dur); for (const f of this.fx) if (f.t >= 0) { g.save(); f.f(g, f.t / f.dur); g.restore(); } g.globalAlpha = 1; p.bocas.forEach((b, i) => this.relogio(g, p, i)); if (p.L.forno && p.forno) this.relogio(g, p, 0, { id: 'forno', lado: 0, lados: [p.forno.t] }, [985, 752]);
  }
  apontar(g, p, [id, i = 0]) { if (id === 'desfazer' || id === 'estacao') return; const [x, y, r] = id === 'boca' ? p.B[i] : id === 'cliente' ? LUGAR.sino : p.L[id], k = Math.sin(this.t * 5); g.strokeStyle = '#fff3c0'; g.lineWidth = 7; g.setLineDash([18, 12]); g.lineDashOffset = -this.t * 26; g.beginPath(); g.ellipse(x, y + 2, r + 10 + k * 4, (r + 10 + k * 4) * .66, 0, 0, TAU); g.stroke(); g.setLineDash([]); sv(g, '#e9a93a', `M${x} ${y - r * .7 - 14 + k * 6}l-20 -26h11v-24h18v24h11Z`, 4); }
};
}
