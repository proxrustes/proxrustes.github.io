// Опитувальник-дерево. Дані текстів, cover(), el(), renderWork() — з quiz.js.
// Вузол: { text, options: [...] }. Варіант веде або в інший вузол (next), або одразу до тексту (work).
// adult: true — варіант бачать лише ті, кому є 18. setAdult — відповідь на питання про вік.
const TREE = {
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
      { label: "оригінальне", next: "time" },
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
  time: {
    text: "Скільки в тебе часу?",
    options: [
      { label: "поки закипить чайник", next: "short" },
      { label: "вечір або більше", next: "era" },
    ],
  },
  short: {
    text: "Чайник уже шумить. Що ближче?",
    options: [
      { label: "історія", work: "Z" },
      { label: "різдво, але моторошно", work: "SR" },
      { label: "космос", work: "V" },
    ],
  },
  era: {
    text: "Яке десятиліття пахне тобі домом?",
    options: [
      { label: "сорокові", next: "forties" },
      { label: "двохтисячні", next: "noughties" },
      { label: "2023", next: "car" },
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
      { label: "поіржати", work: "YU" },
      { label: "почервоніти", work: "MN", adult: true },
    ],
  },
  car: {
    text: "Скільки романтики?",
    options: [
      { label: "щоб напруга, але ніхто нікого не торкається", work: "M" },
      { label: "без романтики, одразу до справи", work: "K", adult: true },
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

const TREE_ROOT = "age";

// Шлях: [{ node, option }] — де були і що обрали.
let treePath = [];

const visibleOptions = (node) => TREE[node].options.filter((opt) => !opt.adult || isAdult);

function treeNode() {
  const last = treePath[treePath.length - 1];
  return last ? last.option.next : TREE_ROOT;
}

/* Дерево */

// Малюємо пройдені рівні й поточний. Кожен рівень — вузол-питання і гілки-варіанти під ним.
// По вже обраній гілці можна клікнути ще раз і звернути в інший бік з того місця.
// scroll: false — тільки намалювати (при завантаженні сторінки).
function renderWalk(scroll = true) {
  const levels = treePath.map((step, depth) => treeLevel(step.node, depth, step.option));
  const last = treePath[treePath.length - 1];
  const workKey = last && last.option.work;

  if (!workKey) levels.push(treeLevel(treeNode(), treePath.length, null));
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

function treeLevel(node, depth, chosen) {
  return el("div", { class: "level" },
    el("div", { class: "node", "data-node": "" },
      el("span", { class: "node__num" }, pad(depth + 1)),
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
  isAdult = treePath.some((step) => step.option.setAdult);
  renderWalk();
}

function treeBack() {
  if (treePath.length === 0) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
  treePath.pop();
  isAdult = treePath.some((step) => step.option.setAdult);
  renderWalk();
}

/* Події */

function treeStart() {
  treePath = [];
  isAdult = false;
  renderWalk(false);
  $("tree-walk").scrollIntoView({ behavior: "smooth", block: "start" });
}

$("t-start").addEventListener("click", treeStart);
$("t-back").addEventListener("click", treeBack);
$("t-restart").addEventListener("click", treeStart);
window.addEventListener("resize", () => drawLinks());

renderWalk(false);
