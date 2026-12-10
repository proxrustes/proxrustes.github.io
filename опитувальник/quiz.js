// Картинки. Обкладинка — images/covers/<ключ>.png, напр. SN.png.
// Аватарка — images/avatars/<файл>.png за ім'ям героя (див. AVATARS), однакова в усіх світах.
// Нема файлу — замість обкладинки заглушка, замість аватарки перша літера імені.
const COVERS_DIR = "images/covers/";
const AVATARS_DIR = "images/avatars/";

// Аватарки: ім'я героя → файл без .png.
const AVATARS = {
  "Женя": "Zh",
  "Марина": "Ma",
  "Григорій": "Gr",
};

const coverSrc = (key) => `${COVERS_DIR}${key}.png`;
const avatarSrc = (name) => (AVATARS[name] ? `${AVATARS_DIR}${AVATARS[name]}.png` : "");

// Герої. Кожен світ — одна версія Жені і Гриші.
const WORLDS = {
  letters: {
    title: "40 листів",
    place: "Київ · 1932–1945",
    diff: "Різниця: 4 роки · разом з 1932",
    first: "LA",
    heroes: [
      { name: "Марина", age: "1914 р. н.", note: "Колись була Женею. Донька Коротичів, яка сама пішла з дому з валізою." },
      { name: "Григорій", age: "1910 р. н.", note: "Студент-медик, потім військовий хірург. Клеїть кораблики, щоб не думати." },
    ],
  },
  selo: {
    title: "село, нелюди",
    place: "село → Оболонь · 2000-ні",
    diff: "Різниця: одна війна і одна смерть",
    first: "SN",
    heroes: [
      { name: "Женя", age: "", note: "Двохтисячні, «прикинь», «капець». Знайшла його могилу випадково." },
      { name: "Григорій", age: "", note: "Капітан медслужби. Мертвий з сорокових. «Голубонько», «їй-богу».", dead: true },
    ],
  },
  car: {
    title: "Для машини 2009",
    place: "Берлін → Мюнхен · 2023",
    diff: "Різниця: 15 років · разом у машині 8 годин",
    first: "M",
    heroes: [
      { name: "Женя", age: "21", note: "З Оболоні, ембедед-розробниця в Берліні. Клубна гвинтівка, тонкі цигарки, мама на відео о восьмій." },
      { name: "Григорій", age: "36", note: "Анестезіолог із Харкова. Дружина Марина, донька Аня, сірий «Пассат»." },
    ],
  },
};

// Що в них однакове в усіх світах.
const CONSTANTS = [
  { when: "завжди", text: "Він лікар. Хірург, судмедексперт або анестезіолог." },
  { when: "завжди", text: "Він старший. Іноді на чотири роки, іноді на п'ятнадцять, іноді на війну." },
  { when: "завжди", text: "Вона киянка. І каже «шо»." },
  { when: "часто", text: "Десь поруч є донька Аня." },
];

// Серії. parts — тексти серії по порядку; soon — чернетки (ключі з WORKS, 18+ показуємо лише дорослим).
const SERIES = {
  letters: { title: "40 листів", parts: ["LA", "LR"] },
  selo: { title: "село, нелюди", parts: ["SN", "SR"], soon: ["SN2"] },
  car: { title: "Для машини 2009", parts: ["M"], soon: ["M2"] },
};

// Тексти. link — посилання, series — ключ із SERIES, world — ключ із WORLDS.
// draft — чернетка: у результат не потрапляє, в серії показується як «скоро». fandom — для фанфіків.
const WORKS = {
  LR: {
    title: "40 листів — різдво",
    meta: "в роботі · 3 розд · 1.5К сл",
    rel: "Ж/Ч, Джен", genre: "Історичний, Повсякденність",
    blurb: "Десь є й інший засніжений Київ, і там у кімнаті тихо. Там Григорій клеїть кораблики, щоб не думати.",
    tags: ["Ангст", "Зима", "Друга світова війна"],
    series: "letters", world: "letters", link: "#",
  },
  LA: {
    title: "40 листів (від А до Я)",
    meta: "завершено · 22 розд · 2.1К сл",
    rel: "Джен", genre: "Історичний, Ангст",
    blurb: "до якого дому я б не прийшов — я зайду в нього лише задля блага хворого",
    tags: ["1940-і", "Історичний сетинг", "Медицина"],
    series: "letters", world: "letters", link: "#",
  },
  M: {
    title: "«Для машини 2009»",
    meta: "завершено · 4 розд · 12.9К сл",
    rel: "Ж/Ч", genre: "Романтика, Повсякденність",
    blurb: "Женя дивилась тікток, де дівчата розбирали, як розпізнати, що мужик тебе клеїть. По всіх пунктах виходило, що Гриша її клеїть.",
    tags: ["UST", "Різниця в віці"],
    series: "car", world: "car", link: "https://novelklo.com/book/1972",
  },
  SN: {
    title: "село, нелюди",
    meta: "в роботі · 9 розд · 17.2К сл",
    rel: "Ж/Ч", genre: "Містика",
    blurb: "Григорій сидів на верхньому майданчику сходів, звісивши одну ногу між прутами поруччя. Далеко ходити він не любив: за старою залізницею стежки плуталися, а люди носили власні обличчя в руках.",
    tags: ["2000-ті"],
    series: "selo", world: "selo", link: "#",
  },
  SR: {
    title: "село, нелюди — різдво",
    meta: "завершено · 1 розд · 653 сл",
    rel: "Ж/Ч", genre: "Флаф, Містика",
    blurb: "Темніє о четвертій. О четвертій, щодня, Женя вмикає світло й бачить у шибці Григорієве справжнє відбиття, з порожніми очницями, і так буде до березня.",
    tags: ["2000-ті"],
    series: "selo", world: "selo", link: "#",
  },
  SN2: {
    title: "село, нелюди — 2",
    meta: "чернетка · 0 розд · 0 сл",
    rel: "Ж/Ч", genre: "Містика, Детектив",
    blurb: "— Завтра я тебе до Мухіна поведу. Оформлювать він тебе не буде, але ключі від моргу дасть.",
    tags: [],
    series: "selo", world: "selo", adult: true, draft: true, link: "#",
  },
  M2: {
    title: "«Для машини 2009» —",
    meta: "чернетка · 0 розд · 0 сл",
    rel: "Ж/Ч", genre: "Еротика, Омегаверс",
    blurb: "Женя забула омежі супресори. По дорозі з Мюнхена у неї починається тічка.",
    tags: ["Перший раз", "Альфа/Омега"],
    series: "car", world: "car", adult: true, draft: true, link: "#",
  },
  YU: {
    title: "Юрчику, не морозь сі",
    meta: "завершено · 5 розд · 6.9К сл",
    rel: "Ж/Ч", genre: "Комедія, Повсякденність",
    blurb: "Чи був Юра козлом?",
    tags: ["2000-ті"],
    link: "#",
  },
  MN: {
    title: "У нас в Мінську…",
    meta: "завершено · 1 розд · 3.1К сл",
    rel: "Ж/Ч", genre: "Повсякденність, Психологічний",
    blurb: "Оксана лежала на ліжку і дивилась в екран телевізора, нічого не бачачи, і думала зовсім беззв'язно: у нього сивина, раніше не було.",
    tags: ["2000-ті", "Поліцейський"],
    adult: true, link: "#",
  },
  K: {
    title: "#кінктобер-2026",
    meta: "в роботі · 6 розд · 3.4К сл",
    rel: "Ж/Ч", genre: "Еротика",
    blurb: "Без романтики. Більше порно, ніж сюжету. Ти сама обрала.",
    tags: ["Альфа/Омега", "Без романтики"],
    adult: true, link: "#",
  },
  MB: {
    title: "Mi bezonas vin",
    meta: "завершено · 3 розд · 1.9К сл",
    rel: "", genre: "Антиутопія, Наукова фантастика",
    blurb: "Хай завжди буде сонце, хай завжди буде небо, хай завжди поруч буде нестерпний Ензо, хай завжди буде зелено-блакитна планета, навіть якщо на ній більше не буде нас.",
    tags: ["Внутрішній монолог"],
    link: "#",
  },
  V: {
    title: "Венера виконує бажання через задній шлюз",
    meta: "завершено · 1 розд · 2К сл",
    rel: "Ж/Ч", genre: "Наукова фантастика, Повсякденність",
    blurb: "Мітка — оптимальне потомство, здоров'я колонії, довгострокова гарантія виживання популяції.",
    tags: ["Soulmate"],
    link: "#",
  },
  Z: {
    title: "Зевесова сила",
    meta: "завершено · драббл · 182 сл",
    rel: "Ж/Ч", genre: "Історичний",
    blurb: "Богдан Хмельницький довіряє тільки своїй жінці.",
    tags: ["Драббл"],
    link: "#",
  },
  G: {
    title: "Grim, old place",
    meta: "фанфік · Harry Potter · 8 розд · 3.2К сл",
    rel: "Сіріус Блек +5 · Мульті", genre: "Ангст",
    blurb: "Холодний океан тихо розбивається о скелі і дзвенять, ударяючись о камінь, кайдани. Сиріус вдячний Азкабану.",
    tags: ["Збірка"],
    fandom: "Harry Potter", link: "#",
  },
  I: {
    title: "Introspection",
    meta: "фанфік · Harry Potter · англійською · 3.3К сл",
    rel: "Сіріус Блек/Німфадора Тонкс · Ж/Ч", genre: "Ангст",
    blurb: "Tonks can't remember the last time she has seen him truly happy.",
    tags: ["Шлюб за домовленістю"],
    adult: true, fandom: "Harry Potter", link: "#",
  },
  A: {
    title: "Acedia",
    meta: "фанфік · Harry Potter · 2.9К сл",
    rel: "Герміона Ґрейнджер +3 · Ж/Ч", genre: "Ангст",
    blurb: "Знову б'ється скло і зростається під неслухняною паличкою. Зневіра пронизує будинок, вплітається в кожну шторку.",
    tags: [],
    fandom: "Harry Potter", link: "#",
  },
};

// Порядок при нічиїй: хто вище, той виграє.
const PRIORITY = ["LR", "M", "SN", "LA", "SR", "YU", "MB", "V", "G", "A", "MN", "I", "K", "Z"];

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
      { label: "поки закипить чайник", add: ["Z", "SR"] },
      { label: "на одну каву", add: ["LR", "MB", "V", "A", "I", "MN"] },
      { label: "цілий вечір", add: ["M", "YU", "G", "LA"] },
      { label: "мені треба серіал, щоб на тиждень", add: ["SN"] },
    ],
  },
  {
    text: "Яке десятиліття пахне тобі домом?",
    options: [
      { label: "сорокові: махорка, бинти, світломаскування", add: ["LA", "LR"] },
      { label: "двохтисячні: «Нокіа», пуховик, маршрутка", add: ["SN", "SR", "YU", "MN"] },
      { label: "2023: автобан, «Лідл», магнітола на диски", add: ["M"] },
      { label: "майбутнє, якого краще б не було", add: ["MB", "V"] },
      { label: "XVII століття або Гоґвартс", add: ["Z", "G", "I", "A"] },
    ],
  },
  {
    text: "Що хочеш відчути?",
    options: [
      { label: "поплакати", add: ["LA", "LR", "G", "I"] },
      { label: "поіржати", add: ["YU", "SR"] },
      { label: "щоб мурашки по спині", add: ["SN", "MB"] },
      { label: "почервоніти", add: ["M", "K", "MN"] },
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
      { label: "старший, втомлений, якому довіряєш", add: ["M", "LA", "LR"] },
      { label: "козел, але смішний", add: ["YU"] },
      { label: "мент із сивиною, якої раніше не було", add: ["MN"] },
      { label: "той, хто дивиться з темряви", add: ["SN"] },
      { label: "нестерпний, але один на всю планету", add: ["MB", "V"] },
      { label: "Сіріус Блек", add: ["G", "I"] },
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
  {
    text: "Де б ти хотіла застрягти на ніч?",
    options: [
      { label: "у шпиталі, в сорок третьому", add: ["LA"] },
      { label: "на Подолі в комендантську годину", add: ["LR"] },
      { label: "в «Пассаті» на автобані під зливою", add: ["M"] },
      { label: "у селі, де люди носять обличчя в руках", add: ["SN"] },
      { label: "на космічній станції", add: ["V", "MB"] },
      { label: "на площі Гриммо", add: ["G", "A"] },
      { label: "у мінській ментівці", add: ["MN"] },
    ],
  },
  {
    text: "Який у тебе зимовий настрій?",
    options: [
      { label: "Різдво, але щоб боляче", add: ["LR"] },
      { label: "Різдво, але тепло і трохи моторошно", add: ["SR"] },
      { label: "не нагадуй мені про зиму", add: ["M", "K"] },
      { label: "я в Азкабані, в мене завжди зима", add: ["G"] },
    ],
  },
];

const $ = (id) => document.getElementById(id);
const screens = {
  start: $("screen-start"),
  question: $("screen-question"),
  result: $("screen-result"),
  characters: $("screen-characters"),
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

// Як і з обкладинкою: поки файл не завантажився — перша літера імені.
function avatar(hero, small) {
  const src = avatarSrc(hero.name);
  const node = el("div", { class: `avatar${small ? " avatar--sm" : ""}${hero.dead ? " avatar--dead" : ""}` }, hero.name[0]);
  if (!src) return node;
  const img = new Image();
  img.onload = () => {
    node.style.backgroundImage = `url("${src}")`;
    node.textContent = "";
  };
  img.src = src;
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
    ...["LR", "M2", "SN2"].map((key) => cover({ src: coverSrc(key), label: WORKS[key].title }))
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

  $("r-cover").replaceWith(Object.assign(cover({ src: coverSrc(winnerKey), label: "", adult: w.adult, big: true }), { id: "r-cover" }));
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

  renderHeroes(w);
  renderSeries(winnerKey, runnerKey);
  show("result");
}

function renderHeroes(work) {
  const box = $("r-heroes");
  const world = WORLDS[work.world];
  box.hidden = !world;
  if (!world) { box.replaceChildren(); return; }

  box.replaceChildren(
    el("p", { class: "kicker" }, "герої"),
    ...world.heroes.map((h) => el("div", { class: "hero" },
      avatar(h),
      el("div", {},
        el("b", {}, h.age ? `${h.name}, ${h.age}` : h.name),
        el("br"),
        el("span", {}, h.note),
      ),
    )),
    el("button", { class: "link", onClick: () => openCharacters() }, "усі версії Жені і Гриші →"),
  );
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
    el("p", { class: "kicker" }, `серія «${ser.title}» · ${pos} з ${total}`),
    el("div", { class: `series-covers${total === 2 ? " series-covers--2" : ""}` }, ...parts),
    also,
  );
}

/* Герої */

function openCharacters() {
  $("c-constants").replaceChildren(...CONSTANTS.map((c) =>
    el("div", { class: "constant" }, el("span", { class: "mono" }, c.when), el("span", {}, c.text))
  ));

  $("c-worlds").replaceChildren(...Object.entries(WORLDS).map(([worldKey, world]) =>
    el("div", { class: "card world" },
      el("p", { class: "mono" }, world.place),
      el("h2", {}, world.title),
      el("div", { class: "world__pair" },
        ...world.heroes.map((h) => el("div", { class: "hero" },
          avatar(h, true),
          el("div", {},
            el("b", {}, h.age ? `${h.name}, ${h.age}` : h.name),
            el("br"),
            el("span", {}, h.note),
          ),
        )),
      ),
      el("p", { class: "world__diff" }, world.diff),
      el("a", { class: "link", href: WORKS[world.first].link }, "читати →"),
    )
  ));

  show("characters");
}

/* Події */

function startQuiz() {
  answers = [];
  show("question");
  renderQuestion();
}

// Без екранів (напр. test.html) лише даємо дані й помічники.
if (screens.start) {
  $("start").addEventListener("click", startQuiz);
  $("c-start").addEventListener("click", startQuiz);
  $("next").addEventListener("click", next);
  $("back").addEventListener("click", back);
  $("restart").addEventListener("click", () => show("start"));

  document.querySelectorAll("[data-go]").forEach((node) => {
    node.addEventListener("click", () => {
      if (node.dataset.go === "characters") openCharacters();
      else show(node.dataset.go);
    });
  });

  renderStart();
}
