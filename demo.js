(() => {
  const viewport = document.getElementById("demo-viewport");
  if (!viewport) return;

  const island = document.getElementById("dynamic-island");
  const diExpanded = document.getElementById("di-expanded");
  const diClock = document.getElementById("di-clock");
  const diProgress = document.getElementById("di-progress-bar");
  const diPlayBtn = document.getElementById("di-play-btn");
  const diLyric = document.getElementById("di-lyric");
  const diTimerDisplay = document.getElementById("di-timer-display");
  const cc = document.getElementById("demo-cc");
  const spotlight = document.getElementById("demo-spotlight");
  const spInput = document.getElementById("sp-input");
  const spResults = document.getElementById("sp-results");
  const launchpad = document.getElementById("demo-launchpad");
  const lpGrid = document.getElementById("lp-grid");
  const dock = document.getElementById("demo-dock");
  const brightInput = document.getElementById("cc-bright");
  const blurInput = document.getElementById("cc-blur");
  const widgetDate = document.getElementById("widget-date");

  const apps = [
    { name: "Marine Settings", cat: "System", icon: "⚙", bg: "linear-gradient(135deg,#64748b,#334155)" },
    { name: "Dynamic Island", cat: "Media", icon: "♪", bg: "linear-gradient(135deg,#a78bfa,#7c3aed)" },
    { name: "Quick Search", cat: "Productivity", icon: "⌕", bg: "linear-gradient(135deg,#fb923c,#ea580c)" },
    { name: "Live Wallpaper", cat: "Personalize", icon: "✦", bg: "linear-gradient(135deg,#38bdf8,#2563eb)" },
    { name: "Widgets", cat: "Desktop", icon: "◫", bg: "linear-gradient(135deg,#34d399,#059669)" },
    { name: "File Shelf", cat: "Transfer", icon: "▤", bg: "linear-gradient(135deg,#f472b6,#db2777)" },
    { name: "Window Switcher", cat: "Alt+Tab", icon: "⧉", bg: "linear-gradient(135deg,#60a5fa,#4f46e5)" },
    { name: "Updates", cat: "v1.0.0", icon: "↻", bg: "linear-gradient(135deg,#22d3ee,#0284c7)" },
  ];

  // Populate Launchpad
  if (lpGrid) {
    lpGrid.innerHTML = apps
      .map(
        (a) =>
          `<div class="lp-app"><div class="lp-icon" style="background:${a.bg}">${a.icon}</div><span>${a.name}</span></div>`
      )
      .join("");
  }

  // Spotlight filtering
  function renderSpotlight(query = "") {
    if (!spResults) return;
    const q = query.trim().toLowerCase();
    const list = apps.filter(
      (a) => !q || a.name.toLowerCase().includes(q) || a.cat.toLowerCase().includes(q)
    );
    spResults.innerHTML =
      list
        .map(
          (a) =>
            `<div class="sp-item"><span>${a.icon} &nbsp;${a.name}</span><small>${a.cat}</small></div>`
        )
        .join("") || `<div class="sp-item"><span>No results</span></div>`;
  }
  renderSpotlight();
  spInput?.addEventListener("input", () => renderSpotlight(spInput.value));

  function closeOverlays(except = "") {
    if (except !== "cc" && cc) cc.hidden = true;
    if (except !== "spotlight" && spotlight) spotlight.hidden = true;
    if (except !== "launchpad" && launchpad) launchpad.hidden = true;
    if (except !== "island" && island) {
      island.classList.remove("is-open");
      island.setAttribute("aria-expanded", "false");
      if (diExpanded) diExpanded.hidden = true;
    }
  }

  function toggleIsland(forceOpen) {
    if (!island || !diExpanded) return;
    const open = forceOpen !== undefined ? forceOpen : !island.classList.contains("is-open");
    closeOverlays(open ? "island" : "");
    island.classList.toggle("is-open", open);
    island.setAttribute("aria-expanded", String(open));
    diExpanded.hidden = !open;
  }

  function toggleCc() {
    const show = cc.hidden;
    closeOverlays(show ? "cc" : "");
    cc.hidden = !show;
  }

  function toggleSpotlight() {
    const show = spotlight.hidden;
    closeOverlays(show ? "spotlight" : "");
    spotlight.hidden = !show;
    if (show) setTimeout(() => spInput?.focus(), 40);
  }

  function toggleLaunchpad() {
    const show = launchpad.hidden;
    closeOverlays(show ? "launchpad" : "");
    launchpad.hidden = !show;
  }

  function setGlassMode(mode) {
    viewport.dataset.glassMode = mode;
    viewport.querySelectorAll(".cc-seg").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.mode === mode);
    });
  }

  function cycleGlassMode() {
    const order = ["glass", "dark", "light"];
    const idx = order.indexOf(viewport.dataset.glassMode || "glass");
    setGlassMode(order[(idx + 1) % order.length]);
  }

  // Dynamic Island interactions
  island?.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-di-tab]");
    if (tab) {
      e.stopPropagation();
      const target = tab.dataset.diTab;
      island.querySelectorAll("[data-di-tab]").forEach((t) => t.classList.toggle("is-active", t === tab));
      island.querySelectorAll("[data-di-pane]").forEach((p) => p.classList.toggle("is-active", p.dataset.diPane === target));
      return;
    }
    if (e.target.closest("#di-play-btn")) {
      e.stopPropagation();
      playing = !playing;
      if (diPlayBtn) diPlayBtn.textContent = playing ? "❚❚" : "▶";
      return;
    }
    toggleIsland();
  });

  // Menu bar buttons
  document.getElementById("mb-cc-btn")?.addEventListener("click", toggleCc);
  document.getElementById("mb-search-btn")?.addEventListener("click", toggleSpotlight);
  document.getElementById("lp-close")?.addEventListener("click", () => (launchpad.hidden = true));
  document.getElementById("mb-logo-btn")?.addEventListener("click", cycleGlassMode);

  // Control center toggles & sliders
  viewport.querySelectorAll("[data-cc-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => btn.classList.toggle("is-on"));
  });
  viewport.querySelectorAll(".cc-seg").forEach((btn) => {
    btn.addEventListener("click", () => setGlassMode(btn.dataset.mode));
  });
  brightInput?.addEventListener("input", () => {
    viewport.style.setProperty("--demo-bright", `${brightInput.value / 100}`);
  });
  blurInput?.addEventListener("input", () => {
    viewport.style.setProperty("--glass-blur", `${blurInput.value}px`);
  });

  // Dock fisheye magnification
  if (dock) {
    const items = Array.from(dock.querySelectorAll(".dock-item"));
    dock.addEventListener("mousemove", (e) => {
      items.forEach((item) => {
        const rect = item.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const dist = Math.abs(e.clientX - center);
        const scale = Math.max(1, 1.48 - dist / 150);
        const lift = (scale - 1) * 18;
        item.style.transform = `translateY(${-lift}px) scale(${scale.toFixed(3)})`;
      });
    });
    dock.addEventListener("mouseleave", () => {
      items.forEach((item) => {
        item.style.transform = "";
      });
    });
    items.forEach((item) => {
      item.addEventListener("click", () => {
        const action = item.dataset.dockAction;
        if (action === "launchpad") toggleLaunchpad();
        else if (action === "island") toggleIsland();
        else if (action === "spotlight") toggleSpotlight();
        else if (action === "cc") toggleCc();
        else if (action === "theme") cycleGlassMode();
        else if (action === "download") {
          document.getElementById("download")?.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  // Tour chips
  document.querySelectorAll("[data-tour]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const t = chip.dataset.tour;
      if (t === "island") toggleIsland(true);
      else if (t === "cc") toggleCc();
      else if (t === "spotlight") toggleSpotlight();
      else if (t === "launchpad") toggleLaunchpad();
      else if (t === "cycle-mode") cycleGlassMode();
    });
  });

  // Close overlays when clicking blank wallpaper
  viewport.addEventListener("click", (e) => {
    if (e.target === viewport || e.target.classList.contains("demo-wallpaper") || e.target.classList.contains("demo-wallpaper-tint")) {
      closeOverlays();
    }
  });

  // Live clock, simulated progress & lyrics
  let playing = true;
  let pct = 42;
  let timerSec = 25 * 60;
  const lyrics = [
    "“Ánh sáng phản chiếu qua lớp kính mờ trên Windows…”",
    "“Nhẹ nhàng ~7 MB RAM, mượt từng chuyển động Dock…”",
    "“Dynamic Island đồng bộ nhạc & phụ đề YouTube…”",
  ];
  let lyricIdx = 0;

  function tickClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    if (diClock) diClock.textContent = `${hh}:${mm}`;
    if (widgetDate) {
      const d = now.getDate();
      const m = now.getMonth() + 1;
      widgetDate.textContent = `${d}/${m}/${now.getFullYear()}`;
    }
  }
  tickClock();
  setInterval(tickClock, 15000);

  setInterval(() => {
    if (playing) {
      pct = (pct + 2) % 100;
      if (diProgress) diProgress.style.width = `${pct}%`;
      if (pct % 20 === 0 && diLyric) {
        lyricIdx = (lyricIdx + 1) % lyrics.length;
        diLyric.textContent = lyrics[lyricIdx];
      }
      timerSec = timerSec > 0 ? timerSec - 1 : 25 * 60;
      if (diTimerDisplay) {
        const m = String(Math.floor(timerSec / 60)).padStart(2, "0");
        const s = String(timerSec % 60).padStart(2, "0");
        diTimerDisplay.textContent = `${m}:${s}`;
      }
    }
  }, 1000);
})();
