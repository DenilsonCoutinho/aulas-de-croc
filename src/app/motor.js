// Motor da interface das aulas (JavaScript puro, desenhado para celular).
// Recebe as aulas e o estado da aluna vindos do servidor e salva cada ação pela API.

const P = {
 yarn:'<circle cx="13" cy="11" r="8"/><path d="M7.3 5.6c3.6 1 7.6 4.6 9.1 12.3"/><path d="M5.2 9.6c3.4.3 7 2.9 8.3 8.8"/><path d="M11 3.3c3 2.4 6 6.6 6.6 12.6"/><path d="M7.5 16.8C5.5 18 3.8 19.6 2.5 21.5"/>',
 sprout:'<path d="M12 21v-8"/><path d="M12 13C12 8.5 9 6 4 6c0 4.5 3 7 8 7z"/><path d="M12 11c0-3.8 2.5-6 7-6 0 3.8-2.5 6-7 6z"/>',
 hook:'<path d="M3.5 20.5 15 9"/><path d="M15 9l2.6-2.6a1.8 1.8 0 0 1 2.6 2.6l-.9.9"/><path d="M7.5 14.5l2 2"/>',
 book:'<path d="M4 19V5.5A2.5 2.5 0 0 1 6.5 3H20v14H6.5A2.5 2.5 0 0 0 4 19.5 2.5 2.5 0 0 0 6.5 22H20v-5"/><path d="M9 7h7M9 11h5"/>',
 flower:'<circle cx="12" cy="12" r="2.5"/><path d="M12 9.5c-2-3-1-6.5 0-6.5s2 3.5 0 6.5zM12 14.5c2 3 1 6.5 0 6.5s-2-3.5 0-6.5zM9.5 12c-3 2-6.5 1-6.5 0s3.5-2 6.5 0zM14.5 12c3-2 6.5-1 6.5 0s-3.5 2-6.5 0z"/>',
 house:'<path d="M3 11 12 4l9 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>',
 bag:'<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
 shoe:'<path d="M3.5 17.5c0-3 .8-6.5 2.5-9h4l1 3c3 .8 6.5 2 8.5 3.5V18H3.5z"/><path d="M3.5 18h17"/><path d="M8 11.5h2.5"/>',
 bear:'<circle cx="12" cy="13.5" r="6.5"/><circle cx="6.5" cy="7" r="2.5"/><circle cx="17.5" cy="7" r="2.5"/><path d="M10 16c1.2 1 2.8 1 4 0"/><path d="M9.5 12h0M14.5 12h0" stroke-width="2.6"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
 coin:'<circle cx="12" cy="12" r="9"/><path d="M15 9.2c-.6-1-1.7-1.6-3-1.6-1.7 0-2.8.9-2.8 2.1 0 1.4 1.3 1.8 2.8 2.2s2.8.9 2.8 2.3c0 1.2-1.2 2.1-2.8 2.1-1.4 0-2.5-.6-3-1.6M12 6v12"/>',
 home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
 checkc:'<circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7"/>',
 play:'<path d="M7 4.5v15l12.5-7.5z"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',
 next:'<path d="M9 5l7 7-7 7"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
 box:'<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/>',
 ext:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
 cap:'<path d="M2 9.5 12 5l10 4.5L12 14z"/><path d="M6 11.5V16c3.5 2.2 8.5 2.2 12 0v-4.5M22 9.5V15"/>',
 zap:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
 eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 hand:'<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4a1.5 1.5 0 0 1 3 0v6.5M14 10.5V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.6 7-6.3 7-2.6 0-4.2-1.4-5.7-4L3.6 13.5a1.5 1.5 0 0 1 2.6-1.5L8 14"/>',
 frown:'<circle cx="12" cy="12" r="9"/><path d="M8 16.5c1-1.4 2.4-2 4-2s3 .6 4 2"/><path d="M9 10h0M15 10h0" stroke-width="2.6"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h0" stroke-width="2.2"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>'
};
const I = (k, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;
const MOD = {"Primeiros passos":["sprout","#5f8a5c"],"Técnicas":["hook","#9a4560"],"Ler receitas e gráficos":["book","#4f6f8f"],"Pontos decorativos":["flower","#b0566f"],"Casa":["house","#b0653c"],"Moda e acessórios":["bag","#7a5888"],"Bebê e infantil":["shoe","#3f7f7a"],"Amigurumi":["bear","#8a6243"],"Datas especiais":["star","#9a7a26"],"Transformar em renda":["coin","#62763a"]};
const TAGS = [["didatica","Ótima didática","cap"],["direto","Direto ao ponto","zap"],["devagar","Bem devagar","clock"],["ver","Dá pra ver bem","eye"],["canhota","Boa p/ canhotas","hand"],["dificil","Difícil de acompanhar","frown",1]];

const sec = s => { const p = String(s).split(':').map(Number); return p.length == 3 ? p[0]*3600 + p[1]*60 + p[2] : p[0]*60 + (p[1] || 0); };
const fmt = s => { const m = Math.round(sec(s) / 60); return m < 1 ? '1 min' : m + ' min'; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const thumb = (id, q = 'mqdefault') => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/${q}.jpg`;

export function iniciar(root, { modulos, estado, nome }) {
  // ===== Dados =====
  const N = modulos.map(m => { const [ic, c] = MOD[m.nome] || ["yarn", "#8e2a4b"]; return { id: m.id, nome: m.nome, ic, c, aulas: [] }; });
  const A = [];
  modulos.forEach((m, ni) => m.aulas.forEach(a => {
    const o = { id: a.id, t: a.titulo, mat: a.materiais, proj: a.peca, n: ni, i: A.length, v: a.videos.map(v => [v.youtube, v.canal, v.duracao, v.rotulo]) };
    const vs = o.v.filter(v => !v[3]); const ss = vs.map(v => sec(v[2])); const mn = Math.min(...ss), mx = Math.max(...ss);
    o.v.forEach(v => { if (!v[3]) v[3] = vs.length < 2 ? 'Aula completa' : sec(v[2]) == mn ? 'Mais direto' : sec(v[2]) == mx ? 'Mais detalhado' : 'Outra explicação'; });
    N[ni].aulas.push(o); A.push(o);
  }));
  const porId = new Map(A.map(a => [a.id, a.i]));

  const S = { feitas: {}, escolha: {}, ultima: null, pref: { ...(estado.estilos || {}) }, votos: {}, cont: estado.contagem || {} };
  estado.feitas.forEach(id => { if (porId.has(id)) S.feitas[porId.get(id)] = true; });
  Object.entries(estado.escolha).forEach(([id, k]) => { if (porId.has(id)) S.escolha[porId.get(id)] = k; });
  if (estado.ultima && porId.has(estado.ultima)) S.ultima = porId.get(estado.ultima);
  Object.entries(estado.meusVotos || {}).forEach(([vid, tags]) => { S.votos[vid] = Object.fromEntries(tags.map(t => [t, true])); });

  const feitasN = () => A.filter(a => S.feitas[a.i]).length;
  const nota = vid => { const c = S.cont[vid] || {}; return (c.didatica||0) + (c.direto||0) + (c.devagar||0) + (c.ver||0) + (c.canhota||0) - 2*(c.dificil||0); };
  function escolha(a) {
    if (S.escolha[a.i] != null && a.v[S.escolha[a.i]]) return S.escolha[a.i];
    const best = Object.entries(S.pref).sort((x, y) => y[1] - x[1])[0];
    if (best) { const k = a.v.findIndex(v => v[3] == best[0]); if (k >= 0) return k; }
    // Sem preferência: abre a opção mais bem avaliada pelas alunas (empate: a primeira).
    let k = 0; a.v.forEach((v, j) => { if (nota(v[0]) > nota(a.v[k][0])) k = j; }); return k;
  }

  // ===== Salvar no servidor =====
  async function api(rota, corpo) {
    try {
      const r = await fetch(rota, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo), keepalive: true });
      if (r.status == 401) { location.href = '/entrar'; return null; }
      if (!r.ok) throw new Error(String(r.status));
      return await r.json();
    } catch (e) { toast('Não deu para salvar. Confira a internet e tente de novo.'); return null; }
  }

  // ===== Estrutura =====
  const temaAntes = document.documentElement.dataset.theme; document.documentElement.dataset.theme = 'dark';
  root.innerHTML = `<div class="app"><header class="top"></header><main aria-live="polite"></main></div><nav class="dock" aria-label="Navegação"></nav><div class="toast" role="status"></div>`;
  const top = root.querySelector('.top'), view = root.querySelector('main'), dock = root.querySelector('.dock'), toastEl = root.querySelector('.toast');
  let route = { v: 'inicio' }, busca = '';

  function row(a, showMod) { const v = a.v[escolha(a)]; const n = N[a.n];
    return `<button class="row${S.feitas[a.i] ? ' done' : ''}" data-aula="${a.i}">
     <span class="th"><img loading="lazy" alt="" src="${thumb(v[0])}" onerror="this.style.visibility='hidden'"><em>${fmt(v[2])}</em></span>
     <span class="tx"><b>${esc(a.t)}</b><small>${showMod ? esc(n.nome) : ''}${a.proj ? ' <span class="chip">Peça</span>' : ''}</small></span>
     <span class="ck" aria-label="${S.feitas[a.i] ? 'Aula feita' : 'Aula não feita'}">${I('check')}</span></button>`; }

  // ===== Tela inicial em fileiras (estilo app de filmes) =====
  const HEROIS = [['Guirlanda de Natal','guirlanda',[11]],['Tapete barroco','tapete'],['Sapatinho de bebê','sapatinho'],['Cropped de flor','cropped'],['Bolsa bucket','bolsa']];
  const porTitulo = t => A.find(a => a.t === t);
  function capa(a, extra = '') { const v = a.v[escolha(a)];
    return `<button class="nf-cap${S.feitas[a.i] ? ' done' : ''}" data-aula="${a.i}"><span class="nf-im"><img loading="lazy" alt="" src="${thumb(v[0])}" onerror="this.style.visibility='hidden'">${a.v.length > 1 ? '<span class="nf-dois">2 professoras</span>' : ''}<em>${fmt(v[2])}</em>${S.feitas[a.i] ? `<span class="nf-ok">${I('check')}</span>` : ''}${extra}</span><b>${esc(a.t)}</b><small>${esc(v[1])}</small></button>`; }
  function fila(titulo, aulas, mod) { if (!aulas.length) return '';
    return `<section class="nf-fila"><h2>${titulo}${mod != null ? `<button data-mod="${mod}">Ver tudo</button>` : ''}</h2><div class="nf-tr">${aulas.map(a => capa(a)).join('')}</div></section>`; }
  const pecas = (nome, n = 14) => { const ni = N.findIndex(x => x.nome === nome); return ni < 0 ? [[], null] : [N[ni].aulas.filter(a => a.proj).slice(0, n), ni]; };
  function top10() {
    // Mais bem avaliadas pelas alunas (etiquetas positivas); completa com uma seleção fixa enquanto há poucos votos.
    const fixas = ['Tapete barroco','Bolsa bucket','Cropped de flor','Naninha de coelho','Guirlanda de flores','Boneca princesa','Jogo de cozinha girassol','Porta-copos de flor','Flor de cinco pétalas','Almofada de flor'].map(porTitulo).filter(Boolean);
    const pontos = a => a.v.reduce((s, v) => s + Math.max(0, nota(v[0])), 0);
    const votadas = A.filter(a => a.proj && pontos(a) >= 3).sort((x, y) => pontos(y) - pontos(x));
    const lista = [...votadas, ...fixas].filter((a, i, l) => l.indexOf(a) === i);
    return lista.slice(0, 10);
  }

  function navBar() { const t = route.v; dock.innerHTML = `<div class="in nav">${[["inicio","home","Início"],["buscar","search","Buscar"],["feitas","checkc","Feitas"]].map(([k, ic, l]) => `<button data-go="${k}" class="${t == k || (k == 'inicio' && t == 'modulo') ? 'on' : ''}">${I(ic)}${l}</button>`).join('')}</div>`; }

  function vInicio() {
    const f = feitasN(), tot = A.length, mes = new Date().getMonth();
    const primeiro = (nome || '').split(' ')[0];
    top.innerHTML = `<div class="logo"><img src="/logo.svg" alt="" width="40" height="32"><h1>Tudo de Crochê</h1></div><a class="conta" href="/conta" aria-label="Minha conta">${I('user')}</a>`;
    // Destaque: no Natal a guirlanda; nos outros meses muda toda semana.
    const hs = HEROIS.filter(h => porTitulo(h[0]) && (!h[2] || h[2].includes(mes)));
    const semana = Math.floor(Date.now() / 6048e5);
    const h = (mes == 11 && hs.find(x => x[2])) || hs.filter(x => !x[2])[semana % hs.filter(x => !x[2]).length] || hs[0];
    const ha = porTitulo(h[0]), hv = ha.v[escolha(ha)];
    // Continuar: a última aula aberta e as seguintes do mesmo módulo.
    let cont = [];
    if (S.ultima != null) { const u = A[S.ultima]; cont = N[u.n].aulas.filter(a => a.i >= u.i && !S.feitas[a.i]).slice(0, 6); }
    const natal = N.find(x => x.nome === 'Datas especiais');
    const nat = natal ? natal.aulas.filter(a => a.proj && /natal|noel|rena|guirlanda|árvore|estrela|anjo|presépio|bota|pinheiro/i.test(a.t)).slice(0, 14) : [];
    const [ami, amiI] = pecas('Amigurumi'), [beb, bebI] = pecas('Bebê e infantil'), [cas, casI] = pecas('Casa'), [mod, modI] = pecas('Moda e acessórios');
    const renda = N.findIndex(x => x.nome === 'Transformar em renda');
    const t10 = top10();
    view.innerHTML = `
     <div class="nf-heroi" style="background-image:url(/vendas/${h[1]}.jpg)"><div class="nf-info">
      <div class="nf-selo">${mes == 11 && h[2] ? 'Especial de Natal' : 'Peça da semana'}</div><h2>${esc(ha.t)}</h2>
      <p>${esc(N[ha.n].nome)}<b>·</b>${fmt(hv[2])}${ha.v.length > 1 ? '<b>·</b>2 professoras' : ''}</p>
      <div class="nf-acoes"><button class="nf-bt p" data-aula="${ha.i}">${I('play')}Assistir</button><button class="nf-bt s" data-mod="${ha.n}">Ver o módulo</button></div></div></div>
     ${f ? `<div class="nf-ola">${primeiro && primeiro != 'Aluna' ? `Oi, ${esc(primeiro)}! ` : ''}Você já fez <b>${f}</b> de ${tot} aulas.</div>` : `<div class="nf-ola">${primeiro && primeiro != 'Aluna' ? `Oi, ${esc(primeiro)}! ` : ''}São <b>${tot}</b> aulas. Escolha uma e comece.</div>`}
     <div class="nf-chips"><button data-go="buscar">${I('search')}Buscar</button>${N.map((n, ni) => `<button data-mod="${ni}">${esc(n.nome)}</button>`).join('')}</div>
     ${cont.length ? `<section class="nf-fila nf-cont"><h2>Continuar de onde parou</h2><div class="nf-tr">${cont.map((a, j) => capa(a, j == 0 ? '<span class="nf-play"></span>' : '')).join('')}</div></section>` : ''}
     <section class="nf-fila nf-top"><h2>As 10 preferidas das alunas</h2><div class="nf-tr">${t10.map((a, j) => `<button class="nf-t${j >= 9 ? ' dez' : ''}" data-aula="${a.i}" aria-label="${j + 1}º: ${esc(a.t)}"><span class="nf-num${j >= 9 ? ' dois' : ''}" aria-hidden="true">${j + 1}</span><img loading="lazy" alt="" src="${thumb(a.v[escolha(a)][0])}" onerror="this.style.visibility='hidden'"></button>`).join('')}</div></section>
     ${mes == 11 || mes == 10 ? fila('Especial de Natal', nat, natal ? N.indexOf(natal) : null) : ''}
     <section class="nf-fila"><h2>Módulos<small>${tot} aulas</small></h2><div class="nf-tr nf-mods">${N.map((n, ni) => { const d = n.aulas.filter(a => S.feitas[a.i]).length;
       return `<button data-mod="${ni}"><img loading="lazy" alt="" src="/modulos/${n.id}.jpg"><b>${esc(n.nome)}</b><small>${d ? d + ' de ' : ''}${n.aulas.length} aulas</small></button>`; }).join('')}</div></section>
     ${fila('Amigurumi', ami, amiI)}
     ${renda >= 0 ? `<button class="nf-banner" data-mod="${renda}"><span><b>Faça para vender</b><small>Aulas de preço, foto e como vender suas peças</small></span><em>Ver</em></button>` : ''}
     ${fila('Para o bebê', beb, bebI)}
     ${fila('Para a casa', cas, casI)}
     ${fila('Moda e acessórios', mod, modI)}`;
  }

  function vModulo(ni) { const n = N[ni]; const d = n.aulas.filter(a => S.feitas[a.i]).length;
    top.innerHTML = `<button class="back" data-go="inicio" aria-label="Voltar ao início">${I('back')}</button><h1>${esc(n.nome)}</h1>`;
    view.innerHTML = `<div class="mhead" style="--c:${n.c}"><span class="ic">${I(n.ic)}</span><div><h2>${esc(n.nome)}</h2><p>${d} de ${n.aulas.length} aulas feitas</p></div></div>
     <div class="rows">${n.aulas.map(a => row(a, false)).join('')}</div>`; }

  function vBuscar() {
    top.innerHTML = `<div class="logo">${I('search')}<h1>Buscar aula</h1></div>`;
    view.innerHTML = `<label class="find">${I('search')}<input id="q" type="search" placeholder="Ex.: bolsa, ponto alto, sapatinho" value="${esc(busca)}" aria-label="Buscar aula" autocomplete="off"></label><div id="res"></div>`;
    const q = view.querySelector('#q'); q.addEventListener('input', () => { busca = q.value; res(); }); res(); setTimeout(() => q.focus(), 50); }
  function res() { const q = norm(busca.trim()); const el = view.querySelector('#res'); if (!el) return;
    if (!q) { el.innerHTML = `<p class="lbl">Sugestões</p><div class="rows">${[5, 7, 13].map(i => A[i]).filter(Boolean).map(a => row(a, true)).join('')}</div>`; return; }
    const r = A.filter(a => norm(a.t + ' ' + N[a.n].nome).includes(q)).slice(0, 80);
    el.innerHTML = r.length ? `<p class="lbl">${r.length} aula${r.length > 1 ? 's' : ''}</p><div class="rows">${r.map(a => row(a, true)).join('')}</div>` : `<div class="empty">${I('search')}<p>Nenhuma aula com “${esc(busca)}”.<br>Tente outra palavra.</p></div>`; }

  function vFeitas() { const r = A.filter(a => S.feitas[a.i]);
    top.innerHTML = `<div class="logo">${I('checkc')}<h1>Aulas feitas</h1></div><a class="conta" href="/conta" aria-label="Minha conta">${I('user')}</a>`;
    view.innerHTML = r.length ? `<div class="prog"><b>${r.length}</b> de ${A.length} aulas feitas<div class="bar"><i style="width:${r.length/A.length*100}%"></i></div></div><div class="rows">${r.map(a => row(a, true)).join('')}</div>`
      : `<div class="empty">${I('checkc')}<p>Você ainda não marcou nenhuma aula.<br>Depois de assistir, toque em <b>Já aprendi</b>.</p></div>`; }

  function tagsHtml(vid) { const meus = S.votos[vid] || {}; const c = S.cont[vid] || {};
    return TAGS.map(([id, l, ic, neg]) => { const n = neg ? 0 : (c[id] || 0);
      return `<button class="tag${neg ? ' neg' : ''}${meus[id] ? ' on' : ''}" aria-pressed="${!!meus[id]}" data-t="${id}">${I(ic)}<span>${l}${n ? ` <em class="n">${n}</em>` : ''}</span></button>`; }).join(''); }

  function vAula(i) { const a = A[i], n = N[a.n], k = escolha(a), v = a.v[k], vid = v[0];
    if (S.ultima !== i) { S.ultima = i; api('/api/progresso', { acao: 'abrir', aulaId: a.id }); }
    const pre = i > 0 && a.n <= 2 && !a.proj && A[i-1].n == a.n ? A[i-1] : null;
    top.innerHTML = `<button class="back" data-mod="${a.n}" aria-label="Voltar para ${esc(n.nome)}">${I('back')}</button><h1>${esc(n.nome)}</h1>`;
    view.innerHTML = `
     <div class="video" id="player"><img alt="" src="${thumb(vid, 'hqdefault')}" onerror="this.style.visibility='hidden'"><button class="pl" id="play" aria-label="Assistir a aula">${I('play')}</button></div>
     <div class="crumb">Aula ${i+1} de ${A.length}${a.proj ? ' · <span class="chip">Peça</span>' : ''}</div>
     <h2 class="lt">${esc(a.t)}</h2>
     <div class="meta"><span>${I('clock')} ${fmt(v[2])}</span>${pre ? `<span>Antes, veja: <button data-aula="${pre.i}">${esc(pre.t)}</button></span>` : ''}</div>
     ${a.v.length > 1 ? `<p class="lbl">Escolha a explicação que preferir</p><div class="opts" role="tablist">${a.v.map((o, j) => `<button class="opt${j == k ? ' on' : ''}" role="tab" aria-selected="${j == k}" data-o="${j}"><b>${esc(o[3])}</b><span>${fmt(o[2])} · ${esc(o[1])}</span></button>`).join('')}</div>` : ''}
     <div class="credit"><span>Aula de <b>${esc(v[1])}</b></span><a href="https://www.youtube.com/watch?v=${esc(vid)}" target="_blank" rel="noopener">YouTube ${I('ext')}</a></div>
     <div class="card"><h3>${I('box')} Você vai precisar</h3><p>${esc(a.mat)}</p></div>
     <div class="card"><h3>${I('info')} Como foi essa explicação?</h3><p>Toque em quantas quiser. Os números mostram quantas alunas marcaram.</p>
      <div class="tags" id="tags">${tagsHtml(vid)}</div></div>
     ${a.proj ? fila('Peças parecidas', n.aulas.filter(x => x.proj && x.i !== a.i).slice(0, 10), a.n) : ''}`;
    const prev = A[i-1], next = A[i+1];
    dock.innerHTML = `<div class="in act"><button class="sq" ${prev ? `data-aula="${prev.i}"` : 'disabled'} aria-label="Aula anterior">${I('back')}</button>
     <button class="done${S.feitas[i] ? ' is' : ''}" id="done">${I('check')}${S.feitas[i] ? 'Aprendido' : 'Já aprendi'}</button>
     <button class="sq" ${next ? `data-aula="${next.i}"` : 'disabled'} aria-label="Próxima aula">${I('next')}</button></div>`; }

  // No computador (mouse), cada fileira ganha setas; no celular desliza com o dedo.
  function setas() { view.querySelectorAll('.nf-tr').forEach(tr => {
    if (tr.parentNode.querySelector(':scope > .nf-seta')) return;
    const box = tr.parentNode; box.classList.add('nf-temseta');
    ['ant', 'prox'].forEach(d => { const b = document.createElement('button'); b.className = 'nf-seta ' + d; b.dataset.seta = d; b.setAttribute('aria-label', d == 'ant' ? 'Ver anteriores' : 'Ver mais'); b.innerHTML = I(d == 'ant' ? 'back' : 'next'); box.appendChild(b); });
    const atual = () => { box.querySelector('.nf-seta.ant').hidden = tr.scrollLeft < 8; box.querySelector('.nf-seta.prox').hidden = tr.scrollLeft + tr.clientWidth > tr.scrollWidth - 8; };
    tr.addEventListener('scroll', atual, { passive: true }); atual();
    // Arrastar com o mouse (no celular o dedo já desliza sozinho).
    let x0 = 0, s0 = 0, ativo = false, moveu = false;
    tr.addEventListener('pointerdown', e => { if (e.pointerType != 'mouse' || e.button) return; ativo = true; moveu = false; x0 = e.clientX; s0 = tr.scrollLeft; });
    tr.addEventListener('pointermove', e => { if (!ativo) return; const dx = e.clientX - x0; if (!moveu && Math.abs(dx) > 6) { moveu = true; tr.classList.add('nf-arrasta'); tr.setPointerCapture(e.pointerId); } if (moveu) tr.scrollLeft = s0 - dx; });
    const solta = () => { if (!ativo) return; ativo = false; tr.classList.remove('nf-arrasta'); };
    tr.addEventListener('pointerup', solta); tr.addEventListener('pointercancel', solta);
    // Depois de arrastar, o clique não abre a aula sem querer.
    tr.addEventListener('click', e => { if (moveu) { e.preventDefault(); e.stopPropagation(); moveu = false; } }, true);
    tr.addEventListener('dragstart', e => e.preventDefault()); }); }

  function render() { const r = route;
    if (r.v == 'aula') { vAula(r.i); setas(); }
    else { if (r.v == 'modulo') vModulo(r.i); else if (r.v == 'buscar') vBuscar(); else if (r.v == 'feitas') vFeitas(); else vInicio(); navBar(); setas(); } }
  function parse() { const h = location.hash.slice(1); let m;
    if ((m = h.match(/^aula-(\d+)$/)) && A[m[1]-1]) return { v: 'aula', i: +m[1]-1 };
    if ((m = h.match(/^modulo-(\d+)$/)) && N[m[1]-1]) return { v: 'modulo', i: +m[1]-1 };
    if (h == 'buscar' || h == 'feitas') return { v: h }; return { v: 'inicio' }; }
  function go(hash) { if (location.hash == '#' + hash) { route = parse(); render(); } else location.hash = hash; }
  const aoMudar = () => { route = parse(); render(); window.scrollTo({ top: 0, behavior: 'instant' }); };
  window.addEventListener('hashchange', aoMudar);

  let tt; function toast(t) { toastEl.textContent = t; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('show'), 2600); }

  async function aoClicar(e) {
    const t = e.target;
    const sb = t.closest('[data-seta]'); if (sb) { const tr = sb.parentNode.querySelector('.nf-tr'); tr.scrollBy({ left: (sb.dataset.seta == 'ant' ? -1 : 1) * tr.clientWidth * .85, behavior: 'smooth' }); return; }
    const g = t.closest('[data-go]'); if (g) { go(g.dataset.go); return; }
    const m = t.closest('[data-mod]'); if (m) { go('modulo-' + (+m.dataset.mod + 1)); return; }
    const al = t.closest('[data-aula]'); if (al) { go('aula-' + (+al.dataset.aula + 1)); return; }
    if (route.v != 'aula') return;
    const a = A[route.i];
    const o = t.closest('[data-o]'); if (o) { const j = +o.dataset.o; const l = a.v[j][3];
      S.escolha[a.i] = j; S.pref[l] = (S.pref[l] || 0) + 1; vAula(a.i);
      api('/api/progresso', { acao: 'opcao', aulaId: a.id, opcao: j, estilo: l }); return; }
    if (t.closest('#play')) { const vid = a.v[escolha(a)][0];
      root.querySelector('#player').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(vid)}?autoplay=1&rel=0&playsinline=1" title="Vídeo da aula" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; return; }
    if (t.closest('#done')) { const nova = !S.feitas[a.i]; S.feitas[a.i] = nova;
      const b = root.querySelector('#done'); b.classList.toggle('is', nova); b.innerHTML = I('check') + (nova ? 'Aprendido' : 'Já aprendi');
      if (nova) toast(A[a.i+1] ? 'Muito bem! Toque em › para a próxima aula' : 'Parabéns, você terminou todas as aulas!');
      api('/api/progresso', { acao: 'feita', aulaId: a.id, feita: nova }); return; }
    const tg = t.closest('[data-t]'); if (tg) { const vid = a.v[escolha(a)][0]; const et = tg.dataset.t;
      S.votos[vid] = S.votos[vid] || {}; const marcar = !S.votos[vid][et]; S.votos[vid][et] = marcar;
      const c = S.cont[vid] = { ...(S.cont[vid] || {}) }; c[et] = Math.max(0, (c[et] || 0) + (marcar ? 1 : -1));
      root.querySelector('#tags').innerHTML = tagsHtml(vid);
      const r = await api('/api/voto', { videoId: vid, etiqueta: et, marcar });
      if (r && r.contagem) { S.cont[vid] = r.contagem; const el = root.querySelector('#tags'); if (el && route.v == 'aula' && A[route.i] === a) el.innerHTML = tagsHtml(vid); }
      return; }
  }
  root.addEventListener('click', aoClicar);

  route = parse(); render();
  return () => { if (temaAntes) document.documentElement.dataset.theme = temaAntes; else delete document.documentElement.dataset.theme; window.removeEventListener('hashchange', aoMudar); root.removeEventListener('click', aoClicar); root.innerHTML = ''; };
}
