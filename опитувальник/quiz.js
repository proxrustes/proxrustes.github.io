// Картинки. Обкладинка — images/covers/<ключ>.png, напр. SN.png.
// Нема файлу — замість обкладинки заглушка.
const COVERS_DIR = "images/covers/";

// cover у тексті — ключ чужої обкладинки, якщо беремо не свою.
const coverSrc = (key) => `${COVERS_DIR}${WORKS[key].cover || key}.png`;

// Серії. parts — тексти серії по порядку; soon — чернетки (ключі з WORKS, 18+ показуємо лише дорослим).
const SERIES = {
  letters: { title: "40 листів", parts: ["LA", "LR"] },
  selo: { title: "село, нелюди", parts: ["SN", "SR"] },
  car: { title: "Для машини 2009", parts: ["M"], soon: ["M2"] },
};

// Тропи. tag — підпис у виборі тегів перед деревом (тропи без tag там не показуємо),
// more — підпис рядка «ще …» під результатом.
// main — основна категорія (у каталозі окремий рядок), решта — теги за настроєм.
const TROPES = {
  realism: { tag: "реалізм", main: true, more: "ще реалізм" },
  mystic: { tag: "містика", main: true, more: "ще містика" },
  scifi: { tag: "фантастика", main: true, more: "ще фантастика" },
  space: { tag: "космос", more: "ще про космос" },
  doctor: { tag: "лікарі", more: "ще про лікарів" },
  omegaverse: { tag: "омегаверс", more: "ще омегаверс" },
  older: { tag: "різниця у віці", more: "ще де він старший" },
  historical: { tag: "історичне", more: "ще історичне" },
  holiday: { tag: "святковий настрій", more: "ще різдвяне" },
  hp: { tag: "Гаррі Поттер", more: "ще з Гаррі Поттера" },
  humor: { tag: "гумор", more: "ще смішне" },
  playboy: { more: "ще про бабіїв" },
  dead: { more: "ще де він не зовсім живий" },
  soulmates: { more: "ще про соулмейтів" },
};

// Тексти. link — посилання, series — ключ із SERIES, tropes — ключі з TROPES.
// draft — чернетка: у результат не потрапляє, в серії показується як «скоро». fandom — для фанфіків.
// subs — субтитри в телевізорі каталогу; новий рядок (\n) — новий титр. Порожньо — іде опис (blurb).
const WORKS = {
  LR: {
    title: "40 листів — різдво",
    meta: "в роботі · 3 розд · 1.5К сл",
    rel: "Ж/Ч, Джен", genre: "Історичний, Повсякденність",
    blurb: "Десь є й інший засніжений Київ, і там у кімнаті тихо. Там Григорій клеїть кораблики, щоб не думати.",
    subs: "",
    tags: ["Ангст", "Зима", "Друга світова війна"],
    tropes: ["doctor", "older", "historical", "holiday", "realism"],
    series: "letters", link: "https://novelklo.com/book/1958",
  },
  LA: {
    title: "40 листів (від А до Я)",
    meta: "завершено · 22 розд · 2.1К сл",
    rel: "Джен", genre: "Історичний, Ангст",
    blurb: "до якого дому я б не прийшов — я зайду в нього лише задля блага хворого",
    subs: "",
    tags: ["1940-і", "Історичний сетинг", "Медицина"],
    tropes: ["doctor", "older", "historical", "realism"],
    series: "letters", link: "https://novelklo.com/book/1060",
  },
  M: {
    title: "«Для машини 2009»",
    meta: "завершено · 4 розд · 12.9К сл",
    rel: "Ж/Ч", genre: "Романтика, Повсякденність",
    blurb: "Женя дивилась тікток, де дівчата розбирали, як розпізнати, що мужик тебе клеїть. По всіх пунктах виходило, що Гриша її клеїть.",
    subs: "",
    tags: ["UST", "Різниця в віці"],
    tropes: ["doctor", "older", "realism"],
    series: "car", link: "https://novelklo.com/book/1972",
  },
  SN: {
    title: "село, нелюди",
    meta: "в роботі · 9 розд · 17.2К сл",
    rel: "Ж/Ч", genre: "Містика",
    blurb: "Частина 1: Жені двадцять п'ять, вона ніяк не знайде собі нормального мужика. За 800 гривень на місяць знімає однушку в селі. До однушки додається лікар Григорій, який помер у 1950х.\n\n Частина 2: В оболонському відділі міліції, який займається потойбічними справами, спився судмедексперт. Григорію пропонують роботу.",
    subs: "",
    tags: ["2000-ті"],
    tropes: ["doctor", "older", "dead", "mystic"],
    series: "selo", cover: "SN2", link: "https://novelklo.com/book/1782",
  },
  SR: {
    title: "село, нелюди — різдво",
    meta: "завершено · 1 розд · 653 сл",
    rel: "Ж/Ч", genre: "Флаф, Містика",
    blurb: "Темніє о четвертій. О четвертій, щодня, Женя вмикає світло й бачить у шибці Григорієве справжнє відбиття, з порожніми очницями, і так буде до березня.",
    subs: "",
    tags: ["2000-ті"],
    tropes: ["doctor", "older", "dead", "holiday", "mystic"],
    series: "selo", link: "https://novelklo.com/book/1948",
  },
  M2: {
    title: "«Для машини 2009» —",
    meta: "чернетка · 0 розд · 0 сл",
    rel: "Ж/Ч", genre: "Еротика, Омегаверс",
    blurb: "Женя забула омежі супресори. По дорозі з Мюнхена у неї починається тічка.",
    subs: "",
    tags: ["Перший раз", "Альфа/Омега"],
    tropes: ["doctor", "older", "omegaverse"],
    series: "car", adult: true, draft: true, link: "https://novelklo.com/book/2036",
  },
  SO: {
    title: "солянка",
    meta: "завершено · вірші · 20 розд · 293 сл",
    rel: "Ж/Ч, Ч/Ч +2", genre: "Романтика, Повсякденність",
    blurb: "емігрантська, хтива та містична лірика",
    subs: "",
    tags: ["Еміграція", "Німеччина", "А/О", "Еротика"],
    tropes: ["omegaverse", "mystic"],
    adult: true, link: "",
  },
  YU: {
    title: "Юрчику, не морозь сі",
    meta: "завершено · 5 розд · 6.9К сл",
    rel: "Ж/Ч", genre: "Комедія, Повсякденність",
    blurb: "Чи був Юра козлом?",
    subs: "",
    tags: ["2000-ті"],
    tropes: ["playboy", "humor", "realism"],
    link: "https://novelklo.com/book/679",
  },
  MN: {
    title: "У нас в Мінську…",
    meta: "завершено · 1 розд · 3.1К сл",
    rel: "Ж/Ч", genre: "Повсякденність, Психологічний",
    blurb: "Оксана лежала на ліжку і дивилась в екран телевізора, нічого не бачачи, і думала зовсім беззв'язно: у нього сивина, раніше не було.",
    subs: "",
    tags: ["2000-ті", "Поліцейський"],
    tropes: ["older", "realism"],
    adult: true, link: "https://novelklo.com/book/680",
  },
  K: {
    title: "#кінктобер-2026",
    meta: "в роботі · 6 розд · 3.4К сл",
    rel: "Ж/Ч", genre: "Еротика",
    blurb: "Без романтики. Більше порно, ніж сюжету. Ти сама обрала.",
    subs: "",
    tags: ["Альфа/Омега", "Без романтики"],
    tropes: ["omegaverse"],
    adult: true, link: "https://novelklo.com/book/1478",
  },
  MB: {
    title: "Mi bezonas vin",
    meta: "завершено · 3 розд · 1.9К сл",
    rel: "", genre: "Антиутопія, Наукова фантастика",
    blurb: "Хай завжди буде сонце, хай завжди буде небо, хай завжди поруч буде нестерпний Ензо, хай завжди буде зелено-блакитна планета, навіть якщо на ній більше не буде нас.",
    subs: "",
    tags: ["Внутрішній монолог"],
    tropes: ["doctor", "space", "soulmates", "scifi"],
    link: "https://novelklo.com/book/692",
  },
  V: {
    title: "Венера виконує бажання через задній шлюз",
    meta: "завершено · 1 розд · 2К сл",
    rel: "Ж/Ч", genre: "Наукова фантастика, Повсякденність",
    blurb: "Мітка — оптимальне потомство, здоров'я колонії, довгострокова гарантія виживання популяції.",
    subs: "",
    tags: ["Soulmate"],
    tropes: ["doctor", "space", "soulmates", "scifi"],
    link: "https://novelklo.com/book/681",
  },
  Z: {
    title: "Зевесова сила",
    meta: "завершено · драббл · 182 сл",
    rel: "Ж/Ч", genre: "Історичний",
    blurb: "Богдан Хмельницький довіряє тільки своїй жінці.",
    subs: "",
    tags: ["Драббл"],
    tropes: ["historical"],
    link: "https://novelklo.com/book/689",
  },
  G: {
    title: "Grim, old place",
    meta: "фанфік · Harry Potter · 8 розд · 3.2К сл",
    rel: "Сіріус Блек +5 · Мульті", genre: "Ангст",
    blurb: "Холодний океан тихо розбивається о скелі і дзвенять, ударяючись о камінь, кайдани. Сиріус вдячний Азкабану.",
    subs: "",
    tags: ["Збірка"],
    tropes: ["playboy", "hp"],
    fandom: "Harry Potter", link: "https://novelklo.com/book/645",
  },
  I: {
    title: "Introspection",
    meta: "фанфік · Harry Potter · англійською · 3.3К сл",
    rel: "Сіріус Блек/Німфадора Тонкс · Ж/Ч", genre: "Ангст",
    blurb: "Tonks can't remember the last time she has seen him truly happy.",
    subs: "",
    tags: ["Шлюб за домовленістю"],
    tropes: ["older", "playboy", "hp"],
    adult: true, fandom: "Harry Potter", link: "https://novelklo.com/book/647",
  },
  A: {
    title: "Acedia",
    meta: "фанфік · Harry Potter · 2.9К сл",
    rel: "Герміона Ґрейнджер +3 · Ж/Ч", genre: "Ангст",
    blurb: "Знову б'ється скло і зростається під неслухняною паличкою. Зневіра пронизує будинок, вплітається в кожну шторку.",
    subs: "",
    tags: [],
    tropes: ["older", "hp"],
    fandom: "Harry Potter", link: "https://novelklo.com/book/646",
  },
  GR: {
    title: "гріммо",
    meta: "фанфік · Harry Potter · драббли · скоро",
    rel: "", genre: "",
    blurb: "",
    subs: "",
    tags: ["Драббли"],
    tropes: ["older", "hp"],
    fandom: "Harry Potter", link: "",
  },
};

// Порядок при нічиїй: хто вище, той виграє.
const PRIORITY = ["LR", "M", "SN", "LA", "SR", "YU", "MB", "V", "G", "A", "MN", "I", "K", "SO", "GR", "Z"];

// Тексти за довжиною. Хто має більше часу, тому підходять і коротші — тому списки додаються.
const KETTLE = ["Z", "SR", "SO", "GR"];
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
      { label: "XVII століття або Гоґвартс", add: ["Z", "G", "I", "A", "GR"] },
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
      { label: "свічка", add: ["Z", "A"] },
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
      { label: "мені не потрібен чоловік", add: ["A", "Z"] },
    ],
  },
  {
    text: "Скільки романтики?",
    options: [
      { label: "нуль, дайте джен", add: ["LA", "LR", "A", "Z"] },
      { label: "щоб напруга, але ніхто нікого не торкається", add: ["M"] },
      { label: "романтика, але через біль", add: ["I", "MN", "SN"] },
      { label: "без романтики, одразу до справи", add: ["K"] },
      { label: "щоб доля, соулмейти, назавжди", add: ["V", "MB"] },
    ],
  },
];

const $ = (id) => document.getElementById(id);
const screens = {
  start: $("screen-start"),
  question: $("screen-question"),
  result: $("screen-result"),
};

let answers = [];
let picked = null;
let isAdult = false;

// Маленький помічник: el("div", { class: "x" }, child1, "текст", …)
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (value === undefined || value === null || value === false) return;
    if (key === "class") node.className = value;
    else if (key === "onClick") node.addEventListener("click", value);
    else node.setAttribute(key, value === true ? "" : value);
  });
  node.append(...children.filter((c) => c !== null && c !== undefined && c !== false));
  return node;
}

// Картинку ставимо лише коли вона завантажилась — інакше лишається заглушка з підписом.
function cover({ src, label, adult, big }) {
  const node = el("div", { class: `cover${big ? " cover--big" : ""}`, "data-adult": adult }, label || "");
  if (src) {
    const img = new Image();
    img.onload = () => {
      node.style.backgroundImage = `url("${src}")`;
      node.classList.add("cover--has-img");
    };
    img.src = src;
  }
  return node;
}

function show(name) {
  Object.entries(screens).forEach(([key, node]) => { node.hidden = key !== name; });
  window.scrollTo(0, 0);
}

/* Старт */

function renderStart() {
  $("stat-works").textContent = Object.values(WORKS).filter((w) => !w.draft).length;
  $("stat-series").textContent = Object.keys(SERIES).length;
  $("start-covers").replaceChildren(
    ...["LR", "M2", "SN"].map((key) => cover({ src: coverSrc(key), label: WORKS[key].title }))
  );
}

/* Питання */

const pad = (n) => String(n).padStart(2, "0");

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
  Object.entries(WORKS).forEach(([key, w]) => {
    if (!w.draft && keeps.every((keep) => keep(w))) scores[key] = 0;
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
  const runnerKey = ranked.slice(1).find((key) => !w.series || WORKS[key].series !== w.series);

  renderWork(winnerKey, runnerKey);
  show("result");
}

// Картка тексту на екрані результату (її ж використовує tree.js).
function renderWork(key, runnerKey) {
  const w = WORKS[key];
  $("r-cover").replaceWith(Object.assign(cover({ src: coverSrc(key), label: "", adult: w.adult, big: true }), { id: "r-cover" }));
  $("r-title").textContent = w.title;
  $("r-meta").textContent = w.meta;
  $("r-blurb").textContent = w.blurb;
  $("r-link").href = w.link;

  const facts = [];
  if (w.rel) facts.push(el("dt", {}, "Стосунки"), el("dd", {}, w.rel));
  if (w.genre) facts.push(el("dt", {}, "Жанр"), el("dd", {}, w.genre));
  $("r-facts").replaceChildren(...facts);
  $("r-facts").hidden = facts.length === 0;

  $("r-tags").replaceChildren(...w.tags.map((t) => el("span", { class: "tag" }, t)));

  // «Ще про лікарів: …» — інші готові тексти з тим самим тропом (до трьох на троп).
  const others = (trope) => Object.entries(WORKS)
    .filter(([k, o]) => k !== key && !o.draft && (!o.adult || isAdult) && o.tropes.includes(trope))
    .slice(0, 3);
  $("r-tropes").replaceChildren(...w.tropes
    .map((trope) => [trope, others(trope)])
    .filter(([, list]) => list.length)
    .map(([trope, list]) => el("p", {}, `${TROPES[trope].more}: `,
      ...list.flatMap(([, o], n) => [n ? ", " : null, el("a", { href: o.link }, o.title)]),
    )));

  renderSeries(key, runnerKey);
}

function renderSeries(key, runnerKey) {
  const box = $("r-series");
  const ser = SERIES[WORKS[key].series];
  const runner = runnerKey && WORKS[runnerKey];
  const also = runner
    ? el("p", { class: "also" }, "а ще тобі може зайти: ", el("a", { href: runner.link }, runner.title))
    : null;

  if (!ser) {
    // Без серії показуємо тільки «а ще…», і то лише якщо є що показати.
    box.hidden = !also;
    box.replaceChildren(...(also ? [el("p", { class: "kicker" }, "що далі"), also] : []));
    if (also) also.style.borderTop = "0";
    return;
  }

  const soon = (ser.soon || []).filter((k) => !WORKS[k].adult || isAdult);
  const total = ser.parts.length + soon.length;
  const pos = ser.parts.indexOf(key) + 1;

  const parts = ser.parts.map((partKey, n) => {
    const p = WORKS[partKey];
    const current = partKey === key;
    const inner = [
      cover({ src: coverSrc(partKey), label: "", adult: p.adult }),
      el("span", { class: "part__num" }, `${String(n + 1).padStart(2, "0")}${current ? " · ти тут" : ""}`),
      el("span", { class: "part__title" }, p.title),
    ];
    return current
      ? el("div", { class: "part part--current" }, ...inner)
      : el("a", { class: "part", href: p.link }, ...inner);
  });

  soon.forEach((soonKey, n) => {
    const s = WORKS[soonKey];
    parts.push(el("div", { class: "part part--soon" },
      cover({ src: coverSrc(soonKey), label: "" }),
      el("span", { class: "part__num" }, `${String(ser.parts.length + n + 1).padStart(2, "0")} · скоро${s.adult ? " · 18+" : ""}`),
      el("span", { class: "part__title" }, s.title),
    ));
  });

  box.hidden = false;
  box.replaceChildren(
    el("p", { class: "kicker" }, `серія «${ser.title}» · ${pos}/${total}`),
    el("div", { class: "series-covers" }, ...parts),
    ...(also ? [also] : []),
  );
}

/* Події */

function startQuiz() {
  answers = [];
  show("question");
  renderQuestion();
}

// Події списку — лише на list.html; шапку з обкладинками малюємо, де вона є.
// Без екранів (напр. test.html) лише даємо дані й помічники.
if (screens.question) {
  $("start").addEventListener("click", startQuiz);
  $("next").addEventListener("click", next);
  $("back").addEventListener("click", back);
  $("restart").addEventListener("click", () => show("start"));
}
if ($("start-covers")) renderStart();
