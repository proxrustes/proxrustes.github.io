// Дані каталогу. Самі тексти й серії — у WORKS і SERIES (quiz.js).

// Додаткові посилання (перше завжди link із WORKS).
const EXTRA_LINKS = {
  SN: ["https://liberafiction.com/works/gnthx46v"],
  I: ["https://archiveofourown.org/works/31864153"],
};

// Підписи й логотипи кнопок за доменом (logo — файл у logos/, можна без нього).
// Невідомий домен показуємо як є.
const SITES = {
  "novelklo.com": { name: "Novelklo", logo: "novelklo.png" },
  "liberafiction.com": { name: "Libera Fiction", logo: "liberafiction.png" },
  "archiveofourown.org": { name: "AO3" },
};

const site = (url) => {
  const host = new URL(url).hostname.replace(/^www\./, "");
  return SITES[host] || { name: host };
};

function catalogItem(key) {
  const w = WORKS[key];
  return {
    ...w,
    key,
    img: coverSrc(key),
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
