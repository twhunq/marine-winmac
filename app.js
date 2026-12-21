(() => {
  const cfg = window.MWM_CONFIG || {
    repo: "twhunq/marine-winmac",
    assetName: "MarineWinMac-Setup-x64.exe",
    videoUrl: "",
    videoPoster: "./assets/screenshots/desktop-showcase.png",
    defaultLang: "vi",
  };

  const I18N = {
    vi: {
      navDemo: "Demo",
      navVideo: "Video",
      navFeatures: "Tính năng",
      navGallery: "Giao diện",
      navDownload: "Tải xuống",
      navGetExe: "Tải .EXE",
      heroBadge: "Windows 10 22H2 & Windows 11 x64",
      heroTitle1: "Windows của bạn.",
      heroTitle2: "Tinh tế như Liquid Glass.",
      heroSubtitle:
        "Dock phóng to mượt mà, Dynamic Island tương tác, Control Center, Quick Search, Launchpad và Widgets thời gian thực — được xây dựng bằng Rust native siêu nhẹ, mã hóa bảo vệ tài nguyên và tự động cập nhật từ xa.",
      downloadBtn: "Tải MarineWinMac-Setup-x64.exe",
      tryDemoBtn: "Trải nghiệm Demo",
      statRam: "RAM quan sát thực tế",
      statNative: "Không Electron / WebView",
      statUpdate: "Cập nhật từ xa an toàn",
      statLang: "Song ngữ toàn diện",
      demoEyebrow: "DEMO TƯƠNG TÁC TRỰC TIẾP",
      demoTitle: "Dùng thử ngay trên trình duyệt",
      demoDesc:
        "Rê chuột trên Dock để xem hiệu ứng phóng to. Bấm Dynamic Island, Control Center, Spotlight hoặc Launchpad để khám phá cảm giác Liquid Glass.",
      mbFile: "Tệp",
      mbView: "Hiển thị",
      mbWindow: "Cửa sổ",
      diMedia: "Nhạc",
      diTimer: "Hẹn giờ",
      diShelf: "Kệ tệp",
      diTimerSub: "Chế độ tập trung Pomodoro",
      widgetWeather: "Hà Nội · Nắng nhẹ",
      widgetPerf: "Hiệu năng Marine WinMac",
      ccTheme: "Chế độ kính",
      modeGlass: "Kính",
      modeDark: "Tối",
      modeLight: "Sáng",
      ccBright: "Độ sáng",
      ccBlur: "Độ mờ kính",
      lpClose: "Nhấn để đóng",
      tourIsland: "Mở Dynamic Island",
      tourCc: "Mở Control Center",
      tourSpotlight: "Tìm kiếm nhanh",
      tourLaunchpad: "Mở Launchpad",
      tourTheme: "Đổi Kính / Tối / Sáng",
      videoEyebrow: "VIDEO & TRÌNH DIỄN TÍNH NĂNG",
      videoTitle: "Nhìn tận mắt sức mạnh của Marine WinMac",
      videoDesc:
        "Toàn bộ ảnh chụp đều từ bản chạy thật trên Windows 11. Khung phát cũng hỗ trợ gắn video .mp4 hoặc link YouTube chỉ với 1 dòng trong config.js.",
      featEyebrow: "TÍNH NĂNG NỔI BẬT",
      featTitle: "Mọi chi tiết đều được trau chuốt",
      b1Tag: "GIAO DIỆN CHÍNH",
      b1Title: "Dock, Thanh Menu & Liquid Glass thực thụ",
      b1Desc:
        "Phóng to biểu tượng mượt mà, ẩn tự động thông minh, tùy chỉnh độ mờ kính, độ bo góc và logo thanh menu bằng ảnh của riêng bạn.",
      b2Tag: "ĐA NHIỆM",
      b2Title: "Dynamic Island + Phụ đề YouTube",
      b2Desc:
        "Nghe nhạc, xem lời bài hát & phụ đề trực tiếp, hẹn giờ Pomodoro và thả nhanh tệp lên kệ tạm thời.",
      b3Tag: "ĐIỀU KHIỂN NHANH",
      b3Title: "Control Center tùy biến kéo-thả",
      b3Desc:
        "Quản lý Wi-Fi, Bluetooth, âm lượng, độ sáng, chế độ tối và tiết kiệm pin chỉ bằng 1 cú nhấp.",
      b4Tag: "SIÊU NHẸ",
      b4Title: "Hiệu năng Rust native (~7 MB RAM)",
      b4Desc:
        "Không Electron, không Chromium chạy ngầm. Tự động giải phóng RAM khi nhàn rỗi và có tiến trình guard bảo vệ thanh tác vụ Windows.",
      b5Tag: "BẢO MẬT & CẬP NHẬT",
      b5Title: "Mã hóa tài nguyên & Auto-Update",
      b5Desc:
        "Font và hình ảnh được mã hóa nhúng thẳng trong EXE, kiểm tra toàn vẹn SHA-256. Thông báo cập nhật từ xa kèm nút Đóng / Không nhắc lại và nút Update ngay đáy menu Cài đặt.",
      upPreviewBody:
        "Đã có bản cập nhật mới — tự động tải, xác minh SHA-256 và cài đè mượt mà.",
      upDismiss: "Không nhắc lại",
      upClose: "Đóng",
      upNow: "Cập nhật ngay",
      galEyebrow: "THƯ VIỆN ẢNH THẬT",
      galTitle: "Bấm vào từng ảnh để xem độ phân giải gốc",
      gal1: "Toàn cảnh desktop Liquid Glass",
      gal2: "Launchpad phân loại ứng dụng thông minh",
      gal3: "Quick Search & lịch sử clipboard",
      gal4: "Widgets đồng hồ, thời tiết & hệ thống",
      dlEyebrow: "TẢI XUỐNG CHÍNH THỨC",
      dlTitle: "Sẵn sàng nâng cấp desktop của bạn",
      dlOs: "Windows 10 22H2 / Windows 11 (x64)",
      dlChangelog: "Có gì mới trong bản phát hành",
      dlBtnLabel: "Tải bộ cài đặt (.exe)",
      dlAllReleases: "Tất cả phiên bản",
      copyBtn: "Sao chép",
      copiedBtn: "Đã chép!",
      s1Title: "Mở MarineWinMac-Setup-x64.exe",
      s1Desc:
        "Trình cài đặt hiện đại hỗ trợ tiếng Việt & tiếng Anh, tự động bao gồm DLL cần thiết.",
      s2Title: "Chọn ổ đĩa & Shortcut tùy ý",
      s2Desc:
        "Tự do chọn thư mục cài đặt (ổ C, D, E…), bật/tắt Desktop Shortcut, Start Menu và khởi động cùng Windows.",
      s3Title: "Tự động cập nhật từ xa",
      s3Desc:
        "Mỗi khi có tính năng mới, app tự nhắc trên màn hình hoặc bấm nút Update ở đáy menu Cài đặt.",
      ssTitle: "Lưu ý Windows SmartScreen:",
      ssDesc:
        "Vì bản cài đặt chưa gắn chứng chỉ ký số trả phí, nếu Windows hiện cảnh báo, hãy chọn “More info” → “Run anyway” sau khi kiểm tra mã SHA-256 bên cạnh.",
      footerLicense:
        "Giấy phép PolyForm Noncommercial 1.0.0 · Không liên kết với Apple hay Microsoft.",
      pauseReel: "Tạm dừng",
      playReel: "Phát tiếp",
    },
    en: {
      navDemo: "Demo",
      navVideo: "Video",
      navFeatures: "Features",
      navGallery: "Gallery",
      navDownload: "Download",
      navGetExe: "Get .EXE",
      heroBadge: "Windows 10 22H2 & Windows 11 x64",
      heroTitle1: "Your Windows.",
      heroTitle2: "Crafted in Liquid Glass.",
      heroSubtitle:
        "Smooth magnifying Dock, interactive Dynamic Island, Control Center, Quick Search, Launchpad, and live desktop Widgets — engineered in lightweight native Rust with encrypted embedded assets and remote auto-updates.",
      downloadBtn: "Download MarineWinMac-Setup-x64.exe",
      tryDemoBtn: "Try Live Demo",
      statRam: "Observed RAM footprint",
      statNative: "Zero Electron / WebView",
      statUpdate: "Verified remote updates",
      statLang: "Full VI · EN bilingual",
      demoEyebrow: "INTERACTIVE LIVE DEMO",
      demoTitle: "Experience it right in your browser",
      demoDesc:
        "Hover over the Dock for magnification. Click Dynamic Island, Control Center, Spotlight, or Launchpad to explore the Liquid Glass workflow.",
      mbFile: "File",
      mbView: "View",
      mbWindow: "Window",
      diMedia: "Media",
      diTimer: "Timer",
      diShelf: "Shelf",
      diTimerSub: "Pomodoro focus timer",
      widgetWeather: "Hanoi · Partly Cloudy",
      widgetPerf: "Marine WinMac Performance",
      ccTheme: "Glass mode",
      modeGlass: "Glass",
      modeDark: "Dark",
      modeLight: "Light",
      ccBright: "Brightness",
      ccBlur: "Glass blur",
      lpClose: "Click to close",
      tourIsland: "Open Dynamic Island",
      tourCc: "Open Control Center",
      tourSpotlight: "Quick Search",
      tourLaunchpad: "Open Launchpad",
      tourTheme: "Cycle Glass / Dark / Light",
      videoEyebrow: "VIDEO & FEATURE SHOWCASE",
      videoTitle: "See Marine WinMac in action",
      videoDesc:
        "All visuals are real captures running on Windows 11. The stage also supports any .mp4 file or YouTube link via one line in config.js.",
      featEyebrow: "HIGHLIGHTS",
      featTitle: "Every detail engineered for clarity",
      b1Tag: "CORE SHELL",
      b1Title: "Dock, Menu Bar & real Liquid Glass",
      b1Desc:
        "Silky icon magnification, smart auto-hide, adjustable glass blur, corner roundness, and custom menu bar logo support.",
      b2Tag: "MULTITASKING",
      b2Title: "Dynamic Island + YouTube Captions",
      b2Desc:
        "Control playback, follow live lyrics & captions, run Pomodoro timers, and drop files onto the temporary shelf.",
      b3Tag: "QUICK CONTROLS",
      b3Title: "Customizable Control Center",
      b3Desc:
        "Toggle Wi-Fi, Bluetooth, audio, brightness, dark theme, and power modes with a single click.",
      b4Tag: "ULTRA LIGHT",
      b4Title: "Native Rust speed (~7 MB RAM)",
      b4Desc:
        "No Electron or background Chromium. Automatically trims idle memory and runs a dedicated guard process to protect the Windows taskbar.",
      b5Tag: "PROTECTION & UPDATES",
      b5Title: "Encrypted assets & Auto-Update",
      b5Desc:
        "Fonts and branding are encrypted inside the EXE with SHA-256 verification. Remote update prompts include Close, Don't remind (per version), and an Update button right beneath Version in Settings.",
      upPreviewBody:
        "A new update is ready — downloads securely, verifies SHA-256, and upgrades cleanly.",
      upDismiss: "Don't remind",
      upClose: "Close",
      upNow: "Update now",
      galEyebrow: "REAL SCREENSHOTS",
      galTitle: "Click any screenshot to inspect full resolution",
      gal1: "Full Liquid Glass desktop view",
      gal2: "Smart categorized Launchpad",
      gal3: "Quick Search & clipboard history",
      gal4: "Clock, weather & system widgets",
      dlEyebrow: "OFFICIAL DOWNLOAD",
      dlTitle: "Ready to transform your desktop",
      dlOs: "Windows 10 22H2 / Windows 11 (x64)",
      dlChangelog: "What's new in this release",
      dlBtnLabel: "Download Installer (.exe)",
      dlAllReleases: "All releases",
      copyBtn: "Copy",
      copiedBtn: "Copied!",
      s1Title: "Launch MarineWinMac-Setup-x64.exe",
      s1Desc:
        "Modern bilingual installer (Vietnamese & English) bundling the required runtime DLLs.",
      s2Title: "Choose any drive & shortcuts",
      s2Desc:
        "Pick any destination drive/folder, toggle Desktop & Start Menu shortcuts, and optional launch on Windows startup.",
      s3Title: "Stay up to date remotely",
      s3Desc:
        "Receive in-app update notifications or click the Update button right below Version in Settings anytime.",
      ssTitle: "Windows SmartScreen note:",
      ssDesc:
        "Because this installer is not yet code-signed with a paid certificate, click “More info” → “Run anyway” after verifying the SHA-256 hash.",
      footerLicense:
        "PolyForm Noncommercial 1.0.0 License · Not affiliated with Apple or Microsoft.",
      pauseReel: "Pause",
      playReel: "Play",
    },
  };

  let lang = localStorage.getItem("mwm_lang") || cfg.defaultLang || "vi";
  if (lang !== "vi" && lang !== "en") lang = "vi";
  let manifestData = null;
  let reelPlaying = true;

  function applyLang() {
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    const toggle = document.getElementById("lang-toggle");
    if (toggle) toggle.textContent = lang === "vi" ? "EN" : "VI";
    const reelBtn = document.getElementById("reel-toggle-btn");
    if (reelBtn) reelBtn.textContent = reelPlaying ? dict.pauseReel : dict.playReel;
    renderManifest();
  }

  function formatSize(bytes) {
    if (!bytes || bytes <= 0) return "x64";
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function renderManifest() {
    if (!manifestData) return;
    const tag = manifestData.tag || `v${manifestData.version}`;
    const sizeText = formatSize(manifestData.size);
    const url =
      manifestData.url ||
      `https://github.com/${cfg.repo}/releases/latest/download/${cfg.assetName}`;

    const heroVer = document.getElementById("hero-version");
    const heroSize = document.getElementById("hero-file-size");
    const dlVer = document.getElementById("dl-version");
    const dlSize = document.getElementById("dl-size");
    const dlNotes = document.getElementById("dl-notes-text");
    const shaRow = document.getElementById("sha-row");
    const shaVal = document.getElementById("sha-value");

    if (heroVer) heroVer.textContent = tag;
    if (heroSize) heroSize.textContent = sizeText;
    if (dlVer) dlVer.textContent = tag;
    if (dlSize) dlSize.textContent = sizeText;
    if (dlNotes) {
      dlNotes.textContent =
        (lang === "vi" ? manifestData.notes_vi : manifestData.notes_en) ||
        manifestData.notes_en ||
        manifestData.notes_vi ||
        "";
    }
    ["hero-download-btn", "dl-primary-btn"].forEach((id) => {
      const a = document.getElementById(id);
      if (a) a.href = url;
    });
    const relLink = document.getElementById("dl-releases-link");
    if (relLink) relLink.href = `https://github.com/${cfg.repo}/releases`;

    if (manifestData.sha256 && shaRow && shaVal) {
      shaVal.textContent = manifestData.sha256;
      shaRow.hidden = false;
    }
  }

  async function loadReleaseInfo() {
    try {
      const localRes = await fetch("./release-manifest.json", { cache: "no-cache" });
      if (localRes.ok) {
        manifestData = await localRes.json();
        renderManifest();
      }
    } catch {
      // ignore
    }
    try {
      const ghRes = await fetch(`https://api.github.com/repos/${cfg.repo}/releases/latest`);
      if (!ghRes.ok) return;
      const rel = await ghRes.json();
      const asset = (rel.assets || []).find((a) => a.name === cfg.assetName);
      if (!asset) return;
      manifestData = {
        ...manifestData,
        tag: rel.tag_name || manifestData?.tag,
        version: (rel.tag_name || "").replace(/^v/, "") || manifestData?.version,
        size: asset.size || manifestData?.size,
        sha256: (asset.digest || "").replace(/^sha256:/, "") || manifestData?.sha256,
        url: asset.browser_download_url || manifestData?.url,
      };
      renderManifest();
    } catch {
      // keep local manifest data
    }
  }

  // Video / Screenshot Reel Stage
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
    } catch {
      return null;
    }
    return null;
  }

  function initVideoStage() {
    const stage = document.getElementById("video-stage");
    if (!stage) return;
    const url = (cfg.videoUrl || "").trim();
    if (url) {
      const yt = parseYoutubeEmbed(url);
      if (yt) {
        stage.innerHTML = `<iframe src="${yt}" title="Marine WinMac Demo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      } else {
        stage.innerHTML = `<video src="${url}" poster="${cfg.videoPoster || ""}" controls playsinline preload="metadata"></video>`;
      }
      return;
    }

    const slides = [
      {
        img: "./assets/screenshots/desktop-showcase.png",
        titleVi: "Desktop Liquid Glass",
        titleEn: "Liquid Glass Desktop",
        descVi: "Sự kết hợp đồng nhất giữa Dock, Menu Bar, Widgets và hiệu ứng kính mờ trên Windows 11.",
        descEn: "Cohesive Dock, Menu Bar, Widgets, and native blur effects on Windows 11.",
      },
      {
        img: "./assets/screenshots/dynamic-island-media.png",
        titleVi: "Dynamic Island tương tác",
        titleEn: "Interactive Dynamic Island",
        descVi: "Điều khiển nhạc, hiển thị lời & phụ đề YouTube trực tiếp, đồng hồ Pomodoro và kệ thả tệp.",
        descEn: "Media controls, live lyrics & YouTube captions, Pomodoro timer, and file shelf.",
      },
      {
        img: "./assets/screenshots/launchpad.png",
        titleVi: "Launchpad thông minh",
        titleEn: "Smart Launchpad",
        descVi: "Phân loại ứng dụng rõ ràng trên nền kính mờ, mở nhanh bằng phím tắt tùy chỉnh.",
        descEn: "Categorized app grid over frosted glass with customizable global shortcuts.",
      },
      {
        img: "./assets/screenshots/quick-controls.png",
        titleVi: "Bảng điều khiển nhanh",
        titleEn: "Quick Control Center",
        descVi: "Truy cập Wi-Fi, Bluetooth, âm thanh, độ sáng và tùy chỉnh giao diện ngay tức thì.",
        descEn: "Instant access to Wi-Fi, Bluetooth, audio, brightness, and appearance controls.",
      },
    ];

    stage.innerHTML = `
      <div class="reel-wrap">
        <div class="reel-screen">
          ${slides.map((s, i) => `<img src="${s.img}" alt="${s.titleEn}" class="${i === 0 ? "is-active" : ""}" data-slide="${i}">`).join("")}
          <div class="reel-overlay">
            <div>
              <h3 id="reel-title"></h3>
              <p id="reel-desc"></p>
            </div>
            <button type="button" id="reel-toggle-btn" class="reel-toggle"></button>
          </div>
        </div>
        <div class="reel-bar"><span id="reel-progress"></span></div>
        <div class="reel-chapters">
          ${slides.map((s, i) => `<button type="button" class="reel-chap ${i === 0 ? "is-active" : ""}" data-chap="${i}"></button>`).join("")}
        </div>
      </div>
    `;

    let idx = 0;
    let elapsed = 0;
    const DURATION = 4800;

    function syncSlide() {
      stage.querySelectorAll("[data-slide]").forEach((img, i) => img.classList.toggle("is-active", i === idx));
      stage.querySelectorAll("[data-chap]").forEach((btn, i) => {
        btn.classList.toggle("is-active", i === idx);
        btn.textContent = lang === "vi" ? slides[i].titleVi : slides[i].titleEn;
      });
      const t = document.getElementById("reel-title");
      const d = document.getElementById("reel-desc");
      if (t) t.textContent = lang === "vi" ? slides[idx].titleVi : slides[idx].titleEn;
      if (d) d.textContent = lang === "vi" ? slides[idx].descVi : slides[idx].descEn;
      const btn = document.getElementById("reel-toggle-btn");
      if (btn) btn.textContent = reelPlaying ? I18N[lang].pauseReel : I18N[lang].playReel;
    }
    syncSlide();

    stage.querySelectorAll("[data-chap]").forEach((btn) => {
      btn.addEventListener("click", () => {
        idx = Number(btn.dataset.chap);
        elapsed = 0;
        syncSlide();
      });
    });

    document.getElementById("reel-toggle-btn")?.addEventListener("click", () => {
      reelPlaying = !reelPlaying;
      syncSlide();
    });

    document.getElementById("lang-toggle")?.addEventListener("click", () => {
      setTimeout(syncSlide, 0);
    });

    setInterval(() => {
      if (!reelPlaying) return;
      elapsed += 120;
      if (elapsed >= DURATION) {
        elapsed = 0;
        idx = (idx + 1) % slides.length;
        syncSlide();
      }
      const bar = document.getElementById("reel-progress");
      if (bar) bar.style.width = `${Math.min(100, (elapsed / DURATION) * 100)}%`;
    }, 120);
  }

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCaption = document.getElementById("lb-caption");
  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      const img = el.tagName === "IMG" ? el : el.querySelector("img");
      const cap = el.querySelector("figcaption");
      if (!img || !lightbox || !lbImg) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt || "";
      if (lbCaption) lbCaption.textContent = cap ? cap.textContent : img.alt || "";
      lightbox.showModal();
    });
  });
  document.getElementById("lb-close")?.addEventListener("click", () => lightbox?.close());
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  // Copy SHA-256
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
    } catch {
      // ignore clipboard errors
    }
  });

  // Language switch
  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    lang = lang === "vi" ? "en" : "vi";
    localStorage.setItem("mwm_lang", lang);
    applyLang();
  });

  // Scroll reveal
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  applyLang();
  initVideoStage();
  loadReleaseInfo();
})();
