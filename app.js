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

  const FX_CLIPS = [
    "./assets/showcase/fx-shatter.mp4",
    "./assets/showcase/fx-fire.mp4",
    "./assets/showcase/fx-portal.mp4",
    "./assets/showcase/fx-vortex.mp4",
    "./assets/showcase/fx-sakura.mp4",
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
      fxLead: "Chọn xem một vài hiệu ứng nổi bật khi đóng ứng dụng hoặc tab cửa sổ trong Marine WinMac.",
      fxTab0: "Vỡ kính từ con trỏ",
      fxTab1: "Thiêu rụi lửa cháy",
      fxTab2: "Cổng không gian",
      fxTab3: "Hố đen xoáy lốc",
      fxTab4: "Bão hoa anh đào",
      fxMore: "Và 12 hiệu ứng khác trong phần mềm như Tan như tuyết bay, Gấp giấy 3D, Mưa mã Matrix, Tắt TV cổ điển…",
      fxTabsAria: "Hiệu ứng đóng cửa sổ nổi bật",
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
      fxLead: "Preview a few standout animations played when you close an app or window in Marine WinMac.",
      fxTab0: "Shatter",
      fxTab1: "Fire burn",
      fxTab2: "Magic portal",
      fxTab3: "Vortex",
      fxTab4: "Sakura breeze",
      fxMore: "Plus 12 more effects inside the app including Snow dissolve, 3D origami fold, Matrix rain, CRT TV off…",
      fxTabsAria: "Featured window close effects",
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
  let fxIdx = 0;

  const bannerVideo = document.getElementById("banner-live-video");
  const fxVideo = document.getElementById("closefx-video");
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

  function syncFxClip() {
    document.querySelectorAll("[data-fx-idx]").forEach((btn) => {
      const active = Number(btn.dataset.fxIdx) === fxIdx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const nextSrc = FX_CLIPS[fxIdx] || FX_CLIPS[0];
    if (fxVideo && fxVideo.getAttribute("src") !== nextSrc) {
      fxVideo.setAttribute("src", nextSrc);
      fxVideo.currentTime = 0;
      fxVideo.play().catch(() => {});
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
    document.querySelector(".fx-tabs")?.setAttribute("aria-label", dict.fxTabsAria);
    syncStage();
    syncExplorer();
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

  // Highlighted close-effect video tabs
  document.querySelectorAll("[data-fx-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      fxIdx = Number(btn.dataset.fxIdx);
      syncFxClip();
    });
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

  if (prefersReduced && fxVideo) {
    fxVideo.removeAttribute("autoplay");
    fxVideo.pause();
  }

  applyLang();
  syncFxClip();
  initOptionalVideo();
  updateNavbarTheme();
  loadReleaseInfo();
})();
