// Каталог-телевізор: GROUPS із data.js — канали, обраний текст — на екрані.
const ALL = GROUPS.flatMap((g) => g.items);
const number = (w) => ALL.indexOf(w) + 1;

// Фільтр: одна основна категорія (null — усі) і теги за настроєм, яких може бути кілька.
// Текст лишається, якщо він з категорії й має хоч один обраний тег.
let category = null;
const moods = new Set();
const inCategory = (w) => !category || w.tropes.includes(category);
const matches = (w) => inCategory(w) && (moods.size === 0 || w.tropes.some((t) => moods.has(t)));

let now = ALL[0];

/* Субтитри */

const SUB_LENGTH = 34; // найбільше символів в одному титрі
let subTimer = null;

// Текст → титри: кожен рядок і кожне речення з нового титру, довге ділимо на приблизно рівні шматки.
function subtitles(text) {
  return text.split(/\s*\n\s*|(?<=[.!?…])\s+/).filter(Boolean).flatMap((sentence) => {
    const size = sentence.length / Math.ceil(sentence.length / SUB_LENGTH);
    const lines = [""];
    sentence.split(" ").forEach((word) => {
      const line = lines[lines.length - 1];
      // Тире не починає титр.
      if (line && word !== "—" && line.length + word.length / 2 > size) lines.push(word);
      else lines[lines.length - 1] = line ? `${line} ${word}` : word;
    });
    return lines;
  });
}

// Титри йдуть по колу; довші висять довше. Хто вимкнув анімації, бачить лише перший.
function playSubtitles(node, text) {
  clearTimeout(subTimer);
  if (!text) return;
  const lines = subtitles(text);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const play = (i) => {
    node.textContent = lines[i];
    if (lines.length > 1 && !still) {
      subTimer = setTimeout(play, 1200 + lines[i].length * 60, (i + 1) % lines.length);
    }
  };
  play(0);
}

/* Екран */

function renderShow() {
  const w = now;
  // Повний опис є поруч, тому від читалок екрана титри ховаємо.
  const sub = el("span", { class: "sub", "aria-hidden": "true" });
  $("show").replaceChildren(
    el("div", { class: "tv" },
      el("div", { class: "screen" }, el("img", { src: w.img, alt: "" }), el("b", {}, number(w)), el("p", { class: "subs" }, sub)),
      el("div", { class: "knobs" },
        el("button", { id: "prev", "aria-label": "Попередній канал", onClick: () => step(-1) }, "−"),
        el("button", { id: "next-ch", "aria-label": "Наступний канал", onClick: () => step(1) }, "+"),
      ),
    ),
    el("div", { class: "about", "aria-live": "polite" },
      el("h2", {}, w.title, w.adult && el("small", {}, " 18+")),
      el("p", { class: "meta" }, w.soon ? "скоро" : w.meta),
      !w.soon && w.genre && el("p", { class: "meta" }, w.genre),
      !w.soon && w.blurb && el("p", { class: "blurb" }, w.blurb),
      !w.soon && el("div", { class: "links" },
        ...(w.links.length
          ? w.links.map((url) => el("a", { href: url }, siteName(url)))
          : [el("span", {}, "посилання ще немає")]),
      ),
    ),
  );
  playSubtitles(sub, w.soon ? "" : w.subs || w.blurb);
}

function choose(w) {
  now = w;
  renderShow();
  renderChannels();
}

// Кнопки − і + ходять лише по каналах, що пройшли фільтр.
function step(dir) {
  const list = ALL.filter(matches);
  choose(list[(list.indexOf(now) + dir + list.length) % list.length]);
  $(dir < 0 ? "prev" : "next-ch").focus();
}

/* Канали */

function pickChannel(w) {
  choose(w);
  document.querySelector('.ch[aria-pressed="true"]').focus({ preventScroll: true });
  // На телефоні екран може бути вище — повертаємось до нього.
  if ($("show").getBoundingClientRect().bottom < 120) $("show").scrollIntoView({ block: "start" });
}

function renderChannels() {
  $("channels").replaceChildren(...GROUPS
    .map((g) => ({ ...g, items: g.items.filter(matches) }))
    .filter((g) => g.items.length)
    .map((g) => el("section", {},
      el("h2", {}, g.title),
      ...g.items.map((w) => el("button", { class: "ch", "aria-pressed": String(w === now), onClick: () => pickChannel(w) },
        el("b", {}, number(w)), el("span", {}, w.title),
      )),
    )));
}

/* Теги */

const tagKeys = (main) => Object.keys(TROPES).filter((key) => TROPES[key].tag && !!TROPES[key].main === main);
const countIn = (list, key) => list.filter((w) => w.tropes.includes(key)).length;

function chip(id, label, count, on, onClick) {
  return el("button", { class: "chip", id: `tag-${id}`, "aria-pressed": String(on), onClick },
    label, el("small", {}, count));
}

// Настрої показуємо лише ті, що є в обраній категорії.
function renderChips() {
  const list = ALL.filter(inCategory);
  $("categories").replaceChildren(
    chip("all", "усі", ALL.length, !category, () => setCategory(null)),
    ...tagKeys(true).map((key) => chip(key, TROPES[key].tag, countIn(ALL, key), category === key, () => setCategory(key))),
  );
  $("moods").replaceChildren(
    ...tagKeys(false).filter((key) => countIn(list, key))
      .map((key) => chip(key, TROPES[key].tag, countIn(list, key), moods.has(key), () => toggleMood(key))),
  );
}

function setCategory(key) {
  category = key;
  // Настрої, яких у новій категорії нема, знімаємо.
  moods.forEach((mood) => { if (!countIn(ALL.filter(inCategory), mood)) moods.delete(mood); });
  applyFilter(key || "all");
}

function toggleMood(key) {
  if (!moods.delete(key)) moods.add(key);
  applyFilter(key);
}

function applyFilter(focusId) {
  renderChips();
  $(`tag-${focusId}`).focus();
  // Поточний текст не пройшов фільтр — вмикаємо перший, що пройшов.
  choose(matches(now) ? now : ALL.find(matches));
}

renderChips();
choose(now);
