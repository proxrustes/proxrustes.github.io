// Дані каталогу. Самі тексти й серії — у WORKS і SERIES (../опитувальник/quiz.js).

// Додаткові посилання (перше завжди link із WORKS).
const EXTRA_LINKS = {
  SN: ["https://liberafiction.com/works/gnthx46v"],
  I: ["https://archiveofourown.org/works/31864153"],
};

// Підписи кнопок за доменом. Невідомий домен показуємо як є.
const SITES = {
  "novelklo.com": "Novelklo",
  "liberafiction.com": "Libera Fiction",
  "archiveofourown.org": "AO3",
};

const siteName = (url) => {
  const host = new URL(url).hostname.replace(/^www\./, "");
  return SITES[host] || host;
};

function catalogItem(key) {
  const w = WORKS[key];
  return {
    ...w,
    key,
    img: `../опитувальник/${coverSrc(key)}`,
    // Чернетки показуємо в серії як «скоро», без опису й посилань.
    soon: !!w.draft,
    links: w.draft ? [] : [w.link, ...(EXTRA_LINKS[key] || [])].filter(Boolean),
  };
}

// Поки сховано з каталогу. Щоб повернути — true.
const SHOW_DRAFTS = false;
const SHOW_FANFICS = false;

// Групи: кожна серія окремо, далі оригінальні тексти без серії, далі фанфіки.
const single = (test) => Object.keys(WORKS).filter((k) => !WORKS[k].series && !WORKS[k].draft && test(WORKS[k]));
const GROUPS = [
  ...["selo", "letters", "car"].map((id) => ({
    title: SERIES[id].title,
    series: true,
    items: [...SERIES[id].parts, ...(SHOW_DRAFTS ? SERIES[id].soon || [] : [])].map(catalogItem),
  })),
  { title: "Окремі тексти", items: single((w) => !w.fandom).map(catalogItem) },
  ...(SHOW_FANFICS ? [{ title: "Фанфіки", items: single((w) => w.fandom).map(catalogItem) }] : []),
];
