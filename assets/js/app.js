// Magyar Mese Klub: static site, no build step, no framework.
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function esc(s = '') {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------------- audio ---------------- */
let currentAudio = null;
let playingBtn = null;
function setPlaying(btn, on) {
  if (!btn) return;
  if (on) {
    if (!btn.dataset.label) btn.dataset.label = btn.textContent;
    btn.classList.add('is-playing');
    btn.textContent = '▶ Playing';
    btn.setAttribute('aria-pressed', 'true');
  } else {
    btn.classList.remove('is-playing');
    if (btn.dataset.label) { btn.textContent = btn.dataset.label; }
    btn.removeAttribute('aria-pressed');
  }
}
let userGestured = false;
['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
  window.addEventListener(ev, function () { userGestured = true; }, { once: true, capture: true, passive: true });
});
function playClip(clip, rate = 1, btn = null) {
  if (!userGestured) return;
  if (!clip) return;
  setPlaying(playingBtn, false);
  playingBtn = btn;
  if (currentAudio) { try { currentAudio.pause(); } catch (e) {} }
  const a = new Audio(clip);
  a.playbackRate = rate;
  currentAudio = a;
  if (btn) setPlaying(btn, true);
  a.addEventListener('ended', () => { if (playingBtn === btn) { setPlaying(btn, false); playingBtn = null; } });
  a.addEventListener('error', () => { if (playingBtn === btn) { setPlaying(btn, false); playingBtn = null; } });
  a.play().catch(() => { if (playingBtn === btn) { setPlaying(btn, false); playingBtn = null; } });
}

/* ---------------- spaced repetition ----------------
   A word comes back after 1 day, then 3, then longer; a miss brings it
   back within ten minutes. Stored in localStorage, nothing leaves the browser. */
const SRS_KEY = 'mmk.srs.v1';
const DAY = 86400000;

function srsLoad() {
  try { return JSON.parse(localStorage.getItem(SRS_KEY)) || {}; } catch (e) { return {}; }
}
function srsSave(d) {
  try { localStorage.setItem(SRS_KEY, JSON.stringify(d)); } catch (e) {}
}
function srsGrade(state, correct) {
  const now = Date.now();
  if (!state) state = { ease: 2.5, interval: 0, reps: 0, due: now };
  if (correct) {
    state.reps = (state.reps || 0) + 1;
    state.interval = state.interval ? Math.min(60, Math.round(state.interval * state.ease)) : (state.reps === 1 ? 1 : 3);
    state.ease = Math.min(3.0, state.ease + 0.1);
    state.due = now + state.interval * DAY;
  } else {
    state.reps = 0;
    state.interval = 0;
    state.ease = Math.max(1.7, state.ease - 0.2);
    state.due = now + 10 * 60000;
  }
  return state;
}
function srsRecord(key, correct) {
  const d = srsLoad();
  d[key] = srsGrade(d[key], correct);
  srsSave(d);
}
function srsState(key) {
  return srsLoad()[key] || null;
}
function srsDue(key) {
  const st = srsState(key);
  return !!st && st.due <= Date.now();
}

/* ---------------- shared loaders ---------------- */
async function loadAllStories() {
  const res = await fetch('assets/data/stories.json', { cache: 'no-store' });
  const list = await res.json();
  const full = await Promise.all(list.map(async s => {
    const r = await fetch(`assets/data/${encodeURIComponent(s.id)}.json`, { cache: 'no-store' });
    return r.ok ? r.json() : null;
  }));
  return full.filter(Boolean);
}

/* ---------------- index page ---------------- */
async function renderIndex() {
  const box = $('#stories');
  if (!box) return;
  try {
    const res = await fetch('assets/data/stories.json', { cache: 'no-store' });
    const stories = await res.json();
    if (!stories.length) throw new Error('empty');
    box.innerHTML = stories.map(s => `
      <a class="card" href="story.html?id=${encodeURIComponent(s.id)}">
        <span class="card-emoji" aria-hidden="true">${s.emoji || '📖'}</span>
        <h3>${esc(s.hu)}</h3>
        <p class="en">${esc(s.en)}</p>
        <div class="meta">
          <span class="chip">${esc(s.duration)}</span>
          <span class="chip green">${s.wordCount} words</span>
          <span class="chip red">5 / 10 / 15 min</span>
        </div>
      </a>`).join('');
  } catch (e) {
    box.innerHTML = '<p class="loading">The stories did not load. Reload the page.</p>';
  }
}

/* ---------------- review (spaced) ---------------- */
function buildReview(container, stories) {
  const pool = [];
  stories.forEach(s => (s.words || []).forEach(w => {
    pool.push({ key: `${s.id}:${w.hu}`, hu: w.hu, en: w.en, emoji: w.emoji, clip: w.clip });
  }));
  if (!pool.length) { container.innerHTML = ''; return; }

  const due = pool.filter(w => srsDue(w.key));
  const unseen = pool.filter(w => !srsState(w.key));
  const fresh = pool.filter(w => { const st = srsState(w.key); return st && st.due > Date.now(); });
  const pool0 = due.length ? due : (unseen.length ? unseen : fresh);
  const queue = pool0.slice().sort(() => Math.random() - 0.5).slice(0, 12);
  const label = due.length
    ? `${due.length} word${due.length === 1 ? '' : 's'} due for review`
    : (unseen.length ? `No review history yet, so here are ${queue.length} words to start with` : 'Everything is scheduled for later, so this is a free extra round');

  container.innerHTML = `
    <h2 class="section">Review</h2>
    <p class="section-note">${label}. Words you get right return later; words you miss come back in ten minutes.</p>
    <div class="quiz review">
      <p class="quiz-q">Listen, then pick the picture.<span class="quiz-progress"></span></p>
      <p class="quiz-audio"><button class="btn quiz-play" type="button">▶ Play the clip</button></p>
      <div class="options"></div>
      <p class="quiz-feedback" aria-live="polite"></p>
    </div>`;

  const box = $('.quiz', container);
  const opts = $('.options', box);
  const fb = $('.quiz-feedback', box);
  const prog = $('.quiz-progress', box);
  const playBtn = $('.quiz-play', box);
  let i = 0, score = 0;

  function draw() {
    const w = queue[i];
    prog.textContent = `${i + 1} / ${queue.length}`;
    playBtn.style.display = w.clip ? '' : 'none';
    playBtn.onclick = () => playClip(w.clip, 1, playBtn);
    const wrong = pool.filter(x => x.key !== w.key && x.emoji).sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [w, ...wrong].sort(() => Math.random() - 0.5);
    opts.innerHTML = options.map(o => `
      <button class="option" data-key="${esc(o.key)}" aria-label="${esc(o.hu)}">
        ${o.emoji ? `<span aria-hidden="true">${o.emoji}</span>` : esc(o.hu)}
      </button>`).join('');
    $$('.option', opts).forEach(btn => btn.addEventListener('click', () => answer(options.find(o => o.key === btn.dataset.key), btn)));
  }

  function answer(chosen, btn) {
    const w = queue[i];
    const ok = chosen && chosen.key === w.key;
    srsRecord(w.key, ok);
    $$('.option', opts).forEach(b => (b.disabled = true));
    btn.classList.add(ok ? 'correct' : 'wrong');
    if (!ok) {
      const right = $$('.option', opts).find(b => b.getAttribute('aria-label') === w.hu);
      if (right) right.classList.add('correct');
    }
    if (ok) score++;
    fb.textContent = ok ? `${w.hu}, ${w.en}.` : `The word was ${w.hu}, ${w.en}.`;
    fb.classList.toggle('bad', !ok);
    i++;
    setTimeout(() => {
      if (i < queue.length) { fb.textContent = ''; draw(); }
      else {
        fb.textContent = `Done: ${score} / ${queue.length} correct.`;
        fb.classList.toggle('bad', score < queue.length - 1);
        opts.innerHTML = '';
        playBtn.style.display = 'none';
      }
    }, 1500);
  }
  draw();
}

async function renderReview() {
  const box = $('#review');
  if (!box) return;
  try {
    const stories = await loadAllStories();
    buildReview(box, stories);
  } catch (e) { box.innerHTML = ''; }
}

/* ---------------- story page ---------------- */
function wordCard(w) {
  return `
    <article class="word" data-word="${esc(w.hu)}">
      <span class="emoji" aria-hidden="true">${w.emoji || '•'}</span>
      <div class="hu">${esc(w.hu)}</div>
      <div class="en">${esc(w.en)}</div>
      <div class="ctx">${esc(w.ctx || '')}</div>
      <div class="word-actions">
        <button class="play" ${w.clip ? '' : 'disabled'} data-clip="${esc(w.clip || '')}">
          ${w.clip ? '▶ Play' : 'no audio'}
        </button>
        ${w.clip ? `<button class="play slow" data-clip="${esc(w.clip)}" data-rate="0.7">0.7×</button>` : ''}
      </div>
    </article>`;
}

function quizBlock(items, kind) {
  return `
    <div class="quiz" data-kind="${kind}">
      <p class="quiz-q">
        ${kind === 'audio' ? 'Listen, then pick the picture.' : 'What does it mean? Pick one.'}
        <span class="quiz-progress"></span>
      </p>
      <p class="quiz-audio"><button class="btn quiz-play" type="button">▶ Play the clip</button></p>
      <div class="options"></div>
      <p class="quiz-feedback" aria-live="polite"></p>
    </div>`;
}

function wireQuiz(root, items, storyId) {
  if (!root) return;
  if (!items || !items.length) { root.style.display = 'none'; return; }
  const box = root;
  const opts = $('.options', box);
  const fb = $('.quiz-feedback', box);
  const prog = $('.quiz-progress', box);
  const playBtn = $('.quiz-play', box);
  let i = 0, score = 0;

  if (playBtn) playBtn.addEventListener('click', () => playClip(items[i] && items[i].clip, 1, playBtn));

  function draw() {
    const q = items[i];
    opts.innerHTML = q.options.map((o, idx) => `
      <button class="option" data-idx="${idx}" aria-label="${esc(o.hu || o.label || '')}">
        ${o.emoji ? `<span aria-hidden="true">${o.emoji}</span>` : esc(o.label || o.hu)}
      </button>`).join('');
    prog.textContent = `${i + 1} / ${items.length}`;
    if (playBtn) playBtn.style.display = q.clip ? '' : 'none';
    $$('.option', opts).forEach(btn => btn.addEventListener('click', () => answer(Number(btn.dataset.idx), btn)));
  }

  function answer(idx, btn) {
    const q = items[i];
    const correct = q.options.findIndex(o => o.correct);
    const ok = idx === correct;
    if (q.correctHu && storyId) srsRecord(`${storyId}:${q.correctHu}`, ok);
    $$('.option', opts).forEach(b => (b.disabled = true));
    if (ok) {
      btn.classList.add('correct'); score++;
      fb.textContent = q.explain || 'Correct.';
      fb.classList.remove('bad');
      if (q.audioAfter) playClip(q.audioAfter);
    } else {
      btn.classList.add('wrong');
      $$('.option', opts)[correct].classList.add('correct');
      fb.textContent = (q.explain || '') + ' ' + (q.correctHu ? `The word was ${q.correctHu}.` : '');
      fb.classList.add('bad');
    }
    i++;
    setTimeout(() => {
      if (i < items.length) { fb.textContent = ''; draw(); }
      else {
        fb.textContent = `Done: ${score} / ${items.length} correct.`;
        fb.classList.toggle('bad', score < items.length - 1);
        opts.innerHTML = '';
      }
    }, 1400);
  }
  draw();
}

/* ---------------- YouTube player controls ---------------- */
let ytReady = null;
function loadYouTubeApi() {
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (ytReady) return ytReady;
  ytReady = new Promise(resolve => {
    window.onYouTubeIframeAPIReady = () => resolve();
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(s);
    setTimeout(resolve, 6000);
  });
  return ytReady;
}

async function setupPlayer(story, host) {
  const controls = $('.player-controls', host);
  if (!controls || !story.video) return;
  const seg = story.watch || { start: 0, end: 120 };
  await loadYouTubeApi();
  if (!window.YT || !window.YT.Player) { controls.style.display = 'none'; return; }

  let player;
  try {
    player = new YT.Player('yt-player', {
      videoId: story.video,
      host: 'https://www.youtube-nocookie.com',
      playerVars: { rel: 0, modestbranding: 1, origin: location.origin },
      events: { onReady: () => { controls.classList.add('ready'); } },
    });
  } catch (e) { controls.style.display = 'none'; return; }
  window.__mmkPlayer = player;
  setTimeout(() => {
    if (!controls.classList.contains('ready')) controls.style.display = 'none';
  }, 9000);

  let loop = false, timer = null;
  const loopBtn = $('.ctrl-loop', controls);
  const speedButtons = $$('.ctrl-speed', controls);

  speedButtons.forEach(b => b.addEventListener('click', () => {
    speedButtons.forEach(x => x.classList.toggle('active', x === b));
    try { player.setPlaybackRate(Number(b.dataset.rate)); } catch (e) {}
  }));
  const def = speedButtons.find(b => Number(b.dataset.rate) === 0.85);
  if (def) { def.classList.add('active'); }

  if (loopBtn) loopBtn.addEventListener('click', () => {
    loop = !loop;
    loopBtn.classList.toggle('active', loop);
    loopBtn.textContent = loop ? 'Looping this part' : 'Loop this part';
    clearInterval(timer);
    if (loop) {
      try { player.seekTo(seg.start, true); player.playVideo(); } catch (e) {}
      timer = setInterval(() => {
        try { if (player.getCurrentTime && player.getCurrentTime() > seg.end) player.seekTo(seg.start, true); } catch (e) {}
      }, 700);
    }
  });

  const startBtn = $('.ctrl-start', controls);
  if (startBtn) startBtn.addEventListener('click', () => {
    try { player.seekTo(seg.start, true); player.playVideo(); } catch (e) {}
  });

  const capBtn = $('.ctrl-captions', controls);
  if (capBtn) capBtn.addEventListener('click', () => {
    const on = capBtn.classList.toggle('active');
    try {
      player.loadModule('captions');
      player.setOption('captions', 'track', on ? { languageCode: 'hu' } : {});
    } catch (e) {}
  });
}

/* ---------------- tiles ---------------- */
function renderTiles(container, tasks) {
  if (!container) return;
  if (!tasks || !tasks.length) { container.innerHTML = ''; return; }
  let t = 0;
  const target = $('.tiles-target', container);
  const drop = $('.tiles-drop', container);
  const bank = $('.tiles-bank', container);
  const fb = $('.tiles-feedback', container);

  function draw() {
    const task = tasks[t];
    target.innerHTML = `<strong>${t + 1}/${tasks.length}</strong> ${esc(task.en)}`;
    drop.innerHTML = ''; bank.innerHTML = '';
    fb.textContent = '';
    const shuffled = task.hu.slice().sort(() => Math.random() - 0.5);
    shuffled.forEach(word => {
      const b = document.createElement('button');
      b.className = 'tile'; b.textContent = word;
      bank.appendChild(b);
    });
  }

  container.addEventListener('click', e => {
    const tile = e.target.closest('.tile');
    if (tile) { if (drop.contains(tile)) { bank.appendChild(tile); } else { drop.appendChild(tile); } fb.textContent = ''; return; }
    if (e.target.closest('.tiles-check')) {
      const got = $$('.tile', drop).map(b => b.textContent);
      const want = tasks[t].hu;
      if (got.length === want.length && got.every((w, i) => w === want[i])) {
        fb.textContent = 'Correct.'; fb.classList.remove('bad');
        if (tasks[t].clip) playClip(tasks[t].clip);
        t++;
        setTimeout(() => { if (t < tasks.length) draw(); }, 1200);
      } else {
        fb.textContent = 'Not yet. Try again.'; fb.classList.add('bad');
      }
    }
    if (e.target.closest('.tiles-reset')) {
      $$('.tile', drop).forEach(b => bank.appendChild(b));
      fb.textContent = '';
    }
  });
  draw();
}

function tierPanel(name, story) {
  const level = { '5': 1, '10': 2, '15': 3 }[name] || 1;
  const words = story.words.filter(w => (w.tier || 3) <= level);
  const wordHtml = `<div class="word-grid">${words.map(wordCard).join('')}</div>`;
  let html = `
    <p class="section-note">${name === '5' ? `${words.length} words with real audio. Tap a card to see the meaning.` : `The same ${words.length} words, plus the pattern the film keeps repeating.`}</p>
    ${wordHtml}`;

  if (name === '5') {
    html += `
      <h2 class="section">Listening</h2>
      <p class="section-note">Which picture did you hear?</p>
      ${quizBlock([], 'audio')}
      <p class="section-note" style="margin-top:18px">Then watch the first two minutes of the film. Do not worry if you do not understand everything yet.</p>`;
  }

  if (name === '10' || name === '15') {
    const g = story.grammar;
    if (g) {
      html += `
        <h2 class="section">Grammar</h2>
        <div class="grammar">
          <h3>${esc(g.title)}</h3>
          ${g.body.split('\n').map(p => `<p>${esc(p)}</p>`).join('')}
          ${g.examples?.length ? `<ul class="examples">${g.examples.map(x => `<li><strong>${esc(x.hu)}</strong>, ${esc(x.en)}</li>`).join('')}</ul>` : ''}
        </div>`;
    }
    html += `
      <h2 class="section">Word order</h2>
      <p class="section-note">Put the words in the right order.</p>
      <div class="tiles">
        <p class="tiles-target"></p>
        <div class="tiles-drop" aria-label="Your answer"></div>
        <div class="tiles-bank"></div>
        <div class="tiles-actions">
          <button class="btn primary tiles-check">Check</button>
          <button class="btn tiles-reset">Reset</button>
          <span class="tiles-feedback" aria-live="polite"></span>
        </div>
      </div>`;
  }

  if (name === '15') {
    html += `
      <h2 class="section">Three lines to shadow</h2>
      <p class="section-note">Play the line, say it out loud, then play it again. Match the speed of the film, not your own.</p>
      ${(story.sentences || []).map(s => `
        <div class="sentence">
          <div class="hu">${esc(s.hu)}<span class="en">${esc(s.en)}</span></div>
          <div class="word-actions">
            <button class="play" data-clip="${esc(s.clip || '')}" ${s.clip ? '' : 'disabled'}>▶</button>
            <button class="play slow" data-clip="${esc(s.clip || '')}" data-rate="0.7" ${s.clip ? '' : 'disabled'}>0.7×</button>
          </div>
        </div>`).join('')}
      <h2 class="section">Comprehension</h2>
      ${quizBlock([], 'meaning')}`;
  }
  return html;
}

async function renderStory() {
  const host = $('#story');
  if (!host) return;
  const id = new URLSearchParams(location.search).get('id');
  try {
    const res = await fetch(`assets/data/${encodeURIComponent(id)}.json`, { cache: 'no-store' });
    if (!res.ok) throw new Error('404');
    const s = await res.json();
    document.title = `${s.hu} · Magyar Mese Klub`;

    host.innerHTML = `
      <header class="story-head">
        <a class="backlink" href="index.html">← all stories</a>
        <h1 class="story-title">${esc(s.hu)}</h1>
        <p class="story-sub">${esc(s.en)} · ${esc(s.duration)} · ${s.words.length} words</p>
      </header>
      <div class="player">
        <div id="yt-player"></div>
        <noscript><a href="https://www.youtube.com/watch?v=${esc(s.video)}">Watch the film on YouTube</a></noscript>
      </div>
      <div class="player-controls">
        <div class="ctrl-group">
          <span class="ctrl-label">Speed</span>
          <button class="ctrl ctrl-speed" data-rate="0.5" type="button">0.5×</button>
          <button class="ctrl ctrl-speed" data-rate="0.85" type="button">0.85×</button>
          <button class="ctrl ctrl-speed" data-rate="1" type="button">1×</button>
        </div>
        <div class="ctrl-group">
          <button class="ctrl ctrl-start" type="button">Start at the lesson clip</button>
          <button class="ctrl ctrl-loop" type="button">Loop this part</button>
        </div>
        <div class="ctrl-group">
          <button class="ctrl ctrl-captions" type="button">Hungarian captions</button>
        </div>
      </div>
      <p class="player-note">${esc(s.videoNote || '')} <a href="https://www.youtube.com/watch?v=${esc(s.video)}" target="_blank" rel="noopener">YouTube ↗</a></p>

      <div class="tiers" role="tablist" aria-label="Session length">
        <button class="tier-btn" role="tab" aria-selected="true" data-tier="5">5 min</button>
        <button class="tier-btn" role="tab" aria-selected="false" data-tier="10">10 min</button>
        <button class="tier-btn" role="tab" aria-selected="false" data-tier="15">15 min</button>
      </div>
      <div class="tier-panel active" data-panel="5">${tierPanel('5', s)}</div>
      <div class="tier-panel" data-panel="10"></div>
      <div class="tier-panel" data-panel="15"></div>
      <p class="sources">
        Source: <a href="https://www.youtube.com/watch?v=${esc(s.video)}" target="_blank" rel="noopener">${esc(s.source || s.hu)}</a>${s.credit ? ' · ' + esc(s.credit) : ''}.
        Words come from the film's own dialogue, hand-picked and glossed.
      </p>`;

    host.addEventListener('click', e => {
      const play = e.target.closest('.play');
      if (play) { e.stopPropagation(); playClip(play.dataset.clip, Number(play.dataset.rate || 1), play); return; }
      const card = e.target.closest('.word');
      if (card) card.classList.toggle('revealed');
    });

    const panels = { 5: $('[data-panel="5"]', host), 10: $('[data-panel="10"]', host), 15: $('[data-panel="15"]', host) };
    $$('.tier-btn', host).forEach(btn => btn.addEventListener('click', () => {
      const tier = btn.dataset.tier;
      $$('.tier-btn', host).forEach(b => b.setAttribute('aria-selected', String(b === btn)));
      Object.entries(panels).forEach(([k, p]) => p.classList.toggle('active', k === tier));
      if (!panels[tier].dataset.built) {
        panels[tier].innerHTML = tierPanel(tier, s);
        panels[tier].dataset.built = '1';
        if (tier === '10' || tier === '15') renderTiles($('.tiles', panels[tier]), s.tiles);
        const qEl = $('.quiz[data-kind="meaning"]', panels[tier]);
        if (qEl) wireQuiz(qEl, s.comprehension, s.id);
      }
      window.scrollTo({ top: panels[tier].offsetTop - 80, behavior: 'smooth' });
    }));

    const q5 = s.quiz || [];
    wireQuiz($('[data-panel="5"] .quiz'), q5, s.id);
    setupPlayer(s, host);
  } catch (e) {
    host.innerHTML = '<p class="loading">Story not found. <a href="index.html">All stories</a></p>';
  }
}

/* ---------------- tales ---------------- */
async function loadTales() {
  const res = await fetch('assets/data/tales.json', { cache: 'no-store' });
  if (!res.ok) throw new Error('404');
  const tales = await res.json();
  if (!Array.isArray(tales) || !tales.length) throw new Error('empty');
  return tales;
}

const isFolkTale = t => (t.origin || '').toLowerCase().includes('folk');

function taleCard(t) {
  return `
    <a class="card" href="tale.html?id=${encodeURIComponent(t.id)}">
      <span class="card-emoji" aria-hidden="true">${esc(t.emoji || '📖')}</span>
      <h3 lang="hu">${esc(t.hu)}</h3>
      <p class="en">${esc(t.en)}</p>
      <div class="meta">
        <span class="chip red">${esc(t.level || 'A1')}</span>
        <span class="chip">8 words · 1 min listen</span>
        ${t.video ? '<span class="chip muted">▶ animation</span>' : ''}
      </div>
    </a>`;
}

async function renderTales() {
  const lib = $('#tales');
  const home = $('#tale-cards');
  if (!lib && !home) return;
  let tales = null;
  try { tales = await loadTales(); } catch (e) { tales = null; }
  if (!tales) {
    if (lib) lib.innerHTML = '<p class="loading">The tales did not load. Reload the page.</p>';
    if (home) home.innerHTML = '';
    return;
  }
  if (home) home.innerHTML = tales.slice(0, 6).map(taleCard).join('');
  if (lib) {
    const group = (title, list) => list.length ? `
      <h2 class="section">${esc(title)}</h2>
      <div class="story-grid">${list.map(taleCard).join('')}</div>` : '';
    lib.innerHTML =
      group('Hungarian folk tales', tales.filter(isFolkTale)) +
      group('Fables', tales.filter(t => !isFolkTale(t)));
  }
}

async function renderTale() {
  const host = $('#tale');
  if (!host) return;
  const id = new URLSearchParams(location.search).get('id');
  let tales;
  try { tales = await loadTales(); }
  catch (e) {
    host.innerHTML = '<p class="loading">The tale did not load. <a href="tales.html">All tales</a></p>';
    return;
  }
  const idx = tales.findIndex(t => t.id === id);
  if (idx === -1) {
    host.innerHTML = '<p class="loading">Tale not found. <a href="tales.html">All tales</a></p>';
    return;
  }
  const t = tales[idx];
  const next = tales[(idx + 1) % tales.length];
  const a = t.audio || {};
  document.title = `${t.hu} · Magyar Mese Klub`;

  const sentences = (t.sentences || []).map((s, i) => `
    <div class="sentence">
      <button class="play tale-play" type="button" data-clip="${esc(a.sentences[i] || '')}"
              aria-label="Play line ${i + 1}" ${a.sentences[i] ? '' : 'disabled'}>▶</button>
      <div class="hu" lang="hu">${esc(s.hu)}<span class="en">${esc(s.en)}</span></div>
    </div>`).join('');

  const words = (t.words || []).map((w, i) => `
    <article class="word tale-word">
      <span class="emoji" aria-hidden="true">${esc(w.emoji || '•')}</span>
      <div class="hu" lang="hu">${esc(w.hu)}</div>
      <div class="en">${esc(w.en)}</div>
      <button class="play tale-play" type="button" data-clip="${esc(a.words[i] || '')}"
              aria-label="Play the word ${esc(w.hu)}" ${a.words[i] ? '' : 'disabled'}>▶ Play</button>
    </article>`).join('');

  const v = t.video || {};
  const videoHtml = v.id ? `
    <h2 class="section">Watch the tale</h2>
    <div class="tale-video">
      <iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?rel=0"
              title="${esc(t.hu)} · ${esc(v.source || 'the original animation')}"
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen></iframe>
    </div>
    <p class="player-note">Animation: ${esc(v.source || 'the original animation')} · <a href="https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}" target="_blank" rel="noopener">${esc(t.hu)} on YouTube ↗</a></p>
    <p class="player-note tale-video-note">The animation is the original episode. The sentences below are a simplified A1 retelling, not a transcript.</p>` : '';

  const p = t.pattern || {};
  const patternHtml = p.hu ? `
    <aside class="pattern-card" aria-labelledby="tale-pattern-title">
      <h3 id="tale-pattern-title">The pattern in this tale</h3>
      <p class="pattern-form">
        <span class="pattern-hu" lang="hu">${esc(p.hu)}</span>
        <span class="pattern-en">(${esc(p.en || '')})</span>
      </p>
      ${p.body ? `<p class="pattern-body">${esc(p.body)}</p>` : ''}
    </aside>` : '';

  const quizHtml = (t.quiz || []).map((q, qi) => `
    <div class="quiz tale-q" data-q="${qi}">
      <p class="quiz-q"><span class="quiz-q-hu" lang="hu">${qi + 1}. ${esc(q.q_hu || q.q)}</span><span class="quiz-q-en">${esc(q.q_en || '')}</span></p>
      <div class="tale-opts">
        ${(q.options || []).map((o, oi) => `
          <button class="choice tale-opt" type="button" data-oi="${oi}">
            <span class="choice-label" lang="hu">${esc(o)}</span>
          </button>`).join('')}
      </div>
      <p class="quiz-feedback" aria-live="polite"></p>
    </div>`).join('');

  host.innerHTML = `
    <header class="story-head tale-head">
      <a class="backlink" href="tales.html">← all tales</a>
      <span class="tale-emoji" aria-hidden="true">${esc(t.emoji || '📖')}</span>
      <h1 class="story-title" lang="hu">${esc(t.hu)}</h1>
      <p class="story-sub">${esc(t.en)}</p>
      <div class="meta tale-meta">
        <span class="chip red">${esc(t.level || 'A1')}</span>
        <span class="chip">${esc(t.origin || '')}</span>
      </div>
      <div class="tale-actions">
        <button class="btn primary tale-play" type="button" data-clip="${esc(a.whole || '')}" ${a.whole ? '' : 'disabled'}>▶ Listen</button>
      </div>
    </header>

    <h2 class="section">Before you watch</h2>
    <p class="section-note">Listen to all eight words once. You will hear them in the story.</p>
    <div class="word-grid tale-pre-words">${words}</div>

    ${videoHtml}

    <h2 class="section">After you watch</h2>
    <p class="section-note">Read each line and play it. Then check yourself with the quiz.</p>
    <div class="tale-sentences">${sentences}</div>

    ${patternHtml}

    <h2 class="section">Check yourself</h2>
    <p class="section-note">Pick one answer for each question. There is no time limit.</p>
    <div class="tale-quiz">${quizHtml}</div>
    <p class="tale-score" aria-live="polite"></p>

    <p class="tale-next"><a class="btn primary" href="tale.html?id=${encodeURIComponent(next.id)}">Next tale: <span lang="hu">${esc(next.hu)}</span></a></p>`;

  const total = (t.quiz || []).length;
  const score = { correct: 0, answered: 0 };
  function scoreLine() {
    const line = $('.tale-score', host);
    if (!line) return;
    line.textContent = score.answered === total
      ? `Score: ${score.correct} of ${total}`
      : `Answered ${score.answered} of ${total}, ${score.correct} correct.`;
  }

  host.addEventListener('click', e => {
    const play = e.target.closest('[data-clip]');
    if (play) { playClip(play.dataset.clip, 1, play); return; }
    const opt = e.target.closest('.tale-opt');
    if (!opt) return;
    const qBox = opt.closest('.tale-q');
    if (!qBox || qBox.dataset.done) return;
    const q = t.quiz[Number(qBox.dataset.q)];
    const ok = Number(opt.dataset.oi) === q.answer;
    qBox.dataset.done = '1';
    $$('.tale-opt', qBox).forEach(b => { b.disabled = true; });
    opt.classList.add(ok ? 'correct' : 'wrong');
    if (!ok) $(`.tale-opt[data-oi="${q.answer}"]`, qBox).classList.add('correct');
    const fb = $('.quiz-feedback', qBox);
    fb.textContent = ok ? 'Correct.' : 'The correct answer is marked.';
    fb.classList.toggle('bad', !ok);
    score.answered++;
    if (ok) score.correct++;
    scoreLine();
  });
  scoreLine();
}

/* ---------------- lessons ---------------- */
const lessonKey = id => `mmk:lesson:${id}`;

function lessonIsDone(id) {
  try {
    const raw = localStorage.getItem(lessonKey(id));
    if (!raw) return false;
    return !!JSON.parse(raw).done;
  } catch (e) { return false; }
}

function lessonMarkDone(id) {
  try { localStorage.setItem(lessonKey(id), JSON.stringify({ done: true })); } catch (e) {}
}

function lessonClearDone(id) {
  try { localStorage.removeItem(lessonKey(id)); } catch (e) {}
}

async function loadLessons() {
  const res = await fetch('assets/data/lessons.json', { cache: 'no-store' });
  if (!res.ok) throw new Error('404');
  return res.json();
}

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function timeLabel(seconds) {
  const s = Math.max(0, Math.round(Number(seconds) || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

/* level map on the index page */
async function renderLevels() {
  const box = $('#levels');
  if (!box) return;
  try {
    const data = await loadLessons();
    const levels = (data.levels || []).filter(l => l && l.id);
    if (!levels.length) { box.innerHTML = ''; return; }

    box.innerHTML = levels.map(level => {
      const lessons = level.lessons || [];
      const byNumber = new Map();
      lessons.forEach((lesson, idx) => byNumber.set(lesson.n || idx + 1, lesson));
      const total = Math.max(Number(level.lessonCount) || 0, lessons.length);

      let items = '';
      for (let n = 1; n <= total; n++) {
        const lesson = byNumber.get(n);
        if (lesson && lesson.built) {
          const done = lessonIsDone(lesson.id);
          const words = (lesson.words || []).length;
          items += `
            <li>
              <a class="lesson-item${done ? ' done' : ''}" href="lesson.html?id=${encodeURIComponent(lesson.id)}">
                <span class="lesson-num" aria-hidden="true">${n}</span>
                <span class="lesson-name">Lesson ${n}${lesson.title ? ` · ${esc(lesson.title)}` : ''}</span>
                <span class="lesson-meta">${done
                  ? '<span class="lesson-check" aria-hidden="true">✓</span><span class="sr-only">Completed</span>'
                  : `<span class="lesson-time">${words} words</span>`}</span>
              </a>
            </li>`;
        } else {
          items += `
            <li>
              <div class="lesson-item locked" aria-disabled="true">
                <span class="lesson-num" aria-hidden="true">${n}</span>
                <span class="lesson-name">Lesson ${n}</span>
                <span class="lesson-meta"><span class="chip">coming</span></span>
              </div>
            </li>`;
        }
      }

      return `
        <section class="level-block" id="${esc(level.id)}" aria-labelledby="level-h-${esc(level.id)}">
          <div class="level-head">
            <h2 id="level-h-${esc(level.id)}">${esc(level.title)}</h2>
            ${level.homeGloss ? `<p class="lesson-gloss">${esc(level.homeGloss)}</p>` : ''}
            ${level.subtitle ? `<p class="level-sub">${esc(level.subtitle)}</p>` : ''}
            <p class="level-note">Each lesson preps eight words, then unlocks the scene those words are spoken in.</p>
          </div>
          <ol class="lesson-list">${items}</ol>
        </section>`;
    }).join('');
  } catch (e) {
    box.innerHTML = '<p class="loading">The lessons did not load. Reload the page.</p>';
  }
}

/* lesson page */
async function renderLesson() {
  const host = $('#lesson');
  if (!host) return;
  const id = new URLSearchParams(location.search).get('id');

  let level = null, lesson = null;
  try {
    const data = await loadLessons();
    (data.levels || []).forEach(l => (l.lessons || []).forEach(x => {
      if (x.id === id) { level = l; lesson = x; }
    }));
  } catch (e) {}

  if (!level || !lesson || !lesson.built) {
    host.innerHTML = '<p class="loading">Lesson not found. <a href="index.html">Back to the level map</a></p>';
    return;
  }

  document.title = `Lesson ${lesson.n}: ${lesson.title} · Magyar Mese Klub`;

  const words = (lesson.words || []).filter(w => w && w.hu);
  const scene = lesson.scene || { start: 0, end: 0 };
  const watched = new Set();

  host.innerHTML = `
    <header class="lesson-head">
      <a class="backlink" href="index.html#${esc(level.id)}">← level map</a>
      <p class="lesson-level">${esc(level.title)}</p>
      ${level.titleGloss ? `<p class="lesson-gloss">${esc(level.titleGloss)}</p>` : ''}
      <h1 class="lesson-title">Lesson ${lesson.n} · ${esc(lesson.title)}</h1>
    </header>
    <div id="lesson-step"></div>`;
  const stepBox = $('#lesson-step', host);

  function showStep(html, moveFocus = true) {
    stepBox.innerHTML = html;
    const focusEl = $('.step-kicker', stepBox) || $('h2', stepBox);
    if (moveFocus && focusEl) {
      if (!focusEl.hasAttribute('tabindex')) focusEl.setAttribute('tabindex', '-1');
      focusEl.focus({ preventScroll: true });
    }
    const top = host.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: Math.max(0, top - 16), behavior: 'smooth' });
  }

  /* step 1: prep */
  function prepStep(moveFocus = true) {
    const pattern = lesson.pattern;
    const patternHtml = pattern && pattern.hu ? `
        <aside class="pattern-card" aria-labelledby="pattern-title">
          <h3 id="pattern-title">The pattern in this scene</h3>
          <p class="pattern-form">
            <span class="pattern-hu" lang="hu">${esc(pattern.hu)}</span>
            <span class="pattern-en">(${esc(pattern.en || '')})</span>
          </p>
          ${pattern.body ? `<p class="pattern-body">${esc(pattern.body)}</p>` : ''}
        </aside>` : '';

    const cards = words.map(w => `
      <article class="word lesson-word">
        <span class="emoji" aria-hidden="true">${esc(w.emoji || '•')}</span>
        <div class="hu" lang="hu">${esc(w.hu)}</div>
        <div class="en">${esc(w.en)}</div>
        <button class="play" type="button" data-clip="${esc(w.clip || '')}" aria-label="Play the clip for ${esc(w.hu)}" ${w.clip ? '' : 'disabled'}>▶ Play</button>
      </article>`).join('');

    showStep(`
      <section class="lesson-step">
        <h2 class="step-kicker" tabindex="-1">Step 1: Prep</h2>
        <p class="step-note">Prep means learning the new words before the story. All eight are spoken between ${timeLabel(scene.start)} and ${timeLabel(scene.end)} of the story.</p>
        <div class="word-grid lesson-words">${cards}</div>
        <p class="step-note">Tap ▶ Play, then say the word out loud. Play it again if it did not sound right.</p>
        <p class="step-note">Played all eight? Start the games below.</p>
        <p class="heard-count" aria-live="polite">Played 0 of ${words.length} words, say each one out loud.</p>
        ${patternHtml}
        <div class="step-actions">
          <button class="btn primary" type="button" id="start-games">Start the games</button>
        </div>
      </section>`, moveFocus);

    const count = $('.heard-count', stepBox);
    $$('.lesson-word .play', stepBox).forEach(btn => btn.addEventListener('click', () => {
      const card = btn.closest('.lesson-word');
      const hu = $('.hu', card).textContent;
      playClip(btn.dataset.clip, 1, btn);
      if (!watched.has(hu)) {
        watched.add(hu);
        card.classList.add('heard');
        count.textContent = watched.size === words.length
          ? `Played ${watched.size} of ${words.length} words.`
          : `Played ${watched.size} of ${words.length} words, say each one out loud.`;
      }
    }));

    $('#start-games', stepBox).addEventListener('click', () => gameStep(0));
  }

  /* steps 2 to 4: the three games, plus the closing listen check */
  function choiceBody(w, choice) {
    if (choice === 'picture') {
      return `<span class="choice-emoji" aria-hidden="true">${esc(w.emoji || '•')}</span>
              <span class="choice-label">${esc(w.en)}</span>`;
    }
    if (choice === 'hu') {
      return `<span class="choice-label" lang="hu">${esc(w.hu)}</span>`;
    }
    return `<span class="choice-label">${esc(w.en)}</span>`;
  }

  function renderQuiz(cfg) {
    const total = cfg.items.length;
    let i = 0;
    let locked = false;

    showStep(`
      <section class="lesson-step">
        <h2 class="step-kicker" tabindex="-1">${esc(cfg.kicker)}</h2>
        <div class="quiz lesson-quiz">
          <p class="quiz-q" tabindex="-1">${esc(cfg.question)}<span class="quiz-progress">1 / ${total}</span></p>
          <div class="progress" aria-hidden="true"><span class="progress-fill"></span></div>
          <div class="quiz-prompt"></div>
          <div class="choice-grid" role="group" aria-label="Answers"></div>
          <p class="quiz-feedback" aria-live="polite"></p>
          <div class="quiz-next"><button class="btn primary" type="button" hidden>Next</button></div>
        </div>
      </section>`);

    const qEl = $('.quiz-q', stepBox);
    const prog = $('.quiz-progress', stepBox);
    const fill = $('.progress-fill', stepBox);
    const prompt = $('.quiz-prompt', stepBox);
    const grid = $('.choice-grid', stepBox);
    const fb = $('.quiz-feedback', stepBox);
    const next = $('.quiz-next .btn', stepBox);

    function draw() {
      const w = cfg.items[i];
      locked = false;
      next.hidden = true;
      fb.textContent = '';
      fb.classList.remove('bad');
      prog.textContent = `${i + 1} / ${total}`;
      fill.style.width = `${(i / total) * 100}%`;

      if (cfg.prompt === 'text') {
        prompt.innerHTML = `
          <div class="prompt-word">
            <span class="prompt-hu" lang="hu">${esc(w.hu)}</span>
            <button class="btn quiz-play" type="button" aria-label="Play the clip for ${esc(w.hu)}">▶ Play the word</button>
          </div>`;
      } else {
        prompt.innerHTML = '<button class="btn quiz-play" type="button">▶ Play the clip</button>';
      }
      const lessonPlay = $('.quiz-play', prompt);
      lessonPlay.addEventListener('click', () => playClip(w.clip, 1, lessonPlay));

      const others = shuffle(words.filter(x => x.hu !== w.hu)).slice(0, 3);
      const options = shuffle([w, ...others]);
      grid.innerHTML = options.map(o => `
        <button class="choice" type="button" data-hu="${esc(o.hu)}">
          ${choiceBody(o, cfg.choice)}
        </button>`).join('');
      $$('.choice', grid).forEach(btn => btn.addEventListener('click', () => answer(btn)));

      playClip(w.clip);
      qEl.focus({ preventScroll: true });
    }

    function answer(btn) {
      if (locked) return;
      locked = true;
      const w = cfg.items[i];
      const ok = btn.dataset.hu === w.hu;
      $$('.choice', grid).forEach(b => {
        b.disabled = true;
        if (b.dataset.hu === w.hu) b.classList.add('correct');
      });
      if (!ok) btn.classList.add('wrong');
      fb.innerHTML = ok
        ? `Correct. <span lang="hu">${esc(w.hu)}</span> means ${esc(w.en)}.`
        : `Not quite. That was <span lang="hu">${esc(w.hu)}</span>, which means ${esc(w.en)}.`;
      fb.classList.toggle('bad', !ok);
      fill.style.width = `${((i + 1) / total) * 100}%`;
      next.hidden = false;
      next.textContent = (i + 1 < total) ? 'Next' : (cfg.nextLabel || 'Next');
      next.focus();
    }

    next.addEventListener('click', () => {
      i++;
      if (i < total) draw();
      else cfg.onDone();
    });

    draw();
  }

  const GAMES = [
    { kicker: 'Game 1 of 3: Listen and pick the picture', question: 'Which picture did you hear?', prompt: 'audio', choice: 'picture' },
    { kicker: 'Game 2 of 3: Listen and pick the word', question: 'Which Hungarian word did you hear?', prompt: 'audio', choice: 'hu' },
    { kicker: 'Game 3 of 3: Read and pick the meaning', question: 'What does this word mean?', prompt: 'text', choice: 'en' },
  ];

  function gameStep(n) {
    if (n >= GAMES.length) { unlockStep(); return; }
    const g = GAMES[n];
    renderQuiz({
      items: shuffle(words),
      prompt: g.prompt,
      choice: g.choice,
      question: g.question,
      kicker: g.kicker,
      nextLabel: n + 1 < GAMES.length ? 'Next game' : 'Next',
      onDone: () => gameStep(n + 1),
    });
  }

  /* step 5: unlock the scene */
  function unlockStep() {
    const start = Number(scene.start) || 0;
    const end = Number(scene.end) || 0;
    const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(level.video)}&start=${start}&end=${end}`;

    showStep(`
      <section class="lesson-step">
        <h2 class="step-kicker" tabindex="-1">Step 5: Watch</h2>
        <div class="unlock">
          <h3>You know these words. Now watch the scene.</h3>
          <p>The scene runs from ${timeLabel(scene.start)} to ${timeLabel(scene.end)} in the story, and every word above is spoken inside it.</p>
          <button class="btn primary" type="button" id="watch-scene">Watch the scene</button>
          <div class="scene-player" id="scene-player"></div>
          <p class="scene-link"><a class="unlock-link" href="${esc(watchUrl)}" target="_blank" rel="noopener">open it on YouTube</a></p>
          <label class="check-row">
            <input type="checkbox" id="watched">
            <span>I watched the scene</span>
          </label>
          <div class="step-actions">
            <button class="btn primary" type="button" id="to-post" disabled>Continue</button>
          </div>
        </div>
      </section>`);

    const watchBtn = $('#watch-scene', stepBox);
    const check = $('#watched', stepBox);
    const cont = $('#to-post', stepBox);

    watchBtn.addEventListener('click', () => {
      const player = $('#scene-player', stepBox);
      player.innerHTML = `
        <div class="player lesson-player">
          <iframe src="https://www.youtube.com/embed/${encodeURIComponent(level.video)}?start=${start}&end=${end}"
                  title="The scene from the film"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen></iframe>
        </div>`;
      watchBtn.disabled = true;
      watchBtn.textContent = 'Scene ready';
    });

    check.addEventListener('change', () => { cont.disabled = !check.checked; });
    cont.addEventListener('click', () => { if (check.checked) postStep(); });
  }

  /* step 6: three more listens, then the closing card */
  function postStep() {
    const picks = shuffle(words).slice(0, Math.min(3, words.length));
    renderQuiz({
      items: picks,
      prompt: 'audio',
      choice: 'en',
      question: 'Which word did you hear?',
      kicker: 'Last step: three more listens',
      nextLabel: 'Finish',
      onDone: finish,
    });
  }

  function finish(moveFocus = true) {
    lessonMarkDone(lesson.id);
    showStep(`
      <section class="lesson-step lesson-final">
        <div class="final-card">
          <span class="final-mark" aria-hidden="true">🦊</span>
          <h2>Lesson ${lesson.n} done. Eight words, one scene, and you understood it.</h2>
          <p class="step-note">Keep the eight words warm: come back tomorrow and play the clips again.</p>
          <div class="step-actions">
            <a class="btn primary" href="index.html#${esc(level.id)}">Back to the level map</a>
            <a class="btn" href="story.html?id=${encodeURIComponent(level.film)}">Vuk story page</a>
            <button class="btn" type="button" id="again">Do it again</button>
          </div>
        </div>
      </section>`, moveFocus);

    $('#again', stepBox).addEventListener('click', () => {
      lessonClearDone(lesson.id);
      watched.clear();
      prepStep();
    });
  }

  if (lessonIsDone(lesson.id)) finish(false);
  else prepStep(false);
}

document.addEventListener('DOMContentLoaded', () => {
  renderIndex();
  renderReview();
  renderStory();
  renderLevels();
  renderLesson();
  renderTales();
  renderTale();
});
