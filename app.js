(() => {
  const cfg = window.MWM_CONFIG || {
    repo: "twhunq/marine-winmac",
    assetName: "MarineWinMac-Setup-x64.exe",
    videoUrl: "",
    videoPoster: "./assets/showcase/desktop-live.jpg",
    defaultLang: "vi",
  };

  const STAGE_SLIDES = [
    "./assets/showcase/desktop-live.jpg",
    "./assets/showcase/desktop-bloom.jpg",
  ];

  const SETTINGS_SLIDES = [
    "./assets/showcase/settings-appearance.jpg",
    "./assets/showcase/settings-wallpaper.jpg",
    "./assets/showcase/settings-closefx.jpg",
    "./assets/showcase/settings-about.jpg",
  ];

  const CLOSE_FX = [
    { id: "snow", vi: "Tan như tuyết bay", en: "Snow dissolve" },
    { id: "shatter", vi: "Vỡ kính từ con trỏ", en: "Shatter" },
    { id: "vortex", vi: "Hố đen xoáy lốc", en: "Vortex" },
    { id: "fade", vi: "Lướt không gian 3D", en: "Fade & scale" },
    { id: "fire", vi: "Thiêu rụi lửa cháy", en: "Fire burn" },
    { id: "crt", vi: "Tắt TV cổ điển", en: "CRT TV off" },
    { id: "stardust", vi: "Tan thành bụi sao", en: "Stardust snap" },
    { id: "glitch", vi: "Nhiễu sóng TV Glitch", en: "Cyber glitch" },
    { id: "portal", vi: "Cổng không gian", en: "Magic portal" },
    { id: "origami", vi: "Gấp giấy 3D", en: "3D origami fold" },
    { id: "shockwave", vi: "Sóng xung kích 3D", en: "Shockwave burst" },
    { id: "sakura", vi: "Bão hoa anh đào", en: "Sakura breeze" },
    { id: "energize", vi: "Chùm năng lượng Sci-Fi", en: "Energize beam" },
    { id: "hexagon", vi: "Lưới lục giác Sci-Fi", en: "Hexagon grid" },
    { id: "wisps", vi: "Đom đóm ma thuật", en: "Fairy wisps" },
    { id: "matrix", vi: "Mưa mã Matrix", en: "Matrix rain" },
    { id: "doom", vi: "Tan chảy kiểu Doom", en: "Doom melt" },
  ];

  const I18N = {
    vi: {
      pageTitle: "Marine WinMac — macOS Liquid Glass cho Windows",
      navHighlights: "Tính năng",
      navCloseFx: "Hiệu ứng",
      navSettings: "Tùy biến",
      navFaq: "Hỏi đáp",
      navCta: "Tải miễn phí",
      eyebrowOs: "Windows 10 & 11",
      eyebrowFree: "Miễn phí",
      heroTitle: "macOS Liquid Glass. Nay trên Windows.",
      heroLead: "Biến màn hình Windows quen thuộc thành không gian kính lỏng mượt mà — siêu nhẹ chỉ khoảng 7 MB RAM.",
      heroDlBtn: "Tải miễn phí (.exe)",
      heroExplore: "Xem giao diện thực tế ↓",
      stageDark: "Tối · Hình nền động",
      stageLight: "Sáng · Bloom",
      zoomLabel: "Phóng to",
      m1Val: "~7 MB RAM",
      m1Lbl: "Nhẹ suốt cả ngày",
      m2Val: "12 Tiện ích",
      m2Lbl: "Trực quan ngay màn hình",
      m3Val: "17 Hiệu ứng",
      m3Lbl: "Đóng cửa sổ mượt mà",
      m4Val: "100% An toàn",
      m4Lbl: "Không đụng tệp hệ thống",
      notchEyebrow: "Dynamic Island",
      notchTitle: "Mọi thao tác nhanh. Ngay đỉnh màn hình.",
      notchLead: "Tập trung nghe nhạc, thả tệp nhanh và theo dõi hẹn giờ — luôn sẵn sàng mà không che khuất công việc.",
      n1Title: "Nghe nhạc & Phụ đề YouTube",
      n1Desc: "Điều khiển phát nhạc, xem lời bài hát và phụ đề trực tiếp mà không cần chuyển cửa sổ.",
      n2Title: "Kệ tệp kéo thả",
      n2Desc: "Thả nhanh hình ảnh, tài liệu vào đỉnh màn hình để chuyển giữa các ứng dụng trong tích tắc.",
      n3Title: "Hẹn giờ một chạm",
      n3Desc: "Đếm ngược tập trung ngay trên thanh trạng thái, luôn gọn gàng và dễ theo dõi.",
      bentoEyebrow: "Gọn gàng & tinh tế",
      bentoTitle: "Mọi thứ bạn cần. Vừa vặn trong tầm mắt.",
      ccTag: "Bảng điều khiển",
      ccDesc: "Wi-Fi, Bluetooth, độ sáng, âm thanh và chế độ Tập trung — tất cả trong một bảng điều khiển kính mờ quen thuộc.",
      wTag: "Màn hình chính",
      wTitle: "12 Tiện ích sống động",
      wDesc: "Cập nhật ngay trên màn hình với lớp kính phủ tuyết tinh xảo và thông tin dễ nhìn.",
      wItem1: "Đồng hồ Cực quang & dự báo thời tiết theo giờ",
      wItem2: "Lịch ngày, hiệu ứng tuyết rơi & cảnh quan động",
      wItem3: "Theo dõi pin, mức CPU và RAM trực quan",
      cKicker: "Siêu nhẹ mỗi ngày",
      cCap: "Hoạt động êm ái suốt cả ngày mà máy vẫn thoáng mượt.",
      cTitle: "Nhẹ đến bất ngờ. Gọn gàng mỗi ngày.",
      cItem1: "Tự tạm dừng khi chơi game hoặc xem phim toàn màn hình",
      cItem2: "17 hiệu ứng đóng cửa sổ mượt mà theo sở thích",
      cItem3: "Tắt bật tức thì, gỡ cài đặt sạch hoàn toàn",
      fxEyebrow: "17 hiệu ứng đóng cửa sổ",
      fxTitle: "Đóng cửa sổ cũng thật đã mắt.",
      fxLead: "Mỗi lần nhấn nút đỏ đóng ứng dụng hay tab cửa sổ, chọn ngay hiệu ứng yêu thích — bấm thử trực tiếp bên dưới.",
      fxHint: "Bấm nút đỏ ● trên cửa sổ hoặc chọn hiệu ứng bên dưới",
      fxReplay: "Xem thử lại",
      fxAria: "Xem thử hiệu ứng đóng cửa sổ",
      fxGridAria: "Danh sách 17 hiệu ứng đóng cửa sổ",
      setEyebrow: "Tùy biến toàn diện",
      setTitle: "Mọi cài đặt trong một cửa sổ duy nhất.",
      setLead: "Thiết kế quen thuộc, rõ ràng và dễ làm quen ngay từ lần mở đầu tiên.",
      expTab0: "Giao diện",
      expTab1: "Hình nền động",
      expTab2: "Quản lý cửa sổ",
      expTab3: "Tự động cập nhật",
      expDesc0: "Chọn tỷ lệ hiển thị, chế độ Tự động / Sáng / Tối, màu nhấn và 4 kiểu biểu tượng (Mặc định, Tối, Trong suốt, Tô màu).",
      expDesc1: "Dùng video MP4, MOV, MKV, WebM hoặc ảnh sắc nét làm hình nền sống động cho màn hình chính.",
      expDesc2: "Chuyển cửa sổ mượt với Alt+Tab kiểu macOS, phím tắt tổng quan, nhấn nền ẩn cửa sổ và xem trước trực tiếp.",
      expDesc3: "Luôn nhận bản cải tiến mới nhất trực tiếp ngay trong phần Cài đặt, hoàn toàn chủ động.",
      faqEyebrow: "Giải đáp nhanh",
      faqTitle: "Câu hỏi thường gặp",
      q1: "Có làm nặng máy hay ảnh hưởng khi chơi game không?",
      a1: "Không. Marine WinMac chỉ dùng khoảng 7 MB RAM khi hoạt động nền và tự động tạm dừng hiệu ứng mỗi khi bạn mở game hoặc ứng dụng toàn màn hình.",
      q2: "Có chỉnh sửa tệp hệ thống hay gây lỗi Windows không?",
      a2: "Hoàn toàn không. Ứng dụng không can thiệp hay thay thế tệp gốc của Windows. Bạn có thể tắt bất kỳ lúc nào hoặc gỡ cài đặt sạch sẽ như phần mềm thông thường.",
      q3: "Hỗ trợ những phiên bản Windows nào?",
      a3: "Marine WinMac hỗ trợ Windows 10 (bản 22H2 trở lên) và Windows 11 64-bit, tương thích tốt với cả màn hình thường lẫn màn hình độ phân giải cao.",
      q4: "Marine WinMac có miễn phí không?",
      a4: "Có. Phần mềm hoàn toàn miễn phí cho mục đích sử dụng cá nhân và phi thương mại, kèm tính năng tự động cập nhật bản cải tiến mới ngay trong Cài đặt.",
      q5: "Tại sao Windows hiện cảnh báo SmartScreen khi cài đặt?",
      a5: "Đây là thông báo mặc định của Windows với các phần mềm độc lập mới phát hành chưa đăng ký chứng chỉ doanh nghiệp. Bạn có thể đối chiếu mã SHA-256 ở mục tải xuống rồi chọn More info → Run anyway để cài đặt.",
      dlTitle: "Làm mới màn hình Windows ngay hôm nay.",
      dlOs: "Windows 10 & 11 (64-bit)",
      dlFree: "Miễn phí",
      dlPrimaryBtn: "Tải miễn phí (.exe)",
      trustSummary: "Hướng dẫn mở SmartScreen & mã SHA-256",
      trustNoteHtml: "Nếu Windows SmartScreen hiện lên, chọn <strong>More info</strong> → <strong>Run anyway</strong> để tiếp tục cài đặt.",
      copyBtn: "Chép",
      copiedBtn: "Đã chép!",
      closeAria: "Đóng",
      stageAria: "Xem toàn màn hình",
      settingsAria: "Phóng to ảnh cài đặt",
    },
    en: {
      pageTitle: "Marine WinMac — macOS Liquid Glass for Windows",
      navHighlights: "Features",
      navCloseFx: "Effects",
      navSettings: "Customize",
      navFaq: "FAQ",
      navCta: "Download free",
      eyebrowOs: "Windows 10 & 11",
      eyebrowFree: "Free",
      heroTitle: "macOS Liquid Glass. Now on Windows.",
      heroLead: "Transform your familiar Windows desktop into a smooth liquid-glass workspace — featherlight at around 7 MB RAM.",
      heroDlBtn: "Download free (.exe)",
      heroExplore: "See it in action ↓",
      stageDark: "Dark · Live Wallpaper",
      stageLight: "Light · Bloom",
      zoomLabel: "Zoom",
      m1Val: "~7 MB RAM",
      m1Lbl: "Effortless all day",
      m2Val: "12 Widgets",
      m2Lbl: "At a glance on desktop",
      m3Val: "17 Effects",
      m3Lbl: "Smooth window closing",
      m4Val: "100% Safe",
      m4Lbl: "Leaves system files intact",
      notchEyebrow: "Dynamic Island",
      notchTitle: "Every quick action. Right at the top.",
      notchLead: "Control music, drop files, and run focus timers — always within reach without getting in your way.",
      n1Title: "Music & YouTube Captions",
      n1Desc: "Control playback, read lyrics, and follow live captions right from the top without switching windows.",
      n2Title: "Drag-and-Drop Shelf",
      n2Desc: "Toss images and documents onto the top bar to move them between apps in seconds.",
      n3Title: "One-Tap Focus Timer",
      n3Desc: "Keep a subtle countdown running at the top of your screen, neat and easy to glance at.",
      bentoEyebrow: "Clean & refined",
      bentoTitle: "Everything you need. Perfectly framed.",
      ccTag: "Quick Controls",
      ccDesc: "Wi-Fi, Bluetooth, brightness, volume, and Focus mode — all inside one familiar frosted-glass control panel.",
      wTag: "Desktop",
      wTitle: "12 Live Widgets",
      wDesc: "Always up to date on your desktop with delicate frost-glass styling and crisp readability.",
      wItem1: "Aurora Clock & hourly weather forecast",
      wItem2: "Daily calendar, gentle snowfall & live scenes",
      wItem3: "Clean battery, CPU, and RAM readouts",
      cKicker: "Featherlight daily",
      cCap: "Runs quietly all day while keeping your PC snappy.",
      cTitle: "Surprisingly light. Tidy every day.",
      cItem1: "Auto-pauses when gaming or watching fullscreen video",
      cItem2: "17 smooth window-closing effects to pick from",
      cItem3: "Toggle off anytime, uninstalls completely cleanly",
      fxEyebrow: "17 Window Close Effects",
      fxTitle: "Even closing a window feels magical.",
      fxLead: "Every time you hit the red close button on an app or window, pick your favorite animation — try them live below.",
      fxHint: "Click the red ● button on the window or pick an effect below",
      fxReplay: "Replay",
      fxAria: "Preview window close effect",
      fxGridAria: "17 window close effects",
      setEyebrow: "Full customization",
      setTitle: "Every setting in one clean window.",
      setLead: "Familiar, clear, and effortless from the very first launch.",
      expTab0: "Appearance",
      expTab1: "Live Wallpaper",
      expTab2: "Window Manager",
      expTab3: "Auto-Update",
      expDesc0: "Choose interface scale, Auto / Light / Dark mode, accent color, and 4 icon styles (Default, Dark, Clear, Tinted).",
      expDesc1: "Set MP4, MOV, MKV, WebM videos or crisp wallpapers as a vibrant moving desktop backdrop.",
      expDesc2: "Switch windows smoothly with macOS-style Alt+Tab, overview shortcuts, click-desktop-to-hide, and live previews.",
      expDesc3: "Get the latest refinements right inside Settings whenever you're ready.",
      faqEyebrow: "Quick answers",
      faqTitle: "Frequently asked questions",
      q1: "Does it slow down my PC or affect gaming?",
      a1: "No. Marine WinMac uses only around 7 MB of RAM in the background and automatically pauses visual effects whenever you launch a game or fullscreen app.",
      q2: "Does it modify Windows system files?",
      a2: "Not at all. It never replaces or alters core Windows files. You can turn it off anytime or uninstall it cleanly like any standard app.",
      q3: "Which versions of Windows are supported?",
      a3: "Marine WinMac supports Windows 10 (22H2 or later) and Windows 11 64-bit, working cleanly on both standard and high-DPI displays.",
      q4: "Is Marine WinMac free?",
      a4: "Yes. It is completely free for personal, noncommercial use and includes seamless updates right inside Settings.",
      q5: "Why does Windows SmartScreen appear on install?",
      a5: "That's standard for newly released independent apps without an enterprise certificate. You can verify the SHA-256 checksum below, then choose More info → Run anyway to install.",
      dlTitle: "Refresh your Windows desktop today.",
      dlOs: "Windows 10 & 11 (64-bit)",
      dlFree: "Free",
      dlPrimaryBtn: "Download free (.exe)",
      trustSummary: "SmartScreen guide & SHA-256 checksum",
      trustNoteHtml: "If Windows SmartScreen appears, select <strong>More info</strong> → <strong>Run anyway</strong> to continue installing.",
      copyBtn: "Copy",
      copiedBtn: "Copied!",
      closeAria: "Close",
      stageAria: "View fullscreen",
      settingsAria: "Zoom settings preview",
    },
  };

  let lang = localStorage.getItem("mwm_lang") || cfg.defaultLang || "vi";
  if (lang !== "vi" && lang !== "en") lang = "vi";
  let manifestData = null;
  let stageIdx = 0;
  let expIdx = 0;

  const bannerVideo = document.getElementById("banner-live-video");
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbClose = document.getElementById("lb-close");

  function syncStage() {
    document.querySelectorAll("[data-stage-media]").forEach((el) => {
      el.classList.toggle("is-active", Number(el.dataset.stageMedia) === stageIdx);
    });
    document.querySelectorAll("[data-stage-slide]").forEach((btn) => {
      const active = Number(btn.dataset.stageSlide) === stageIdx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    if (bannerVideo) {
      if (stageIdx === 0) {
        bannerVideo.play().catch(() => {});
      } else {
        bannerVideo.pause();
      }
    }
  }

  function syncExplorer() {
    document.querySelectorAll("[data-exp-media]").forEach((el) => {
      el.classList.toggle("is-active", Number(el.dataset.expMedia) === expIdx);
    });
    document.querySelectorAll("[data-exp-slide]").forEach((btn) => {
      const active = Number(btn.dataset.expSlide) === expIdx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const cap = document.getElementById("explorer-caption");
    if (cap) cap.textContent = I18N[lang][`expDesc${expIdx}`] || "";
  }

  function applyLang() {
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.title = dict.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    const trustNote = document.querySelector("[data-i18n='trustNote']");
    if (trustNote) trustNote.innerHTML = dict.trustNoteHtml;
    const lbBtn = document.getElementById("lang-toggle");
    if (lbBtn) lbBtn.textContent = lang === "vi" ? "EN" : "VI";
    if (lbClose) lbClose.setAttribute("aria-label", dict.closeAria);
    document.getElementById("stage-screen")?.setAttribute("aria-label", dict.stageAria);
    document.getElementById("explorer-stage")?.setAttribute("aria-label", dict.settingsAria);
    document.getElementById("closefx-canvas")?.setAttribute("aria-label", dict.fxAria);
    document.getElementById("fx-grid")?.setAttribute("aria-label", dict.fxGridAria);
    syncStage();
    syncExplorer();
    syncCloseFxLabels();
    renderManifest();
  }

  function formatSize(bytes) {
    return bytes > 0 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : "5.0 MB";
  }

  function renderManifest() {
    if (!manifestData) return;
    const tag = manifestData.tag || `v${manifestData.version}`;
    const sizeText = formatSize(manifestData.size);
    const url = manifestData.url || `https://github.com/${cfg.repo}/releases/latest/download/${cfg.assetName}`;
    const set = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.textContent = v;
    };
    set("hero-version", tag);
    set("hero-file-size", sizeText);
    set("dl-version", tag);
    set("dl-size", sizeText);
    ["hero-download-btn", "dl-primary-btn"].forEach((id) => {
      const a = document.getElementById(id);
      if (a) a.href = url;
    });
    const sr = document.getElementById("sha-row");
    const sv = document.getElementById("sha-value");
    if (manifestData.sha256 && sr && sv) {
      sv.textContent = manifestData.sha256;
      sr.hidden = false;
    }
  }

  async function loadReleaseInfo() {
    try {
      const res = await fetch("./release-manifest.json", { cache: "no-cache" });
      if (res.ok) {
        manifestData = await res.json();
        renderManifest();
      }
    } catch {}
    try {
      const ghRes = await fetch(`https://api.github.com/repos/${cfg.repo}/releases/latest`);
      if (!ghRes.ok) return;
      const rel = await ghRes.json();
      const asset = (rel.assets || []).find((a) => a.name === cfg.assetName);
      if (!asset) return;
      manifestData = {
        ...manifestData,
        tag: rel.tag_name || manifestData?.tag,
        size: asset.size || manifestData?.size,
        sha256: (asset.digest || "").replace(/^sha256:/, "") || manifestData?.sha256,
        url: asset.browser_download_url || manifestData?.url,
      };
      renderManifest();
    } catch {}
  }

  function parseYoutubeEmbed(url) {
    try {
      const u = new URL(url);
      if (u.hostname.includes("youtu.be")) {
        const id = u.pathname.replace("/", "");
        return id ? `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1` : null;
      }
      if (u.hostname.includes("youtube.com")) {
        const id = u.searchParams.get("v");
        return id ? `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1` : null;
      }
    } catch {}
    return null;
  }

  function initOptionalVideo() {
    const url = (cfg.videoUrl || "").trim();
    if (!url) return;
    const section = document.getElementById("video");
    const stage = document.getElementById("video-stage");
    if (!section || !stage) return;
    const yt = parseYoutubeEmbed(url);
    stage.innerHTML = yt
      ? `<iframe src="${yt}" title="Marine WinMac Demo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
      : `<video src="${url}" poster="${cfg.videoPoster || ""}" controls playsinline preload="metadata"></video>`;
    section.hidden = false;
  }

  function openLb(src, alt = "") {
    if (!lightbox || !lbImg || !src) return;
    lbImg.src = src;
    lbImg.alt = alt;
    lightbox.showModal();
  }

  function openStageMedia() {
    if (stageIdx === 0 && bannerVideo && bannerVideo.requestFullscreen) {
      bannerVideo.requestFullscreen().catch(() => openLb(STAGE_SLIDES[0], "Marine WinMac Desktop"));
      return;
    }
    openLb(STAGE_SLIDES[stageIdx], "Marine WinMac Desktop");
  }

  // Stage segmented control
  document.querySelectorAll("[data-stage-slide]").forEach((btn) => {
    btn.addEventListener("click", () => {
      stageIdx = Number(btn.dataset.stageSlide);
      syncStage();
    });
  });

  document.getElementById("stage-zoom-btn")?.addEventListener("click", openStageMedia);
  document.getElementById("stage-screen")?.addEventListener("click", openStageMedia);
  document.getElementById("stage-screen")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openStageMedia();
    }
  });

  // Settings Explorer tabs
  document.querySelectorAll("[data-exp-slide]").forEach((btn) => {
    btn.addEventListener("click", () => {
      expIdx = Number(btn.dataset.expSlide);
      syncExplorer();
    });
  });
  document.getElementById("explorer-stage")?.addEventListener("click", () => {
    openLb(SETTINGS_SLIDES[expIdx], "Marine WinMac Settings");
  });
  document.getElementById("explorer-stage")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLb(SETTINGS_SLIDES[expIdx], "Marine WinMac Settings");
    }
  });

  // Lightbox triggers
  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      const explicitSrc = el.getAttribute("data-lightbox-src");
      const img = el.querySelector("img");
      openLb(explicitSrc || img?.currentSrc || img?.src || "", img?.alt || "");
    });
  });
  lbClose?.addEventListener("click", () => lightbox?.close());
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  // SHA copy button
  document.getElementById("copy-sha")?.addEventListener("click", async () => {
    const val = document.getElementById("sha-value")?.textContent || "";
    if (!val) return;
    const btn = document.getElementById("copy-sha");
    try {
      await navigator.clipboard.writeText(val);
      if (btn) {
        btn.textContent = I18N[lang].copiedBtn;
        setTimeout(() => (btn.textContent = I18N[lang].copyBtn), 1600);
      }
    } catch {}
  });

  // Language toggle
  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    lang = lang === "vi" ? "en" : "vi";
    localStorage.setItem("mwm_lang", lang);
    applyLang();
  });

  // Adaptive navbar dark/light theme based on underlying section
  const navbar = document.getElementById("navbar");
  const darkSections = document.querySelectorAll(".chapter-dark, .chapter-download");
  function updateNavbarTheme() {
    if (!navbar) return;
    const probeY = 44;
    let overDark = false;
    darkSections.forEach((sec) => {
      const r = sec.getBoundingClientRect();
      if (r.top <= probeY && r.bottom >= probeY) overDark = true;
    });
    navbar.classList.toggle("is-dark", overDark);
  }
  window.addEventListener("scroll", updateNavbarTheme, { passive: true });
  window.addEventListener("resize", updateNavbarTheme, { passive: true });

  // Progressive scroll reveal
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Interactive 17 Window Close Effects Demo
  let fxIdx = 0;
  let fxDrawIdle = () => {};
  let fxTrigger = () => {};

  function fxLabel(fx) {
    return lang === "vi" ? fx.vi : fx.en;
  }

  function syncCloseFxLabels() {
    const active = CLOSE_FX[fxIdx] || CLOSE_FX[0];
    const nameEl = document.getElementById("fx-active-name");
    if (nameEl) nameEl.textContent = fxLabel(active);
    document.querySelectorAll(".fx-chip").forEach((btn, i) => {
      btn.textContent = fxLabel(CLOSE_FX[i]);
      const isAct = i === fxIdx;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });
    fxDrawIdle();
  }

  function initCloseFxDemo() {
    const grid = document.getElementById("fx-grid");
    const canvas = document.getElementById("closefx-canvas");
    if (!grid || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    grid.innerHTML = "";
    CLOSE_FX.forEach((fx, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fx-chip" + (i === fxIdx ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(i === fxIdx));
      btn.dataset.fxId = fx.id;
      btn.textContent = fxLabel(fx);
      btn.addEventListener("click", () => {
        fxIdx = i;
        syncCloseFxLabels();
        fxTrigger(CLOSE_FX[i].id);
      });
      grid.appendChild(btn);
    });

    const buf = document.createElement("canvas");
    const bctx = buf.getContext("2d");
    let cw = 1, ch = 1, dpr = 1;
    let winRect = { x: 0, y: 0, w: 0, h: 0 };
    let redDot = { x: 0, y: 0, r: 12 };
    let rafId = 0;
    let state = "idle"; // idle | play | reopen
    let activeFx = CLOSE_FX[0].id;
    let startTime = 0;
    let fxDuration = 900;
    let particles = [];
    let tiles = [];
    let strips = [];
    let origin = { u: 0.08, v: 0.08 };
    let hoverRed = false;

    const hash = (a, b) => {
      const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453123;
      return s - Math.floor(s);
    };

    const roundRect = (c, x, y, w, h, r) => {
      const rr = Math.min(r, w / 2, h / 2);
      c.beginPath();
      c.moveTo(x + rr, y);
      c.arcTo(x + w, y, x + w, y + h, rr);
      c.arcTo(x + w, y + h, x, y + h, rr);
      c.arcTo(x, y + h, x, y, rr);
      c.arcTo(x, y, x + w, y, rr);
      c.closePath();
    };

    function renderWindowBuffer() {
      const rw = Math.max(240, Math.round(winRect.w * dpr));
      const rh = Math.max(150, Math.round(winRect.h * dpr));
      if (buf.width !== rw || buf.height !== rh) {
        buf.width = rw;
        buf.height = rh;
      }
      bctx.save();
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = winRect.w;
      const h = winRect.h;
      const r = Math.min(18, w * 0.042);
      bctx.clearRect(0, 0, w, h);

      // Liquid glass base
      roundRect(bctx, 0, 0, w, h, r);
      const bg = bctx.createLinearGradient(0, 0, w * 0.2, h);
      bg.addColorStop(0, "rgba(255,255,255,0.94)");
      bg.addColorStop(1, "rgba(235,241,250,0.90)");
      bctx.fillStyle = bg;
      bctx.fill();
      bctx.save();
      bctx.clip();

      // Sidebar
      const sideW = Math.round(w * 0.28);
      bctx.fillStyle = "rgba(226, 234, 246, 0.78)";
      bctx.fillRect(0, 0, sideW, h);
      bctx.fillStyle = "rgba(0,0,0,0.06)";
      bctx.fillRect(sideW, 0, 1, h);

      // Title bar sheen
      const barH = Math.max(36, Math.round(h * 0.145));
      bctx.fillStyle = "rgba(255,255,255,0.52)";
      bctx.fillRect(sideW, 0, w - sideW, barH);
      bctx.fillStyle = "rgba(0,0,0,0.06)";
      bctx.fillRect(sideW, barH, w - sideW, 1);

      // Traffic lights
      const dotR = Math.max(5.5, Math.min(7.5, h * 0.023));
      const dotY = Math.round(barH * 0.56);
      const dotStart = Math.max(16, w * 0.042);
      const dotGap = dotR * 3.1;
      const colors = ["#ff5f57", "#febc2e", "#28c840"];
      colors.forEach((col, i) => {
        bctx.beginPath();
        bctx.arc(dotStart + i * dotGap, dotY, dotR, 0, Math.PI * 2);
        bctx.fillStyle = col;
        bctx.fill();
        bctx.strokeStyle = "rgba(0,0,0,0.12)";
        bctx.lineWidth = 0.8;
        bctx.stroke();
      });

      // Sidebar rows
      const activeFxObj = CLOSE_FX[fxIdx] || CLOSE_FX[0];
      const padX = Math.max(12, sideW * 0.12);
      for (let i = 0; i < 4; i++) {
        const ry = barH + 14 + i * (h * 0.125);
        if (ry + 24 > h - 12) break;
        roundRect(bctx, padX, ry, sideW - padX * 2, Math.max(18, h * 0.088), 7);
        bctx.fillStyle = i === 0 ? "rgba(0,113,227,0.9)" : "rgba(15,23,42,0.07)";
        bctx.fill();
        roundRect(bctx, padX + 8, ry + Math.max(5, h * 0.026), Math.max(8, (sideW - padX * 2) * (0.48 + (i % 2) * 0.18)), Math.max(6, h * 0.028), 3);
        bctx.fillStyle = i === 0 ? "rgba(255,255,255,0.88)" : "rgba(15,23,42,0.18)";
        bctx.fill();
      }

      // Header title
      const cx = sideW + Math.max(16, w * 0.04);
      const cwInner = w - cx - Math.max(16, w * 0.04);
      bctx.fillStyle = "#1d1d1f";
      bctx.font = `600 ${Math.max(12, Math.round(h * 0.052))}px InterLocal, Segoe UI, sans-serif`;
      bctx.textBaseline = "middle";
      bctx.fillText(fxLabel(activeFxObj), cx, barH * 0.54, cwInner);

      // Content hero card
      const cardY = barH + Math.max(14, h * 0.06);
      const cardH = Math.round(h * 0.34);
      roundRect(bctx, cx, cardY, cwInner, cardH, 12);
      const cg = bctx.createLinearGradient(cx, cardY, cx + cwInner, cardY + cardH);
      cg.addColorStop(0, "#0071e3");
      cg.addColorStop(1, "#38bdf8");
      bctx.fillStyle = cg;
      bctx.fill();

      roundRect(bctx, cx + 16, cardY + cardH * 0.3, cwInner * 0.52, Math.max(8, cardH * 0.14), 5);
      bctx.fillStyle = "rgba(255,255,255,0.9)";
      bctx.fill();
      roundRect(bctx, cx + 16, cardY + cardH * 0.54, cwInner * 0.34, Math.max(6, cardH * 0.1), 4);
      bctx.fillStyle = "rgba(255,255,255,0.62)";
      bctx.fill();

      // Secondary cards
      const rowY = cardY + cardH + Math.max(12, h * 0.045);
      const rowH = Math.max(36, h - rowY - Math.max(16, h * 0.065));
      const colGap = 12;
      const colW = (cwInner - colGap) / 2;
      for (let i = 0; i < 2; i++) {
        const bx = cx + i * (colW + colGap);
        roundRect(bctx, bx, rowY, colW, rowH, 11);
        bctx.fillStyle = "rgba(255,255,255,0.82)";
        bctx.fill();
        bctx.strokeStyle = "rgba(15,23,42,0.06)";
        bctx.lineWidth = 1;
        bctx.stroke();
        roundRect(bctx, bx + 12, rowY + 12, colW * 0.62, Math.max(6, rowH * 0.13), 3);
        bctx.fillStyle = "rgba(15,23,42,0.18)";
        bctx.fill();
        roundRect(bctx, bx + 12, rowY + 26, colW * 0.42, Math.max(5, rowH * 0.1), 3);
        bctx.fillStyle = "rgba(0,113,227,0.28)";
        bctx.fill();
      }
      bctx.restore();

      // Outer specular rim
      roundRect(bctx, 0.5, 0.5, w - 1, h - 1, r);
      bctx.strokeStyle = "rgba(255,255,255,0.72)";
      bctx.lineWidth = 1.2;
      bctx.stroke();
      bctx.restore();

      redDot = {
        x: winRect.x + dotStart,
        y: winRect.y + dotY,
        r: Math.max(12, dotR * 2.2),
      };
    }

    function measure() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = rect.width;
      ch = rect.height;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      const barReserve = ch < 340 ? 60 : 82;
      const availH = Math.max(140, ch - barReserve - 24);
      const ww = Math.min(cw * 0.68, availH * 1.56, 560);
      const wh = Math.min(availH, ww / 1.56);
      winRect = {
        x: (cw - ww) / 2,
        y: Math.max(18, (ch - barReserve - wh) / 2 + 4),
        w: ww,
        h: wh,
      };
      renderWindowBuffer();
      if (state === "idle") drawWindow(1, 1);
    }

    function drawWindow(alpha = 1, scale = 1) {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);
      if (alpha > 0.001) {
        const cx = winRect.x + winRect.w / 2;
        const cy = winRect.y + winRect.h / 2;
        ctx.globalAlpha = alpha;
        ctx.translate(cx, cy);
        ctx.scale(scale, scale);
        ctx.shadowColor = "rgba(0,0,0,0.45)";
        ctx.shadowBlur = 34;
        ctx.shadowOffsetY = 16;
        ctx.drawImage(buf, -winRect.w / 2, -winRect.h / 2, winRect.w, winRect.h);
        ctx.shadowColor = "transparent";
        if (hoverRed && state === "idle") {
          ctx.beginPath();
          ctx.arc(redDot.x - cx, redDot.y - cy, 11, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(255,95,87,0.75)";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    function buildFxData(id) {
      particles = [];
      tiles = [];
      strips = [];
      const { x, y, w, h } = winRect;
      if (id === "shatter" || id === "vortex" || id === "shockwave" || id === "hexagon") {
        const cols = id === "hexagon" ? 10 : id === "shatter" ? 8 : 11;
        const rows = id === "hexagon" ? 6 : id === "shatter" ? 5 : 7;
        const tw = w / cols;
        const th = h / rows;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const cx = c + 0.5;
            const cy = r + 0.5;
            const dx = (cx / cols - 0.5) * w;
            const dy = (cy / rows - 0.5) * h;
            const dist = Math.hypot(cx / cols - origin.u, cy / rows - origin.v);
            tiles.push({
              x: c * tw,
              y: r * th,
              w: tw + 0.8,
              h: th + 0.8,
              dx,
              dy,
              dist,
              rnd: hash(c, r),
              vx: (hash(c + 3, r) - 0.5) * 320 + dx * 1.1,
              vy: (hash(c, r + 5) - 0.7) * 260 + dy * 0.8,
              rot: (hash(c + 9, r + 2) - 0.5) * 6,
            });
          }
        }
      }
      if (id === "doom" || id === "glitch" || id === "matrix") {
        const count = id === "glitch" ? 18 : id === "matrix" ? 28 : 34;
        for (let i = 0; i < count; i++) {
          strips.push({
            idx: i,
            rnd: hash(i, 7),
            delay: hash(i, 19) * 0.36,
            speed: 0.7 + hash(i, 29) * 1.1,
          });
        }
      }
      const pCount = id === "snow" || id === "sakura" || id === "stardust" || id === "wisps" ? 95 : 58;
      for (let i = 0; i < pCount; i++) {
        particles.push({
          px: x + hash(i, 1) * w,
          py: y + hash(i, 2) * h,
          vx: (hash(i, 3) - 0.5) * 180,
          vy: (hash(i, 4) - 0.5) * 180,
          size: 2 + hash(i, 5) * 5.5,
          delay: hash(i, 6) * 0.45,
          rot: hash(i, 8) * Math.PI * 2,
          seed: hash(i, 11),
        });
      }
    }

    function renderFrame(id, t) {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);
      const { x, y, w, h } = winRect;
      const cx = x + w / 2;
      const cy = y + h / 2;

      if (prefersReduced) {
        drawWindow(Math.max(0, 1 - t), 1 - t * 0.04);
        ctx.restore();
        return;
      }

      if (id === "fade") {
        const e = 1 - Math.pow(1 - t, 3);
        ctx.save();
        ctx.translate(cx, cy - e * 22);
        const s = 1 - e * 0.16;
        ctx.scale(s, s * (1 - e * 0.04));
        ctx.globalAlpha = Math.max(0, 1 - e);
        ctx.drawImage(buf, -w / 2, -h / 2, w, h);
        ctx.restore();
      } else if (id === "crt") {
        if (t < 0.48) {
          const p = t / 0.48;
          const sy = Math.max(0.014, 1 - p * p);
          const sx = 1 + p * 0.06;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.scale(sx, sy);
          ctx.drawImage(buf, -w / 2, -h / 2, w, h);
          ctx.fillStyle = `rgba(255,255,255,${p * 0.85})`;
          ctx.fillRect(-w / 2, -h / 2, w, h);
          ctx.restore();
        } else {
          const p = (t - 0.48) / 0.52;
          const lw = w * Math.max(0, 1 - p * 1.15);
          ctx.fillStyle = `rgba(255,255,255,${Math.max(0, 1 - p)})`;
          ctx.shadowColor = "#93c5fd";
          ctx.shadowBlur = 24;
          if (lw > 2) ctx.fillRect(cx - lw / 2, cy - 1.5, lw, 3);
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(0, 11 * (1 - p)), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (id === "origami") {
        const half = w / 2;
        const p1 = Math.min(1, t / 0.55);
        const p2 = Math.max(0, (t - 0.3) / 0.7);
        const foldX = Math.cos(p1 * Math.PI * 0.48);
        const foldY = Math.cos(p2 * Math.PI * 0.5);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, Math.max(0.02, foldY));
        ctx.globalAlpha = Math.max(0, 1 - p2);
        // Left panel
        ctx.save();
        ctx.scale(Math.max(0.02, foldX), 1);
        ctx.drawImage(buf, 0, 0, buf.width / 2, buf.height, -half, -h / 2, half, h);
        ctx.fillStyle = `rgba(0,0,0,${p1 * 0.35})`;
        ctx.fillRect(-half, -h / 2, half, h);
        ctx.restore();
        // Right panel
        ctx.save();
        ctx.scale(Math.max(0.02, foldX), 1);
        ctx.drawImage(buf, buf.width / 2, 0, buf.width / 2, buf.height, 0, -h / 2, half, h);
        ctx.fillStyle = `rgba(255,255,255,${p1 * 0.25})`;
        ctx.fillRect(0, -h / 2, half, h);
        ctx.restore();
        ctx.restore();
      } else if (id === "doom") {
        const sw = w / strips.length;
        strips.forEach((s) => {
          const p = Math.max(0, (t - s.delay * 0.7) / 0.72);
          const drop = p * p * (h + 140) * s.speed;
          ctx.globalAlpha = Math.max(0, 1 - p * 0.9);
          ctx.drawImage(
            buf,
            s.idx * (buf.width / strips.length),
            0,
            buf.width / strips.length + 1,
            buf.height,
            x + s.idx * sw,
            y + drop,
            sw + 0.8,
            h
          );
        });
      } else if (id === "glitch") {
        const sh = h / strips.length;
        strips.forEach((s) => {
          const jitter = Math.sin(t * 58 + s.idx * 9) * (18 + t * 90) * (s.rnd - 0.5) * 2;
          const visible = s.rnd > t * 1.15 - 0.08;
          if (!visible) return;
          ctx.globalAlpha = Math.max(0, 1 - t * 0.95);
          ctx.drawImage(
            buf,
            0,
            s.idx * (buf.height / strips.length),
            buf.width,
            buf.height / strips.length + 1,
            x + jitter,
            y + s.idx * sh,
            w,
            sh + 0.6
          );
          if (Math.abs(jitter) > 20) {
            ctx.fillStyle = s.idx % 2 ? "rgba(56,189,248,0.28)" : "rgba(244,63,94,0.26)";
            ctx.fillRect(x + jitter, y + s.idx * sh, w, sh * 0.55);
          }
        });
      } else if (id === "matrix") {
        const sw = w / strips.length;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - t * 1.2);
        ctx.drawImage(buf, x, y, w, h);
        ctx.restore();
        strips.forEach((s) => {
          const p = Math.max(0, (t - s.delay * 0.45) / 0.78);
          const headY = y + p * (h + 120) * s.speed;
          const grad = ctx.createLinearGradient(0, headY - 90, 0, headY);
          grad.addColorStop(0, "rgba(16,185,129,0)");
          grad.addColorStop(0.85, "rgba(52,211,153,0.92)");
          grad.addColorStop(1, "rgba(220,252,231,1)");
          ctx.fillStyle = grad;
          ctx.globalAlpha = Math.max(0, 1 - Math.max(0, t - 0.55) / 0.45);
          ctx.fillRect(x + s.idx * sw + sw * 0.25, headY - 90, Math.max(2, sw * 0.5), 90);
        });
      } else if (id === "shatter" || id === "shockwave" || id === "vortex" || id === "hexagon") {
        if (id === "shockwave") {
          const rr = t * Math.hypot(w, h) * 0.78;
          ctx.beginPath();
          ctx.arc(cx, cy, rr, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(125,211,252,${Math.max(0, (1 - t) * 0.9)})`;
          ctx.lineWidth = Math.max(1, 14 * (1 - t));
          ctx.stroke();
        }
        tiles.forEach((tl) => {
          const delay = id === "shatter" ? tl.dist * 0.25 : id === "hexagon" ? tl.rnd * 0.42 : tl.dist * 0.22;
          const p = Math.max(0, Math.min(1, (t - delay) / 0.68));
          const sx = (tl.x / w) * buf.width;
          const sy = (tl.y / h) * buf.height;
          const sw = (tl.w / w) * buf.width;
          const sh = (tl.h / h) * buf.height;
          ctx.save();
          if (id === "vortex") {
            const ang = p * p * 5.2 + tl.dist * 2.5;
            const rad = (1 - p) * Math.hypot(tl.dx, tl.dy);
            const tx = cx + Math.cos(Math.atan2(tl.dy, tl.dx) + ang) * rad;
            const ty = cy + Math.sin(Math.atan2(tl.dy, tl.dx) + ang) * rad;
            ctx.translate(tx, ty);
            ctx.rotate(p * 4.5);
            const sc = Math.max(0.05, 1 - p);
            ctx.scale(sc, sc);
          } else if (id === "hexagon") {
            ctx.translate(x + tl.x + tl.w / 2, y + tl.y + tl.h / 2);
            const sc = Math.max(0, 1 - p * p);
            ctx.scale(sc, sc);
          } else {
            ctx.translate(x + tl.x + tl.w / 2 + tl.vx * p * p, y + tl.y + tl.h / 2 + tl.vy * p + p * p * (id === "shatter" ? 360 : 40));
            ctx.rotate(tl.rot * p);
          }
          ctx.globalAlpha = Math.max(0, 1 - p);
          ctx.drawImage(buf, sx, sy, sw, sh, -tl.w / 2, -tl.h / 2, tl.w, tl.h);
          if (id === "hexagon" && p > 0.05 && p < 0.7) {
            ctx.strokeStyle = `rgba(56,189,248,${(1 - p) * 0.85})`;
            ctx.lineWidth = 1.5;
            ctx.strokeRect(-tl.w / 2, -tl.h / 2, tl.w, tl.h);
          }
          ctx.restore();
        });
        if (id === "vortex") {
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(0, 38 * Math.sin(t * Math.PI)), 0, Math.PI * 2);
          ctx.fillStyle = "rgba(124,58,237,0.45)";
          ctx.shadowColor = "#38bdf8";
          ctx.shadowBlur = 32;
          ctx.fill();
        }
      } else if (id === "portal") {
        const s = Math.max(0.02, 1 - Math.pow(t, 1.8));
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * 2.4);
        ctx.scale(s, s);
        ctx.globalAlpha = Math.max(0, 1 - t * 0.9);
        ctx.drawImage(buf, -w / 2, -h / 2, w, h);
        ctx.restore();
        const rr = Math.max(10, (Math.min(w, h) * 0.44) * Math.sin(t * Math.PI));
        ctx.beginPath();
        ctx.arc(cx, cy, rr, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(251,146,60,${Math.max(0, 1 - t * 0.6)})`;
        ctx.lineWidth = 5;
        ctx.shadowColor = "#f59e0b";
        ctx.shadowBlur = 24;
        ctx.stroke();
      } else if (id === "energize") {
        const bandW = w * (1 - t * 0.08);
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - t * 1.12);
        ctx.drawImage(buf, x, y, w, h);
        ctx.restore();
        const beamY = y + h * t;
        const grad = ctx.createLinearGradient(0, beamY - 26, 0, beamY + 26);
        grad.addColorStop(0, "rgba(56,189,248,0)");
        grad.addColorStop(0.5, `rgba(125,211,252,${Math.sin(t * Math.PI)})`);
        grad.addColorStop(1, "rgba(56,189,248,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(cx - bandW / 2, beamY - 26, bandW, 52);
        particles.forEach((p) => {
          const pp = Math.max(0, (t - p.delay * 0.5) / 0.7);
          ctx.globalAlpha = Math.max(0, Math.sin(Math.min(1, pp) * Math.PI));
          ctx.fillStyle = "#bae6fd";
          ctx.fillRect(p.px, p.py - pp * 120, 2.5, 16);
        });
      } else {
        // Clip sweep for snow, fire, stardust, sakura, wisps
        ctx.save();
        ctx.beginPath();
        if (id === "fire") {
          ctx.rect(x, y, w, Math.max(0, h * (1 - t * 1.05)));
        } else {
          ctx.rect(x + w * t * 0.85, y, Math.max(0, w * (1 - t * 1.05)), h);
        }
        ctx.clip();
        ctx.globalAlpha = Math.max(0, 1 - t * 0.65);
        ctx.drawImage(buf, x, y, w, h);
        ctx.restore();

        if (id === "fire") {
          const lineY = y + Math.max(0, h * (1 - t * 1.05));
          const fg = ctx.createLinearGradient(0, lineY - 22, 0, lineY + 14);
          fg.addColorStop(0, "rgba(251,146,60,0)");
          fg.addColorStop(0.6, `rgba(249,115,22,${Math.sin(t * Math.PI) * 0.9})`);
          fg.addColorStop(1, "rgba(254,240,138,0)");
          ctx.fillStyle = fg;
          ctx.fillRect(x, lineY - 22, w, 36);
        }

        particles.forEach((p) => {
          const pp = Math.max(0, Math.min(1, (t - p.delay * 0.7) / 0.75));
          if (pp <= 0 || pp >= 1) return;
          let dx = 0, dy = 0, col = "#ffffff";
          if (id === "snow") {
            dx = Math.sin(pp * 6 + p.seed * 10) * 28 + pp * 90;
            dy = pp * 120;
            col = "#e0f2fe";
          } else if (id === "sakura") {
            dx = pp * 150 + Math.sin(pp * 8 + p.seed * 10) * 24;
            dy = pp * 110 + Math.cos(pp * 5 + p.seed * 8) * 18;
            col = "#fbcfe8";
          } else if (id === "fire") {
            dx = Math.sin(pp * 7 + p.seed * 12) * 32;
            dy = -pp * 180;
            col = p.seed > 0.45 ? "#fb923c" : "#fef08a";
          } else if (id === "stardust") {
            dx = pp * 165;
            dy = -pp * 45 + Math.sin(pp * 5 + p.seed * 9) * 22;
            col = p.seed > 0.5 ? "#fde68a" : "#bae6fd";
          } else {
            dx = Math.sin(pp * 6 + p.seed * 14) * 58;
            dy = -pp * 130;
            col = p.seed > 0.5 ? "#67e8f9" : "#fde68a";
          }
          ctx.save();
          ctx.translate(p.px + dx, p.py + dy);
          ctx.rotate(p.rot + pp * 4);
          ctx.globalAlpha = Math.sin(pp * Math.PI);
          ctx.fillStyle = col;
          if (id === "sakura") {
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 1.1, p.size * 0.62, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            if (id === "wisps" || id === "fire" || id === "stardust") {
              ctx.shadowColor = col;
              ctx.shadowBlur = 10;
            }
            ctx.beginPath();
            ctx.arc(0, 0, Math.max(1.4, p.size * (1 - pp * 0.4)), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        });
      }
      ctx.restore();
    }

    function step(now) {
      const elapsed = now - startTime;
      if (state === "play") {
        const t = Math.min(1, elapsed / fxDuration);
        renderFrame(activeFx, t);
        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          state = "reopen";
          startTime = now + 220;
          rafId = requestAnimationFrame(step);
        }
      } else if (state === "reopen") {
        if (elapsed < 0) {
          rafId = requestAnimationFrame(step);
          return;
        }
        const t = Math.min(1, elapsed / 320);
        const e = 1 - Math.pow(1 - t, 3);
        drawWindow(e, 0.92 + e * 0.08);
        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          state = "idle";
          drawWindow(1, 1);
        }
      }
    }

    fxDrawIdle = () => {
      if (!winRect.w) return;
      renderWindowBuffer();
      if (state === "idle") drawWindow(1, 1);
    };

    fxTrigger = (id, clickPt) => {
      cancelAnimationFrame(rafId);
      activeFx = id;
      origin = clickPt
        ? {
            u: Math.max(0, Math.min(1, (clickPt.x - winRect.x) / winRect.w)),
            v: Math.max(0, Math.min(1, (clickPt.y - winRect.y) / winRect.h)),
          }
        : { u: 0.08, v: 0.08 };
      fxDuration = id === "crt" ? 720 : id === "fade" ? 560 : 940;
      renderWindowBuffer();
      buildFxData(id);
      state = "play";
      startTime = performance.now();
      rafId = requestAnimationFrame(step);
    };

    const getPt = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    canvas.addEventListener("pointermove", (e) => {
      const pt = getPt(e);
      const hit = Math.hypot(pt.x - redDot.x, pt.y - redDot.y) <= redDot.r + 4;
      if (hit !== hoverRed) {
        hoverRed = hit;
        canvas.style.cursor = hit ? "pointer" : "default";
        if (state === "idle") drawWindow(1, 1);
      }
    });
    canvas.addEventListener("pointerleave", () => {
      hoverRed = false;
      canvas.style.cursor = "default";
      if (state === "idle") drawWindow(1, 1);
    });
    canvas.addEventListener("click", (e) => {
      const pt = getPt(e);
      if (Math.hypot(pt.x - redDot.x, pt.y - redDot.y) <= redDot.r + 6) {
        fxTrigger(CLOSE_FX[fxIdx].id, pt);
      }
    });

    document.getElementById("fx-replay-btn")?.addEventListener("click", () => {
      fxTrigger(CLOSE_FX[fxIdx].id);
    });

    window.addEventListener("resize", measure, { passive: true });
    measure();
  }

  const reveals = document.querySelectorAll(".reveal");
  if (!prefersReduced && "IntersectionObserver" in window && reveals.length > 0) {
    document.documentElement.classList.add("js-anim");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  initCloseFxDemo();
  applyLang();
  initOptionalVideo();
  updateNavbarTheme();
  loadReleaseInfo();
})();
