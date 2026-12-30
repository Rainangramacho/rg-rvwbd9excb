// Molhos, saladas e temperos, as garrafas que a mão vira em cima do prato e a bandeja de sobras.
{
const { TAU, tinta, bx, ci, sv, li, em, tom, sombra, ITENS, CAIXAS, VIME, pote, mini } = Arte;
const poca = (g, c, l) => { sv(g, c, 'M-48 -2C-54 -18 -24 -24 -4 -23C20 -28 54 -18 48 -2C50 12 32 10 24 17C10 24 -4 14 -18 18C-36 20 -50 12 -48 -2Z'); sv(g, l, 'M-36 -4C-34 -16 -14 -18 2 -17C-10 -12 -22 -8 -26 2Z', 0); };
const espalha = (n, rx, ry, f) => { for (let i = 0; i < n; i++) { const a = i * 2.4, r = Math.sqrt((i + .5) / n); f(Math.cos(a) * r * rx, -4 + Math.sin(a) * r * ry, i, a); } }; // sempre nos mesmos lugares
const fio = (g, c) => { sv(g, tom(c, -.12), 'M-50 0C-50 -14 -20 -20 0 -20C24 -20 52 -13 50 1C48 15 24 19 0 19C-26 19 -50 13 -50 0Z', 2.6); li(g, c, 'M-40 -4L-24 -13L-18 6L0 -16L6 9L22 -14L28 8L40 -5', 7, 0); li(g, tom(c, .35), 'M-37 -6L-25 -13M-14 1L-1 -14M9 3L21 -13', 2.4, 0); };
const rucula = (g, x, y, a, e = 1) => em(g, x, y, a, e, () => { sv(g, '#4f8f3c', 'M0 8C-4 2 -5 -4 -12 -5C-18 -8 -15 -15 -8 -14C-17 -19 -14 -27 -6 -25C-13 -34 -5 -43 0 -44C5 -43 13 -34 6 -25C14 -27 17 -19 8 -14C15 -15 18 -8 12 -5C5 -4 4 2 0 8Z', 2.6); li(g, '#b7dc8c', 'M0 6V-34', 2.4, 0); });
Object.assign(ITENS, {
  maionese: g => fio(g, '#fdf0c4'), barbecue: g => fio(g, '#8c3c22'),
  picles: g => { for (const [x, y] of [[-28, -4], [27, -5], [-2, -13], [1, 6]]) { ci(g, '#5f7d2c', x, y + 4, 22, 11); ci(g, '#7f9f3a', x, y, 22, 11, 2.4); ci(g, '#c9d683', x, y, 16, 7.6, 0); for (let k = 0; k < 5; k++) ci(g, '#eef0c0', x + Math.cos(k * 1.26) * 9, y + Math.sin(k * 1.26) * 4, 2.4, 1.5, 0); } },
  vinagrete: g => { ci(g, '#e8c9a0', 0, 0, 52, 23, 2.4); espalha(26, 46, 19, (x, y, i, a) => em(g, x, y + 2, a, 1, () => bx(g, ['#d94a35', '#fbf3e2', '#6ea53f', '#e8705a'][i % 4], -5.5, -4.5, 11, 9, 2.4, 1.6))); },
  chimichurri: g => { poca(g, '#6b8a2e', '#93ae4c'); espalha(14, 36, 13, (x, y, i) => ci(g, ['#3f6b2a', '#d2553d', '#f3e3bd'][i % 3], x, y + 2, 3.4, 2.4, 0)); },
  pesto: g => { poca(g, '#5f9438', '#8fbf5a'); espalha(12, 36, 13, (x, y, i) => ci(g, i % 3 ? '#3f7a2c' : '#f3e3a8', x, y + 2, 3.6, 2.4, 0)); },
  rucula: g => { for (const [x, y, a, e] of [[-10, 6, -1.3, .9], [10, 6, 1.3, .9], [-6, 8, -.7, .95], [8, 8, .75, .95], [0, 10, 0, 1], [-18, 12, -1.8, .7], [18, 12, 1.8, .7]]) rucula(g, x, y, a, e); },
  pimenta: g => espalha(20, 42, 17, (x, y, i, a) => em(g, x, y, a, 1, () => i % 4 ? bx(g, i % 3 ? '#d8321f' : '#a81f16', -5, -2.4, 10, 5, 2, 1.4) : ci(g, '#f6d06a', 0, 0, 3.4, 2.6, 1.4))),
  oregano: g => espalha(22, 44, 18, (x, y, i, a) => em(g, x, y, a, 1, () => ci(g, i % 3 ? '#5a7f35' : '#8fae58', 0, 0, 5, 2.6, 1.4))),
  acelga: g => { for (const [x, y, a, e] of [[-26, 2, -.5, 1], [26, 0, .5, 1], [0, -4, 0, 1.1], [-12, 12, -.2, .8], [14, 12, .25, .8]]) em(g, x, y, a, e, () => { sv(g, '#a9cf72', 'M0 20C-10 18 -26 12 -28 -4C-32 -18 -18 -30 -8 -27C-2 -34 8 -33 10 -27C22 -30 32 -16 28 -3C26 12 10 18 0 20Z', 2.6); sv(g, '#f4f7dc', 'M0 20C-7 10 -8 -8 -3 -20H4C9 -8 7 10 0 20Z', 0); li(g, '#dcebb0', 'M-6 -4L-18 -12M7 -4L19 -12M-6 6L-16 2M7 6L17 2', 2.6, 0); }); },
  shoyu: g => { poca(g, '#3b1f18', '#6b4030'); ci(g, '#a87a5c', 14, -8, 9, 3, 0); },
});
Object.assign(Arte.ALTO, { maionese: 5, barbecue: 5, picles: 8 });
// cores dos pingos que caem da garrafa
Arte.PINGO = { maionese: '#fdf0c4', barbecue: '#8c3c22', shoyu: '#3b1f18', pimenta: '#d8321f', oregano: '#5a7f35' };

// ---- garrafas, de pé e com o centro no meio ----
const bisnaga = (g, c, rotulo) => { sv(g, tom(c, -.1), 'M-7 -40L-4 -58H4L7 -40Z', 2.6); bx(g, tom(c, -.28), -15, -44, 30, 11, 4); sv(g, c, 'M-24 -20Q-24 -34 -14 -35H14Q24 -34 24 -20V30Q24 38 14 38H-14Q-24 38 -24 30Z'); bx(g, tom(c, .35), -19, -24, 7, 50, 4, 0); bx(g, '#fbf3e2', -15, -8, 31, 26, 5, 2.2); rotulo(); };
const pimenteiro = (g, c, grao) => { sv(g, '#eef6f2', 'M-22 -18H22L26 32Q26 38 18 38H-18Q-26 38 -26 32Z'); sv(g, c, 'M-19 -4H19L22 30Q22 34 16 34H-16Q-22 34 -22 30Z', 0); for (let i = 0; i < 9; i++) ci(g, grao, -13 + i * 7 % 27, 3 + i * 11 % 27, 2.6, 2, 0); sv(g, '#ffffff70', 'M-16 -14H-9L-12 30H-19Z', 0); sv(g, '#9aa7ad', 'M-24 -18V-28Q-20 -42 0 -42Q20 -42 24 -28V-18Z'); for (const [x, y] of [[-9, -33], [0, -35], [9, -33], [-4, -29], [5, -29]]) ci(g, '#4b5a64', x, y, 2, 1.6, 0); };
const FRASCO = Arte.FRASCO = {
  maionese: g => bisnaga(g, '#f6e2a4', () => ci(g, '#f2b632', 0, 5, 8, 7, 2)), barbecue: g => bisnaga(g, '#8c3c22', () => sv(g, '#d2553d', 'M0 15C-9 14 -9 5 -3 0C-3 4 1 3 1 -4C8 2 10 13 0 15Z', 2)),
  pimenta: g => pimenteiro(g, '#d8321f', '#f6d06a'), oregano: g => pimenteiro(g, '#6b8f42', '#3f6b2a'),
  shoyu: g => { sv(g, '#d2553d', 'M-13 -38Q-14 -52 0 -52Q14 -52 13 -38L20 -42L13 -30H-13Z'); sv(g, '#eef6f2', 'M-11 -30H11Q12 -14 24 2V28Q24 38 12 38H-12Q-24 38 -24 28V2Q-12 -14 -11 -30Z'); sv(g, '#4a261c', 'M-10 -14H10Q14 -4 21 4V28Q21 35 12 35H-12Q-21 35 -21 28V4Q-14 -4 -10 -14Z', 0); bx(g, '#fbf3e2', -13, 8, 26, 17, 4, 2.2); ci(g, '#d2553d', 0, 16, 5, 5, 0); sv(g, '#ffffff50', 'M-16 6L-12 0V30H-16Z', 0); },
};
for (const id in FRASCO) CAIXAS[id] = g => { sombra(g, 6, 36, 34, 13); FRASCO[id](g); };
const tigelinha = (c, id, e = .8) => g => { pote(g, c); mini(g, ITENS[id], 0, -5, e); };
const panelinha = (g, c, id) => { sombra(g, 6, 22, 58, 26); for (const s of [-1, 1]) li(g, tom(c, -.25), `M${s * 48} 2Q${s * 62} -2 ${s * 56} 12`, 7); g.beginPath(); g.ellipse(0, -4, 50, 24, 0, 0, Math.PI); g.lineTo(-43, 20); g.ellipse(0, 20, 43, 20, 0, Math.PI, 0, true); g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 3; g.strokeStyle = tinta; g.stroke(); ci(g, tom(c, .3), 0, -4, 50, 24); mini(g, ITENS[id], 0, -3, .84); li(g, '#cfd9dd', 'M12 -4L34 -44', 5); li(g, '#5a3a2a', 'M31 -38L38 -51', 8); };
Object.assign(CAIXAS, {
  picles: tigelinha('#e9b13f', 'picles', .82), vinagrete: tigelinha('#5f97a0', 'vinagrete', .86), chimichurri: g => panelinha(g, '#a86c46', 'chimichurri'), pesto: g => panelinha(g, '#e9b13f', 'pesto'),
  rucula: g => { VIME(g, '#a87545', 60, 28); mini(g, ITENS.rucula, -12, 0, .85); mini(g, ITENS.rucula, 14, -4, .85); mini(g, ITENS.rucula, 0, -12, .8); }, acelga: g => { VIME(g, '#a87545', 62, 29); mini(g, ITENS.acelga, 0, -8, .84); mini(g, ITENS.acelga, 2, -20, .6); },
});
Object.assign(Arte.CORES_CONCHA, { chimichurri: '#6b8a2e', pesto: '#5f9438' });
// onde cada um cai no prato
Object.assign(Arte.CANTO, { vinagrete: [54, 18, 9.5], chimichurri: [40, -4, 9.2] });
Object.assign(Arte.EMCIMA, { pesto: [0, -12, 1], rucula: [-2, -30, 6], pimenta: [0, -20, 5], oregano: [0, -20, 6] });
Object.assign(Arte.NA_TIGELA, { acelga: [0, -30, .98], shoyu: [6, -40, .5] });
Arte.RECHEIO.acelga = '#a9cf72';
Object.assign(Arte.naPizza, { oregano: (g, x, y) => { for (const [a, b, r] of [[-6, -2, .4], [5, 2, -.6], [1, -6, 1.2], [-2, 5, 2]]) ci(g, '#4f7a30', x + a, y + b, 4, 2, 1.2, r); } });

// ---- bandeja de sobras (LUGAR.estufa), com lugar para três comidas frias; com a Bandeja maior, uma segunda fileira ----
Arte.estufa = (g, L, tampa, cabem = 3) => {
  const m = cabem > 3 ? 14 : 0, atras = cabem - 3; sombra(g, 5, 20, 58, 24); bx(g, '#4f7f8f', -52, -18, 104, 40, 11); bx(g, '#8fb8c2', -52, -24 - m, 104, 38 + m, 11); bx(g, '#dcebee', -44, -19 - m, 88, 27 + m, 7, 2.2); for (const x of [-15, 15]) li(g, '#b4ced4', `M${x} -16V5`, 3, 0); if (m) li(g, '#b4ced4', atras > 1 ? 'M-41 -15H41M0 -30V-17' : 'M-41 -15H41', 3, 0);
  L.map((x, i) => [x, i]).reverse().forEach(([x, i]) => i > 2 ? em(g, atras > 1 ? -18 + (i - 3) * 36 : 0, -24, 0, .33, () => Arte.desenhaItem(g, x)) : em(g, -29 + i * 29, m ? -4 : -7, 0, m ? .34 : .37, () => Arte.desenhaItem(g, x)));
  if (tampa) { g.translate(0, -m * .6); g.globalAlpha *= .2; sv(g, '#e6f6fa', 'M-49 6V-18Q-49 -44 -22 -44H22Q49 -44 49 -18V6Q0 14 -49 6Z', 0); g.globalAlpha = 1; sv(g, null, 'M-49 6V-18Q-49 -44 -22 -44H22Q49 -44 49 -18V6', 2.6); li(g, '#ffffff', 'M-40 -8V-20Q-40 -34 -26 -36', 4, 0); bx(g, '#d2553d', -13, -52, 26, 10, 5, 2.6); }
};
Arte.marmita = g => { sombra(g, 3, 14, 34, 12); bx(g, '#dfe6e4', -30, -12, 60, 28, 7); bx(g, '#fbf3e2', -33, -18, 66, 13, 5); li(g, '#d2553d', 'M0 -18V16', 6, 0); };
}
