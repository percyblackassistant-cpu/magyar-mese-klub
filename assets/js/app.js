// Magyar Mese Klub — static site, no build step, no framework.
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function esc(s = '') {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------------- audio ---------------- */
let currentAudio = null;
function playClip(clip, rate = 1) {
  if (!clip) return;
  if (currentAudio) { try { currentAudio.pause(); } catch (e) {} }
  const a = new Audio(clip);
  a.playbackRate = rate;
  currentAudio = a;
  a.play().catch(() => {});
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
    playBtn.onclick = () => playClip(w.clip);
    const wrong = pool.filter(x => x.key !== w.key && x.emoji).sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [w, ...wrong].sort(() => Math.random() - 0.5);
    opts.innerHTML = options.map(o => `
      <button class="option" data-key="${esc(o.key)}" aria-label="${esc(o.hu)}">
        ${o.emoji ? `<span aria-hidden="true">${o.emoji}</span>` : esc(o.hu)}
      </button>`).join('');
    $$('.option', opts).forEach(btn => btn.addEventListener('click', () => answer(options.find(o => o.key === btn.dataset.key), btn)));
    playClip(w.clip);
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
    fb.textContent = ok ? `${w.hu} — ${w.en}` : `The word was ${w.hu} — ${w.en}`;
    fb.classList.toggle('bad', !ok);
    i++;
    setTimeout(() => {
      if (i < queue.length) { fb.textContent = ''; draw(); }
      else {
        fb.textContent = `Done — ${score} / ${queue.length} correct.`;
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
    <article class="word" data-word="${esc(w.hu)}" tabindex="0">
      <span class="hint">tap to reveal</span>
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

  if (playBtn) playBtn.addEventListener('click', () => playClip(items[i] && items[i].clip));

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
        fb.textContent = `Done — ${score} / ${items.length} correct.`;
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
      b.addEventListener('click', () => { drop.appendChild(b); });
      bank.appendChild(b);
    });
  }

  container.addEventListener('click', e => {
    const tile = e.target.closest('.tile');
    if (tile && drop.contains(tile)) { bank.appendChild(tile); return; }
    if (e.target.closest('.tiles-check')) {
      const got = $$('.tile', drop).map(b => b.textContent);
      const want = tasks[t].hu;
      if (got.length === want.length && got.every((w, i) => w === want[i])) {
        fb.textContent = 'Correct.'; fb.classList.remove('bad');
        if (tasks[t].clip) playClip(tasks[t].clip);
        t++;
        setTimeout(() => { if (t < tasks.length) draw(); }, 1200);
      } else {
        fb.textContent = 'Not yet — try again.'; fb.classList.add('bad');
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
          ${g.examples?.length ? `<ul class="examples">${g.examples.map(x => `<li><strong>${esc(x.hu)}</strong> — ${esc(x.en)}</li>`).join('')}</ul>` : ''}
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
    document.title = `${s.hu} — Magyar Mese Klub`;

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
      if (play) { e.stopPropagation(); playClip(play.dataset.clip, Number(play.dataset.rate || 1)); return; }
      const card = e.target.closest('.word');
      if (card) card.classList.toggle('revealed');
    });
    host.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('word')) {
        e.preventDefault(); e.target.classList.toggle('revealed');
      }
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

document.addEventListener('DOMContentLoaded', () => {
  renderIndex();
  renderReview();
  renderStory();
});
