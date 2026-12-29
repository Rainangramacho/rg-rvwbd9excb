// Conversa com o app Android (app/App.tsx). No navegador não faz nada.
{
  const nativo = globalThis.ReactNativeWebView, dizer = (acao, dado) => nativo?.postMessage(JSON.stringify({ acao, dado }));
  globalThis.Plataforma = { nativo: !!nativo, sair: () => dizer('sair'), link: u => { if (nativo) dizer('link', u); else open(u, '_blank', 'noopener'); }, play: (faz, com) => dizer('play', { faz, com }), acesa: v => dizer('acesa', v), vibrar: ms => { if (nativo) dizer('vibrar', ms); else navigator.vibrate?.(ms); } };
}
