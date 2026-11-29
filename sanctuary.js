/* Poseidon Sanctuary v34: NLT Bible reader, Hebrew/Greek decoder, split screen, Rabbi walk modes */
(function () {
  const BOOK_NAMES = {Gen:'Genesis',Exo:'Exodus',Lev:'Leviticus',Num:'Numbers',Deu:'Deuteronomy',Jos:'Joshua',Jdg:'Judges',Rut:'Ruth','1Sa':'1 Samuel','2Sa':'2 Samuel','1Ki':'1 Kings','2Ki':'2 Kings','1Ch':'1 Chronicles','2Ch':'2 Chronicles',Ezr:'Ezra',Neh:'Nehemiah',Est:'Esther',Job:'Job',Psa:'Psalms',Pro:'Proverbs',Ecc:'Ecclesiastes',Son:'Song of Songs',Sol:'Song of Songs',Isa:'Isaiah',Jer:'Jeremiah',Lam:'Lamentations',Eze:'Ezekiel',Dan:'Daniel',Hos:'Hosea',Joe:'Joel',Amo:'Amos',Oba:'Obadiah',Jon:'Jonah',Mic:'Micah',Nah:'Nahum',Hab:'Habakkuk',Zep:'Zephaniah',Hag:'Haggai',Zec:'Zechariah',Mal:'Malachi',Mat:'Matthew',Mar:'Mark',Mrk:'Mark',Luk:'Luke',Joh:'John',Act:'Acts',Rom:'Romans','1Co':'1 Corinthians','2Co':'2 Corinthians',Gal:'Galatians',Eph:'Ephesians',Phi:'Philippians',Php:'Philippians',Col:'Colossians','1Th':'1 Thessalonians','2Th':'2 Thessalonians','1Ti':'1 Timothy','2Ti':'2 Timothy',Tit:'Titus',Phm:'Philemon',Heb:'Hebrews',Jam:'James',Jas:'James','1Pe':'1 Peter','2Pe':'2 Peter','1Jo':'1 John','2Jo':'2 John','3Jo':'3 John',Jud:'Jude',Rev:'Revelation'};
  const MODES = [
    { id: 'rabbi', label: 'Walk with the Rabbi', tag: '[Mode: Walk with the Rabbi. Teach me like Jesus taught his disciples: a parable or Bible story, the Hebrew or Greek word underneath, then how to live it today.]' },
    { id: 'story', label: 'Bible story for my moment', tag: '[Mode: Bible story for my moment. Find the person in scripture who stood where I stand, what they did, what God said back, and what I do now.]' },
    { id: 'decode', label: 'Hebrew & Greek', tag: '[Mode: Hebrew and Greek decoder. Go beneath the English to the original words, imagery and culture.]' },
    { id: 'audit', label: 'Brutal honest audit', tag: '[Mode: Brutal honest audit. No comfort, only truth from all the books.]' },
    { id: 'wealth', label: 'Business & wealth', tag: '[Mode: Business and wealth. Draw from the money, investing and business books together with Proverbs.]' },
    { id: 'boundaries', label: 'Boundaries & saying no', tag: '[Mode: Boundaries and saying no. Use Boundary Boss, Art of Saying NO, F*ck No, Let Them and manipulation defense.]' }
  ];
  let nlt = null, lex = null, mode = localStorage.getItem('poseidonMode') || '';
  const st = { book: localStorage.getItem('nltBook') || 'Gen', ch: localStorage.getItem('nltCh') || '1', size: Number(localStorage.getItem('nltSize') || 17) };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const $ = s => document.querySelector(s);

  async function loadData() {
    if (!nlt) nlt = await fetch('./nlt.json').then(r => r.json()).catch(() => null);
    if (!lex) lex = await fetch('./lexicon.json').then(r => r.json()).catch(() => []);
  }

  function ask(text) {
    const input = $('#input'), form = $('#composer');
    if (!input || !form) return;
    input.value = text;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    if (!document.body.classList.contains('sanct-split')) closePanel();
  }

  function buildModeBar() {
    const form = $('#composer');
    if (!form || $('#modeBar')) return;
    const bar = document.createElement('div');
    bar.id = 'modeBar';
    bar.className = 'mode-bar';
    bar.innerHTML = MODES.map(m => `<button type="button" class="mode-pill${m.id === mode ? ' on' : ''}" data-mode="${m.id}">${esc(m.label)}</button>`).join('');
    const shell = form.querySelector('.kimi-composer-shell');
    if (shell && shell.nextSibling) form.insertBefore(bar, shell.nextSibling);
    else form.appendChild(bar);
    bar.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.open) return openPanel(b.dataset.open);
      mode = mode === b.dataset.mode ? '' : b.dataset.mode;
      localStorage.setItem('poseidonMode', mode);
      bar.querySelectorAll('.mode-pill[data-mode]').forEach(x => x.classList.toggle('on', x.dataset.mode === mode));
    });
    form.addEventListener('submit', () => {
      const input = $('#input'); const m = MODES.find(x => x.id === mode);
      if (m && input && input.value.trim() && !input.value.startsWith('[Mode:')) input.value = m.tag + '\n' + input.value;
    }, true);
  }

  function buildPanel() {
    if ($('#sanctPanel')) return;
    const p = document.createElement('aside');
    p.id = 'sanctPanel';
    p.className = 'sanct-panel hidden';
    p.innerHTML = `
      <div class="sanct-head">
        <div class="sanct-tabs"><button data-tab="bible">NLT Bible</button><button data-tab="decoder">Hebrew & Greek</button></div>
        <div class="sanct-tools">
          <button data-act="smaller" title="Smaller text">A-</button><button data-act="bigger" title="Bigger text">A+</button>
          <button data-act="split" title="Read beside chat">Split</button><button data-act="close" aria-label="Close">✕</button>
        </div>
      </div>
      <div class="sanct-body"></div>`;
    document.body.appendChild(p);
    p.addEventListener('click', onPanelClick);
    p.addEventListener('change', e => {
      if (e.target.id === 'nltBookSel') { st.book = e.target.value; st.ch = '1'; renderBible(); }
      if (e.target.id === 'nltChSel') { st.ch = e.target.value; renderBible(); }
    });
    p.addEventListener('input', e => { if (e.target.id === 'lexSearch') renderLexList(e.target.value); });
  }

  let tab = 'bible';
  async function openPanel(which) {
    buildPanel();
    tab = which || tab;
    $('#sanctPanel').classList.remove('hidden');
    $('#sanctPanel .sanct-body').innerHTML = '<div class="sanct-loading">Opening the scrolls...</div>';
    await loadData();
    render();
  }
  function closePanel() { const p = $('#sanctPanel'); if (p) p.classList.add('hidden'); document.body.classList.remove('sanct-split'); }
  window.openPoseidonBible = openPanel;

  function render() {
    document.querySelectorAll('#sanctPanel .sanct-tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    $('#sanctPanel .sanct-body').style.fontSize = st.size + 'px';
    if (tab === 'bible') renderBible(); else renderDecoder();
  }

  function renderBible() {
    localStorage.setItem('nltBook', st.book); localStorage.setItem('nltCh', st.ch);
    const body = $('#sanctPanel .sanct-body');
    if (!nlt) { body.innerHTML = '<p>The NLT file could not load.</p>'; return; }
    const chs = nlt.books[st.book] || {};
    const chNums = Object.keys(chs).sort((a, b) => a - b);
    const verses = chs[st.ch] || [];
    const name = BOOK_NAMES[st.book] || st.book;
    body.innerHTML = `
      <div class="nlt-nav">
        <select id="nltBookSel">${nlt.order.map(b => `<option value="${b}"${b === st.book ? ' selected' : ''}>${esc(BOOK_NAMES[b] || b)}</option>`).join('')}</select>
        <select id="nltChSel">${chNums.map(c => `<option value="${c}"${c === st.ch ? ' selected' : ''}>Chapter ${c}</option>`).join('')}</select>
        <button data-act="prev">‹</button><button data-act="next">›</button>
      </div>
      <h2 class="nlt-title">${esc(name)} ${esc(st.ch)}</h2>
      <div class="nlt-actions">
        <button data-act="teachch">Walk me through this chapter</button>
        <button data-act="decodech">Uncover the hidden Hebrew/Greek words</button>
      </div>
      <div class="nlt-text">${verses.map(([v, t]) => `<span class="nlt-v" data-v="${v}"><sup>${v}</sup>${esc(t)} </span>`).join('')}</div>
      <p class="nlt-hint">Tap any verse to study it with Poseidon.</p>`;
    body.scrollTop = 0;
  }

  function renderDecoder() {
    const body = $('#sanctPanel .sanct-body');
    body.innerHTML = `
      <input id="lexSearch" class="lex-search" placeholder="Search a word: worm, love, spirit, chinnam, peace..." />
      <div class="lex-free"><input id="lexFree" placeholder="Or type any English word or verse to decode" /><button data-act="freedecode">Decode</button></div>
      <div id="lexList"></div>`;
    renderLexList('');
  }
  function renderLexList(q) {
    const el = $('#lexList'); if (!el) return;
    const s = String(q || '').toLowerCase();
    const items = (lex || []).filter(x => !s || [x.w, x.en, x.deep, x.refs].join(' ').toLowerCase().includes(s));
    el.innerHTML = items.map((x, i) => `
      <details class="lex-card">
        <summary><b>${esc(x.w)}</b> <span class="lex-script">${esc(x.script)}</span><span class="lex-en">${esc(x.lang)} · ${esc(x.en)}</span></summary>
        <p>${esc(x.deep)}</p>
        <p class="lex-walk"><b>For your walk:</b> ${esc(x.walk)}</p>
        <p class="lex-refs">${esc(x.refs)}</p>
        <button data-act="lexask" data-i="${(lex || []).indexOf(x)}">Go deeper with Poseidon</button>
      </details>`).join('') || '<p>No match in the quick lexicon. Use the decode box above and Poseidon will dig it out.</p>';
  }

  function onPanelClick(e) {
    const b = e.target.closest('[data-tab],[data-act],.nlt-v');
    if (!b) return;
    if (b.dataset.tab) { tab = b.dataset.tab; return render(); }
    const name = BOOK_NAMES[st.book] || st.book;
    const act = b.dataset.act;
    if (b.classList.contains('nlt-v')) {
      const t = b.textContent.replace(/^\d+/, '').trim();
      return ask(`Teach me ${name} ${st.ch}:${b.dataset.v} like a true Rabbi walking with his disciple. NLT English: "${t}". Translate the key English words back into the original Hebrew or Koine Greek words underneath (the exact way Job's "for nothing" is chinnam, "eyelids of the dawn" is af'appei shachar, and Psalm 22's "worm" is tola'at shani, the crimson worm). Show: (1) the exact original Hebrew/Greek word & root behind each key English word, (2) where ELSE in Scripture that exact same word echoes and what hidden link English misses, (3) what the speaker was facing and what God was revealing, and (4) how I live this today.`);
    }
    if (act === 'close') return closePanel();
    if (act === 'split') return document.body.classList.toggle('sanct-split');
    if (act === 'bigger' || act === 'smaller') { st.size = Math.max(13, Math.min(26, st.size + (act === 'bigger' ? 1 : -1))); localStorage.setItem('nltSize', st.size); $('#sanctPanel .sanct-body').style.fontSize = st.size + 'px'; return; }
    if (act === 'prev' || act === 'next') {
      const keys = Object.keys(nlt.books[st.book]).sort((a, c) => a - c);
      let i = keys.indexOf(st.ch) + (act === 'next' ? 1 : -1);
      if (i < 0 || i >= keys.length) {
        const bi = nlt.order.indexOf(st.book) + (act === 'next' ? 1 : -1);
        if (bi < 0 || bi >= nlt.order.length) return;
        st.book = nlt.order[bi];
        const k2 = Object.keys(nlt.books[st.book]).sort((a, c) => a - c);
        st.ch = act === 'next' ? k2[0] : k2[k2.length - 1];
      } else st.ch = keys[i];
      return renderBible();
    }
    if (act === 'teachch') return ask(`Walk me through ${name} chapter ${st.ch} like Jesus walking with a disciple. What is happening, who these people are, what God is saying, the hidden Hebrew or Greek words beneath the English NLT, and what it means for my life right now.`);
    if (act === 'decodech') {
      const sample = (nlt?.books?.[st.book]?.[st.ch] || []).slice(0, 12).map(([v, t]) => `(${v}) ${t}`).join(' ').slice(0, 1400);
      return ask(`Translate the key English NLT words in ${name} chapter ${st.ch} back into their original Hebrew or Koine Greek words underneath — in the exact Rabbi storytelling style of the Job chinnam teaching (showing who says the word, where ELSE in Scripture that exact same Hebrew/Greek word appears, what hidden echo or living imagery the English misses like the crimson worm tola'at shani or Job's eyelids of the dawn af'appei shachar, and what it reveals about God and my walk today). NLT excerpt: "${sample}"`);
    }
    if (act === 'freedecode') { const v = ($('#lexFree') || {}).value || ''; if (v.trim()) ask(`Translate "${v.trim()}" from English back into the original Biblical Hebrew and/or Koine Greek words underneath. Give the exact original word and root, trace EVERY key place in Scripture where that same original word echoes (the way chinnam echoes 4 times in Job and af'appei shachar links Job 3:9 to Job 41:18, or tola'at shani is the crimson worm in Psalm 22:6), explain what the English translation hides, and show what it means for my walk with God today.`); return; }
    if (act === 'lexask') { const x = lex[Number(b.dataset.i)]; return ask(`Go deeper on the ${x.lang} word ${x.w} (${x.en}) in ${x.refs}. Walk me through every place it appears, the story around it, and how it applies to my life now.`); }
  }

  function init() {
    buildModeBar();
    const bar = document.querySelector('.bar-actions');
    if (bar && !$('#bibleTopBtn')) {
      const b = document.createElement('button');
      b.id = 'bibleTopBtn'; b.className = 'pill-btn'; b.type = 'button'; b.textContent = 'Bible';
      b.addEventListener('click', () => openPanel('bible'));
      bar.insertBefore(b, bar.firstChild);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
