// =============================================================
// FIRST AID QUIZ - LOGIC
// =============================================================
// Each injury has two steps:
//   1. Minor or major
//   2. Select every real treatment item. The list is the real
//      items plus 1 to 3 decoys, shuffled.
// Scoring: 1 point for minor/major and 1 point for each real
// item found. Each decoy picked takes 1 point off the treatment
// points, which never go below 0 for an injury.
// =============================================================

const state = {
  selectedLength: 10,
  questions: [],
  currentIndex: 0,
  score: 0,      // points earned
  possible: 0,   // points available so far
  severityRight: 0,
  itemsFound: 0,
  itemsTotal: 0,
  decoysPicked: 0,
  severityPick: null,
  missed: []
};

const $ = (id) => document.getElementById(id);
const screens = {
  setup: $('setup-screen'),
  quiz: $('quiz-screen'),
  results: $('results-screen')
};
const severityBtns = [...document.querySelectorAll('.severity-btn')];

function showScreen(name) {
  Object.values(screens).forEach((s) => s.classList.add('hidden'));
  screens[name].classList.remove('hidden');
  window.scrollTo(0, 0);
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ----- Setup -----
$('length-options').addEventListener('click', (e) => {
  const btn = e.target.closest('.length-btn');
  if (!btn) return;
  document.querySelectorAll('.length-btn').forEach((b) => b.classList.remove('selected'));
  btn.classList.add('selected');
  state.selectedLength = parseInt(btn.dataset.length, 10);
});

function prepareInjury(injury) {
  const decoyCount = 1 + Math.floor(Math.random() * 3); // 1, 2 or 3
  const decoys = shuffleArray([...injury.decoys]).slice(0, decoyCount);
  const options = shuffleArray([
    ...injury.items.map((text) => ({ text, real: true })),
    ...decoys.map((text) => ({ text, real: false }))
  ]);
  return { injury, options };
}

function startQuiz(injuries) {
  Object.assign(state, {
    questions: injuries.map(prepareInjury),
    currentIndex: 0, score: 0, possible: 0, severityRight: 0,
    itemsFound: 0, itemsTotal: 0, decoysPicked: 0, missed: []
  });
  showScreen('quiz');
  renderQuestion();
}

function startNewQuiz() {
  startQuiz(shuffleArray([...INJURIES]).slice(0, state.selectedLength));
}

function showScore() {
  $('score-display').textContent = `Score: ${state.score} / ${state.possible}`;
}

// ----- Show an injury -----
function renderQuestion() {
  const { injury, options } = state.questions[state.currentIndex];
  state.severityPick = null;

  $('question-counter').textContent = `Injury ${state.currentIndex + 1} of ${state.questions.length}`;
  showScore();
  $('progress-fill').style.width = `${(state.currentIndex / state.questions.length) * 100}%`;
  $('injury-name').textContent = injury.name;

  severityBtns.forEach((btn) => {
    btn.disabled = false;
    btn.classList.remove('correct', 'incorrect', 'faded');
  });

  const box = $('options-container');
  box.innerHTML = '';
  options.forEach((option) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn item-btn';
    btn.setAttribute('aria-pressed', 'false');
    const tick = document.createElement('span');
    tick.className = 'tick';
    tick.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.className = 'item-label';
    label.textContent = option.text;
    btn.append(tick, label);
    btn.addEventListener('click', () => {
      btn.setAttribute('aria-pressed', btn.getAttribute('aria-pressed') !== 'true');
      $('check-btn').disabled = !box.querySelector('[aria-pressed="true"]');
    });
    box.appendChild(btn);
  });

  $('treatment-step').classList.add('hidden');
  $('feedback').classList.add('hidden');
  $('check-btn').classList.add('hidden');
  $('check-btn').disabled = true;
  $('next-btn').classList.add('hidden');
  window.scrollTo(0, 0);
  $('injury-name').focus({ preventScroll: true });
}

// ----- Step 1: minor or major -----
$('severity-options').addEventListener('click', (e) => {
  const picked = e.target.closest('.severity-btn');
  if (!picked || state.severityPick) return;
  const { injury } = state.questions[state.currentIndex];
  state.severityPick = picked.dataset.severity;

  severityBtns.forEach((btn) => {
    btn.disabled = true;
    if (btn.dataset.severity === injury.severity) btn.classList.add('correct');
    else btn.classList.add(btn === picked ? 'incorrect' : 'faded');
  });
  if (state.severityPick === injury.severity) state.severityRight++;

  $('treatment-step').classList.remove('hidden');
  $('check-btn').classList.remove('hidden');
});

// ----- Step 2: check the treatment items -----
$('check-btn').addEventListener('click', () => {
  const { injury, options } = state.questions[state.currentIndex];
  const forgot = [];
  const wrong = [];

  [...$('options-container').children].forEach((btn, i) => {
    const picked = btn.getAttribute('aria-pressed') === 'true';
    const { text, real } = options[i];
    let note = '';
    btn.disabled = true;
    if (real && picked) {
      btn.classList.add('correct');
      state.itemsFound++;
    } else if (real) {
      btn.classList.add('forgot');
      note = 'Missed';
      forgot.push(text);
    } else if (picked) {
      btn.classList.add('incorrect');
      note = 'Fake item';
      wrong.push(text);
    } else {
      btn.classList.add('faded');
    }
    if (note) {
      const tag = document.createElement('span');
      tag.className = 'item-note';
      tag.textContent = note;
      btn.appendChild(tag);
    }
  });

  state.itemsTotal += injury.items.length;
  state.decoysPicked += wrong.length;

  const severityOk = state.severityPick === injury.severity;
  const itemsOk = !forgot.length && !wrong.length;
  const found = injury.items.length - forgot.length;
  const points = (severityOk ? 1 : 0) + Math.max(0, found - wrong.length);
  const possible = 1 + injury.items.length;
  state.score += points;
  state.possible += possible;

  if (severityOk && itemsOk) {
    $('feedback-text').textContent = `✓ Correct: ${points} of ${possible} points`;
    $('explanation-text').textContent = '';
  } else {
    $('feedback-text').textContent = `✗ Not quite: ${points} of ${possible} points`;
    const parts = [];
    if (!severityOk) parts.push(`This is a ${injury.severity.toLowerCase()} injury.`);
    if (forgot.length) parts.push(`You missed ${forgot.length} item${forgot.length > 1 ? 's' : ''}.`);
    if (wrong.length) parts.push(`You picked ${wrong.length} fake item${wrong.length > 1 ? 's' : ''} (1 point off each).`);
    if (itemsOk) parts.push('Your treatment items were all right.');
    $('explanation-text').textContent = parts.join(' ');
    state.missed.push({ injury, severityPick: state.severityPick, forgot, wrong });
  }

  showScore();
  $('feedback').classList.remove('hidden');
  $('check-btn').classList.add('hidden');
  const last = state.currentIndex === state.questions.length - 1;
  $('next-btn').textContent = last ? 'See Results' : 'Next Injury';
  $('next-btn').classList.remove('hidden');
  $('next-btn').focus({ preventScroll: true });
  $('next-btn').scrollIntoView({ block: 'nearest' });
});

$('next-btn').addEventListener('click', () => {
  state.currentIndex++;
  if (state.currentIndex >= state.questions.length) showResults();
  else renderQuestion();
});

// ----- Results -----
function showResults() {
  const total = state.questions.length;
  $('final-percentage').textContent = `${Math.round((state.score / state.possible) * 100)}%`;
  $('correct-count').textContent = state.score;
  $('total-count').textContent = state.possible;
  $('results-breakdown').textContent =
    `Minor or major: ${state.severityRight} of ${total}. ` +
    `Treatment items found: ${state.itemsFound} of ${state.itemsTotal}. ` +
    `Fake items picked: ${state.decoysPicked}. ` +
    `Perfect injuries: ${total - state.missed.length} of ${total}.`;

  $('missed-list').innerHTML = state.missed.map(({ injury, severityPick, forgot, wrong }) => `
    <div class="missed-item">
      <p class="missed-question">${escapeHtml(injury.name)} <span class="category-tag">${injury.severity}</span></p>
      ${severityPick !== injury.severity ? `<p class="missed-answer your-answer">You said ${severityPick.toLowerCase()}</p>` : ''}
      <ul class="missed-items">
        ${injury.items.map((t) => forgot.includes(t)
          ? `<li class="forgot-item">${escapeHtml(t)} (missed)</li>`
          : `<li>${escapeHtml(t)}</li>`).join('')}
      </ul>
      ${wrong.length ? `<p class="missed-answer your-answer">Fake items you picked: ${wrong.map(escapeHtml).join('; ')}</p>` : ''}
    </div>`).join('');
  $('missed-section').classList.toggle('hidden', !state.missed.length);
  $('retry-btn').classList.toggle('hidden', !state.missed.length);
  showScreen('results');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

$('start-btn').addEventListener('click', startNewQuiz);
$('restart-btn').addEventListener('click', startNewQuiz);
$('retry-btn').addEventListener('click', () => startQuiz(shuffleArray(state.missed.map((m) => m.injury))));
$('home-btn').addEventListener('click', () => showScreen('setup'));
