{
  const D = window.TIMELINE_DATA;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tierColor = (t) => `var(--${t})`;
  // Years: positive = AD, negative = BCE, very large negative = "years ago"
  const num = (n) => String(Number(n.toFixed(2)));
  const fmtYear = (y) => y >= 0 ? `${y}` : y > -10000 ? `${-y} BCE` : y > -1e6 ? `${(-y).toLocaleString("en")} BCE`
    : y > -1e9 ? `${num(-y / 1e6)} million years ago` : `${num(-y / 1e9)} billion years ago`;
  const yrCell = (y) => y > -10000 ? esc(fmtYear(y))
    : y > -1e6 ? `${num(-y / 1000)}k<small>BCE</small>`
    : y > -1e9 ? `${num(-y / 1e6)}<small>million yrs ago</small>` : `${num(-y / 1e9)}<small>billion yrs ago</small>`;
  const uniq = (arr) => [...new Set(arr)];
  const T = window.TMDB_DATA && window.TMDB_DATA.titles ? window.TMDB_DATA : null;
  const byId = Object.fromEntries(D.TITLES.map((t) => [t.id, t]));

  // World regions: used by the Region filter (both views) and as the World view's lanes.
  // A title's regions come from its `regions` (places), unless it has its own `lanes` field.
  const LANES = [
    { id: "world", label: "Whole world", short: "World" },
    { id: "europe", label: "Europe", short: "Europe" },
    { id: "mideast", label: "Middle East", short: "Middle East" },
    { id: "africa", label: "Africa", short: "Africa" },
    { id: "asia", label: "Asia & Pacific", short: "Asia & Pacific" },
    { id: "americas", label: "The Americas", short: "Americas" }
  ];
  const REGION_LANE = {
    Space: "world", Earth: "world", Worldwide: "world",
    England: "europe", Scotland: "europe", France: "europe", Greece: "europe", Rome: "europe", Italy: "europe",
    Europe: "europe", Scandinavia: "europe", Russia: "europe", Germany: "europe", Spain: "europe", Poland: "europe",
    Netherlands: "europe", Austria: "europe", Denmark: "europe",
    "Holy Land": "mideast", Mesopotamia: "mideast", Troy: "mideast", Turkey: "mideast", Arabia: "mideast",
    Egypt: "africa", Africa: "africa", Morocco: "africa",
    Asia: "asia", China: "asia", Japan: "asia", India: "asia", Mongolia: "asia", Korea: "asia",
    America: "americas", Mexico: "americas", Caribbean: "americas", Peru: "americas", Canada: "americas"
  };
  const laneLabel = Object.fromEntries(LANES.map((l) => [l.id, l.label]));
  const titleLanes = (t) => {
    if (t.lanes) return t.lanes;
    const l = [...new Set(t.regions.map((r) => REGION_LANE[r]).filter(Boolean))];
    return l.length ? l : ["world"];
  };
  D.TITLES.forEach((t) => (t.worldRegions = titleLanes(t)));

  // Who appears where, for "connections"
  const figureIndex = {};
  D.TITLES.forEach((t) => t.figures.forEach((f) => (figureIndex[f] ||= []).push(t.id)));

  const state = { q: "", tier: new Set(), era: new Set(), genre: new Set(), format: new Set(), region: new Set(), figure: "", place: "", network: "", from: null, to: null, events: true, country: T ? (T.countries.includes("US") ? "US" : T.countries[0]) : "" };

  // ---------- Build filter controls ----------
  const chip = (group, value, label, dot) =>
    `<button type="button" class="chip" data-group="${group}" data-value="${esc(value)}" aria-pressed="false">${dot ? `<span class="dot" style="--c:${dot}"></span>` : ""}${esc(label)}</button>`;

  $("legend").innerHTML = Object.entries(D.TIERS)
    .map(([k, t]) => `<li><span class="dot" style="--c:${tierColor(k)}"></span><span><b>${esc(t.label)}</b>: ${esc(t.desc)}</span></li>`).join("");
  $("fTier").innerHTML = Object.entries(D.TIERS).map(([k, t]) => chip("tier", k, t.label, tierColor(k))).join("");
  $("fEra").innerHTML = D.ERAS.map((e) => chip("era", e.id, `${e.label}`)).join("");
  $("fGenre").innerHTML = D.GENRES.filter((g) => D.TITLES.some((t) => t.genres.includes(g))).map((g) => chip("genre", g, g)).join("");
  $("fFormat").innerHTML = ["Movie", "Series"].map((f) => chip("format", f, f === "Movie" ? "Movies" : "Series")).join("");
  $("fRegion").innerHTML = LANES.map((l) => chip("region", l.id, l.label)).join("");
  $("fPlace").innerHTML += uniq(D.TITLES.flatMap((t) => t.regions)).sort().map((r) => `<option value="${esc(r)}">${esc(r)}</option>`).join("");
  $("fFigure").innerHTML += Object.keys(figureIndex).sort((a, b) => a.localeCompare(b))
    .map((f) => `<option value="${esc(f)}">${esc(f)} (${figureIndex[f].length})</option>`).join("");
  $("fNetwork").innerHTML += uniq(D.TITLES.map((t) => t.network)).sort()
    .map((n) => `<option value="${esc(n)}">${esc(n === "Cinema" ? "Cinema release" : n)}</option>`).join("");

  if (T && T.countries.length) {
    const names = typeof Intl.DisplayNames === "function" ? new Intl.DisplayNames(["en"], { type: "region" }) : null;
    $("fCountry").innerHTML = T.countries.map((c) => `<option value="${esc(c)}">${esc(names ? names.of(c) : c)}</option>`).join("");
    $("fCountry").value = state.country;
    $("fCountry").hidden = $("fCountryLabel").hidden = false;
    $("fCountry").addEventListener("change", (e) => { state.country = e.target.value; render(); });
  }

  // ---------- Filtering ----------
  // Eras can overlap in time (e.g. Egypt and the Bronze Age). An item goes in the era named
  // by its optional `era` field, otherwise in the narrowest era that contains its year.
  const eraById = Object.fromEntries(D.ERAS.map((e, i) => [e.id, Object.assign(e, { idx: i })]));
  const eraOf = (year, tag) => {
    if (tag && eraById[tag]) return eraById[tag];
    const hits = D.ERAS.filter((e) => year >= e.from && year <= e.to);
    if (hits.length) return hits.reduce((a, b) => (b.to - b.from < a.to - a.from ? b : a));
    return [...D.ERAS].reverse().find((e) => e.from <= year) || D.ERAS[0];
  };
  const titleEra = (t) => eraOf(t.start, t.era);
  const eventEra = (e) => eraOf(e.year, e.era);
  const overlaps = (a1, a2, b1, b2) => a1 <= b2 && a2 >= b1;

  function inTime(start, end, era) {
    if (state.era.size && !state.era.has(era.id)) return false;
    if (state.from != null && end < state.from) return false;
    if (state.to != null && start > state.to) return false;
    return true;
  }

  function matches(t) {
    if (state.tier.size && !state.tier.has(t.tier)) return false;
    if (state.format.size && !state.format.has(t.format)) return false;
    if (state.genre.size && !t.genres.some((g) => state.genre.has(g))) return false;
    if (state.region.size && !t.worldRegions.some((r) => state.region.has(r))) return false;
    if (state.place && !t.regions.includes(state.place)) return false;
    if (state.figure && !t.figures.includes(state.figure)) return false;
    if (state.network && t.network !== state.network) return false;
    if (!inTime(t.start, t.end, titleEra(t))) return false;
    if (state.q) {
      const hay = [t.title, t.network, t.note, ...t.genres, ...t.regions, ...t.worldRegions.map((r) => laneLabel[r]), ...t.figures, D.TIERS[t.tier].label].join(" ").toLowerCase();
      if (!state.q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  }

  // ---------- Rendering ----------
  const initials = (title) => title.replace(/^(The|A)\s+/i, "").replace(/[^\p{L}\p{N}\s]/gu, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

  function card(t) {
    const tier = D.TIERS[t.tier];
    const years = t.depicted || (t.start === t.end ? fmtYear(t.start) : `${fmtYear(t.start)}–${fmtYear(t.end)}`);
    const related = uniq(t.figures.flatMap((f) => figureIndex[f])).filter((id) => id !== t.id);
    const people = t.figures.length
      ? `<div class="people"><span>Real people:</span>${t.figures.map((f) => `<button type="button" data-figure="${esc(f)}" title="Show all titles with ${esc(f)}">${esc(f)}</button>`).join("")}</div>`
      : `<div class="people"><span>No real historical figures on screen</span></div>`;
    const links = related.length
      ? `<p class="links">Same people appear in ${related.slice(0, 4).map((id) => `<a href="#t-${esc(id)}" data-jump="${esc(id)}">${esc(byId[id].title)}</a>`).join(", ")}${related.length > 4 ? ` and ${related.length - 4} more` : ""}</p>`
      : "";
    const x = T && T.titles[t.id];
    const poster = x && x.poster
      ? `<img class="poster img" src="${esc(x.poster)}" alt="Poster for ${esc(t.title)}" loading="lazy" width="92" height="138">`
      : `<div class="poster" aria-hidden="true"><i>${esc(initials(t.title))}</i><small>${esc(t.title)}</small></div>`;
    let ext = "";
    if (x) {
      const w = x.watch && x.watch[state.country];
      const watch = w && (w.stream.length || w.rent.length || w.buy.length)
        ? `<span>${w.stream.length ? `Stream on ${esc(w.stream.slice(0, 3).join(", "))}` : `Rent or buy on ${esc(uniq([...w.rent, ...w.buy]).slice(0, 3).join(", "))}`}${w.link ? ` · <a href="${esc(w.link)}" rel="noopener" target="_blank">All options</a>` : ""}</span>`
        : `<span>Not streaming in ${esc(state.country)} right now</span>`;
      ext = `<p class="ext">${watch}<a href="${esc(x.tmdbUrl)}" rel="noopener" target="_blank">TMDB</a>${x.imdbUrl ? `<a href="${esc(x.imdbUrl)}" rel="noopener" target="_blank">IMDb</a>` : ""}</p>`;
    }
    return `<article class="card" id="t-${esc(t.id)}" style="--c:${tierColor(t.tier)}">
      ${poster}
      <div>
        <h3>${esc(t.title)}</h3>
        <p class="meta">${esc(t.format)} · ${esc(t.released)} · ${esc(t.network === "Cinema" ? "Cinema release" : t.network)}</p>
        <div class="tags"><span class="tag tier">${esc(tier.label)}</span><span class="tag">${t.genres.includes("Documentary") ? "Covers" : "Set in"} ${esc(years)}</span>${t.genres.map((g) => `<span class="tag">${esc(g)}</span>`).join("")}<span class="tag">${esc(t.regions.join(", "))}</span></div>
        <p class="note">${esc(t.note)}</p>
        ${people}${links}${ext}
      </div>
    </article>`;
  }

  const renderHooks = [];
  function render() {
    renderEras();
    renderHooks.forEach((f) => f());
  }

  function renderEras() {
    const shown = D.TITLES.filter(matches);
    const items = shown.map((t) => ({ kind: "t", year: t.start, t, era: titleEra(t) }));
    if (state.events && shown.length) {
      const shownEras = new Set(items.map((it) => it.era.id));
      const lo = Math.min(...shown.map((t) => t.start)) - 5;
      const hi = Math.max(...shown.map((t) => t.end)) + 5;
      D.EVENTS.forEach((e) => {
        const era = eventEra(e);
        if (shownEras.has(era.id) && e.year >= lo && e.year <= hi && inTime(e.year, e.year, era)) items.push({ kind: "e", year: e.year, e, era });
      });
    }
    items.sort((a, b) => a.era.idx - b.era.idx || a.year - b.year || (a.kind === "e" ? -1 : 1));

    $("count").textContent = `Showing ${shown.length} of ${D.TITLES.length} titles`;
    const active = state.tier.size + state.era.size + state.genre.size + state.format.size + state.region.size + !!state.figure + !!state.place + !!state.network + !!state.q + (state.from != null) + (state.to != null);
    $("activeCount").textContent = active ? `(${active})` : "";

    if (!shown.length) {
      $("timeline").innerHTML = `<div class="empty"><b>No titles match these filters.</b>Try removing a filter or clearing them all.</div>`;
      return;
    }
    const groups = [];
    items.forEach((it) => {
      const era = it.era;
      if (!groups.length || groups[groups.length - 1].era !== era) groups.push({ era, items: [] });
      groups[groups.length - 1].items.push(it);
    });
    $("timeline").innerHTML = groups.map((g) => `<section class="era" data-era="${g.era.id}">
      <div class="era-head"><h2>${esc(g.era.label)}</h2><span>${g.era.from < 0 ? `${esc(fmtYear(g.era.from))} to ${esc(fmtYear(g.era.to))}` : `${g.era.from}–${g.era.to}`}</span></div>
      ${g.items.map((it) => it.kind === "e"
        ? `<div class="row ev"><div class="yr">${yrCell(it.year)}</div><div class="pin"></div><p><b>${esc(fmtYear(it.year))}</b> ${esc(it.e.text)}</p></div>`
        : `<div class="row"><div class="yr">${yrCell(it.year)}</div><div class="pin" style="--c:${tierColor(it.t.tier)}"></div>${card(it.t)}</div>`).join("")}
    </section>`).join("");
  }

  function syncControls() {
    document.querySelectorAll(".chip").forEach((b) => b.setAttribute("aria-pressed", state[b.dataset.group].has(b.dataset.value)));
    $("fFigure").value = state.figure;
    $("fPlace").value = state.place;
    $("fNetwork").value = state.network;
  }

  function update() { syncControls(); render(); }

  // ---------- Events ----------
  document.addEventListener("click", (ev) => {
    const c = ev.target.closest(".chip");
    if (c) {
      const set = state[c.dataset.group];
      set.has(c.dataset.value) ? set.delete(c.dataset.value) : set.add(c.dataset.value);
      return update();
    }
    const fig = ev.target.closest("[data-figure]");
    if (fig) {
      state.figure = fig.dataset.figure;
      update();
      (document.querySelector(".view:not([hidden])") || $("timeline")).scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const jump = ev.target.closest("[data-jump]");
    if (jump) {
      ev.preventDefault();
      let el = $("t-" + jump.dataset.jump);
      if (!el) { resetState(); update(); el = $("t-" + jump.dataset.jump); }
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("flash");
      setTimeout(() => el.classList.remove("flash"), 1800);
    }
  });

  let qTimer;
  $("q").addEventListener("input", (e) => { clearTimeout(qTimer); qTimer = setTimeout(() => { state.q = e.target.value.trim().toLowerCase(); render(); }, 120); });
  $("fFigure").addEventListener("change", (e) => { state.figure = e.target.value; render(); });
  $("fNetwork").addEventListener("change", (e) => { state.network = e.target.value; render(); });
  $("fPlace").addEventListener("change", (e) => { state.place = e.target.value; render(); });
  $("fEvents").addEventListener("change", (e) => { state.events = e.target.checked; render(); });
  const yr = (v) => (v === "" || isNaN(+v) ? null : +v);
  $("yFrom").addEventListener("input", (e) => { state.from = yr(e.target.value); render(); });
  $("yTo").addEventListener("input", (e) => { state.to = yr(e.target.value); render(); });

  function resetState() {
    ["tier", "era", "genre", "format", "region"].forEach((k) => state[k].clear());
    Object.assign(state, { q: "", figure: "", place: "", network: "", from: null, to: null });
    $("q").value = $("yFrom").value = $("yTo").value = "";
  }
  $("reset").addEventListener("click", () => { resetState(); update(); });

  $("filterToggle").addEventListener("click", () => {
    const open = $("filters").classList.toggle("open");
    $("filterToggle").setAttribute("aria-expanded", open);
  });

  // Shared with world.js (the World view), which reuses the same filters and cards.
  window.REEL = { D, T, LANES, titleLanes, state, matches, card, fmtYear, esc, tierColor, onRender: (f) => renderHooks.push(f), rerender: render };

  render();
}
