// Опитувальник-дерево. Дані текстів, cover(), el(), renderWork() — з quiz.js.
// Вузол: { text, options: [...] }. Варіант веде або в інший вузол (next), або одразу до тексту (work).
// adult: true — варіант бачать лише ті, кому є 18. setAdult — відповідь на питання про вік.
// keep — категорична відповідь: далі лишаються тільки тексти, для яких keep(w) повертає true.
const TREE = {
  time: {
    text: "Скільки в тебе часу?",
    options: [
      { label: "поки закипить чайник", keep: (w) => words(w) < 1000, next: "age" },
      { label: "на одну каву", keep: (w) => words(w) <= 5000, next: "age" },
      { label: "цілий вечір або більше", next: "age" },
    ],
  },
  age: {
    text: "Тобі вже є 18?",
    options: [
      { label: "так", setAdult: true, next: "fandom" },
      { label: "ні", setAdult: false, next: "fandom" },
    ],
  },
  fandom: {
    text: "Фанфіки чи оригінальне?",
    options: [
      { label: "оригінальне", next: "era" },
      { label: "фанфіки", next: "hp" },
    ],
  },
  hp: {
    text: "Гаррі Поттер. Кого береш?",
    options: [
      { label: "Сіріуса", next: "sirius" },
      { label: "Герміону", work: "A" },
    ],
  },
  sirius: {
    text: "Сіріус сам чи з кимось?",
    options: [
      { label: "сам, і йому погано", work: "G" },
      { label: "з Тонкс, і їм обом погано", work: "I", adult: true },
    ],
  },
  era: {
    text: "Яке десятиліття пахне тобі домом?",
    options: [
      { label: "XVII століття", work: "Z" },
      { label: "сорокові", next: "forties" },
      { label: "нульові", next: "noughties" },
      { label: "двадцяті", next: "car" },
      { label: "майбутнє, якого краще б не було", next: "future" },
    ],
  },
  forties: {
    text: "Що хочеш відчути?",
    options: [
      { label: "поплакати як слід", work: "LA" },
      { label: "щось тепле, але з болем", work: "LR" },
    ],
  },
  noughties: {
    text: "Що хочеш відчути?",
    options: [
      { label: "щоб мурашки по спині", work: "SN" },
      { label: "детектив і ключі від моргу", work: "SN2" },
      { label: "щось різдвяне", work: "SR" },
      { label: "поіржати", work: "YU" },
      { label: "почервоніти", work: "MN", adult: true },
    ],
  },
  car: {
    text: "Скільки романтики?",
    options: [
      { label: "щоб напруга, але ніхто нікого не торкається", work: "M" },
      { label: "без романтики, одразу до справи", work: "K", adult: true },
      { label: "вірші про еміграцію, трохи хтиві", work: "SO", adult: true },
    ],
  },
  future: {
    text: "Як закінчиться світ?",
    options: [
      { label: "тихо, і ми разом", work: "MB" },
      { label: "за протоколом колонії", work: "V" },
    ],
  },
};

const TREE_ROOT = "time";

// Кількість слів з підпису тексту: «17.2К сл» → 17200.
function words(w) {
  const m = w.meta.match(/([\d.]+)(К?) сл/);
  return m ? parseFloat(m[1]) * (m[2] ? 1000 : 1) : 0;
}

// Шлях: [{ node, option, auto }] — де були і що обрали. auto — пройдено само (лишався один варіант).
let treePath = [];
let treeKeep = null;

// Пул з тегів: тексти, в яких є хоч один обраний тег. Нічого не обрано — шукаємо серед усіх.
const treeTags = new Set();
const inPool = (key) => treeTags.size === 0 || WORKS[key].tropes.some((t) => treeTags.has(t));

// Вік і фільтр часу — з відповідей на шляху.
function refreshFilters() {
  isAdult = treePath.some((step) => step.option.setAdult);
  const timed = treePath.find((step) => step.option.keep);
  treeKeep = timed ? timed.option.keep : null;
}

// Варіант лишається, якщо за ним є хоч один текст з пулу, що проходить вік і фільтр часу.
// Дивимось так, ніби цю відповідь уже дано: adult — вік, keep — фільтр часу на цьому шляху.
function reachable(opt, adult = isAdult, keep = treeKeep) {
  if ("setAdult" in opt) adult = opt.setAdult;
  if (opt.keep) keep = opt.keep;
  if (opt.adult && !adult) return false;
  if (opt.work) return inPool(opt.work) && (!keep || keep(WORKS[opt.work]));
  return TREE[opt.next].options.some((o) => reachable(o, adult, keep));
}

// Питання про вік не обрізаємо і не проходимо само: відповідає завжди людина.
// Якщо для неї нічого нема — дерево покаже «під ці теги тут нічого нема».
const visibleOptions = (node) => TREE[node].options.some((o) => "setAdult" in o)
  ? TREE[node].options
  : TREE[node].options.filter((o) => reachable(o));

// Питання з одним варіантом не питаємо — проходимо самі.
function autoAdvance() {
  while (true) {
    const last = treePath[treePath.length - 1];
    if (last && last.option.work) return;
    const node = treeNode();
    const opts = visibleOptions(node);
    if (opts.length !== 1) return;
    treePath.push({ node, option: opts[0], auto: true });
    refreshFilters();
  }
}

function treeNode() {
  const last = treePath[treePath.length - 1];
  return last ? last.option.next : TREE_ROOT;
}

/* Дерево */

// Малюємо пройдені рівні й поточний. Кожен рівень — вузол-питання і гілки-варіанти під ним.
// По вже обраній гілці можна клікнути ще раз і звернути в інший бік з того місця.
// scroll: false — тільки намалювати (при завантаженні сторінки).
function renderWalk(scroll = true) {
  let num = 0;
  const levels = treePath.flatMap((step, depth) => step.auto ? [] : [treeLevel(step.node, depth, step.option, ++num)]);
  const last = treePath[treePath.length - 1];
  const workKey = last && last.option.work;

  if (!workKey && visibleOptions(treeNode()).length) levels.push(treeLevel(treeNode(), treePath.length, null, ++num));
  else if (!workKey) levels.push(el("div", { class: "level" },
    el("div", { class: "node node--empty", "data-node": "" }, "Під ці теги тут нічого нема"),
    el("button", { class: "link", onClick: scrollToTags }, "обрати інші теги ↑"),
  ));
  else levels.push(el("div", { class: "level" },
    el("div", { class: "leaf", "data-node": "" },
      cover({ src: coverSrc(workKey), label: "", adult: WORKS[workKey].adult }),
      el("span", {}, WORKS[workKey].title),
    ),
  ));

  $("t-tree").replaceChildren(...levels);
  $("t-result").hidden = !workKey;
  if (workKey) renderWork(workKey);
  requestAnimationFrame(drawLinks);

  if (scroll) $("t-tree").lastElementChild.scrollIntoView({ behavior: "smooth", block: "center" });
}

// depth — місце в treePath (куди повертатись при кліку), num — номер на екрані.
function treeLevel(node, depth, chosen, num) {
  return el("div", { class: "level" },
    el("div", { class: "node", "data-node": "" },
      el("span", { class: "node__num" }, pad(num)),
      TREE[node].text,
    ),
    el("div", { class: "branches" },
      ...visibleOptions(node).map((opt) => el("button", {
        class: `branch${opt === chosen ? " branch--on" : ""}${chosen && opt !== chosen ? " branch--off" : ""}`,
        "data-branch": "",
        onClick: () => treeChoose(depth, node, opt),
      }, opt.label, el("span", { class: "branch__mark" }, opt.work ? " ●" : ""))),
    ),
  );
}

// Лінії: від вузла до кожної гілки, від обраної гілки до наступного вузла.
function drawLinks() {
  const box = $("t-walkbox");
  const svg = $("t-links");
  const base = box.getBoundingClientRect();

  const pt = (node, edge) => {
    const r = node.getBoundingClientRect();
    return { x: r.left + r.width / 2 - base.left, y: (edge === "top" ? r.top : r.bottom) - base.top };
  };
  const curve = (a, b, cls) => {
    const mid = (a.y + b.y) / 2;
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", `M${a.x},${a.y} C${a.x},${mid} ${b.x},${mid} ${b.x},${b.y}`);
    path.setAttribute("class", cls);
    return path;
  };

  const paths = [];
  const levels = [...$("t-tree").children];
  levels.forEach((level, i) => {
    const node = level.querySelector("[data-node]");
    level.querySelectorAll("[data-branch]").forEach((branch) => {
      const cls = branch.classList.contains("branch--off") ? "edge edge--off"
        : branch.classList.contains("branch--on") ? "edge edge--on" : "edge";
      paths.push(curve(pt(node, "bottom"), pt(branch, "top"), cls));
    });
    const on = level.querySelector(".branch--on");
    const nextNode = levels[i + 1] && levels[i + 1].querySelector("[data-node]");
    if (on && nextNode) paths.push(curve(pt(on, "bottom"), pt(nextNode, "top"), "edge edge--on"));
  });
  svg.replaceChildren(...paths);
}

function treeChoose(depth, node, option) {
  treePath = treePath.slice(0, depth);
  treePath.push({ node, option });
  refreshFilters();
  autoAdvance();
  renderWalk();
}

function treeBack() {
  // Знімаємо останню свою відповідь разом з усім, що пройшлося після неї само.
  if (!treePath.some((step) => !step.auto)) { scrollToTags(); return; }
  while (treePath.length && treePath.pop().auto);
  refreshFilters();
  autoAdvance();
  renderWalk();
}

/* Події */

/* Теги */

function renderChips() {
  const count = (trope) => Object.values(WORKS).filter((w) => !w.draft && w.tropes.includes(trope)).length;
  $("t-chips").replaceChildren(...Object.entries(TROPES).filter(([, t]) => t.tag).map(([trope, t]) =>
    el("button", {
      class: "chip",
      "aria-pressed": String(treeTags.has(trope)),
      onClick: () => toggleTag(trope),
    }, t.tag, el("span", { class: "chip__count" }, count(trope)))
  ));
  $("t-pool").textContent = treeTags.size
    ? `у пулі ${Object.keys(WORKS).filter((k) => !WORKS[k].draft && inPool(k)).length} з ${Object.values(WORKS).filter((w) => !w.draft).length} текстів`
    : "нічого не обрано — шукатимемо серед усього";
}

// Інший пул — дерево починаємо спочатку.
function toggleTag(trope) {
  if (treeTags.has(trope)) treeTags.delete(trope);
  else treeTags.add(trope);
  renderChips();
  treePath = [];
  refreshFilters();
  autoAdvance();
  renderWalk(false);
}

function scrollToTags() {
  $("tree-tags").scrollIntoView({ behavior: "smooth", block: "start" });
}

function treeStart() {
  treePath = [];
  refreshFilters();
  autoAdvance();
  renderWalk(false);
  $("tree-walk").scrollIntoView({ behavior: "smooth", block: "start" });
}

$("t-start").addEventListener("click", scrollToTags);
$("t-go").addEventListener("click", treeStart);
$("t-back").addEventListener("click", treeBack);
$("t-restart").addEventListener("click", scrollToTags);
window.addEventListener("resize", () => drawLinks());

renderChips();
autoAdvance();
renderWalk(false);
