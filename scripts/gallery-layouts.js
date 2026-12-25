// Prototype gallery layouts for photography/layouts.html, built from Photos in populate-photos.js

const CATEGORIES = { conceptual: "Conceptual", lovestory: "Love story", events: "Events", locations: "Locations" };

function gallerySeries() {
  const seen = new Set();
  const series = [];
  for (const [category, label] of Object.entries(CATEGORIES)) {
    for (const [name, photos] of Object.entries(Photos[category] || {})) {
      const items = photos.filter(p => !seen.has(p.src) && !p.src.includes('COMING SOON'));
      items.forEach(p => seen.add(p.src));
      if (items.length) series.push({ category, label, name, photos: items });
    }
  }
  return series;
}

function photoTag(photo, sizes, eager) {
  const full = encodeURI(photo.src);
  const thumb = full.replace("../images/", "../images/thumbs/");
  const loading = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<a href="${full}" target="_blank"><img src="${thumb}"
    srcset="${thumb} ${Math.min(photo.w, 800)}w, ${full} ${photo.w}w" sizes="${sizes}"
    width="${photo.w}" height="${photo.h}" alt="${photo.alt}" decoding="async" ${loading}></a>`;
}

const Layouts = {
  // 1. One horizontal strip per series, titled
  series(series) {
    let n = 0;
    return series.map(s => `
      <section class="lay-series">
        <h2>${s.name} <span class="lay-badge">${s.label}</span></h2>
        <div class="lay-strip">
          ${s.photos.map(p => photoTag(p, "(max-width: 768px) 80vw, 50vw", n++ < 3)).join("")}
        </div>
      </section>`).join("");
  },

  // 2. Equal-height rows that fill the full width, no cropping
  justified(series) {
    const photos = series.flatMap(s => s.photos);
    return `<div class="lay-justified">${photos.map((p, i) => `
      <div style="flex: ${p.w / p.h} 1 ${Math.round(260 * p.w / p.h)}px">
        ${photoTag(p, "(max-width: 768px) 100vw, 50vw", i < 4)}
      </div>`).join("")}</div>`;
  },

  // 3. Magazine grid: first photo of each series is a full-width hero
  editorial(series) {
    let n = 0;
    return `<div class="lay-editorial">${series.flatMap(s => s.photos.map((p, i) => {
      const shape = i === 0 && p.w > p.h ? "hero" : p.w > p.h ? "wide" : "tall";
      const sizes = shape === "hero" ? "100vw" : "(max-width: 768px) 100vw, 50vw";
      return `<div class="lay-${shape}">${photoTag(p, sizes, n++ < 2)}</div>`;
    })).join("")}</div>`;
  },

  // 4. Photobook: one centered column, series as chapters
  book(series) {
    let n = 0;
    return `<div class="lay-book">${series.map(s => `
      <h2>${s.name}<small>${s.label} · ${s.photos.length} photos</small></h2>
      ${s.photos.map(p => `<figure class="${p.h > p.w ? "portrait" : ""}">
        ${photoTag(p, "(max-width: 900px) 100vw, 900px", n++ < 1)}</figure>`).join("")}`).join("")}
    </div>`;
  },

  // 5. Square crops with category filter chips
  filter(series) {
    const chips = ["all", ...Object.keys(CATEGORIES)].map(c =>
      `<button class="lay-chip" data-filter="${c}">${CATEGORIES[c] || "All"}</button>`).join("");
    let n = 0;
    const cells = series.flatMap(s => s.photos.map(p =>
      `<div class="lay-cell" data-category="${s.category}">
        ${photoTag(p, "(max-width: 480px) 50vw, 300px", n++ < 8)}</div>`)).join("");
    return `<div class="lay-chips">${chips}</div><div class="lay-squares">${cells}</div>`;
  },
};

function renderLayout(containerId, name) {
  const container = document.getElementById(containerId);
  container.className = `layout-${name}`;
  container.innerHTML = Layouts[name](gallerySeries());
  container.querySelectorAll(".lay-chip").forEach(chip => chip.addEventListener("click", () => {
    container.querySelectorAll(".lay-chip").forEach(c => c.classList.toggle("active", c === chip));
    container.querySelectorAll(".lay-cell").forEach(cell => {
      cell.hidden = chip.dataset.filter !== "all" && cell.dataset.category !== chip.dataset.filter;
    });
  }));
  container.querySelector(".lay-chip")?.classList.add("active");
}
