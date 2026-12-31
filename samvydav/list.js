// Опитувальник-список (list.html). Дані текстів — works.js, картка результату — ui.js.

// Порядок при нічиїй: хто вище, той виграє.
const PRIORITY = ["LR", "M", "SN", "LA", "SR", "YU", "MB", "V", "G", "A", "MN", "I", "K", "SO", "GR"];

// Тексти за довжиною. Хто має більше часу, тому підходять і коротші — тому списки додаються.
const KETTLE = ["SR", "SO", "GR"];
const COFFEE = ["LR", "MB", "V", "A", "I", "MN", "K"];
const EVENING = ["M", "YU", "G", "LA"];
const SERIAL = ["SN"];

// add — кому +1 бал. keep — категорична відповідь: лишає тільки тексти, для яких keep(w) повертає true.
const QUESTIONS = [
  {
    text: "Тобі вже є 18?",
    options: [
      { label: "так" },
      { label: "ні", keep: (w) => !w.adult },
    ],
  },
  {
    text: "Фанфіки читаєш?",
    options: [
      { label: "так, давай усе" },
      { label: "ні, тільки оригінальне", keep: (w) => !w.fandom },
      { label: "тільки фанфіки", keep: (w) => w.fandom },
    ],
  },
  {
    text: "Скільки в тебе часу?",
    options: [
      { label: "поки закипить чайник", add: KETTLE },
      { label: "на одну каву", add: [...KETTLE, ...COFFEE] },
      { label: "цілий вечір", add: [...KETTLE, ...COFFEE, ...EVENING] },
      { label: "мені треба серіал, щоб на тиждень", add: [...KETTLE, ...COFFEE, ...EVENING, ...SERIAL] },
    ],
  },
  {
    text: "Яке десятиліття пахне тобі домом?",
    options: [
      { label: "сорокові: махорка, бинти, світломаскування", add: ["LA", "LR"] },
      { label: "двохтисячні: «Нокіа», пуховик, маршрутка", add: ["SN", "SR", "YU", "MN"] },
      { label: "2023: автобан, «Лідл», магнітола на диски", add: ["M", "SO"] },
      { label: "майбутнє, якого краще б не було", add: ["MB", "V"] },
      { label: "XVII століття або Гоґвартс", add: ["G", "I", "A", "GR"] },
    ],
  },
  {
    text: "Що хочеш відчути?",
    options: [
      { label: "поплакати", add: ["LA", "LR", "G", "I"] },
      { label: "поіржати", add: ["YU", "SR"] },
      { label: "щоб мурашки по спині", add: ["SN", "MB"] },
      { label: "почервоніти", add: ["M", "K", "MN", "SO"] },
      { label: "щось тепле під ковдрою", add: ["SR", "V", "LR"] },
    ],
  },
  {
    text: "Обери предмет",
    options: [
      { label: "паперовий кораблик", add: ["LR"] },
      { label: "ялинка-ароматизатор «Sounds Fresh»", add: ["M"] },
      { label: "вовча шерсть на сходах", add: ["SN", "SR"] },
      { label: "кошик Windows 98", add: ["YU"] },
      { label: "старий телевізор і ковзани", add: ["MN"] },
      { label: "касета", add: ["G"] },
      { label: "свічка", add: ["A"] },
      { label: "устриця", add: ["K"] },
      { label: "Земля і комета", add: ["MB", "V"] },
    ],
  },
  {
    text: "Ідеальний чоловік у книжці",
    options: [
      { label: "старший, з яким спокійно", add: ["M", "LA", "LR"] },
      { label: "смішний і трохи козел", add: ["YU"] },
      { label: "похмурий, з важким минулим", add: ["MN", "G", "I"] },
      { label: "той, з ким вічно сваришся", add: ["MB", "V"] },
      { label: "мені не потрібен чоловік", add: ["A"] },
    ],
  },
  {
    text: "Скільки романтики?",
    options: [
      { label: "нуль, дайте джен", add: ["LA", "LR", "A"] },
      { label: "щоб напруга, але ніхто нікого не торкається", add: ["M"] },
      { label: "романтика, але через біль", add: ["I", "MN", "SN"] },
      { label: "без романтики, одразу до справи", add: ["K"] },
      { label: "щоб доля, соулмейти, назавжди", add: ["V", "MB"] },
    ],
  },
];

const screens = {
  start: $("screen-start"),
  question: $("screen-question"),
  result: $("screen-result"),
};

let answers = [];
let picked = null;

function show(name) {
  Object.entries(screens).forEach(([key, node]) => { node.hidden = key !== name; });
  window.scrollTo(0, 0);
}

/* Питання */

function renderQuestion() {
  const i = answers.length;
  const q = QUESTIONS[i];
  picked = null;

  $("q-num").textContent = pad(i + 1);
  $("q-counter").textContent = `з ${QUESTIONS.length}`;
  $("q-text").textContent = q.text;
  $("next").disabled = true;
  $("next").textContent = i === QUESTIONS.length - 1 ? "Дізнатись →" : "Далі →";

  $("q-steps").replaceChildren(...QUESTIONS.map((_, n) =>
    el("span", { class: n < i ? "done" : n === i ? "now" : "" })
  ));

  const box = $("q-options");
  box.replaceChildren(...q.options.map((opt, idx) =>
    el("button", { class: "option", role: "radio", "aria-checked": "false", onClick: () => pick(idx) },
      el("span", { class: "option__num" }, pad(idx + 1)),
      el("span", { class: "option__label" }, opt.label),
      el("span", { class: "option__mark" }, ""),
    )
  ));
  box.firstElementChild.focus();
}

function pick(idx) {
  picked = idx;
  [...$("q-options").children].forEach((node, n) => {
    node.setAttribute("aria-checked", String(n === idx));
    node.querySelector(".option__mark").textContent = n === idx ? "●" : "";
  });
  $("next").disabled = false;
}

function next() {
  if (picked === null) return;
  answers.push(picked);
  if (answers.length < QUESTIONS.length) renderQuestion();
  else renderResult();
}

function back() {
  if (answers.length === 0) { show("start"); return; }
  answers.pop();
  renderQuestion();
}

/* Результат */

function score() {
  const chosen = answers.map((optIdx, qIdx) => QUESTIONS[qIdx].options[optIdx]);
  const keeps = chosen.map((opt) => opt.keep).filter(Boolean);
  isAdult = !chosen[0].keep;

  const scores = {};
  READY.forEach((key) => {
    if (keeps.every((keep) => keep(WORKS[key]))) scores[key] = 0;
  });
  chosen.forEach((opt) => {
    (opt.add || []).forEach((key) => {
      if (key in scores) scores[key] += 1;
    });
  });
  return Object.keys(scores).sort(
    (a, b) => scores[b] - scores[a] || PRIORITY.indexOf(a) - PRIORITY.indexOf(b)
  );
}

function renderResult() {
  const ranked = score();
  const winnerKey = ranked[0];
  const w = WORKS[winnerKey];
  // «А ще…» — найкращий текст не з тієї самої серії: серію й так видно поруч.
  const runnerKey = ranked.slice(1).find((key) => WORKS[key].link && (!w.series || WORKS[key].series !== w.series));

  renderWork(winnerKey, runnerKey);
  show("result");
}

/* Події */

function startQuiz() {
  answers = [];
  show("question");
  renderQuestion();
}

$("start").addEventListener("click", startQuiz);
$("next").addEventListener("click", next);
$("back").addEventListener("click", back);
$("restart").addEventListener("click", () => show("start"));
renderStart();
