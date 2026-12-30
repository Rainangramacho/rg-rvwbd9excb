// Modo de teste: tudo liberado e um painel para pular direto ao que se quer ver. SÓ PARA TESTAR: esta pasta nunca entra no APK.
// Nada em js/, css/ ou index.html sabe que isto existe. O progresso daqui fica em outra chave e não encosta no de verdade.
{
const REAL = 'jogo-de-cozinha', CHAVE = REAL + '-sandbox', P0 = Storage.prototype, ler = P0.getItem, por = P0.setItem; let travado = false;
P0.getItem = function (k) { return ler.call(this, k === REAL ? CHAVE : k); };
P0.setItem = function (k, v) { if (!travado) por.call(this, k === REAL ? CHAVE : k, v); };
const DIA = 10, tudo = () => { let g = {}; try { g = JSON.parse(ler.call(localStorage, CHAVE) || ler.call(localStorage, REAL)) || {}; } catch { } const casas = Object.keys(CASAS);
  return { v: 1, dia: casas.length * (DIA - 1) + 1, moedas: 999999, casa: g.casa in CASAS && ler.call(localStorage, CHAVE) ? g.casa : 'praca', dias: Object.fromEntries(casas.map(c => [c, DIA])), jogos: {}, receitas: Object.keys(RECEITAS), melhorias: todas(), decor: Object.keys(DECOR).filter(d => !DECOR[d].presente), usa: {}, nivel: {}, agrado: {}, amigos: {}, fav: {}, tut: 2, viuOrdem: true, escolheu: true, idioma: g.idioma ?? null, efeitos: g.efeitos ?? .8, musica: g.musica ?? .5, vibrar: g.vibrar ?? true }; };
const todas = () => Object.fromEntries(Object.entries(MELHORIAS).map(([id, m]) => [id, m.custo.length]));
const recomecar = s => { por.call(localStorage, CHAVE, JSON.stringify(s)); travado = true; location.reload(); }; // trava, porque o jogo grava ao fechar
if (!ler.call(localStorage, CHAVE)) por.call(localStorage, CHAVE, JSON.stringify(tudo()));

addEventListener('load', () => {
  const css = document.createElement('style'); css.textContent = `#sb-abre { position: fixed; right: 0; top: 66px; z-index: 30; padding: 10px 5px; writing-mode: vertical-rl; background: #7a3fa0; color: #fff; border: 2px solid var(--tinta); border-right: 0; border-radius: 10px 0 0 10px; font: 800 12px Nunito, sans-serif; }
#sb { position: fixed; inset: 0 0 0 auto; width: min(400px, 100vw); z-index: 31; overflow: auto; padding: 12px 14px; background: var(--papel); border-left: 3px solid var(--tinta); font: 700 14px Nunito, sans-serif; color: var(--tinta); } #sb[hidden] { display: none; }
#sb h2 { font-size: 20px; } #sb p { margin: 2px 0 8px; font-weight: 600; } #sb .l { display: flex; gap: 8px; margin-bottom: 9px; align-items: center; } #sb .l > * { flex: 1; min-width: 0; } #sb .l > .p { flex: 0 0 64px; }
#sb button, #sb select, #sb input { min-height: 40px; padding: 4px 8px; border: 2px solid var(--tinta); border-radius: 10px; background: #fff; color: var(--tinta); font: 800 14px Nunito, sans-serif; } #sb .f { background: var(--mostarda); }`; document.head.append(css);
  const abre = document.createElement('button'), el = document.createElement('div'); abre.id = 'sb-abre'; abre.textContent = 'SANDBOX'; el.id = 'sb'; el.hidden = true; document.body.append(abre, el);
  const pt = o => o.nome[0], opc = (L, v) => L.map(([id, n]) => `<option value="${id}" ${id === v ? 'selected' : ''}>${n}</option>`).join(''), $ = s => el.querySelector(s);
  const acao = a => { const b = document.createElement('button'); b.dataset.a = a; b.hidden = true; document.body.append(b); b.click(); b.remove(); }; // usa os mesmos botões do jogo
  const casas = Object.entries(CASAS).map(([id, c]) => [id, pt(c)]); let pausei = false;
  const fechar = () => { el.hidden = true; abre.hidden = false; if (pausei) acao('pausa:0'); pausei = false; };
  const jogar = (casa, dia, receita) => {
    pausei = false; fechar(); acao('sair:inicio'); const S = Teste.S, jogos = { ...S.jogos }; delete jogos[casa]; Teste.por({ casa, jogos, dias: { ...S.dias, [casa]: dia }, receitas: receita && !S.receitas.includes(receita) ? [...S.receitas, receita] : S.receitas }); acao('abrir');
    if (receita) for (const c of Teste.P.pedidos) Object.assign(c, { receita, itens: [...RECEITAS[receita].itens], mudou: [], ponto: null });
  };
  const desenhar = () => {
    const S = Teste.S, P = Teste.P, jogando = P && !P.treino && P.estado === 'aberto', tem = Object.keys(S.melhorias).length;
    el.innerHTML = `<div class="l"><h2>Sandbox</h2><button class="p" data-s="fechar" aria-label="Fechar">✕</button></div><p>O que você fizer aqui não mexe no seu progresso de verdade</p>
<div class="l"><select id="sb-casa" aria-label="Lugar">${opc(casas, S.casa)}</select><input class="p" id="sb-dia" type="number" min="1" max="99" value="${S.dias[S.casa] || 1}" aria-label="Dia"></div><div class="l"><button class="f" data-s="dia">Jogar esse lugar nesse dia</button></div>
<div class="l"><select id="sb-rec" aria-label="Receita">${casas.map(([c, n]) => { const L = Object.entries(RECEITAS).filter(([, r]) => r.casa === c && !r.bebida); return L.length ? `<optgroup label="${n}">${opc(L.map(([id, r]) => [id, pt(r)]))}</optgroup>` : ''; }).join('')}</select></div><div class="l"><button class="f" data-s="receita">Todos os clientes pedem essa receita</button></div>
${jogando ? '<div class="l"><button data-s="fim">Terminar o dia agora, com 3 estrelas</button></div>' : ''}<div class="l"><button data-s="moedas">+ 10.000 moedas</button><button data-s="melhorias">${tem ? 'Tirar melhorias' : 'Pôr melhorias'}</button></div>
<div class="l"><button data-s="nivel">${Object.keys(S.nivel).length ? 'Receitas no nível 1' : 'Receitas no nível 3'}</button><button data-s="agrado">Tirar o agrado do dia</button></div>
<div class="l"><button data-s="historia">Todos prontos para contar a próxima história</button><button data-s="amizade">${Object.values(S.amigos).some(v => v > 9) ? 'Zerar as amizades' : 'Amizade máxima'}</button></div>
<div class="l"><button data-s="zerar">Começar do zero</button><button data-s="tudo">Liberar tudo</button></div>`;
    $('#sb-casa').onchange = e => { $('#sb-dia').value = Teste.S.dias[e.target.value] || 1; };
  };
  const S_ = {
    fechar, dia: () => jogar($('#sb-casa').value, Math.max(1, Math.min(99, Math.round(+$('#sb-dia').value) || 1))), receita: () => { const r = $('#sb-rec').value, c = RECEITAS[r].casa; jogar(c, Teste.S.dias[c] || 1, r); },
    fim: () => { const P = Teste.P, n = P.pedidos.length; fechar(); Object.assign(P, { fila: [], saindo: [], acao: null, toques: [], prato: [], chegaram: n, feitos: n, coracoes: n * 3 }); },
    moedas: () => { Teste.por({ moedas: Teste.S.moedas + 10000 }); pausei = false; fechar(); acao('sair:inicio'); }, melhorias: () => { Teste.por({ melhorias: Object.keys(Teste.S.melhorias).length ? {} : todas() }); pausei = false; fechar(); acao('sair:inicio'); },
    nivel: () => { Teste.por({ nivel: Object.keys(Teste.S.nivel).length ? {} : Object.fromEntries(Object.keys(RECEITAS).filter(r => RECEITAS[r].itens.length).map(r => [r, 3])) }); pausei = false; fechar(); acao('sair:inicio'); }, agrado: () => { const S = Teste.S, jogos = { ...S.jogos }; delete jogos[S.casa]; Teste.por({ agrado: {}, jogos }); pausei = false; fechar(); acao('sair:inicio'); },
    // falta um prato com 3 corações para cada um dos onze subir de nível
    historia: () => { const a = Teste.S.amigos; Teste.por({ amigos: { ...a, ...Object.fromEntries(Object.keys(HISTORIAS).map(n => [n, Math.max(a[n] || 0, (PONTOS_AMIZADE[nivelAmizade(a[n])] || 11) - 1)])) } }); pausei = false; fechar(); acao('sair:inicio'); },
    amizade: () => { const max = !Object.values(Teste.S.amigos).some(v => v > 9); Teste.por({ amigos: max ? Object.fromEntries(FREGUESES.map(f => [f.nome, 10])) : {}, fav: max ? Object.fromEntries(FREGUESES.map(f => [f.nome, 1])) : {} }); pausei = false; fechar(); acao('sair:inicio'); },
    zerar: () => recomecar({}), tudo: () => recomecar(tudo()),
  };
  abre.onclick = () => { const veu = document.getElementById('veu'); if (Teste.P?.estado === 'aberto' && veu.hidden) { acao('pausa:1'); pausei = true; } desenhar(); el.hidden = false; abre.hidden = true; };
  el.onclick = e => { const b = e.target.closest('[data-s]'); if (b) S_[b.dataset.s](); };
});
}
