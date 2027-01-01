// Спільне для сторінок самвидаву: помічники, шапка опитувальника й картка результату. Дані — з works.js.

const $ = (id) => document.getElementById(id);
// Чи є людині 18 — виставляють опитувальники, читає картка результату.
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

const pad = (n) => String(n).padStart(2, "0");

/* Старт */

function renderStart() {
  $("stat-works").textContent = READY.length;
  $("stat-series").textContent = Object.keys(SERIES).length;
  $("start-covers").replaceChildren(
    ...["LR", "M2", "SN"].map((key) => cover({ src: coverSrc(key), label: WORKS[key].title }))
  );
}

/* Результат */

const workLink = (key) => el("a", { href: WORKS[key].link }, WORKS[key].title);

// Картка тексту на екрані результату.
function renderWork(key, runnerKey) {
  const w = WORKS[key];
  $("r-cover").replaceWith(Object.assign(cover({ src: coverSrc(key), label: "", adult: w.adult, big: true }), { id: "r-cover" }));
  $("r-title").textContent = w.title;
  $("r-meta").textContent = w.meta;
  $("r-blurb").textContent = w.blurb;
  // Без посилання кнопка вела б на цю ж сторінку.
  $("r-link").href = w.link;
  $("r-link").hidden = !w.link;

  const facts = [];
  if (w.rel) facts.push(el("dt", {}, "Стосунки"), el("dd", {}, w.rel));
  if (w.genre) facts.push(el("dt", {}, "Жанр"), el("dd", {}, w.genre));
  $("r-facts").replaceChildren(...facts);
  $("r-facts").hidden = facts.length === 0;

  $("r-tags").replaceChildren(...w.tags.map((t) => el("span", { class: "tag" }, t)));

  // «Ще про лікарів: …» — інші готові тексти з тим самим тропом (до трьох на троп).
  const others = (trope) => READY
    .filter((k) => k !== key && WORKS[k].link && (!WORKS[k].adult || isAdult) && WORKS[k].tropes.includes(trope))
    .slice(0, 3);
  $("r-tropes").replaceChildren(...w.tropes
    .map((trope) => [trope, others(trope)])
    .filter(([, list]) => list.length)
    .map(([trope, list]) => el("p", {}, `${TROPES[trope].more}: `,
      ...list.flatMap((k, n) => [n ? ", " : null, workLink(k)]),
    )));

  renderSeries(key, runnerKey);
}

function renderSeries(key, runnerKey) {
  const box = $("r-series");
  const ser = SERIES[WORKS[key].series];
  const also = runnerKey
    ? el("p", { class: "also" }, "а ще тобі може зайти: ", workLink(runnerKey))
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
      el("span", { class: "part__num" }, `${pad(n + 1)}${current ? " · ти тут" : ""}`),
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
      el("span", { class: "part__num" }, `${pad(ser.parts.length + n + 1)} · скоро${s.adult ? " · 18+" : ""}`),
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
