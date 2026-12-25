import { trails } from './trails.js';
import { storageKey, restore, fresh, choose, score, retry } from './progress.js';

const byId = id => document.getElementById(id);
const lesson = byId('lesson');
const narrow = matchMedia('(max-width: 800px)');
const colors = ['#afa6ff', '#c1a0ff', '#e59cf9', '#ff99c7', '#ff9d99', '#ffbd89', '#f8d673', '#66e7b5'];
const plots = [
  ['M35 151 182 4', 108, 78],
  ['M45 146 190 1 M45 2 190 147', 117.5, 73.5],
  ['M41 78H113 M113 78H231m-9 -9 9 9-9 9', 113, 78],
  ['M80 152 195 8', 139, 78],
  ['M31 5 Q125 249 219 5', 125, 127],
  ['M26 145 Q125 -106 224 145', 125, 19.5],
  ['M14 10 125 137 236 10', 125, 137],
  ['M12 121 C124 121 160 110 198 6', 198, 6],
];
const pad = n => String(n).padStart(2, '0');
const current = () => trails.find(t => t.id === state.trail);
const unavailable = 'Armazenamento indisponível. Você pode continuar, mas o progresso desta sessão não será salvo.';

function load() {
  try {
    return restore(localStorage.getItem(storageKey));
  } catch {
    return { state: fresh(), readonly: true, message: unavailable };
  }
}

const { state, readonly, message } = load();
byId('notice').textContent = message || '';
function save() {
  if (readonly) return;
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    byId('notice').textContent = '';
  } catch {
    byId('notice').textContent = unavailable;
  }
}

function navigation() {
  const nav = byId('trails');
  nav.replaceChildren();
  let done = 0;
  for (const trail of trails) {
    const { complete, answered } = score(state, trail);
    if (complete) done++;
    const button = document.createElement('button');
    button.style.setProperty('--accent', colors[trail.id - 1]);
    if (state.trail === trail.id) button.setAttribute('aria-current', 'step');
    const status = complete ? 'concluída' : `${answered} de ${trail.quiz.length} respondidas`;
    button.innerHTML = `<span class="num">${pad(trail.id)}</span>
      <span>${trail.title}</span><span class="mark" aria-hidden="true">${complete ? '✓' : answered ? '•' : ''}</span><span class="sr">${status}</span>`;
    button.addEventListener('click', () => {
      state.trail = trail.id;
      menu(false);
      changeView('teoria');
      byId('title').focus();
    });
    nav.append(button);
  }
  byId('progress').max = trails.length;
  byId('progress').value = done;
  byId('percentage').textContent = `${Math.round(100 * done / trails.length)}%`;
  byId('count').textContent = `${done} de ${trails.length} trilhas concluídas`;
}

function changeView(view) {
  state.view = view;
  save();
  render();
  window.scrollTo(0, 0);
}

// A table or display formula can overflow after a resize or a font load.
const scrollAreas = new ResizeObserver(entries => {
  for (const { target } of entries) {
    const box = target.parentElement;
    if (box?.classList.contains('scroll')) {
      box.tabIndex = box.scrollWidth > box.clientWidth ? 0 : -1;
    }
  }
});

function theory(trail) {
  // Only the bundled lesson templates are HTML. No saved input is interpolated.
  lesson.innerHTML = trail.teoria;
  try {
    window.renderMathInElement(lesson, {
      delimiters: [
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false },
      ],
      trust: false,
      throwOnError: true,
      errorCallback: () => { throw new Error('Invalid formula'); },
    });
  } catch {
    byId('math-notice').textContent = 'Algumas fórmulas estão em texto simples. Recarregue a página para tentar novamente.';
  }
  for (const node of lesson.querySelectorAll('table, .fbox, .ex-box')) {
    const scroller = document.createElement('div');
    scroller.className = 'scroll';
    node.replaceWith(scroller);
    scroller.append(node);
    scrollAreas.observe(node);
  }
  const start = document.createElement('button');
  start.className = 'action';
  start.textContent = 'Ir para a prática →';
  start.onclick = () => {
    changeView('pratica');
    byId('pratica').focus();
  };
  lesson.append(start);
}

function review(trail, index) {
  const choice = state.answers[trail.id]?.[index];
  if (choice === undefined) return;
  const q = trail.quiz[index];
  const letters = 'ABCD';
  const card = byId(`q-${index}`);
  card.querySelectorAll('button').forEach((button, i) => {
    button.disabled = true;
    if (i === q.ans) button.classList.add('correct');
    if (i === choice) {
      button.classList.add('selected');
      if (i !== q.ans) button.classList.add('wrong');
    }
  });
  const feedback = card.querySelector('.feedback');
  feedback.classList.add(choice === q.ans ? 'correct' : 'wrong');
  feedback.textContent = (choice === q.ans
    ? `Correto! Você marcou ${letters[choice]}. `
    : `Você marcou ${letters[choice]}. A resposta correta é ${letters[q.ans]}. `) + q.exp;
}

function result(trail) {
  const { answered, correct, complete } = score(state, trail);
  const total = trail.quiz.length;
  byId('answered').textContent = `${answered} de ${total} respondidas`;
  if (answered !== total) return;
  byId('result').textContent = `${correct}/${total} acertos. ${complete ? 'Trilha concluída!' : 'Acerte todas para concluir a trilha.'}`;
  byId('retry').hidden = false;
}

function practice(trail) {
  lesson.innerHTML = `<div class="quiz-head"><h2>Exercícios</h2><span id="answered"></span></div>
    <p class="s-text">Escolha uma alternativa por questão. Acerte todas para concluir a trilha.</p>`;
  trail.quiz.forEach((q, i) => {
    const card = document.createElement('section');
    card.id = `q-${i}`;
    card.className = 'question';
    card.innerHTML = `<div class="eyebrow">Questão ${pad(i + 1)}</div><h3></h3>
      <div class="choices"></div><p class="feedback" tabindex="-1"></p>`;
    card.querySelector('h3').textContent = q.q;
    q.opts.forEach((option, j) => {
      const button = document.createElement('button');
      const label = document.createElement('span');
      label.textContent = 'ABCD'[j];
      button.append(label, option);
      button.onclick = () => {
        if (!choose(state, trail, i, j)) return;
        save();
        review(trail, i);
        result(trail);
        navigation();
        card.querySelector('.feedback').focus();
      };
      card.querySelector('.choices').append(button);
    });
    lesson.append(card);
    review(trail, i);
  });
  lesson.insertAdjacentHTML('beforeend', `<p role="status" id="result"></p>
    <button class="action" id="retry" hidden>Tentar novamente</button>`);
  byId('retry').onclick = () => {
    retry(state, trail);
    changeView('pratica');
    lesson.querySelector('.choices button').focus();
  };
  result(trail);
}

function render() {
  scrollAreas.disconnect();
  const trail = current();
  navigation();
  const [path, cx, cy] = plots[trail.id - 1];
  byId('plot').setAttribute('d', path);
  byId('point').setAttribute('cx', cx);
  byId('point').setAttribute('cy', cy);
  document.documentElement.style.setProperty('--tc', colors[trail.id - 1]);
  byId('title').textContent = trail.title;
  byId('number').textContent = `Trilha ${pad(trail.id)} / ${pad(trails.length)}`;
  byId('description').textContent = trail.desc;
  byId('math-notice').textContent = '';
  for (const view of ['teoria', 'pratica']) {
    byId(view).setAttribute('aria-pressed', state.view === view);
  }
  if (state.view === 'teoria') theory(trail);
  else practice(trail);
}

function menu(open) {
  byId('sidebar').hidden = narrow.matches && !open;
  byId('shade').hidden = !open;
  byId('menu').setAttribute('aria-expanded', open);
  document.querySelector('main').inert = open;
  document.body.classList.toggle('menu-open', open);
  if (open) byId('close').focus();
}

function closeMenu() {
  menu(false);
  byId('menu').focus();
}
byId('menu').onclick = () => menu(true);
byId('close').onclick = byId('shade').onclick = closeMenu;
document.addEventListener('keydown', event => {
  if (!document.body.classList.contains('menu-open')) return;
  if (event.key === 'Escape') closeMenu();
  if (event.key === 'Tab') {
    const first = byId('close');
    const last = byId('trails').lastElementChild;
    if (document.activeElement === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }
});
narrow.addEventListener('change', () => menu(false));
byId('teoria').onclick = () => changeView('teoria');
byId('pratica').onclick = () => changeView('pratica');
menu(false);
render();
