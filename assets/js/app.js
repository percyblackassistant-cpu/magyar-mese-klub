// Magyar Mese Klub — static site, no build step, no framework.
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function esc(s = '') {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function playClip(clip) {
  if (!clip) return;
  const a = new Audio(clip);
  a.play().catch(() => {});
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
          <span class="chip green">${s.wordCount} szó · words</span>
          <span class="chip red">5 / 10 / 15 perc</span>
        </div>
      </a>`).join('');
  } catch (e) {
    box.innerHTML = '<p class="loading">A mesék most nem töltenek be. Nyisd meg újra az oldalt.</p>';
  }
}

/* ---------------- story page ---------------- */
function wordCard(w) {
  return `
    <article class="word" data-word="${esc(w.hu)}" tabindex="0">
      <span class="hint">koppints · tap</span>
      <span class="emoji" aria-hidden="true">${w.emoji || '•'}</span>
      <div class="hu">${esc(w.hu)}</div>
      <div class="en">${esc(w.en)}</div>
      <div class="ctx">${esc(w.ctx || '')}</div>
      <button class="play" ${w.clip ? '' : 'disabled'} data-clip="${esc(w.clip || '')}">
        ${w.clip ? '▶ Hallgasd' : 'nincs hang'}
      </button>
    </article>`;
}

function quizBlock(items, kind) {
  return `
    <div class="quiz" data-kind="${kind}">
      <p class="quiz-q">
        ${kind === 'audio' ? 'Hallgasd meg, és válaszd ki a képet.' : 'Mit jelent ez? Válassz.'}
        <span class="hint">${kind === 'audio' ? 'Listen, then pick the picture.' : 'Pick the right meaning.'}</span>
        <span class="quiz-progress"></span>
      </p>
      <p class="quiz-audio"><button class="btn quiz-play" type="button">▶ hallgasd meg · play the clip</button></p>
      <div class="options"></div>
      <p class="quiz-feedback" aria-live="polite"></p>
    </div>`;
}

function wireQuiz(root, items) {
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
    $$('.option', opts).forEach(b => (b.disabled = true));
    if (idx === correct) {
      btn.classList.add('correct'); score++;
      fb.textContent = q.explain || 'Jól van! ✓';
      fb.classList.remove('bad');
      if (q.audioAfter) playClip(q.audioAfter);
    } else {
      btn.classList.add('wrong');
      $$('.option', opts)[correct].classList.add('correct');
      fb.textContent = (q.explain || '') + ' ' + (q.correctHu ? `A helyes: ${q.correctHu}` : '');
      fb.classList.add('bad');
    }
    i++;
    setTimeout(() => {
      if (i < items.length) { fb.textContent = ''; draw(); }
      else {
        fb.textContent = `Vége. ${score} / ${items.length} találat.`;
        fb.classList.toggle('bad', score < items.length - 1);
        opts.innerHTML = '';
      }
    }, 1400);
  }
  draw();
}

function renderTiles(container, tasks) {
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
        fb.textContent = 'Így van! ✓'; fb.classList.remove('bad');
        if (tasks[t].clip) playClip(tasks[t].clip);
        t++;
        setTimeout(() => { if (t < tasks.length) draw(); }, 1200);
      } else {
        fb.textContent = 'Még nem az. Próbáld újra.'; fb.classList.add('bad');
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
    <p class="section-note">${name === '5' ? `${words.length} szó, hanggal. Koppints a kártyára, ha látni akarod a jelentést.` : `Ugyanaz a ${words.length} szó, plusz amit a mese ismétel.`}</p>
    ${wordHtml}`;

  if (name === '5') {
    html += `
      <h2 class="section">Hallgasd meg</h2>
      <p class="section-note">Melyik képet hallottad? · Which picture did you hear?</p>
      ${quizBlock([], 'audio')}
      <p class="section-note" style="margin-top:18px">Utána nézd meg a film első két percét. Ne aggódj, ha nem értesz mindent.</p>`;
  }

  if (name === '10' || name === '15') {
    const g = story.grammar;
    if (g) {
      html += `
        <h2 class="section">Nyelvtan · grammar</h2>
        <div class="grammar">
          <h3>${esc(g.title)}</h3>
          ${g.body.split('\n').map(p => `<p>${esc(p)}</p>`).join('')}
          ${g.examples?.length ? `<ul class="examples">${g.examples.map(x => `<li><strong>${esc(x.hu)}</strong> — ${esc(x.en)}</li>`).join('')}</ul>` : ''}
        </div>`;
    }
    html += `
      <h2 class="section">Szórend · word order</h2>
      <p class="section-note">Tedd a szavakat a helyes sorrendbe.</p>
      <div class="tiles">
        <p class="tiles-target"></p>
        <div class="tiles-drop" aria-label="A válasz helye"></div>
        <div class="tiles-bank"></div>
        <div class="tiles-actions">
          <button class="btn primary tiles-check">Ellenőrzés</button>
          <button class="btn tiles-reset">Újra</button>
          <span class="tiles-feedback" aria-live="polite"></span>
        </div>
      </div>`;
  }

  if (name === '15') {
    html += `
      <h2 class="section">Három mondat · shadowing</h2>
      <p class="section-note">Hallgasd meg, mondd utána, még egyszer. · Listen, repeat, again.</p>
      ${(story.sentences || []).map(s => `
        <div class="sentence">
          <div class="hu">${esc(s.hu)}<span class="en">${esc(s.en)}</span></div>
          <button class="play" data-clip="${esc(s.clip || '')}" ${s.clip ? '' : 'disabled'}>▶</button>
        </div>`).join('')}
      <h2 class="section">Kérdések · comprehension</h2>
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
        <a class="backlink" href="index.html">← vissza · back</a>
        <h1 class="story-title">${esc(s.hu)}</h1>
        <p class="story-sub">${esc(s.en)} · ${esc(s.duration)} · ${s.words.length} szó</p>
      </header>
      <div class="player">
        <iframe src="https://www.youtube-nocookie.com/embed/${esc(s.video)}?rel=0"
          title="${esc(s.hu)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
          allowfullscreen loading="lazy"></iframe>
      </div>
      <p class="player-note">${esc(s.videoNote || '')} <a href="https://www.youtube.com/watch?v=${esc(s.video)}" target="_blank" rel="noopener">YouTube ↗</a></p>

      <div class="tiers" role="tablist" aria-label="Időtartam">
        <button class="tier-btn" role="tab" aria-selected="true" data-tier="5">5 perc</button>
        <button class="tier-btn" role="tab" aria-selected="false" data-tier="10">10 perc</button>
        <button class="tier-btn" role="tab" aria-selected="false" data-tier="15">15 perc</button>
      </div>
      <div class="tier-panel active" data-panel="5">${tierPanel('5', s)}</div>
      <div class="tier-panel" data-panel="10"></div>
      <div class="tier-panel" data-panel="15"></div>
      <p class="sources">
        Forrás · source: <a href="https://www.youtube.com/watch?v=${esc(s.video)}" target="_blank" rel="noopener">${esc(s.source || s.hu)}</a>${s.credit ? ' · ' + esc(s.credit) : ''}.
        Szavak a mese szövegéből, kézzel válogatva. Words come from the film's own dialogue, hand-picked and glossed.
      </p>`;

    // reveal / play
    host.addEventListener('click', e => {
      const play = e.target.closest('.play');
      if (play) { e.stopPropagation(); playClip(play.dataset.clip); return; }
      const card = e.target.closest('.word');
      if (card) card.classList.toggle('revealed');
    });
    host.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('word')) {
        e.preventDefault(); e.target.classList.toggle('revealed');
      }
    });

    // tabs
    const panels = { 5: $('[data-panel="5"]', host), 10: $('[data-panel="10"]', host), 15: $('[data-panel="15"]', host) };
    $$('.tier-btn', host).forEach(btn => btn.addEventListener('click', () => {
      const tier = btn.dataset.tier;
      $$('.tier-btn', host).forEach(b => b.setAttribute('aria-selected', String(b === btn)));
      Object.entries(panels).forEach(([k, p]) => p.classList.toggle('active', k === tier));
      if (!panels[tier].dataset.built) {
        panels[tier].innerHTML = tierPanel(tier, s);
        panels[tier].dataset.built = '1';
        if (tier === '10' || tier === '15') {
          renderTiles($('.tiles', panels[tier]), s.tiles);
        }
        const qEl = $('.quiz[data-kind="meaning"]', panels[tier]);
        if (qEl) wireQuiz(qEl, s.comprehension);
      }
      window.scrollTo({ top: panels[tier].offsetTop - 80, behavior: 'smooth' });
    }));

    // build 5-min quiz now (needs clips)
    const q5 = s.quiz || [];
    wireQuiz($('[data-panel="5"] .quiz'), q5);
  } catch (e) {
    host.innerHTML = '<p class="loading">Ez a mese nem található. <a href="index.html">Vissza</a></p>';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderIndex();
  renderStory();
});
