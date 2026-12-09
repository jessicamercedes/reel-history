/*
  World view: the same titles and events, laid out in side-by-side region lanes on one shared
  time axis, so you can see what was happening around the world at the same time.

  Every horizontal row is one year. Rows are spaced by how much time passes between them
  (a log scale), so the deep past is compressed and busy centuries get room. A "same time"
  line sits across the screen; as you scroll, the year under it is shown at the top and every
  title set in that year lights up, in every lane.

  Lanes come from each title's `regions` (see REGION_LANE below), unless the title has its own
  `lanes` field in data/titles.js (used where a region is vague, like "At sea"). Each event has
  a `lane` field in data/titles.js.
*/
{
  const R = window.REEL;
  if (!R) throw new Error("world.js needs app.js loaded first");
  const { D, T, esc, fmtYear, tierColor } = R;
  const $ = (id) => document.getElementById(id);

  // ---------- Lanes ----------
  const LANES = [
    { id: "world", label: "Whole world", short: "World" },
    { id: "europe", label: "Europe", short: "Europe" },
    { id: "mea", label: "Middle East & Africa", short: "Mid. East & Africa" },
    { id: "asia", label: "Asia & Pacific", short: "Asia & Pacific" },
    { id: "americas", label: "The Americas", short: "Americas" }
  ];
  const REGION_LANE = {
    Space: "world", Earth: "world", Worldwide: "world",
    England: "europe", Scotland: "europe", France: "europe", Greece: "europe", Rome: "europe", Italy: "europe",
    Europe: "europe", Scandinavia: "europe", Russia: "europe", Germany: "europe", Spain: "europe", Poland: "europe",
    Netherlands: "europe", Austria: "europe", Denmark: "europe",
    Egypt: "mea", "Holy Land": "mea", Africa: "mea", Mesopotamia: "mea", Troy: "mea", Turkey: "mea", Arabia: "mea", Morocco: "mea",
    Asia: "asia", China: "asia", Japan: "asia", India: "asia", Mongolia: "asia", Korea: "asia",
    America: "americas", Mexico: "americas", Caribbean: "americas", Peru: "americas", Canada: "americas"
  };
  const titleLanes = (t) => {
    if (t.lanes) return t.lanes;
    const l = [...new Set(t.regions.map((r) => REGION_LANE[r]).filter(Boolean))];
    return l.length ? l : ["world"];
  };

  const eventLane = (e) => e.lane || "world";

  // ---------- State ----------
  const view = { on: false, zoom: 1, lanes: new Set(LANES.map((l) => l.id)), rows: [], dirty: true, compact: false };
  const LINE_AT = 0.42; // the "same time" line, as a share of the window height
  const ZOOMS = [0.35, 0.6, 1, 1.6, 2.6];

  const W = $("world");
  W.innerHTML = `
    <div class="w-bar" id="wBar">
      <div class="w-now">
        <p class="w-year" aria-live="off"><small>Same time line</small><b id="wYear">…</b></p>
        <div class="w-tools">
          <label class="w-jump"><span class="sr">Jump to an era</span>
            <select id="wJump"><option value="">Jump to…</option>${D.ERAS.map((e) => `<option value="${e.id}">${esc(e.label)}</option>`).join("")}</select>
          </label>
          <div class="w-hidden" id="wHidden"></div>
          <div class="w-zoom" role="group" aria-label="Spacing">
            <button type="button" id="wOut" aria-label="Less space between years">−</button>
            <span>Spacing</span>
            <button type="button" id="wIn" aria-label="More space between years">+</button>
          </div>
        </div>
      </div>
      <div class="w-heads" id="wHeads"></div>
    </div>
    <div class="w-body" id="wBody"><div class="w-ruler" id="wRuler"></div><div class="w-lanes" id="wLanes"></div></div>
    <div class="w-line" id="wLine" aria-hidden="true"></div>
    <dialog class="w-detail" id="wDetail"><form method="dialog"><button class="w-close" aria-label="Close">×</button></form><div id="wDetailBody"></div></dialog>`;

  // ---------- Layout ----------
  // Rows are the distinct years at which something starts. Every lane shares the same rows, so
  // anything on one horizontal line happened in the same year.
  const gapFor = (dy) => view.zoom * 16 * Math.log2(1 + Math.max(0, dy));

  function build() {
    view.dirty = false;
    const lanes = LANES.filter((l) => view.lanes.has(l.id));
    const laneW = ($("wLanes").clientWidth || W.clientWidth - 60) / Math.max(1, lanes.length);
    view.compact = laneW < 150;
    W.classList.toggle("compact", view.compact);
    const CARD_H = view.compact ? 74 : 66, EV_H = view.compact ? 26 : 50, GAP = 6;

    const shown = D.TITLES.filter(R.matches);
    const items = [];
    shown.forEach((t) => titleLanes(t).forEach((l) => view.lanes.has(l) && items.push({ kind: "t", year: t.start, lane: l, t })));
    if (R.state.events && shown.length) {
      const lo = Math.min(...shown.map((t) => t.start)), hi = Math.max(...shown.map((t) => t.end));
      const span = Math.max(50, (hi - lo) * 0.05);
      D.EVENTS.forEach((e) => {
        const l = eventLane(e);
        if (!view.lanes.has(l) || e.year < lo - span || e.year > hi + span) return;
        if (R.state.from != null && e.year < R.state.from) return;
        if (R.state.to != null && e.year > R.state.to) return;
        items.push({ kind: "e", year: e.year, lane: l, e });
      });
    }
    // Group into rows by year
    const byYear = new Map();
    items.forEach((it) => { if (!byYear.has(it.year)) byYear.set(it.year, []); byYear.get(it.year).push(it); });
    const years = [...byYear.keys()].sort((a, b) => a - b);
    const rows = [];
    let y = 24, prevYear = null, prevH = 0;
    years.forEach((yr) => {
      if (prevYear != null) y += Math.max(prevH + 14, gapFor(yr - prevYear));
      const its = byYear.get(yr);
      const stack = {};
      let h = 0;
      its.sort((a, b) => (a.kind === b.kind ? 0 : a.kind === "e" ? -1 : 1));
      its.forEach((it) => {
        const off = stack[it.lane] || 0;
        it.y = y + off;
        it.h = it.kind === "t" ? CARD_H : EV_H;
        stack[it.lane] = off + it.h + GAP;
        h = Math.max(h, stack[it.lane] - GAP);
      });
      rows.push({ year: yr, y, h, items: its, gapBefore: prevYear == null ? 0 : yr - prevYear });
      prevYear = yr; prevH = h;
    });
    view.rows = rows;
    const total = rows.length ? rows[rows.length - 1].y + rows[rows.length - 1].h + 80 : 200;
    view.yOf = (year) => yearToY(year);

    // Span bars: how long each title lasts, drawn down the lane's left edge
    const laneIdx = Object.fromEntries(lanes.map((l, i) => [l.id, i]));
    const pct = (i) => `${(i * 100) / lanes.length}%`;
    const width = `calc(${100 / lanes.length}% - 8px)`;

    let html = "";
    rows.forEach((r) => r.items.forEach((it) => {
      const left = `calc(${pct(laneIdx[it.lane])} + 4px)`;
      if (it.kind === "e") {
        const ev = it.e;
        html += `<p class="w-ev" data-when="${esc(fmtYear(ev.year))}" data-text="${esc(ev.text)}" style="top:${it.y}px;left:${left};width:${width};height:${it.h}px" data-y0="${it.y}" data-y1="${it.y + it.h}" title="${esc(fmtYear(ev.year))}: ${esc(ev.text)}"><b>${esc(fmtYear(ev.year))}</b> <span>${esc(ev.text)}</span></p>`;
        return;
      }
      const t = it.t;
      const x = T && T.titles[t.id];
      const years = t.depicted || (t.start === t.end ? fmtYear(t.start) : `${fmtYear(t.start)}–${fmtYear(t.end)}`);
      const pic = x && x.poster
        ? `<img src="${esc(x.poster)}" alt="" loading="lazy" width="40" height="60">`
        : `<i aria-hidden="true">${esc(t.title.replace(/^(The|A)\s+/i, "").slice(0, 2))}</i>`;
      const yEnd = t.end > t.start ? yearToY(t.end, rows) : it.y;
      const barH = Math.max(0, yEnd - (it.y + it.h));
      if (barH > 4) html += `<span class="w-span" data-id="${esc(t.id)}" style="top:${it.y + it.h}px;height:${barH}px;left:calc(${pct(laneIdx[it.lane])} + 10px);--c:${tierColor(t.tier)}"></span>`;
      html += `<button type="button" class="w-card" data-id="${esc(t.id)}" data-lane-of="${it.lane}" data-s="${t.start}" data-e="${t.end}" data-y0="${it.y}" data-y1="${it.y + it.h}"
        style="top:${it.y}px;left:${left};width:${width};height:${it.h}px;--c:${tierColor(t.tier)}" title="${esc(t.title)} · set in ${esc(years)}">
        ${pic}<span class="w-t">${esc(t.title)}</span><span class="w-y">${esc(years)}</span></button>`;
    }));

    // Compression markers where a lot of time passes in a short distance
    rows.forEach((r, i) => {
      if (!i || r.gapBefore < 200) return;
      const prev = rows[i - 1];
      const mid = (prev.y + prev.h + r.y) / 2;
      if (r.y - (prev.y + prev.h) < 40) return;
      html += `<div class="w-gap" style="top:${mid - 10}px">${esc(gapText(r.gapBefore))}</div>`;
    });

    $("wLanes").style.height = total + "px";
    $("wLanes").style.setProperty("--n", lanes.length);
    $("wLanes").innerHTML = html || `<div class="empty"><b>No titles match these filters.</b>Try removing a filter or clearing them all.</div>`;

    // Ruler: year labels at rows, spaced so they don't collide
    let last = -1e9, ruler = "";
    rows.forEach((r) => {
      if (r.y - last < 34) return;
      last = r.y;
      ruler += `<span style="top:${r.y}px">${yearLabel(r.year)}</span>`;
    });
    $("wRuler").style.height = total + "px";
    $("wRuler").innerHTML = ruler;

    $("wHeads").style.setProperty("--n", lanes.length);
    $("wHeads").innerHTML = `<span class="w-corner"></span>` + lanes.map((l) => `<button type="button" class="w-head" data-lane="${l.id}" title="Hide ${esc(l.label)}${lanes.length > 1 ? "" : " (at least one lane stays)"}">
      <b>${esc(view.compact ? l.short : l.label)} <span aria-hidden="true">×</span></b><small data-count="${l.id}"></small></button>`).join("");
    const hidden = LANES.filter((l) => !view.lanes.has(l.id));
    $("wHidden").innerHTML = hidden.map((l) => `<button type="button" class="w-add" data-lane="${l.id}">+ ${esc(l.short)}</button>`).join("");
    cards = [...$("wLanes").querySelectorAll(".w-card")];
    spans = [...$("wLanes").querySelectorAll(".w-span")];
    evs = [...$("wLanes").querySelectorAll(".w-ev")];
    lastYear = null;
    tick();
  }

  // Year at a given y (and back), by straight-line interpolation between rows
  function yearToY(year, rows = view.rows) {
    if (!rows.length) return 0;
    if (year <= rows[0].year) return rows[0].y;
    for (let i = 1; i < rows.length; i++) {
      const a = rows[i - 1], b = rows[i];
      if (year <= b.year) {
        const aEnd = a.y; // a row's own year sits at its top
        return aEnd + ((year - a.year) / (b.year - a.year)) * (b.y - aEnd);
      }
    }
    return rows[rows.length - 1].y + rows[rows.length - 1].h;
  }
  function yToYear(y) {
    const rows = view.rows;
    if (!rows.length) return null;
    if (y <= rows[0].y) return rows[0].year;
    for (let i = 1; i < rows.length; i++) {
      const a = rows[i - 1], b = rows[i];
      if (y < a.y + a.h) return a.year; // inside a row's stack: still that year
      if (y <= b.y) return a.year + ((y - (a.y + a.h)) / (b.y - (a.y + a.h))) * (b.year - a.year);
    }
    return rows[rows.length - 1].year;
  }

  const sig = (n) => Number(n.toPrecision(2));
  function roundYear(y) {
    if (y > -10000) return Math.round(y);
    if (y > -1e6) return Math.round(y / 100) * 100;
    return -sig(-y);
  }
  function gapText(dy) {
    if (dy >= 1e9) return `${sig(dy / 1e9)} billion years later`;
    if (dy >= 1e6) return `${sig(dy / 1e6)} million years later`;
    if (dy >= 10000) return `${Math.round(dy / 1000).toLocaleString("en")},000 years later`;
    return `${Math.round(dy / (dy >= 1000 ? 100 : 10)) * (dy >= 1000 ? 100 : 10)} years later`;
  }
  const yearLabel = (y) => y > -10000 ? (y < 0 ? `${-y}<small>BCE</small>` : `${y}`)
    : y > -1e6 ? `${sig(-y / 1000)}k<small>BCE</small>`
    : y > -1e9 ? `${sig(-y / 1e6)}M<small>yrs ago</small>` : `${sig(-y / 1e9)}B<small>yrs ago</small>`;

  // ---------- The same-time line ----------
  let cards = [], spans = [], evs = [], lastYear = null, ticking = false;
  function tick() {
    ticking = false;
    if (!view.on) return;
    const body = $("wBody").getBoundingClientRect();
    const lineY = innerHeight * LINE_AT;
    const inside = body.top < lineY && body.bottom > lineY && view.rows.length;
    $("wLine").hidden = !inside;
    if (!inside) return;
    const y = lineY - body.top;
    const raw = yToYear(y);
    const year = roundYear(raw);
    $("wYear").textContent = fmtYear(year);
    const key = `${year}|${Math.round(y)}`;
    if (key === lastYear) return;
    lastYear = key;
    const counts = {};
    cards.forEach((c) => {
      const s = +c.dataset.s, e = +c.dataset.e, y0 = +c.dataset.y0, y1 = +c.dataset.y1;
      const on = (raw >= s && raw <= e) || (y >= y0 - 4 && y <= y1 + 4);
      c.classList.toggle("on", on);
    });
    spans.forEach((s) => s.classList.toggle("on", y >= s.offsetTop - 2 && y <= s.offsetTop + s.offsetHeight + 2));
    evs.forEach((p) => p.classList.toggle("on", y >= +p.dataset.y0 - 4 && y <= +p.dataset.y1 + 4));
    // Per-lane count of titles set in this year
    cards.forEach((c) => { if (c.classList.contains("on")) counts[c.dataset.laneOf] = (counts[c.dataset.laneOf] || 0) + 1; });
    LANES.forEach((l) => {
      const el = W.querySelector(`[data-count="${l.id}"]`);
      if (el) el.textContent = counts[l.id] ? `${counts[l.id]} ${counts[l.id] === 1 ? "title" : "titles"} now` : "–";
    });
  }
  const schedule = () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } };
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", () => {
    if (!view.on) return;
    const was = view.compact;
    const lanes = view.lanes.size;
    if ((($("wLanes").clientWidth / lanes) < 150) !== was) keepYear(build); else schedule();
  });

  // Rebuild while keeping the year under the line where it is
  function keepYear(fn) {
    const body = $("wBody").getBoundingClientRect();
    const lineY = innerHeight * LINE_AT;
    const yr = view.rows.length && body.top < lineY && body.bottom > lineY ? yToYear(lineY - body.top) : null;
    fn();
    if (yr != null) scrollToYear(yr, "auto");
  }
  function scrollToYear(year, behavior = "smooth") {
    const top = $("wBody").getBoundingClientRect().top + scrollY + yearToY(year) - innerHeight * LINE_AT + 2;
    scrollTo({ top: Math.max(0, top), behavior });
  }

  // Filters drawer (World view only): a Done button, and a click outside closes it
  const filters = $("filters");
  filters.insertAdjacentHTML("afterbegin", `<button type="button" class="btn w-done" id="wDone">Done</button>`);
  const closeFilters = () => { filters.classList.remove("open"); $("filterToggle").setAttribute("aria-expanded", "false"); };
  $("wDone").addEventListener("click", closeFilters);
  document.addEventListener("click", (e) => {
    if (view.on && filters.classList.contains("open") && !filters.contains(e.target) && !e.target.closest("#filterToggle")) closeFilters();
  });

  // ---------- Switching views ----------
  function setView(name, push = true) {
    view.on = name === "world";
    document.body.classList.toggle("world-mode", view.on);
    $("timeline").hidden = view.on;
    W.hidden = !view.on;
    document.querySelectorAll(".view-switch button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === name));
    if (push) history.replaceState(null, "", view.on ? "#world" : location.pathname + location.search);
    if (view.on) { if (view.dirty || !view.rows.length) build(); schedule(); }
    else $("wLine").hidden = true;
  }
  document.querySelector(".view-switch").addEventListener("click", (e) => {
    const b = e.target.closest("[data-view]");
    if (!b) return;
    setView(b.dataset.view);
    document.querySelector(".views").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  R.onRender(() => { view.dirty = true; if (view.on) keepYear(build); });

  // ---------- Controls inside the World view ----------
  W.addEventListener("click", (e) => {
    const head = e.target.closest("[data-lane]");
    if (head) {
      const id = head.dataset.lane;
      if (view.lanes.has(id)) { if (view.lanes.size > 1) view.lanes.delete(id); } else view.lanes.add(id);
      return keepYear(build);
    }
    const c = e.target.closest(".w-card");
    if (c) return openDetail(c.dataset.id);
    const ev = e.target.closest(".w-ev");
    if (ev) {
      $("wDetailBody").innerHTML = `<div class="w-evd"><p class="w-evy">${esc(ev.dataset.when)}</p><p>${esc(ev.dataset.text)}</p></div>`;
      $("wDetail").showModal();
    }
  });
  $("wIn").addEventListener("click", () => zoomBy(1));
  $("wOut").addEventListener("click", () => zoomBy(-1));
  function zoomBy(d) {
    const i = Math.max(0, Math.min(ZOOMS.length - 1, ZOOMS.indexOf(view.zoom) + d));
    view.zoom = ZOOMS[i];
    $("wIn").disabled = i === ZOOMS.length - 1;
    $("wOut").disabled = i === 0;
    keepYear(build);
  }
  $("wJump").addEventListener("change", (e) => {
    const era = D.ERAS.find((x) => x.id === e.target.value);
    e.target.value = "";
    if (!era) return;
    // Land on the first row at or after the era's start
    const row = view.rows.find((r) => r.year >= era.from) || view.rows[view.rows.length - 1];
    if (row) scrollToYear(row.year, "auto");
  });

  const byId = Object.fromEntries(D.TITLES.map((t) => [t.id, t]));
  function openDetail(id) {
    const t = byId[id];
    if (!t) return;
    $("wDetailBody").innerHTML = R.card(t).replace(` id="t-${esc(t.id)}"`, "");
    $("wDetail").showModal();
  }
  // Clicks inside the detail card: real people filter both views; "same people" links jump within the World view
  $("wDetail").addEventListener("click", (e) => {
    if (e.target === $("wDetail")) return $("wDetail").close();
    if (e.target.closest("[data-figure]")) return $("wDetail").close();
    const j = e.target.closest("[data-jump]");
    if (j) {
      e.preventDefault(); e.stopPropagation();
      $("wDetail").close();
      let c = $("wLanes").querySelector(`.w-card[data-id="${CSS.escape(j.dataset.jump)}"]`);
      if (!c) return openDetail(j.dataset.jump);
      scrollTo({ top: c.getBoundingClientRect().top + scrollY - innerHeight * LINE_AT, behavior: "smooth" });
      c.classList.add("flash");
      setTimeout(() => c.classList.remove("flash"), 1800);
    }
  });

  if (location.hash === "#world") setView("world", false);
}
