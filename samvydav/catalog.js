// Каталог-телевізор: CHANNELS із data.js — канали, обраний текст — на екрані.
const ALL = CHANNELS.flat();
const channelOf = (w) => CHANNELS.find((c) => c.includes(w));
const number = (w) => CHANNELS.indexOf(channelOf(w)) + 1;
// Від кожного каналу — перший текст, що пройшов перевірку.
const pickFrom = (test) => CHANNELS.map((c) => c.find(test)).filter(Boolean);

// Фільтр: одна основна категорія (null — усі) і теги за настроєм, яких може бути кілька.
// Текст лишається, якщо він з категорії й має хоч один обраний тег.
let category = null;
const moods = new Set();
const inCategory = (w) => !category || w.tropes.includes(category);
const matches = (w) => inCategory(w) && (moods.size === 0 || w.tropes.some((t) => moods.has(t)));

// Обраний текст — в адресі: ?text=<ключ із WORKS>. Нема або невідомий — перший.
const fromUrl = () => {
  const key = (new URLSearchParams(location.search).get("text") || "").toUpperCase();
  return ALL.find((w) => w.key === key);
};

function saveToUrl() {
  const url = new URL(location.href);
  url.searchParams.set("text", now.key);
  // replace, а не push: щоб «назад» не гортало всі канали.
  history.replaceState(null, "", url);
}

let now = fromUrl() || ALL[0];

/* Субтитри */

const SUB_LENGTH = 46; // найбільше символів в одному титрі
let subTimer = null;

// subs → титри: новий рядок (\n) — новий титр, довгий ділимо на приблизно рівні шматки. Порожньо — титрів нема.
function subtitles(w) {
  return (w.subs || "").split("\n").map((part) => part.trim()).filter(Boolean).flatMap((part) => {
    const size = part.length / Math.ceil(part.length / SUB_LENGTH);
    const lines = [""];
    part.split(" ").forEach((word) => {
      const line = lines[lines.length - 1];
      // Тире не починає титр.
      if (line && word !== "—" && line.length + word.length / 2 > size) lines.push(word);
      else lines[lines.length - 1] = line ? `${line} ${word}` : word;
    });
    return lines;
  });
}

// Титри йдуть по колу; довші висять довше. Хто вимкнув анімації, бачить лише перший.
function playSubtitles(node, w) {
  clearTimeout(subTimer);
  const lines = w.soon ? [] : subtitles(w);
  if (!lines.length) return;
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

function siteLink(url) {
  const { name, logo } = site(url);
  return el("a", { href: url }, logo && el("img", { src: `logos/${logo}`, alt: "" }), name);
}

function renderShow() {
  const w = now;
  // Титри змінюються самі, тому від читалок екрана їх ховаємо.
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
          ? w.links.map(siteLink)
          : [el("span", {}, "посилання ще немає")]),
      ),
      renderSiblings(w),
    ),
  );
  playSubtitles(sub, w);
}

// Решта текстів серії — під посиланнями.
function renderSiblings(w) {
  const rest = channelOf(w).filter((other) => other !== w);
  return rest.length > 0 && el("div", { class: "siblings" },
    el("p", { class: "meta" }, "Ще із серії"),
    ...rest.map((other) => el("button", { class: "sibling", onClick: () => pickSibling(other) },
      el("img", { src: other.img, alt: "" }), el("span", {}, other.title))),
  );
}

function pickSibling(w) {
  choose(w);
  document.querySelector(".sibling").focus({ preventScroll: true });
}

function choose(w) {
  now = w;
  saveToUrl();
  renderShow();
  renderChannels();
}

// Кнопки − і + ходять лише по каналах, що пройшли фільтр.
function step(dir) {
  const list = pickFrom(matches);
  const at = list.findIndex((w) => number(w) === number(now));
  choose(list[(at + dir + list.length) % list.length]);
  $(dir < 0 ? "prev" : "next-ch").focus({ preventScroll: true });
  revealChannel();
}

// У дві колонки список гортається окремо — показуємо в ньому обраний кадр.
function revealChannel() {
  if (matchMedia("(min-width: 1100px)").matches) {
    document.querySelector('.ch[aria-pressed="true"]').scrollIntoView({ block: "nearest" });
  }
}

/* Канали */

function pickChannel(w) {
  choose(w);
  document.querySelector('.ch[aria-pressed="true"]').focus({ preventScroll: true });
  // На телефоні екран може бути вище — повертаємось до нього.
  if ($("show").getBoundingClientRect().bottom < 120) $("show").scrollIntoView({ block: "start" });
}

function renderChannels() {
  $("channels").replaceChildren(...pickFrom(matches).map((w) =>
    el("button", { class: "ch", "aria-pressed": String(number(w) === number(now)), onClick: () => pickChannel(w) },
      el("img", { src: w.img, alt: "" }), el("b", {}, number(w)), el("span", {}, w.title),
    )));
}

/* Теги */

const tagKeys = (main) => Object.keys(TROPES).filter((key) => TROPES[key].tag && !!TROPES[key].main === main);
// Скільки каналів мають тег (у межах категорії, якщо inside).
const count = (key, inside) => pickFrom((w) => w.tropes.includes(key) && (!inside || inCategory(w))).length;

function chip(id, label, amount, on, onClick) {
  return el("button", { class: "chip", id: `tag-${id}`, "aria-pressed": String(on), onClick },
    label, el("small", {}, amount));
}

// Настрої показуємо лише ті, що є в обраній категорії.
function renderChips() {
  $("categories").replaceChildren(
    chip("all", "усі", CHANNELS.length, !category, () => setCategory(null)),
    chip("highlights", "вибране", count("highlights"), category === "highlights", () => setCategory("highlights")),
    ...tagKeys(true).map((key) => chip(key, TROPES[key].tag, count(key), category === key, () => setCategory(key))),
  );
  $("moods").replaceChildren(
    ...tagKeys(false).filter((key) => count(key, true))
      .map((key) => chip(key, TROPES[key].tag, count(key, true), moods.has(key), () => toggleMood(key))),
  );
}

function setCategory(key) {
  category = key;
  // Настрої, яких у новій категорії нема, знімаємо.
  moods.forEach((mood) => { if (!count(mood, true)) moods.delete(mood); });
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
  choose(matches(now) ? now : pickFrom(matches)[0]);
}

renderChips();
renderShow();
renderChannels();
if (fromUrl()) revealChannel();
