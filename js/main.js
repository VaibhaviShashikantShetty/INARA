(() => {
  const $ = s => document.querySelector(s), root = document.documentElement;

  /* Navigation */
  const hd = $("#hd"), bg = $("#bg");
  const toggle = o => { hd.classList.toggle("open", o); root.classList.toggle("lock", o); bg.setAttribute("aria-expanded", o); bg.setAttribute("aria-label", o ? "Close menu" : "Open menu"); };
  bg.addEventListener("click", () => toggle(!hd.classList.contains("open")));
  document.querySelectorAll("#nv a").forEach(a => a.addEventListener("click", () => toggle(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") toggle(false); });
  const onScroll = () => hd.classList.toggle("s", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* Section reveal */
  const rv = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
    rv.forEach(r => io.observe(r));
  } else rv.forEach(r => r.classList.add("in"));

  /* Menu: one Polaroid per category, dishes open in a dialog */
  const grid = $("#menuGrid"), dlg = $("#menuDialog"), tilt = [-3, 2.2, -1.8, 3, -2.4, 1.6, -1.2, 2.6, -2, 1.4];
  function photo(c) {
    const box = document.createElement("div"); box.className = "ph";
    const img = new Image(); img.alt = c.alt; img.loading = "lazy"; img.width = img.height = 400;
    img.onerror = () => { img.remove(); box.classList.add("noimg"); };
    img.src = c.img; box.append(img); return box;
  }
  window.MENU.forEach((c, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "card"; b.style.setProperty("--r", tilt[i % tilt.length] + "deg");
    b.setAttribute("aria-haspopup", "dialog");
    b.setAttribute("aria-label", `${c.name}, ${c.items.length} dishes. Open list`);
    const fig = document.createElement("figure"), cap = document.createElement("figcaption");
    cap.innerHTML = `<strong></strong><small>${c.items.length} dishes</small>`; cap.firstChild.textContent = c.name;
    fig.append(photo(c), cap); b.append(fig);
    b.addEventListener("click", () => open(c));
    grid.append(b);
  });
  function open(c) {
    $("#dt").textContent = c.name;
    const p = $("#dp"); p.replaceChildren(photo(c));
    $("#dl").replaceChildren(...c.items.map(d => Object.assign(document.createElement("li"), { textContent: d })));
    dlg.showModal(); root.classList.add("lock"); dlg.scrollTop = 0;
  }
  dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); });
  dlg.addEventListener("close", () => root.classList.remove("lock"));

  $("#yr").textContent = new Date().getFullYear();
})();
