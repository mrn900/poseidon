/* Poseidon Sanctuary v42: NLT Bible reader, Hebrew/Greek decoder, Ancient Relics & Mary vault, Split-Screen, Deep Rabbi Walk */
(function () {
  const BOOK_NAMES = {Gen:'Genesis',Exo:'Exodus',Lev:'Leviticus',Num:'Numbers',Deu:'Deuteronomy',Jos:'Joshua',Jdg:'Judges',Rut:'Ruth','1Sa':'1 Samuel','2Sa':'2 Samuel','1Ki':'1 Kings','2Ki':'2 Kings','1Ch':'1 Chronicles','2Ch':'2 Chronicles',Ezr:'Ezra',Neh:'Nehemiah',Est:'Esther',Job:'Job',Psa:'Psalms',Pro:'Proverbs',Ecc:'Ecclesiastes',Son:'Song of Songs',Sol:'Song of Songs',Isa:'Isaiah',Jer:'Jeremiah',Lam:'Lamentations',Eze:'Ezekiel',Dan:'Daniel',Hos:'Hosea',Joe:'Joel',Amo:'Amos',Oba:'Obadiah',Jon:'Jonah',Mic:'Micah',Nah:'Nahum',Hab:'Habakkuk',Zep:'Zephaniah',Hag:'Haggai',Zec:'Zechariah',Mal:'Malachi',Mat:'Matthew',Mar:'Mark',Mrk:'Mark',Luk:'Luke',Joh:'John',Act:'Acts',Rom:'Romans','1Co':'1 Corinthians','2Co':'2 Corinthians',Gal:'Galatians',Eph:'Ephesians',Phi:'Philippians',Php:'Philippians',Col:'Colossians','1Th':'1 Thessalonians','2Th':'2 Thessalonians','1Ti':'1 Timothy','2Ti':'2 Timothy',Tit:'Titus',Phm:'Philemon',Heb:'Hebrews',Jam:'James',Jas:'James','1Pe':'1 Peter','2Pe':'2 Peter','1Jo':'1 John','2Jo':'2 John','3Jo':'3 John',Jud:'Jude',Rev:'Revelation'};

  const MODES = [
    {
      id: 'rabbi',
      label: 'Walk with the Rabbi',
      tag: '[Mode: Walk with the Rabbi — Deep Masterclass. Do NOT summarize briefly! Teach me at full, vivid, multi-scene Rabbi depth: (1) recount the full Biblical story & human tension scene by scene with NLT verses, (2) uncover the original Hebrew, Aramaic, or Koine Greek words underneath and trace where else in Scripture those exact words echo, (3) reveal any connected teachings from the Ancient Excluded Relics (Gospel of Mary Magdalene, Thomas, Philip, 1 Enoch, Wisdom of Solomon, Protoevangelium of James) and why councils left them out, and (4) show how I walk this out today + ask me 1–2 piercing Rabbi questions.]'
    },
    {
      id: 'story',
      label: 'Bible story & lost scrolls',
      tag: '[Mode: Full Bible Story & Lost Scrolls. Tell me the ENTIRE deep story — not a short summary! Lay out: (1) who stood where I stand in Scripture, every key turn of their story, and what God said/did back in NLT, (2) the hidden Hebrew/Greek root words underneath, (3) what the unpublished/ancient excluded scrolls (Mary, Enoch, Thomas, Solomon, Jubilees) add to this story, and (4) what I must do right now.]'
    },
    {
      id: 'decode',
      label: 'Hebrew & Greek',
      tag: '[Mode: Hebrew, Aramaic & Greek Word Decoder. Go beneath the English NLT surface to the exact original words, roots, ancient culture, and every place in Scripture where that same word echoes (like Job\'s chinnam and Psalm 22\'s crimson worm tola\'at shani).]'
    },
    {
      id: 'audit',
      label: 'Brutal honest audit',
      tag: '[Mode: Brutal Honest Audit. Zero comfort or flattery — give me the unvarnished root truth across Scripture and all 51 Codex books.]'
    },
    {
      id: 'wealth',
      label: 'Business & wealth',
      tag: '[Mode: Business, Stewardship & Wealth. Draw deeply from Psychology of Money, Intelligent Investor, Richest Man in Babylon, Diary of a CEO, Measure What Matters, and Proverbs/Solomon.]'
    },
    {
      id: 'boundaries',
      label: 'Boundaries & saying no',
      tag: '[Mode: Boundaries & Saying No. Draw from Boundary Boss, Art of Saying NO, F*ck No, Let Them Theory, and Manipulation Defense.]'
    }
  ];

  const ANCIENT_RELICS = [
    {
      title: 'The Gospel of Mary Magdalene',
      era: '2nd Century · Berlin Codex & Papyrus Rylands (Excluded from Canon)',
      codexBookId: 'book_gnostic_bible',
      codexChap: 8,
      overview: 'Discovered in Cairo in 1896 after being buried for 1,500 years. After the resurrection, the male disciples are weeping in fear of being hunted, and Mary Magdalene stands up to steady their hearts and share private teachings Yeshua gave her about the inner spiritual eye (Greek: nous) and how the soul rises past cosmic rulers (Wrath, Ignorance, Desire). Peter challenges whether the Savior really spoke to a woman privately, and Levi defends Mary: if the Savior made her worthy, who are you to reject her?',
      prompt: 'Teach me the full, detailed story and hidden spiritual meaning of The Gospel of Mary Magdalene — how it was lost and found in Egypt, why Mary stood up when the disciples were afraid, what Yeshua taught her about the inner vision (nous) and the ascent of the soul, why Peter objected, how Levi defended her, why church councils excluded this book, and what it teaches me for my walk with God.'
    },
    {
      title: 'Mary the Mother of Jesus — Protoevangelium of James',
      era: 'c. 145 AD · Ancient Infancy Scroll',
      codexBookId: 'book_nlt_bible_greek_hebrew',
      codexChap: 12,
      overview: 'One of the oldest Christian scrolls outside the New Testament, preserving the untold story of Mary before Luke 1: her barren parents Joachim and Anna praying in grief, Mary raised inside the Temple courts in Jerusalem, how Joseph was chosen as guardian, and the cave of Bethlehem.',
      prompt: 'Tell me the full, detailed ancient story of Mary the Mother of Jesus from both the NLT Gospels and the ancient Protoevangelium of James — her parents Joachim and Anna, her childhood in the Temple, the Annunciation in Hebrew/Greek depth (kecharitomene, "favored one"), what she carried in silence, and why this scroll was left outside the canon.'
    },
    {
      title: 'The Complete Book of Enoch (The Watchers & Mount Hermon)',
      era: '3rd–1st Century BC · Dead Sea Scrolls & Ethiopian Canon',
      codexBookId: 'book_complete_enoch',
      codexChap: 1,
      overview: 'Quoted directly in Jude 1:14–15 and echoed in Genesis 6 and 2 Peter 2, kept in the Ethiopian Bible while excluded in the West. Unpacks the 200 Watchers led by Semjaza and Azazel descending on Mount Hermon, teaching forbidden arts, the Nephilim crisis, and Enoch walking through the heavenly realms.',
      prompt: 'Walk me deeply through The Book of Enoch and Genesis 6 — who Enoch was ("Enoch walked with God, then he was no more"), the 200 Watchers on Mount Hermon, Azazel and Semjaza, why Jude in the New Testament quotes Enoch directly, why Western councils removed it while Ethiopia kept it, and the spiritual warfare lesson today.'
    },
    {
      title: 'The Gospel of Thomas (114 Hidden Sayings of Yeshua)',
      era: '1st–2nd Century · Nag Hammadi Jar (1945)',
      codexBookId: 'book_gnostic_bible',
      codexChap: 1,
      overview: 'Sealed inside a clay jar in Upper Egypt in the 4th century to save it from book burnings and unearthed in 1945. Contains 114 direct Rabbi parables and sayings of the living Yeshua focused on awakening the Kingdom of God within and discerning truth without religious hypocrisy.',
      prompt: 'Teach me the history and deepest sayings of The Gospel of Thomas found in the Nag Hammadi clay jar — why monks hid it in the desert, how its parables compare side-by-side with Matthew/Luke in the NLT, the Greek/Coptic terms underneath, and the sharpest sayings for my life right now.'
    },
    {
      title: 'The Gospel of Philip (Mary as Companion & Sacred Mystery)',
      era: '2nd–3rd Century · Nag Hammadi Codex II',
      codexBookId: 'book_gnostic_bible',
      codexChap: 6,
      overview: 'Famous for describing Mary Magdalene as koinonos (Greek: true spiritual companion/partner in wisdom) who understood Yeshua’s parables when the other disciples were still literal-minded, exploring spiritual rebirth and inner transformation.',
      prompt: 'Unpack The Gospel of Philip in full detail — what the Greek word koinonos really means regarding Mary Magdalene, why she understood Yeshua’s teachings so deeply, what is historical truth vs modern myth, and what this scroll teaches about spiritual awakening.'
    },
    {
      title: 'The Secret Book of John & Cosmic Rulers',
      era: '2nd Century · Nag Hammadi & Berlin Codices',
      codexBookId: 'book_gnostic_bible',
      codexChap: 3,
      overview: 'Presented as a post-resurrection vision given to John son of Zebedee on the Mount of Olives, exploring the unknowable Most High God of Light versus counterfeit worldly systems of deception and control.',
      prompt: 'Walk me through The Secret Book of John (Apocryphon of John) — the setting with John grieving after the cross, the vision of the One True Spirit of Light, how ancient mystics understood spiritual deception/archons versus Paul’s Ephesians 6:12 in the NLT, and how to discern truth from spiritual traps.'
    },
    {
      title: 'The Wisdom of Solomon (1611 King James Apocrypha)',
      era: '1st Century BC · Septuagint & Original 1611 Bible',
      codexBookId: 'book_wisdom_of_solomon_1611',
      codexChap: 7,
      overview: 'Included in the original 1611 King James Bible for over 270 years before printers removed the Apocrypha in the 1880s. Contains Solomon’s prayer for Divine Wisdom (Sophia) above thrones and gold, and a striking prophecy of the righteous one tested by the wicked (Chapter 2) that mirrors the crucifixion.',
      prompt: 'Teach me The Wisdom of Solomon — why it stood inside the 1611 Bible for centuries before being removed, Chapter 2’s uncanny prophecy of the righteous son of God tested unto death, Chapter 7–9’s prayer for sovereign wisdom over gold, and how to apply it to wealth and leadership.'
    },
    {
      title: 'Books of Adam & Eve, Jubilees & Jasher',
      era: 'Second Temple Jewish Scrolls · Dead Sea Caves',
      codexBookId: 'book_milman_history_jews_vol1',
      codexChap: 1,
      overview: 'Ancient Second Temple chronicles referenced by name inside the Bible itself (Joshua 10:13 & 2 Samuel 1:18 cite The Book of Jasher!) telling what Adam and Eve faced outside Eden, Abraham’s youth smashing his father Terah’s idols, and Joseph in Egypt.',
      prompt: 'Tell me the deep untold stories from Jubilees, The Book of Jasher (cited in Joshua 10:13 and 2 Samuel 1:18), and The Books of Adam and Eve — especially young Abraham confronting Terah’s idols, what Adam and Eve went through after Eden, and how these scrolls illuminate Genesis in the NLT.'
    }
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
    bar.innerHTML = MODES.map(m => `<button type="button" class="mode-pill${m.id === mode ? ' on' : ''}" data-mode="${m.id}">${esc(m.label)}</button>`).join('') +
      `<button type="button" class="mode-pill bible-pill" data-open="relics">Ancient Relics &amp; Mary</button>`;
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
        <div class="sanct-tabs">
          <button data-tab="bible">NLT Bible</button>
          <button data-tab="decoder">Hebrew &amp; Greek</button>
          <button data-tab="relics">Ancient Relics &amp; Mary</button>
        </div>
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
    if (tab === 'bible') renderBible();
    else if (tab === 'relics') renderRelics();
    else renderDecoder();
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
        <button data-act="teachch">Walk me through the full story</button>
        <button data-act="decodech">Uncover the hidden Hebrew/Greek words</button>
        <button data-act="relicch">What do Ancient Relics say about this?</button>
      </div>
      <div class="nlt-text">${verses.map(([v, t]) => `<span class="nlt-v" data-v="${v}"><sup>${v}</sup>${esc(t)} </span>`).join('')}</div>
      <p class="nlt-hint">Tap any verse for a full Rabbi word-and-story study.</p>`;
    body.scrollTop = 0;
  }

  function renderRelics() {
    const body = $('#sanctPanel .sanct-body');
    body.innerHTML = `
      <h2 class="nlt-title" style="margin-top:4px;">Ancient Excluded Relics, Mary &amp; Lost Scrolls</h2>
      <p class="nlt-hint" style="margin:0 0 14px;">Sacred scrolls discovered in desert jars (Nag Hammadi, Berlin Codex, Dead Sea Caves, Ethiopian Canon) that go deeper into Mary Magdalene, Mary Mother of Jesus, Enoch, Thomas, and Solomon.</p>
      <div class="lex-free">
        <input id="relicFree" placeholder="Ask about any person or lost book (e.g. Mary Magdalene, Lilith, Nephilim, Melchizedek, Judas, Jubilees)..." />
        <button data-act="freerelic">Teach Deeply</button>
      </div>
      <div id="relicList">
        ${ANCIENT_RELICS.map((r, i) => `
          <div class="lex-card" style="padding:14px 16px;">
            <div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px; flex-wrap:wrap;">
              <b style="font-size:15.5px;">${esc(r.title)}</b>
              <span class="lex-en">${esc(r.era)}</span>
            </div>
            <p style="margin:8px 0 12px; font-size:14px; line-height:1.6;">${esc(r.overview)}</p>
            <div class="nlt-actions" style="margin:0;">
              <button data-act="relicask" data-i="${i}">Teach me the full deep story</button>
              <button data-act="relicopen" data-i="${i}">Read in Codex Library</button>
            </div>
          </div>
        `).join('')}
      </div>`;
    body.scrollTop = 0;
  }

  function renderDecoder() {
    const body = $('#sanctPanel .sanct-body');
    body.innerHTML = `
      <input id="lexSearch" class="lex-search" placeholder="Search a word: worm, love, spirit, chinnam, peace..." />
      <div class="lex-free"><input id="lexFree" placeholder="Or type any English word or verse to trace its original Hebrew/Greek" /><button data-act="freedecode">Trace Word</button></div>
      <div id="lexList"></div>`;
    renderLexList('');
  }

  function renderLexList(q) {
    const s = (q || '').toLowerCase().trim(), el = $('#lexList');
    if (!el) return;
    const items = (lex || []).filter(x => !s || [x.w, x.en, x.deep, x.refs].join(' ').toLowerCase().includes(s));
    el.innerHTML = items.map((x) => `
      <details class="lex-card">
        <summary><b>${esc(x.w)}</b> <span class="lex-script">${esc(x.script)}</span><span class="lex-en">${esc(x.lang)} · ${esc(x.en)}</span></summary>
        <p>${esc(x.deep)}</p>
        <p class="lex-walk"><b>For your walk:</b> ${esc(x.walk)}</p>
        <p class="lex-refs">${esc(x.refs)}</p>
        <button data-act="lexask" data-i="${(lex || []).indexOf(x)}">Go deeper with Poseidon</button>
      </details>`).join('') || '<p>No match in the quick lexicon. Use the box above and Poseidon will trace the original Hebrew/Greek.</p>';
  }

  function onPanelClick(e) {
    const b = e.target.closest('[data-tab],[data-act],.nlt-v');
    if (!b) return;
    if (b.dataset.tab) { tab = b.dataset.tab; return render(); }
    const name = BOOK_NAMES[st.book] || st.book;
    const act = b.dataset.act;
    if (b.classList.contains('nlt-v')) {
      const t = b.textContent.replace(/^\d+/, '').trim();
      return ask(`Teach me ${name} ${st.ch}:${b.dataset.v} at full Rabbi depth (do not summarize briefly!). NLT English: "${t}". Give me: (1) the full living story & context around this verse, (2) the exact original Hebrew, Aramaic, or Koine Greek words underneath and where else in Scripture those same words echo (like Job's chinnam and Psalm 22's crimson worm tola'at shani), (3) any deeper insight from the Ancient Excluded Scrolls if connected, and (4) how I walk this out today.`);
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
    if (act === 'teachch') return ask(`Walk me through the FULL story of ${name} chapter ${st.ch} like Jesus walking with his disciple — do NOT skim! Tell me scene by scene what is happening, who these people are, what God says and does, the key Hebrew/Greek words underneath, any parallels in the Ancient Excluded Scrolls, and what it means for my life right now.`);
    if (act === 'decodech') {
      const sample = (nlt?.books?.[st.book]?.[st.ch] || []).slice(0, 12).map(([v, t]) => `(${v}) ${t}`).join(' ').slice(0, 1400);
      return ask(`Translate the key English NLT words in ${name} chapter ${st.ch} back into their original Hebrew or Koine Greek words underneath — in the exact Rabbi storytelling style of the Job chinnam teaching (showing who says the word, where ELSE in Scripture that exact same Hebrew/Greek word appears, what hidden echo or living imagery the English misses like the crimson worm tola'at shani or Job's eyelids of the dawn af'appei shachar, and what it reveals about God and my walk today). NLT excerpt: "${sample}"`);
    }
    if (act === 'relicch') return ask(`Looking at ${name} chapter ${st.ch}, what do the Ancient Excluded Scrolls & Unpublished Relics (such as 1 Enoch, Jubilees, Jasher, Gospel of Mary Magdalene, Gospel of Thomas, Gospel of Philip, Wisdom of Solomon, or Dead Sea Scrolls) reveal about the people, angels, mysteries, or events in this chapter that most church readers never hear? Give me the full detailed account.`);
    if (act === 'freedecode') { const v = ($('#lexFree') || {}).value || ''; if (v.trim()) ask(`Translate "${v.trim()}" from English back into the original Biblical Hebrew and/or Koine Greek words underneath. Give the exact original word and root, trace EVERY key place in Scripture where that same original word echoes (the way chinnam echoes 4 times in Job and af'appei shachar links Job 3:9 to Job 41:18, or tola'at shani is the crimson worm in Psalm 22:6), explain what the English translation hides, and show what it means for my walk with God today.`); return; }
    if (act === 'lexask') { const x = lex[Number(b.dataset.i)]; return ask(`Go deeper on the ${x.lang} word ${x.w} (${x.en}) in ${x.refs}. Walk me through the full story around every place it appears and how it applies to my life now.`); }
    if (act === 'relicask') { const r = ANCIENT_RELICS[Number(b.dataset.i)]; if (r) ask(r.prompt); return; }
    if (act === 'relicopen') {
      const r = ANCIENT_RELICS[Number(b.dataset.i)];
      if (r && typeof window.openCodexBookFromSanctuary === 'function') {
        closePanel();
        window.openCodexBookFromSanctuary(r.codexBookId, r.codexChap || 1);
      }
      return;
    }
    if (act === 'freerelic') {
      const v = ($('#relicFree') || {}).value || '';
      if (v.trim()) ask(`Give me a full, detailed Rabbi & historian masterclass on "${v.trim()}" across both the NLT Bible AND the Ancient Excluded Relics (Gospel of Mary, Gospel of Thomas, Philip, 1 Enoch, Jubilees, Jasher, Secret John, Wisdom of Solomon, Dead Sea Scrolls). Tell the whole story without holding back, explain why any excluded texts were left out, decode the Hebrew/Greek names, and show the deeper spiritual truth.`);
      return;
    }
  }

  function init() {
    buildModeBar();
    const bar = document.querySelector('.bar-actions');
    if (bar && !$('#bibleTopBtn')) {
      const b = document.createElement('button');
      b.id = 'bibleTopBtn'; b.className = 'pill-btn'; b.type = 'button'; b.textContent = 'Bible & Relics';
      b.addEventListener('click', () => openPanel('bible'));
      bar.insertBefore(b, bar.firstChild);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
