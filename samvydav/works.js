// Усі тексти, серії й тропи — єдине місце, де їх правити. Беруть каталог, опитувальник і дерево.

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
// main — основна категорія (фільтр каталогу), решта — теги в описі тексту.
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
// subs — субтитри в телевізорі каталогу; новий рядок (\n) — новий титр. Порожньо — без субтитрів.
const WORKS = {
  LR: {
    title: "40 листів — різдво",
    meta: "3 розд · 1.5К сл",
    rel: "Ж/Ч, Джен", genre: "Історичний, Повсякденність",
    blurb: "Десь є й інший засніжений Київ, і там у кімнаті тихо. Там Григорій клеїть кораблики, щоб не думати.",
    subs: "",
    tags: ["Ангст", "Зима", "Друга світова війна", "#якмиколайводухрестив", "Гумор", "Елементи флафу"],
    tropes: ["doctor", "older", "historical", "holiday", "realism"],
    series: "letters", link: "https://novelklo.com/book/1958",
  },
  LA: {
    title: "40 листів (від А до Я)",
    meta: "22 розд · 2.1К сл",
    rel: "Джен", genre: "Історичний, Ангст",
    blurb: "до якого дому я б не прийшов — я зайду в нього лише задля блага хворого",
    subs: "",
    tags: ["1940-і", "Історичний сетинг", "Медицина", "#алфавіт-челендж"],
    tropes: ["doctor", "older", "historical", "realism"],
    series: "letters", link: "https://novelklo.com/book/1060",
  },
  M: {
    title: "«Для машини 2009»",
    meta: "4 розд · 12.9К сл",
    rel: "Ж/Ч", genre: "Романтика, Повсякденність",
    blurb: "Женя дивилась тікток, де дівчата розбирали, як розпізнати, що мужик тебе клеїть. По всіх пунктах виходило, що Гриша її клеїть.",
    subs: "",
    tags: ["UST", "Різниця у віці", "Закоханість", "Дорослішання", "Дружба", "Еміграція", "Німеччина"],
    tropes: ["doctor", "older", "realism"],
    series: "car", link: "https://novelklo.com/book/1972",
  },
  SN: {
    title: "село, нелюди",
    meta: "9 розд · 17.2К сл",
    rel: "Ж/Ч", genre: "Містика",
    blurb: "Частина 1: За 800 гривень на місяць Женя знімає однушку в селі. До однушки додається лікар Григорій, який помер у 1950х.\n\n Частина 2: В оболонському відділі міліції, який займається потойбічними справами, спився судмедексперт. Григорію пропонують роботу.",
    subs: "«ЗДАМ 1-КОМ. НАДОЛГО. ХОЗЯЙКА. 800 ГРН.»",
    tags: ["2000-ті", "Легенди", "Боротьба зі злом", "Давні легенди", "Детектив", "Дорослі стосунки", "Душевні страждання", "Життя після смерті"],
    tropes: ["doctor", "older", "dead", "mystic"],
    series: "selo", cover: "SN2", link: "https://novelklo.com/book/1782",
  },
  SR: {
    title: "село, нелюди — різдво",
    meta: "1 розд · 653 сл",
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
    meta: "вірші · 20 розд · 293 сл",
    rel: "Ж/Ч, Ч/Ч +2", genre: "Романтика, Повсякденність",
    blurb: "емігрантська, хтива та містична лірика",
    subs: "",
    tags: ["Еміграція", "Німеччина", "А/О", "Еротика"],
    tropes: ["omegaverse", "mystic"],
    adult: true, link: "https://novelklo.com/book/2068",
  },
  YU: {
    title: "Юрчику, не морозь сі",
    meta: "5 розд · 6.9К сл",
    rel: "Ж/Ч", genre: "Комедія, Повсякденність",
    blurb: "Чи був Юра козлом?",
    subs: "",
    tags: ["2000-ті"],
    tropes: ["playboy", "humor", "realism"],
    link: "https://novelklo.com/book/679",
  },
  MB: {
    title: "Mi bezonas vin",
    meta: "3 розд · 1.9К сл",
    rel: "", genre: "Антиутопія, Наукова фантастика",
    blurb: "Хай завжди буде сонце, хай завжди буде небо, хай завжди поруч буде нестерпний Ензо, хай завжди буде зелено-блакитна планета, навіть якщо на ній більше не буде нас.",
    subs: "",
    tags: ["Внутрішній монолог"],
    tropes: ["doctor", "space", "soulmates", "scifi"],
    link: "https://novelklo.com/book/692",
  },
  V: {
    title: "Венера виконує бажання через задній шлюз",
    meta: "1 розд · 2К сл",
    rel: "Ж/Ч", genre: "Наукова фантастика, Повсякденність",
    blurb: "Мітка — оптимальне потомство, здоров'я колонії, довгострокова гарантія виживання популяції.",
    subs: "",
    tags: ["Soulmate"],
    tropes: ["doctor", "space", "soulmates", "scifi"],
    link: "https://novelklo.com/book/681",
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

// Готові тексти: є у WORKS і не чернетка. Опитувальники можуть згадувати ключ, якого тут (ще) нема.
const isReady = (key) => !!WORKS[key] && !WORKS[key].draft;
const READY = Object.keys(WORKS).filter(isReady);
