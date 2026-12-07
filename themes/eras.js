/* Changes the page background to the scene of the era under the middle of the screen. */
{
  const D = window.TIMELINE_DATA;
  const label = Object.fromEntries(D.ERAS.map((e) => [e.id, e.label]));
  const wrap = document.createElement("div");
  wrap.className = "scenes";
  wrap.setAttribute("aria-hidden", "true");
  wrap.innerHTML = D.ERAS.map((e) => `<div class="scene" data-s="${e.id}"></div>`).join("");
  document.body.prepend(wrap);
  const now = document.createElement("div");
  now.className = "now";
  now.setAttribute("aria-hidden", "true");
  document.body.append(now);

  let current = "";
  const show = (id) => {
    if (id === current) return;
    current = id;
    document.body.dataset.scene = id;
    wrap.querySelectorAll(".scene").forEach((s) => s.classList.toggle("on", s.dataset.s === id));
    now.textContent = label[id] || "";
  };
  const pick = () => {
    const mid = innerHeight * 0.45;
    let id = "cosmos", inTimeline = false;
    for (const sec of document.querySelectorAll(".era")) {
      const r = sec.getBoundingClientRect();
      if (r.top <= mid) { id = sec.dataset.era; inTimeline = r.bottom > 0; }
      else break;
    }
    show(id);
    now.classList.toggle("show", inTimeline);
  };
  let queued = false;
  const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; pick(); }); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  new MutationObserver(onScroll).observe(document.getElementById("timeline"), { childList: true });
  pick();
}
