// Decoração comprada na loja: padrões de parede e de balcão, louça e bichinhos da janela. O catálogo, com preços e cores, é DECOR, em dados.js.
{
const { TAU, tinta, ci, sv, li, em, tom, bx } = Arte;
// Paredes: T.parede é o fundo, já pintado, e T.lista é a cor do desenho. A área vai de -900 a 2180 e de -700 a 230.
Arte.PADROES = {
  bolinhas: (g, T) => { for (let y = -690, l = 0; y < 230; y += 40, l++) for (let x = -900 + l % 2 * 40; x < 2180; x += 80) ci(g, T.lista, x, y, 10, 10, 0); },
  azulejo: (g, T) => { const n = 58; for (let y = -696, l = 0; y < 230; y += n, l++) for (let x = -900, k = 0; x < 2180; x += n, k++) {
    em(g, x + n / 2, y + n / 2, 0, 1, () => { if ((k + l) % 2) { sv(g, T.lista, 'M0 -20Q6 -6 20 0Q6 6 0 20Q-6 6 -20 0Q-6 -6 0 -20Z', 0); ci(g, '#e9b93f', 0, 0, 4, 4, 0); } else { g.strokeStyle = T.lista; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 14, 0, TAU); g.stroke(); ci(g, T.lista, 0, 0, 5, 5, 0); } }); }
    g.strokeStyle = '#cfc7b2'; g.lineWidth = 2; g.beginPath(); for (let x = -900; x < 2180; x += n) { g.moveTo(x, -700); g.lineTo(x, 230); } for (let y = -696; y < 230; y += n) { g.moveTo(-900, y); g.lineTo(2180, y); } g.stroke(); },
  folhagem: (g, T) => { for (let y = -680, l = 0; y < 250; y += 62, l++) for (let x = -900 + l % 2 * 48; x < 2180; x += 96) em(g, x, y, ((x * 3 + l * 5) % 7 - 3) * .16, 1, () => { li(g, T.lista, 'M0 26V-14', 3, 0); for (const [a, z] of [[-.9, 8], [.9, 8], [-.7, -6], [.7, -6], [0, -14]]) em(g, 0, z, a, 1, () => sv(g, (x + l) % 3 ? T.lista : tom(T.lista, .18), 'M0 0C-9 -8 -7 -20 0 -26C7 -20 9 -8 0 0Z', 0)); }); },
  estrelas: (g, T) => { for (let i = 0; i < 260; i++) { const x = -900 + i * 1237 % 3080, y = -700 + i * 563 % 920, r = [3, 3, 4.5, 11][i % 4]; if (r < 10) { g.globalAlpha = .75; ci(g, '#fff3d0', x, y, r * .7, r * .7, 0); g.globalAlpha = 1; } else em(g, x, y, i % 5 * .2, r / 11, () => sv(g, T.lista, 'M0 -12L3.4 -3.4L12 0L3.4 3.4L0 12L-3.4 3.4L-12 0L-3.4 -3.4Z', 0)); } for (const x of [210, 870]) sv(g, T.lista, `M${x} -46A24 24 0 1 0 ${x + 22} -8A19 19 0 1 1 ${x} -46Z`, 2.6); },
};
// Balcões de pedra, sem as linhas das tábuas. A área vai de -900 a 2180 e de 380 para baixo.
Arte.PEDRAS = {
  marmore: (g, T) => { g.lineCap = 'round'; for (let i = 0; i < 26; i++) { const x = -900 + i * 733 % 3080, y = 390 + i * 211 % 640; g.strokeStyle = T.linha; g.globalAlpha = .55 + i % 3 * .2; g.lineWidth = 2 + i % 3 * 1.6; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 60, y + 30, x + 70, y + 70, x + 150, y + 90); g.quadraticCurveTo(x + 200, y + 104, x + 230, y + 150); g.moveTo(x + 104, y + 78); g.quadraticCurveTo(x + 120, y + 120, x + 96, y + 152); g.stroke(); } g.globalAlpha = 1; },
  granilite: (g, T) => { const r = sorteador(4), C = ['#c9785a', '#5f97a0', '#e9b93f', '#8a6a5a', '#7fa37a', T.linha]; for (let i = 0; i < 900; i++) { const x = -900 + r() * 3080, y = 392 + r() * 760, e = .5 + r() * .7; em(g, x, y, r() * TAU, e, () => sv(g, C[i % 6], i % 2 ? 'M-9 -3L-1 -8L9 -2L5 6L-6 7Z' : 'M-7 -6L6 -7L8 3L-3 8Z', 0)); } },
};
// Louça: o que vai na borda do prato
const volta = (g, n, f) => { for (let i = 0; i < n; i++) { const a = i * TAU / n; em(g, Math.cos(a) * 95, -6 + Math.sin(a) * 43.5, 0, 1, () => f(i, a)); } };
Arte.ENFEITES = {
  riscos: (g, L) => volta(g, 28, (i, a) => li(g, L.anel, `M${Math.cos(a) * -4} ${Math.sin(a) * -2.4}L${Math.cos(a) * 5} ${Math.sin(a) * 3}`, 3, 0)),
  flores: g => volta(g, 12, i => { if (i % 2) { for (let k = 0; k < 5; k++) ci(g, '#e2766c', Math.cos(k * TAU / 5) * 4.4, Math.sin(k * TAU / 5) * 3, 3.4, 2.6, 0); ci(g, '#f3c64a', 0, 0, 2.4, 1.9, 0); } else sv(g, '#7fa86a', 'M-8 0Q0 -6 8 0Q0 6 -8 0Z', 0); }),
  pintas: (g, L) => { for (let i = 0; i < 34; i++) { const a = i * 2.4, r = .25 + i * .37 % .7; ci(g, i % 3 ? L.lado : L.anel, Math.cos(a) * 98 * r, -6 + Math.sin(a) * 45 * r, 2.2, 1.6, 0); } },
  borda: (g, L) => { g.strokeStyle = L.anel; g.lineWidth = 5; g.beginPath(); g.ellipse(0, -6, 103, 47.5, 0, 0, TAU); g.stroke(); },
};
// Bichinhos no parapeito: (0,0) é onde encostam. t: tempo, para se mexerem
Arte.BICHOS = {
  cachorro: (g, t) => { const P = '#d99a55', E = '#b87538', r = Math.sin(t * 7) * (Math.sin(t * .9) > -.2 ? .35 : .05);
    em(g, 32, -10, r, 1, () => li(g, P, 'M0 0Q20 -4 24 -26', 9)); sv(g, P, 'M-26 0C-30 -34 -20 -52 0 -52C24 -52 40 -26 38 0Z'); sv(g, '#f3dcb8', 'M-20 -2C-24 -26 -18 -40 -8 -44C-2 -30 -2 -14 -6 -2Z', 0); li(g, E, 'M16 -2Q12 -18 24 -24', 3, 0); for (const x of [-16, 0]) bx(g, P, x - 7, -11, 15, 11, 5, 2.6);
    em(g, -10, -60, Math.sin(t * .9) * .06, 1, () => { sv(g, P, 'M-26 0C-28 -30 28 -30 26 0C24 20 -24 20 -26 0Z'); sv(g, '#f3dcb8', 'M-14 6C-14 -6 14 -6 14 6C14 18 -14 18 -14 6Z', 0); sv(g, '#e8705a', `M-4 12H5V${19 + Math.sin(t * 8) * 1.5}Q0 25 -4 19Z`, 2); for (const s of [-1, 1]) { sv(g, E, `M${s * 20} -20Q${s * 40} -20 ${s * 35} 8Q${s * 24} 8 ${s * 20} -20Z`, 2.6); if (t % 3.7 < .13) li(g, tinta, `M${s * 11 - 4} -5H${s * 11 + 4}`, 2.6, 0); else { ci(g, tinta, s * 11, -5, 3.4, 4.2, 0); ci(g, '#fff', s * 11 + 1.2, -6.6, 1.3, 1.5, 0); } } sv(g, tinta, 'M-5 3H5Q4 9 0 9Q-4 9 -5 3Z', 0); }); li(g, '#d2553d', 'M-27 -42Q-10 -34 8 -42', 5, 2); ci(g, '#e9b93f', -10, -35, 4, 4, 2); },
  papagaio: (g, t) => { const b = Math.sin(t * 2.4) * 2; li(g, '#8a5630', 'M-34 -14H34M0 -14V0', 8, 2.6); bx(g, '#8a5630', -18, -5, 36, 7, 3, 2.6); sv(g, '#3f7fb5', 'M6 -26L30 4L18 8L-2 -18Z', 2.6); sv(g, '#d2553d', 'M2 -24L16 8L6 8L-6 -18Z', 2.6);
    em(g, 0, b * .4, 0, 1, () => { sv(g, '#5aa845', 'M-18 -44C-22 -20 -10 -12 2 -14C18 -18 22 -40 14 -58Z'); sv(g, '#f3d24a', 'M-17 -40C-18 -24 -10 -17 -4 -17C-6 -28 -8 -36 -10 -44Z', 0); sv(g, '#3d8a35', 'M4 -48C20 -44 22 -26 12 -16C2 -22 -2 -36 4 -48Z', 2.6); li(g, '#3f7fb5', 'M12 -34Q13 -26 10 -21', 4, 0); em(g, -3, -58, b * .05, 1, () => { sv(g, '#e9a93a', 'M2 -18Q6 -30 16 -28Q12 -22 10 -14Z', 2.2); ci(g, '#5aa845', 0, 0, 20, 19); ci(g, '#f3d24a', -7, 3, 10, 9, 0); ci(g, '#fff', -4, -4, 6, 6, 2); if (t % 4.1 < .13) li(g, tinta, 'M-9 -4H1', 2.4, 0); else ci(g, tinta, -5, -4, 2.8, 3, 0); sv(g, '#4a4048', 'M-16 -4C-30 -4 -32 10 -24 16C-24 8 -20 8 -13 8Z', 2.4); }); }); for (const x of [-7, 5]) li(g, '#e9a93a', `M${x} -17V-12`, 5, 2); },
  coelho: (g, t) => { const P = '#f3ece4', S = '#d8c8bc', o = Math.sin(t * 1.3) > .82 ? Math.sin(t * 16) * .12 : 0; ci(g, '#ffffff', 34, -12, 11, 11); sv(g, P, 'M-20 0C-26 -26 -8 -42 10 -40C32 -38 40 -18 34 0Z'); li(g, S, 'M12 -3C6 -18 22 -26 30 -16', 3, 0); bx(g, P, -24, -10, 20, 10, 5, 2.6);
    em(g, -14, -42, 0, 1, () => { for (const [x, a] of [[-7, -.16 + o], [9, .2 - o]]) em(g, x, -14, a, 1, () => { sv(g, P, 'M-8 0C-12 -26 -8 -44 0 -46C8 -44 12 -26 8 0Z'); sv(g, '#efb0a8', 'M-3.5 -4C-6 -22 -4 -35 0 -37C4 -35 6 -22 3.5 -4Z', 0); }); ci(g, P, 0, 0, 23, 20); g.globalAlpha *= .6; for (const s of [-1, 1]) ci(g, '#efa098', s * 15, 6, 5, 3.4, 0); g.globalAlpha = 1; for (const s of [-1, 1]) if (t % 3.3 < .13) li(g, tinta, `M${s * 9 - 4} -2H${s * 9 + 4}`, 2.6, 0); else { ci(g, tinta, s * 9, -2, 3.2, 4, 0); ci(g, '#fff', s * 9 + 1, -3.6, 1.2, 1.4, 0); } sv(g, '#e2766c', 'M-3 4H3L0 7.5Z', 0); li(g, tinta, `M0 7.5V${10 + Math.sin(t * 9) * .7}M-5 11Q-2 13 0 10Q2 13 5 11`, 1.8, 0); }); },
  capivara: (g, t) => { const P = '#a8713f', E = '#83542c', y = Math.sin(t * 1.4) * 1.2; sv(g, P, `M-26 0C-32 -34 -8 ${-46 + y} 14 ${-45 + y}C44 ${-44 + y} 54 -20 48 0Z`); for (const [x, a] of [[6, -30], [20, -34], [32, -24], [18, -18], [36, -12]]) li(g, E, `M${x} ${a}l5 5`, 2.6, 0); for (const x of [-20, 30]) bx(g, E, x, -9, 16, 9, 4, 2.6);
    em(g, -24, -44 + y, 0, 1, () => { for (const x of [-2, 16]) ci(g, E, x, -19, 6, 6.5, 2.6); sv(g, P, 'M-30 -4C-32 -18 -16 -21 6 -20C24 -20 28 -6 26 8C24 22 8 24 -8 23C-26 23 -30 12 -30 -4Z'); sv(g, E, 'M-30 -4C-31 -13 -24 -16 -16 -15C-10 -8 -10 12 -15 22C-27 20 -30 10 -30 -4Z', 0); ci(g, tinta, -26, -4, 2, 3, 0); li(g, tinta, 'M-26 11Q-18 15 -10 11', 2.6, 0); li(g, tinta, 'M-1 -5Q4 -1 9 -5', 3, 0); em(g, 4, -27, Math.sin(t * 1.4) * .05, 1, () => { ci(g, '#ee9a34', 0, 0, 11, 10); ci(g, '#f8bd6a', -3, -3, 3.4, 2.6, 0); sv(g, '#5a9a45', 'M1 -9Q8 -17 13 -11Q8 -7 1 -9Z', 2); }); }); },
};
// Miniaturas da loja. id vazio é o visual original do lugar
Arte.miniDecor = (g, tipo, id, casa) => {
  const d = { [tipo]: id };
  if (tipo === 'parede') em(g, 0, 0, 0, .42, () => { g.translate(-930, -70); Arte.parede(g, { casa, decor: d }); });
  if (tipo === 'balcao') em(g, 0, 0, 0, .42, () => { g.translate(-640, -450); Arte.tampo(g, Arte.tema(casa, d)); em(g, 640, 540, 0, .9, () => Arte.pratoVazio(g, null)); });
  if (tipo === 'prato') em(g, 0, 4, 0, .62, () => Arte.pratoVazio(g, id || null));
  if (tipo === 'bicho') { sv(g, '#8fc4d8', 'M-200 -100H200V34H-200Z', 0); bx(g, '#c08a5c', -200, 32, 400, 14, 0, 3); if (id) em(g, 0, 32, 0, .92, () => Arte.BICHOS[id](g, 1)); else if (casa === 'praca') em(g, 10, 32, 0, 1, () => Arte.gato(g, 0, 0)); }
};
}
