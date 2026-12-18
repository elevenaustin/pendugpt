(function () {
  "use strict";

  const cfg = window.SITE_CONFIG;
  const USERS_DB_KEY = "pendugpt_users_db_v1";
  const ACTIVE_PHONE_KEY = "pendugpt_active_phone_v1";
  const THEME_KEY = "pendugpt_theme_v1";

  const COUNTRY_CODES = [
    ["+91", "IN +91"],
    ["+1", "US/CA +1"],
    ["+44", "UK +44"],
    ["+61", "AU +61"],
    ["+64", "NZ +64"],
    ["+971", "AE +971"],
    ["+974", "QA +974"],
    ["+966", "SA +966"],
    ["+968", "OM +968"],
    ["+965", "KW +965"],
    ["+973", "BH +973"],
    ["+65", "SG +65"],
    ["+60", "MY +60"],
    ["+63", "PH +63"],
    ["+49", "DE +49"],
    ["+39", "IT +39"],
    ["+33", "FR +33"],
    ["+34", "ES +34"],
    ["+31", "NL +31"],
    ["+353", "IE +353"],
    ["+351", "PT +351"],
    ["+27", "ZA +27"],
    ["+254", "KE +254"],
    ["+234", "NG +234"],
    ["+977", "NP +977"],
    ["+880", "BD +880"],
    ["+94", "LK +94"],
    ["+92", "PK +92"],
    ["+81", "JP +81"],
    ["+852", "HK +852"],
  ];

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function svgIcon(id) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "ic");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", `#${id}`);
    svg.appendChild(use);
    return svg;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${String(rem).padStart(2, "0")}`;
  }

  function toast(msg) {
    const box = $("#toasts");
    const item = el("div", "toast", msg);
    box.appendChild(item);
    setTimeout(() => item.remove(), 3600);
  }

  let backendAvailable = null;

  async function detectBackend() {
    if (backendAvailable !== null) return backendAvailable;
    if (location.hostname.includes("pendugpt.shop") || location.hostname.includes("vercel.app")) {
      backendAvailable = false;
      return false;
    }
    try {
      const res = await fetch("/api/health", { credentials: "same-origin" });
      const ctype = res.headers.get("content-type") || "";
      if (res.ok && ctype.includes("application/json")) {
        const j = await res.json().catch(() => null);
        backendAvailable = Boolean(j && j.ok);
      } else {
        backendAvailable = false;
      }
    } catch {
      backendAvailable = false;
    }
    return backendAvailable;
  }

  async function apiPost(url, payload) {
    const alive = await detectBackend();
    if (!alive) return { ok: false, status: 0, data: {} };
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "same-origin",
      });
      const data = await res.json().catch(() => ({}));
      return { ok: res.ok, status: res.status, data };
    } catch {
      return { ok: false, status: 0, data: {} };
    }
  }

  /* =========================
     1-Second Full-Page Skeleton Loader
  ========================= */
  function setupSiteLoader() {
    const loader = $("#siteLoader");
    if (!loader) return;
    setTimeout(() => {
      loader.classList.add("is-done");
      setTimeout(() => loader.remove(), 320);
    }, 1000);
  }

  /* =========================
     Phone Normalization & Per-User Store
  ========================= */
  function normalizePhone(code, rawInput) {
    let digits = String(rawInput || "").replace(/\D/g, "");
    if (code === "+91") {
      digits = digits.replace(/^0+/, "");
      if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
    }
    const valid = code === "+91" ? digits.length === 10 : digits.length >= 7 && digits.length <= 15;
    return {
      valid,
      code,
      digits,
      phoneKey: `${code}${digits}`,
      displayPhone: `${code} ${digits}`,
    };
  }

  function loadUsersDb() {
    try {
      const raw = localStorage.getItem(USERS_DB_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveUsersDb(db) {
    try {
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getActivePhoneKey() {
    try {
      return localStorage.getItem(ACTIVE_PHONE_KEY) || "";
    } catch {
      return "";
    }
  }

  function setActivePhoneKey(phoneKey) {
    try {
      if (phoneKey) localStorage.setItem(ACTIVE_PHONE_KEY, phoneKey);
      else localStorage.removeItem(ACTIVE_PHONE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  function getActiveUser() {
    const key = getActivePhoneKey();
    if (!key) return null;
    const db = loadUsersDb();
    return db[key] || null;
  }

  function upsertUser(userRecord) {
    const db = loadUsersDb();
    const existing = db[userRecord.phoneKey] || {};
    const merged = {
      ...existing,
      ...userRecord,
      paid: Boolean(existing.paid || userRecord.paid),
      offerRevealed: Boolean(existing.offerRevealed || userRecord.offerRevealed),
      part1Completed: Boolean(existing.part1Completed || userRecord.part1Completed),
      maxPart1Pct: Math.max(existing.maxPart1Pct || 0, userRecord.maxPart1Pct || 0),
      maxWatchedSec: Math.max(existing.maxWatchedSec || 0, userRecord.maxWatchedSec || 0),
      funnelStage: userRecord.funnelStage || existing.funnelStage || "registered",
      paymentId: userRecord.paymentId || existing.paymentId || "",
      positions: { ...(existing.positions || {}), ...(userRecord.positions || {}) },
      updatedAt: Date.now(),
    };
    db[userRecord.phoneKey] = merged;
    saveUsersDb(db);
    setActivePhoneKey(userRecord.phoneKey);
    return merged;
  }

  function toDriveEmbedUrl(urlOrId) {
    const val = String(urlOrId || "").trim();
    if (!val) return "";
    const fileMatch = val.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (fileMatch) return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
    const idParam = val.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (idParam) return `https://drive.google.com/file/d/${idParam[1]}/preview`;
    if (/^[a-zA-Z0-9_-]{15,}$/.test(val)) return `https://drive.google.com/file/d/${val}/preview`;
    return val;
  }

  /* =========================
     Theme Toggle (Light / Dark)
  ========================= */
  function applyTheme(theme) {
    const isDark = theme === "dark";
    if (isDark) document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");

    try {
      localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    } catch {
      // Ignore storage error
    }

    const pairs = [
      ["#themeToggle", "#themeIcon", "#themeLabel"],
      ["#watchThemeToggle", "#watchThemeIcon", "#watchThemeLabel"],
    ];
    pairs.forEach(([btnSel, iconSel, labelSel]) => {
      const btn = $(btnSel);
      const icon = $(iconSel);
      const label = $(labelSel);
      if (btn) btn.setAttribute("aria-pressed", String(isDark));
      if (icon) {
        icon.innerHTML = "";
        const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
        use.setAttribute("href", isDark ? "#i-sun" : "#i-moon");
        icon.appendChild(use);
      }
      if (label) label.textContent = isDark ? "Light" : "Dark";
    });
  }

  function setupThemeToggle() {
    let savedTheme = "light";
    try {
      savedTheme = localStorage.getItem(THEME_KEY) || "light";
    } catch {
      savedTheme = "light";
    }
    applyTheme(savedTheme);

    const toggle = () => {
      const currentlyDark = document.documentElement.getAttribute("data-theme") === "dark";
      applyTheme(currentlyDark ? "light" : "dark");
    };

    $("#themeToggle").addEventListener("click", toggle);
    $("#watchThemeToggle").addEventListener("click", toggle);
  }

  /* =========================
     Hydrate Page Content
  ========================= */
  function hydrateSite() {
    document.title = cfg.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", cfg.meta.description);

    $("#brandFirst").textContent = cfg.brand.first;
    $("#brandSecond").textContent = cfg.brand.second;
    $("#footBrandFirst").textContent = cfg.brand.first;
    $("#footBrandSecond").textContent = cfg.brand.second;
    $("#footCopy").textContent = `© 2026 ${cfg.brand.copyrightOwner}`;
    $("#footDomainLink").textContent = cfg.brand.domainLabel;
    $("#footDomainLink").href = cfg.brand.domainUrl;

    ["#waFloat", "#faqWaLink", "#footWaLink", "#loginWaLink", "#watchWaBtn"].forEach((sel) => {
      const a = $(sel);
      if (a) a.href = cfg.brand.whatsappHref;
    });

    $("#heroBadge").textContent = cfg.hero.badge;
    $("#heroPrefix").textContent = cfg.hero.headlinePrefix;
    $("#heroHighlight").textContent = cfg.hero.headlineHighlight;
    $("#heroSuffix").textContent = cfg.hero.headlineSuffix;
    $("#heroLead").textContent = cfg.hero.lead;
    $("#metaDuration").textContent = cfg.hero.meta.duration;
    $("#metaGuarantee").textContent = cfg.hero.meta.guarantee;
    $("#metaStudents").textContent = `${cfg.hero.meta.studentsCount} ${cfg.hero.meta.studentsLabel}`;

    const vtPoster = $("#vtPoster");
    if (vtPoster) vtPoster.src = cfg.hero.thumbPoster;
    const vtDur = $("#vtDur");
    if (vtDur) vtDur.textContent = cfg.hero.thumbDuration;

    const pointsList = $("#heroPoints");
    cfg.hero.points.forEach((pt) => {
      const li = el("li");
      const badge = el("span", "point-check");
      badge.appendChild(svgIcon("i-check"));
      li.appendChild(badge);
      li.appendChild(el("span", "", pt));
      pointsList.appendChild(li);
    });

    const statsEl = $("#stats");
    cfg.stats.forEach((st) => {
      const item = el("div", "stat-item");
      item.appendChild(el("b", "", st.value));
      item.appendChild(el("span", "", st.label));
      statsEl.appendChild(item);
    });

    $("#insidePill").textContent = cfg.curriculum.pill;
    $("#insideHeading").textContent = cfg.curriculum.heading;
    $("#insideSub").textContent = cfg.curriculum.subtext;
    $("#insideCta span").textContent = cfg.curriculum.ctaLabel;

    const pathEl = $("#path");
    cfg.curriculum.steps.forEach((step) => {
      const li = el("li", `path-item reveal${step.isFree ? " is-free" : ""}${step.isGoal ? " is-goal" : ""}`);
      const partBadge = el("span", "path-part", step.part);

      const main = el("div", "path-main");
      main.appendChild(el("span", "path-title", step.title));
      main.appendChild(el("span", "path-desc", step.desc));

      const fileTag = el("span", "path-file");
      fileTag.appendChild(svgIcon(step.isFree ? "i-play" : "i-lock"));
      fileTag.appendChild(el("span", "", step.isFree ? "Free Class" : step.goalBadge || "Next Classes"));

      li.append(partBadge, main, fileTag);
      pathEl.appendChild(li);
    });

    $("#reviewsPill").textContent = cfg.reviews.pill;
    $("#reviewsHeading").textContent = cfg.reviews.heading;
    $("#reviewsSub").textContent = cfg.reviews.subtext;

    const rvGrid = $("#rvVideos");
    cfg.reviews.items.forEach((rev) => {
      const card = el("article", "rv-card reveal");
      const top = el("div");
      const stars = el("div", "rv-stars");
      for (let i = 0; i < 5; i++) stars.appendChild(svgIcon("i-star"));
      const quote = el("p", "rv-quote", `“${rev.quote}”`);
      top.append(stars, quote);

      const author = el("div", "rv-author");
      const img = el("img", "rv-avatar");
      img.src = rev.avatar;
      img.alt = rev.name;
      img.loading = "lazy";
      const meta = el("div");
      meta.append(el("strong", "", rev.name), el("span", "", rev.role));
      author.append(img, meta);

      card.append(top, author);
      rvGrid.appendChild(card);
    });

    $("#teacherPill").textContent = cfg.teacher.pill;
    $("#teacherName").textContent = cfg.teacher.name;
    $("#teacherBio").textContent = cfg.teacher.bio;

    $("#faqPill").textContent = cfg.faq.pill;
    $("#faqHeading").textContent = cfg.faq.heading;
    $("#faqBottomPrompt").textContent = cfg.faq.bottomPrompt;
    $("#faqWaLink").textContent = cfg.faq.bottomLinkLabel;

    const faqList = $("#faqList");
    cfg.faq.items.forEach((item) => {
      const details = el("details", "faq-item reveal");
      if (item.open) details.open = true;

      const summary = el("summary");
      summary.appendChild(el("span", "", item.q));
      const iconBox = el("span", "faq-icon");
      iconBox.appendChild(svgIcon("i-plus"));
      summary.appendChild(iconBox);

      const body = el("div", "faq-body", item.a);
      details.append(summary, body);
      faqList.appendChild(details);
    });

    $("#ctaHeading").textContent = cfg.bottomCta.heading;
    $("#ctaSub").textContent = cfg.bottomCta.subtext;
    $("#ctaBtn span").textContent = cfg.bottomCta.ctaLabel;

    $("#watchTitle").textContent = cfg.player.title;
    $("#offerModalTitle").textContent = cfg.player.offerTitle;
    $("#offerModalSub").textContent = cfg.player.offerSubtitle;
    $("#offerActionBtn span").textContent = cfg.player.offerCta;
  }

  function populateDialSelect(selectEl) {
    if (!selectEl) return;
    COUNTRY_CODES.forEach(([code, label]) => {
      const opt = el("option", "", label);
      opt.value = code;
      selectEl.appendChild(opt);
    });

    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz.includes("America")) selectEl.value = "+1";
    else if (tz.includes("London")) selectEl.value = "+44";
    else if (tz.includes("Dubai")) selectEl.value = "+971";
    else if (tz.includes("Sydney") || tz.includes("Melbourne")) selectEl.value = "+61";
    else selectEl.value = "+91";
  }

  function setupCountrySelects() {
    populateDialSelect($("#jCode"));
    populateDialSelect($("#lCode"));
    populateDialSelect($("#coCode"));
  }

  function setupScrollEffects() {
    const topbar = $("#topbar");
    const onScroll = () => topbar.classList.toggle("scrolled", window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const reveals = $$(".reveal");
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05 }
      );
      reveals.forEach((r) => obs.observe(r));
    } else {
      reveals.forEach((r) => r.classList.add("in"));
    }
  }

  /* =========================
     Name + Mobile Form & Resume State
  ========================= */
  function showCardMode(mode) {
    const user = getActiveUser();
    const joinForm = $("#joinForm");
    const codeForm = $("#codeForm");
    const meBox = $("#meBox");

    joinForm.classList.add("hidden");
    codeForm.classList.add("hidden");
    meBox.classList.add("hidden");

    if (user && mode === "me") {
      meBox.classList.remove("hidden");
      const first = (user.name || "Creator").trim().split(/\s+/)[0];
      $("#meGreeting").textContent = `Welcome back, ${first}`;

      const badge = $("#meAccessBadge");
      badge.innerHTML = "";
      badge.appendChild(el("span", "pill-dot"));
      badge.appendChild(
        document.createTextNode(user.paid ? " ALL 6 PARTS UNLOCKED" : " PART 01 FREE UNLOCKED")
      );

      const partIdx = typeof user.partIdx === "number" ? user.partIdx : 0;
      const activeStep = cfg.curriculum.steps[partIdx] || cfg.curriculum.steps[0];
      const savedSec = user.positions?.[partIdx] || user.positions?.[String(partIdx)] || 0;
      const timeNote = savedSec > 1 ? ` (${formatTime(savedSec)})` : "";
      $("#meProgressText").textContent = `Resume ${activeStep.part} — ${activeStep.title}${timeNote}.`;

      const showOfferBtn = Boolean(user.offerRevealed && !user.paid);
      $("#meUnlockBtn").classList.toggle("hidden", !showOfferBtn);
      if (showOfferBtn) $("#meUnlockBtn span").textContent = "Unlock Parts 02–06 — ₹499";
      return;
    }

    if (mode === "join") {
      joinForm.classList.remove("hidden");
      return;
    }

    codeForm.classList.remove("hidden");
  }

  function syncAuthHeader() {
    const user = getActiveUser();
    const signedIn = Boolean(user);
    const showOffer = Boolean(user && user.offerRevealed && !user.paid);
    $("#signinBtn").classList.toggle("hidden", signedIn);
    $("#continueTop").classList.toggle("hidden", !signedIn);
    $("#openOfferBtn").classList.toggle("hidden", !showOffer);
    showCardMode(signedIn ? "me" : "join");
    renderChapterButtons();
  }

  function lockToJoinForm() {
    $("#vThumb").classList.add("show-lock");
    showCardMode("join");
    $("#join").scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => $("#jName").focus(), 250);
  }

  function setupJoinAndResume() {
    $("#vThumb").addEventListener("click", () => {
      if (getActiveUser()) {
        openWatchView();
        return;
      }
      lockToJoinForm();
    });

    $("#signinBtn").addEventListener("click", () => {
      showCardMode("login");
      $("#join").scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => $("#lPhone").focus(), 250);
    });

    $("#continueTop").addEventListener("click", openWatchView);
    $("#meContinueBtn").addEventListener("click", openWatchView);
    $("#meUnlockBtn").addEventListener("click", () => openCheckoutModal());

    $$("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("#joinErr").classList.add("hidden");
        $("#loginErr").classList.add("hidden");
        showCardMode(btn.getAttribute("data-mode"));
      });
    });

    // State 1: Name + Mobile Free Class Submit -> Sync to Encrypted Backend
    $("#joinForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const err = $("#joinErr");
      err.classList.add("hidden");

      const hp = $("#joinForm input[name='website']").value;
      if (hp) return;

      const name = $("#jName").value.trim();
      const code = $("#jCode").value;
      const phoneInfo = normalizePhone(code, $("#jPhone").value);

      if (name.length < 2) {
        err.textContent = "Please enter your full name (at least 2 characters).";
        err.classList.remove("hidden");
        $("#jName").focus();
        return;
      }

      if (!phoneInfo.valid) {
        err.textContent =
          code === "+91"
            ? "Please enter a valid 10-digit Indian mobile number."
            : "Please enter a valid mobile number (7–15 digits).";
        err.classList.remove("hidden");
        $("#jPhone").focus();
        return;
      }

      const submitBtn = $("#joinForm button[type='submit']");
      if (submitBtn) submitBtn.disabled = true;

      const resp = await apiPost("/api/leads/register", {
        name,
        code: phoneInfo.code,
        phone: phoneInfo.digits,
      });

      if (submitBtn) submitBtn.disabled = false;

      let userRecord;
      if (resp.ok && resp.data?.user) {
        userRecord = upsertUser(resp.data.user);
      } else {
        const existing = loadUsersDb()[phoneInfo.phoneKey];
        userRecord = upsertUser({
          name,
          code: phoneInfo.code,
          rawPhone: phoneInfo.digits,
          phoneKey: phoneInfo.phoneKey,
          displayPhone: phoneInfo.displayPhone,
          partIdx: existing?.partIdx ?? 0,
        });
      }

      $("#vThumb").classList.remove("show-lock");
      syncAuthHeader();
      toast(
        resp.data?.returning
          ? `Welcome back, ${userRecord.name}! Resuming your saved progress.`
          : `Welcome, ${userRecord.name}! Opening your free Part 01 class.`
      );
      openWatchView();
    });

    // State 2: Resume by Mobile Number -> Checks Backend First, Falls Back to Local
    $("#codeForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const err = $("#loginErr");
      err.classList.add("hidden");

      const code = $("#lCode").value;
      const phoneInfo = normalizePhone(code, $("#lPhone").value);
      if (!phoneInfo.valid) {
        err.textContent =
          code === "+91"
            ? "Enter a valid 10-digit mobile number."
            : "Enter a valid mobile number (7–15 digits).";
        err.classList.remove("hidden");
        return;
      }

      const resp = await apiPost("/api/leads/resume", {
        code: phoneInfo.code,
        phone: phoneInfo.digits,
      });

      let saved = null;
      if (resp.ok && resp.data?.user) {
        saved = upsertUser(resp.data.user);
      } else {
        saved = loadUsersDb()[phoneInfo.phoneKey] || null;
      }

      if (!saved) {
        err.textContent =
          "No saved progress found for this mobile number yet. Enter your name & mobile in the free form to start.";
        err.classList.remove("hidden");
        return;
      }

      setActivePhoneKey(phoneInfo.phoneKey);
      syncAuthHeader();
      toast(`Welcome back, ${saved.name}! Resuming where you left off.`);
      openWatchView();
    });

    $("#signOutBtn").addEventListener("click", () => {
      setActivePhoneKey("");
      $("#joinForm").reset();
      $("#codeForm").reset();
      $("#vThumb").classList.remove("show-lock");
      syncAuthHeader();
      toast("Switched account.");
    });
  }

  /* =========================
     Video Player (YouTube Custom Wrapper + GDrive + MP4 + Progress Sync)
  ========================= */
  let activePartIdx = 0;
  let activeMode = "mp4"; // "youtube" | "drive" | "mp4"
  let pendingSeekTime = null;
  let lastSavedTick = 0;
  let lastBackendSyncTick = 0;
  let driveWatchTimer = null;

  // YouTube IFrame API state & Part 01 anti-skip guard
  let ytApiPromise = null;
  let ytPlayer = null;
  let ytReady = false;
  let ytPollTimer = null;
  let ytCurrentVideoId = "";
  let ytEndedFired = false;
  let maxWatchedPart1Sec = 0;
  let lastSkipWarnAt = 0;

  function isPart1SkipBlocked() {
    const u = getActiveUser();
    return activePartIdx === 0 && Boolean(u) && !u.paid && !u.part1Completed;
  }

  function warnNoSkipPart1() {
    const now = Date.now();
    if (now - lastSkipWarnAt > 2500) {
      lastSkipWarnAt = now;
      toast("No skipping on Part 01 — watch 100% completely to unlock the next parts.");
    }
  }

  function enforcePart1NoSkip(cur, paused) {
    if (!isPart1SkipBlocked()) return false;
    if (cur > maxWatchedPart1Sec + 3.5) {
      const clampTo = Math.max(0, maxWatchedPart1Sec);
      if (activeMode === "youtube" && ytPlayer && ytReady) {
        ytPlayer.seekTo(clampTo, true);
      } else {
        $("#mainVideo").currentTime = clampTo;
      }
      $("#mainSeek").value = String(Math.floor(clampTo));
      warnNoSkipPart1();
      return true;
    }
    if (!paused && cur > maxWatchedPart1Sec && cur <= maxWatchedPart1Sec + 3.5) {
      maxWatchedPart1Sec = cur;
      const u = getActiveUser();
      if (u) {
        upsertUser({ phoneKey: u.phoneKey, maxWatchedSec: Math.floor(maxWatchedPart1Sec) });
      }
    }
    return false;
  }

  function loadYouTubeApi() {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (ytApiPromise) return ytApiPromise;
    ytApiPromise = new Promise((resolve, reject) => {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevReady === "function") prevReady();
        resolve(window.YT);
      };
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.onerror = () => reject(new Error("YouTube IFrame API failed"));
      document.head.appendChild(tag);
      setTimeout(() => {
        if (window.YT && window.YT.Player) resolve(window.YT);
      }, 6000);
    });
    return ytApiPromise;
  }

  function getActivePlaybackTime() {
    if (activeMode === "youtube" && ytPlayer && ytReady && typeof ytPlayer.getCurrentTime === "function") {
      return {
        cur: ytPlayer.getCurrentTime() || 0,
        dur: ytPlayer.getDuration() || 0,
        paused: ytPlayer.getPlayerState?.() !== window.YT?.PlayerState?.PLAYING,
        muted: Boolean(ytPlayer.isMuted?.()),
      };
    }
    const video = $("#mainVideo");
    return {
      cur: video.currentTime || 0,
      dur: Number.isFinite(video.duration) ? video.duration : 0,
      paused: video.paused,
      muted: video.muted,
    };
  }

  function checkPart1Milestone(curSec, totalSec) {
    const user = getActiveUser();
    if (!user || activePartIdx !== 0 || user.paid) return;
    if (!Number.isFinite(totalSec) || totalSec <= 0) return;

    const pct = Math.min(1, Math.max(0, curSec / totalSec));
    const prevRevealed = Boolean(user.offerRevealed);
    const prevCompleted = Boolean(user.part1Completed);
    const shouldReveal = pct >= 0.9 || prevRevealed;
    const isCompleted = pct >= 0.995 || prevCompleted;

    if (shouldReveal !== prevRevealed || isCompleted !== prevCompleted || pct > (user.maxPart1Pct || 0)) {
      upsertUser({
        phoneKey: user.phoneKey,
        durationSec: Math.round(totalSec),
        maxPart1Pct: pct,
        offerRevealed: shouldReveal,
        part1Completed: isCompleted,
      });
    }

    if (shouldReveal && !prevRevealed) {
      syncAuthHeader();
      toast("Full 6-part unlock is now available at the top right.");
    }
  }

  function triggerPart1CompletePopup() {
    const user = getActiveUser();
    if (!user || user.paid) return;

    const { dur } = getActivePlaybackTime();
    const updated = upsertUser({
      phoneKey: user.phoneKey,
      durationSec: Math.round(dur || user.durationSec || 0),
      maxPart1Pct: 1,
      offerRevealed: true,
      part1Completed: true,
    });
    syncAuthHeader();

    apiPost("/api/leads/progress", {
      phoneKey: updated.phoneKey,
      name: updated.name,
      partIdx: 0,
      positionSec: Math.round(dur || updated.positions?.[0] || 0),
      durationSec: Math.round(dur || updated.durationSec || 0),
      maxPart1Pct: 1,
      offerRevealed: true,
      part1Completed: true,
    });

    showPlayerLockOverlay(
      "Part 01 Complete — Unlock Full 6-Part Class",
      "Exclusive ₹499 one-time fee (slashed from ₹2,000) for the full class — no paid AI tools required later and no payment after this.",
      true
    );
    openCheckoutModal();
  }

  function persistCurrentProgress(force) {
    const user = getActiveUser();
    if (!user) return;
    if (pendingSeekTime !== null) return;

    const step = cfg.curriculum.steps[activePartIdx];
    if (!step || (!step.isFree && !user.paid)) return;

    const { cur, dur } = getActivePlaybackTime();
    const curSec = Math.floor(cur);
    const durSec = Math.floor(dur || user.durationSec || 0);

    const organicCur = isPart1SkipBlocked() ? Math.min(cur, maxWatchedPart1Sec) : cur;
    if (activePartIdx === 0 && durSec > 0) {
      checkPart1Milestone(organicCur, durSec);
    }

    const now = Date.now();
    if (!force && now - lastSavedTick < 1500) return;
    lastSavedTick = now;

    const fresh = getActiveUser() || user;
    const nextPositions = { ...(fresh.positions || {}), [activePartIdx]: curSec };
    const pct = activePartIdx === 0 && durSec > 0 ? Math.min(1, organicCur / durSec) : fresh.maxPart1Pct || 0;
    const nextStage = fresh.paid
      ? "paid"
      : fresh.part1Completed
      ? "completed_part1"
      : fresh.offerRevealed
      ? "offer_unlocked"
      : pct > 0.01
      ? "watching"
      : fresh.funnelStage || "registered";

    const saved = upsertUser({
      phoneKey: fresh.phoneKey,
      partIdx: activePartIdx,
      durationSec: durSec || fresh.durationSec || 0,
      maxPart1Pct: Math.max(fresh.maxPart1Pct || 0, pct),
      maxWatchedSec: Math.max(fresh.maxWatchedSec || 0, Math.floor(maxWatchedPart1Sec)),
      funnelStage: nextStage,
      positions: nextPositions,
    });

    const note = $("#watchSavedNote");
    if (note) {
      const msg = curSec > 0 ? `Saved automatically at ${formatTime(curSec)}` : "Progress saved automatically";
      const txt = note.querySelector("span:last-child");
      if (txt) txt.textContent = msg;
      else note.textContent = msg;
    }

    if (force || now - lastBackendSyncTick >= 3000) {
      lastBackendSyncTick = now;
      apiPost("/api/leads/progress", {
        phoneKey: saved.phoneKey,
        name: saved.name,
        partIdx: activePartIdx,
        positionSec: curSec,
        durationSec: durSec,
        maxPart1Pct: saved.maxPart1Pct || 0,
        offerRevealed: Boolean(saved.offerRevealed),
        part1Completed: Boolean(saved.part1Completed),
      });
    }
  }

  function renderChapterButtons() {
    const chapList = $("#watchChapters");
    if (!chapList) return;
    chapList.innerHTML = "";

    const user = getActiveUser();
    const isPaid = Boolean(user && user.paid);
    const offerRevealed = Boolean(user && user.offerRevealed);

    const fill = $("#chapProgressFill");
    if (fill) {
      const unlockedCount = isPaid ? cfg.curriculum.steps.length : 1;
      fill.style.width = `${Math.round((unlockedCount / cfg.curriculum.steps.length) * 100)}%`;
    }

    cfg.curriculum.steps.forEach((step, idx) => {
      const unlocked = step.isFree || isPaid;
      const isActive = idx === activePartIdx;
      const li = el("li");
      const btn = el(
        "button",
        `watch-chap-btn${isActive ? " active" : ""}${!unlocked ? " is-locked" : ""}`
      );
      btn.type = "button";

      const numBadge = el("span", "chap-num");
      if (isActive) {
        numBadge.appendChild(svgIcon("i-play"));
      } else if (!unlocked) {
        numBadge.appendChild(svgIcon("i-lock"));
      } else {
        numBadge.textContent = String(idx + 1).padStart(2, "0");
      }

      const info = el("div", "chap-info");
      info.appendChild(el("small", "", step.part));
      info.appendChild(el("strong", "", step.title));

      const statusText = step.isFree
        ? "FREE"
        : isPaid
        ? "UNLOCKED"
        : offerRevealed
        ? "₹499"
        : "LOCKED";
      const statusClass = step.isFree
        ? "chap-status chap-pill-free"
        : isPaid
        ? "chap-status chap-pill-open"
        : "chap-status chap-pill-lock";

      btn.append(numBadge, info, el("em", statusClass, statusText));

      btn.addEventListener("click", () => {
        if (!unlocked) {
          if (offerRevealed) {
            showPlayerLockOverlay(
              `Unlock ${step.part} & Full 6-Part Class`,
              "Exclusive ₹499 one-time fee (slashed from ₹2,000) — no paid AI tools required later and no payment after this.",
              true
            );
            openCheckoutModal(step);
          } else {
            showPlayerLockOverlay(
              `Finish Part 01 to unlock ${step.part}`,
              `Watch Part 01 (Introduction) first to unlock access to ${step.part} and the rest of the 6-part guide.`,
              false
            );
            toast("Finish Part 01 first to unlock the next classes.");
          }
          return;
        }
        setActivePart(idx, true);
      });

      li.appendChild(btn);
      chapList.appendChild(li);
    });
  }

  function showPlayerLockOverlay(title, desc, showOffer) {
    $("#playerLockTitle").textContent = title;
    $("#playerLockDesc").textContent = desc;
    const offerVisible = Boolean(showOffer);
    $("#playerOfferBadge")?.classList.toggle("hidden", !offerVisible);
    $("#playerOfferBox")?.classList.toggle("hidden", !offerVisible);
    $("#playerUnlockBtn")?.classList.toggle("hidden", !offerVisible);
    $("#playerLockOverlay").classList.remove("hidden");
  }

  function hidePlayerLockOverlay() {
    $("#playerLockOverlay").classList.add("hidden");
  }

  function updateVideoControls() {
    const { cur, dur, paused, muted } = getActivePlaybackTime();

    $("#mainSeek").max = String(Math.floor(dur || 100));
    $("#mainSeek").value = String(Math.floor(cur));
    $("#mainTime").textContent = `${formatTime(cur)} / ${formatTime(dur)}`;

    $("#mainPlayBtn").innerHTML = "";
    $("#mainPlayBtn").appendChild(svgIcon(paused ? "i-play" : "i-pause"));

    $("#mainMuteBtn").innerHTML = "";
    $("#mainMuteBtn").appendChild(svgIcon(muted ? "i-vol-off" : "i-vol-on"));

    const ytWrap = $("#ytWrap");
    if (ytWrap && activeMode === "youtube") {
      ytWrap.classList.toggle("is-playing", !paused);
    }
  }

  async function initYouTubePlayback(videoId, savedSec, autoPlay) {
    const ytWrap = $("#ytWrap");
    const video = $("#mainVideo");
    const driveFrame = $("#driveFrame");
    const mp4Controls = $("#mp4Controls");

    video.pause();
    video.classList.add("hidden");
    driveFrame.src = "";
    driveFrame.classList.add("hidden");
    ytWrap.classList.remove("hidden");
    mp4Controls.classList.remove("hidden");
    ytEndedFired = false;

    try {
      const YT = await loadYouTubeApi();
      if (!YT || !YT.Player) throw new Error("YT unavailable");

      if (ytPlayer && ytReady) {
        if (ytCurrentVideoId !== videoId) {
          ytCurrentVideoId = videoId;
          ytPlayer.loadVideoById({ videoId, startSeconds: savedSec || 0 });
        } else if (savedSec > 0) {
          ytPlayer.seekTo(savedSec, true);
        }
        if (autoPlay) ytPlayer.playVideo();
        pendingSeekTime = null;
        startYtPoller();
        return;
      }

      ytCurrentVideoId = videoId;
      ytPlayer = new YT.Player("ytPlayerMount", {
        videoId,
        playerVars: {
          autoplay: autoPlay ? 1 : 0,
          controls: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          fs: 0,
          iv_load_policy: 3,
          disablekb: 1,
          start: Math.floor(savedSec || 0),
        },
        events: {
          onReady: (ev) => {
            ytReady = true;
            if (savedSec > 0) ev.target.seekTo(savedSec, true);
            pendingSeekTime = null;
            updateVideoControls();
            startYtPoller();
            if (autoPlay) ev.target.playVideo();
          },
          onStateChange: (ev) => {
            updateVideoControls();
            if (ev.data === YT.PlayerState.PAUSED) {
              persistCurrentProgress(true);
            } else if (ev.data === YT.PlayerState.ENDED && !ytEndedFired) {
              const dur = ev.target.getDuration?.() || 0;
              if (isPart1SkipBlocked() && dur > 8 && maxWatchedPart1Sec < dur - 5) {
                ev.target.seekTo(maxWatchedPart1Sec, true);
                ev.target.playVideo();
                warnNoSkipPart1();
                return;
              }
              ytEndedFired = true;
              persistCurrentProgress(true);
              const user = getActiveUser();
              if (user && !user.paid && activePartIdx === 0) {
                triggerPart1CompletePopup();
              }
            }
          },
        },
      });
    } catch {
      // Fallback gracefully to local MP4 if YouTube is unreachable
      activeMode = "mp4";
      ytWrap.classList.add("hidden");
      video.classList.remove("hidden");
      const srcEl = video.querySelector("source");
      const fallback = cfg.curriculum.steps[activePartIdx]?.fallbackVideo || "assets/gta6-clipping-guide-16x9.mp4";
      if (srcEl && srcEl.getAttribute("src") !== fallback) {
        srcEl.setAttribute("src", fallback);
        video.load();
      }
      pendingSeekTime = savedSec;
      if (autoPlay) video.play().catch(() => {});
      updateVideoControls();
    }
  }

  function startYtPoller() {
    clearInterval(ytPollTimer);
    ytPollTimer = setInterval(() => {
      if (activeMode !== "youtube" || !ytPlayer || !ytReady) return;
      if ($("#watchView").classList.contains("hidden")) return;
      updateVideoControls();
      const { cur, dur, paused } = getActivePlaybackTime();
      if (enforcePart1NoSkip(cur, paused)) return;
      if (dur > 0 && cur > 0) {
        if (!paused) persistCurrentProgress(false);
        const organicPct = isPart1SkipBlocked() ? maxWatchedPart1Sec / dur : cur / dur;
        if (activePartIdx === 0 && organicPct >= 0.992 && !ytEndedFired) {
          ytEndedFired = true;
          triggerPart1CompletePopup();
        }
      }
    }, 500);
  }

  function setActivePart(idx, autoPlay) {
    const user = getActiveUser();
    if (!user) {
      closeWatchView();
      lockToJoinForm();
      return;
    }

    const steps = cfg.curriculum.steps;
    const targetIdx = Math.max(0, Math.min(steps.length - 1, idx));
    const step = steps[targetIdx];

    if (!step.isFree && !user.paid) {
      if (user.offerRevealed) {
        showPlayerLockOverlay(
          `${step.part} (${step.title}) is Locked`,
          "Exclusive ₹499 one-time fee (slashed from ₹2,000) for the full class — no paid AI tools required later and no payment after this.",
          true
        );
        openCheckoutModal(step);
      } else {
        showPlayerLockOverlay(
          `Finish Part 01 to unlock ${step.part}`,
          `Watch Part 01 (Introduction) first to unlock access to ${step.part} and the rest of the 6-part guide.`,
          false
        );
      }
      return;
    }

    activePartIdx = targetIdx;
    upsertUser({ phoneKey: user.phoneKey, partIdx: activePartIdx });
    hidePlayerLockOverlay();

    $("#simChapterBadge").textContent = `${step.part} · ${step.isFree ? "Free Class" : "Unlocked"}`;
    const metaTag = $("#watchMetaTag");
    if (metaTag) metaTag.textContent = `${step.part.toUpperCase()} · ${step.isFree ? "FREE CLASS" : "FULL ACCESS"}`;
    $("#simChapterTitle").textContent = `${step.part} — ${step.title}`;
    const descEl = $("#simChapterDesc");
    if (descEl) descEl.textContent = step.desc;
    $("#watchChapterCounter").textContent = `${activePartIdx + 1} / ${steps.length}`;
    renderChapterButtons();

    const savedSec = user.positions?.[activePartIdx] ?? user.positions?.[String(activePartIdx)] ?? step.startAt ?? 0;
    if (activePartIdx === 0) {
      maxWatchedPart1Sec = Math.max(user.maxWatchedSec || 0, savedSec);
    }
    const noteTxt = $("#watchSavedNote span:last-child");
    if (noteTxt) {
      noteTxt.textContent =
        savedSec > 1
          ? `Resumed from ${formatTime(savedSec)}`
          : activePartIdx === 0 && !user.paid
          ? "Watch 100% of Part 01 (no skipping) to unlock next parts"
          : "Progress saved automatically";
    }

    clearInterval(driveWatchTimer);
    clearInterval(ytPollTimer);

    const video = $("#mainVideo");
    const driveFrame = $("#driveFrame");
    const mp4Controls = $("#mp4Controls");
    const ytWrap = $("#ytWrap");

    // 1) YouTube Custom Wrapper (Part 01)
    if (step.youtubeId) {
      activeMode = "youtube";
      pendingSeekTime = savedSec;
      initYouTubePlayback(step.youtubeId, savedSec, autoPlay);
      return;
    }

    // 2) Google Drive Embed
    const driveEmbed = toDriveEmbedUrl(step.driveUrl);
    if (driveEmbed) {
      activeMode = "drive";
      if (ytPlayer && ytReady) ytPlayer.pauseVideo?.();
      ytWrap.classList.add("hidden");
      video.pause();
      video.classList.add("hidden");
      mp4Controls.classList.add("hidden");
      driveFrame.classList.remove("hidden");
      if (driveFrame.src !== driveEmbed) driveFrame.src = driveEmbed;

      driveWatchTimer = setInterval(() => {
        if (document.hidden || $("#watchView").classList.contains("hidden")) return;
        const fresh = getActiveUser();
        if (!fresh) return;
        const prevSec = fresh.positions?.[activePartIdx] || 0;
        const nextSec = prevSec + 2;
        upsertUser({
          phoneKey: fresh.phoneKey,
          partIdx: activePartIdx,
          positions: { ...(fresh.positions || {}), [activePartIdx]: nextSec },
        });
        $("#watchSavedNote").textContent = `Saved automatically · ${formatTime(nextSec)} watched`;
      }, 2000);
      return;
    }

    // 3) Native MP4 Fallback
    activeMode = "mp4";
    if (ytPlayer && ytReady) ytPlayer.pauseVideo?.();
    ytWrap.classList.add("hidden");
    driveFrame.src = "";
    driveFrame.classList.add("hidden");
    video.classList.remove("hidden");
    mp4Controls.classList.remove("hidden");

    const srcEl = video.querySelector("source");
    const targetSrc = step.fallbackVideo || "assets/gta6-clipping-guide-16x9.mp4";
    pendingSeekTime = savedSec;

    if (srcEl && srcEl.getAttribute("src") !== targetSrc) {
      srcEl.setAttribute("src", targetSrc);
      video.load();
    } else if (video.readyState >= 1) {
      const dur = Number.isFinite(video.duration) ? video.duration : savedSec;
      video.currentTime = Math.min(Math.max(0, savedSec), Math.max(0, dur - 0.5));
      pendingSeekTime = null;
    }

    if (autoPlay) video.play().catch(() => {});
    updateVideoControls();
  }

  function togglePlayPause() {
    if (activeMode === "youtube" && ytPlayer && ytReady) {
      const state = ytPlayer.getPlayerState?.();
      if (state === window.YT?.PlayerState?.PLAYING) ytPlayer.pauseVideo();
      else ytPlayer.playVideo();
      updateVideoControls();
      return;
    }
    const video = $("#mainVideo");
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  function openWatchView() {
    const user = getActiveUser();
    if (!user) {
      lockToJoinForm();
      return;
    }

    let startIdx = typeof user.partIdx === "number" ? user.partIdx : 0;
    const candidate = cfg.curriculum.steps[startIdx];
    if (!candidate || (!candidate.isFree && !user.paid)) {
      startIdx = 0;
    }

    $("#watchView").classList.remove("hidden");
    document.body.style.overflow = "hidden";
    setActivePart(startIdx, false);
    syncAuthHeader();
  }

  function closeWatchView() {
    persistCurrentProgress(true);
    clearInterval(driveWatchTimer);
    clearInterval(ytPollTimer);
    if (ytPlayer && ytReady) ytPlayer.pauseVideo?.();
    $("#mainVideo").pause();
    $("#driveFrame").src = "";
    $("#watchView").classList.add("hidden");
    document.body.style.overflow = "";
    syncAuthHeader();
  }

  function setupWatchPlayer() {
    renderChapterButtons();

    const video = $("#mainVideo");
    video.addEventListener("loadedmetadata", () => {
      if (pendingSeekTime !== null && activeMode === "mp4") {
        const dur = Number.isFinite(video.duration) ? video.duration : pendingSeekTime;
        video.currentTime = Math.min(Math.max(0, pendingSeekTime), Math.max(0, dur - 0.5));
        pendingSeekTime = null;
      }
      updateVideoControls();
    });

    video.addEventListener("timeupdate", () => {
      if (activeMode !== "mp4") return;
      if (enforcePart1NoSkip(video.currentTime || 0, video.paused)) return;
      updateVideoControls();
      persistCurrentProgress(false);
    });

    video.addEventListener("seeked", () => {
      if (activeMode !== "mp4") return;
      if (enforcePart1NoSkip(video.currentTime || 0, video.paused)) return;
      persistCurrentProgress(true);
    });
    video.addEventListener("pause", () => {
      if (activeMode !== "mp4") return;
      updateVideoControls();
      persistCurrentProgress(true);
    });
    video.addEventListener("play", () => {
      if (activeMode === "mp4") updateVideoControls();
    });

    video.addEventListener("ended", () => {
      if (activeMode !== "mp4") return;
      const dur = Number.isFinite(video.duration) ? video.duration : 0;
      if (isPart1SkipBlocked() && dur > 8 && maxWatchedPart1Sec < dur - 5) {
        video.currentTime = maxWatchedPart1Sec;
        video.play().catch(() => {});
        warnNoSkipPart1();
        return;
      }
      persistCurrentProgress(true);
      updateVideoControls();
      const user = getActiveUser();
      if (user && !user.paid && activePartIdx === 0) {
        triggerPart1CompletePopup();
      } else if (activePartIdx < cfg.curriculum.steps.length - 1) {
        toast("Lesson complete! Select the next module on the right.");
      }
    });

    // Block forward arrow / jump keys while Part 01 skip protection is active
    document.addEventListener("keydown", (e) => {
      if ($("#watchView").classList.contains("hidden") || !isPart1SkipBlocked()) return;
      if (["ArrowRight", "l", "L", "End"].includes(e.key) || /^[0-9]$/.test(e.key)) {
        e.preventDefault();
        warnNoSkipPart1();
      }
    });

    window.addEventListener("visibilitychange", () => {
      if (document.hidden) persistCurrentProgress(true);
    });
    window.addEventListener("pagehide", () => persistCurrentProgress(true));

    $("#watchBackBtn").addEventListener("click", closeWatchView);
    $("#mainPlayBtn").addEventListener("click", togglePlayPause);
    $("#ytShield").addEventListener("click", togglePlayPause);
    $("#ytCenterPlay").addEventListener("click", togglePlayPause);

    $("#mainSeek").addEventListener("input", (e) => {
      const targetSec = Number(e.target.value);
      if (isPart1SkipBlocked() && targetSec > maxWatchedPart1Sec + 2) {
        const clampTo = Math.floor(maxWatchedPart1Sec);
        e.target.value = String(clampTo);
        if (activeMode === "youtube" && ytPlayer && ytReady) ytPlayer.seekTo(clampTo, true);
        else video.currentTime = clampTo;
        warnNoSkipPart1();
        return;
      }
      if (activeMode === "youtube" && ytPlayer && ytReady) {
        ytPlayer.seekTo(targetSec, true);
        updateVideoControls();
        persistCurrentProgress(true);
        return;
      }
      video.currentTime = targetSec;
      updateVideoControls();
    });

    $("#mainMuteBtn").addEventListener("click", () => {
      if (activeMode === "youtube" && ytPlayer && ytReady) {
        if (ytPlayer.isMuted()) ytPlayer.unMute();
        else ytPlayer.mute();
        updateVideoControls();
        return;
      }
      video.muted = !video.muted;
      updateVideoControls();
    });

    $("#mainFsBtn").addEventListener("click", () => {
      const player = $("#mainPlayer");
      if (!document.fullscreenElement) player.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
    });

    $("#openOfferBtn").addEventListener("click", () => openCheckoutModal());
    $("#playerUnlockBtn").addEventListener("click", () => openCheckoutModal());
    $("#playerReplayFreeBtn").addEventListener("click", () => {
      hidePlayerLockOverlay();
      const user = getActiveUser();
      const { cur, dur } = getActivePlaybackTime();
      if ((ytEndedFired || video.ended || (dur > 0 && cur / dur >= 0.99)) && user) {
        upsertUser({ phoneKey: user.phoneKey, positions: { ...(user.positions || {}), 0: 0 } });
        pendingSeekTime = 0;
        ytEndedFired = false;
        if (activeMode === "youtube" && ytPlayer && ytReady) ytPlayer.seekTo(0, true);
      }
      setActivePart(0, true);
    });
  }

  /* =========================
     Razorpay ₹499 Checkout -> Auto WhatsApp Redirect with Verified Timestamp
  ========================= */
  let isLaunchingCheckout = false;
  let lastCheckoutDetails = null;

  function openCheckoutModal(targetStep) {
    const modal = $("#offerModal");
    const user = getActiveUser();

    if (user) {
      $("#coName").value = user.name || "";
      $("#coCode").value = user.code || "+91";
      $("#coPhone").value = user.rawPhone || "";
      apiPost("/api/leads/event", { phoneKey: user.phoneKey, stage: "checkout_started" });
    }

    if (targetStep && !targetStep.isFree) {
      $("#offerModalTitle").textContent = `Unlock ${targetStep.part} & All Classes — ₹499`;
    } else {
      $("#offerModalTitle").textContent = cfg.player.offerTitle;
    }

    $("#checkoutErr").classList.add("hidden");
    $("#checkoutRetryBox").classList.add("hidden");
    $("#checkoutStatus").classList.add("hidden");
    $("#offerActionBtn").classList.remove("hidden");
    modal.classList.remove("hidden");
  }

  function closeCheckoutModal() {
    $("#offerModal").classList.add("hidden");
  }

  function formatIstTimestamp() {
    return new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "medium",
      timeZone: "Asia/Kolkata",
    });
  }

  function buildWhatsAppConfirmationUrl({ name, phone, paymentId, paymentTimestamp }) {
    const msg =
      `✅ *PenduGPT — GTA 6 Clipping Guide Payment Confirmed* ✅\n\n` +
      `👤 *Name:* ${name}\n` +
      `📱 *WhatsApp / Mobile:* ${phone}\n` +
      `💳 *Amount Paid:* ${cfg.razorpay.priceDisplay} (One-Time Fee — Slashed from ${cfg.razorpay.strikePriceDisplay})\n` +
      `🆔 *Razorpay Payment ID:* ${paymentId}\n` +
      `📅 *Verified Timestamp (IST):* ${paymentTimestamp}\n` +
      `📚 *Product:* PenduGPT GTA 6 Clipping Guide (Parts 02–06 + Free AI Stack)\n` +
      `✨ *Note:* No paid AI tools or extra payments after this.\n\n` +
      `Please verify my payment timestamp and share Parts 02–06 access + 24/7 AI setup support!`;

    return `https://wa.me/${cfg.brand.supportWhatsapp}?text=${encodeURIComponent(msg)}`;
  }

  function showPaymentRetry(reasonText) {
    isLaunchingCheckout = false;
    $("#offerModal").classList.remove("hidden");
    $("#offerActionBtn").classList.add("hidden");
    $("#checkoutStatus").classList.add("hidden");
    $("#checkoutRetrySub").textContent =
      reasonText || "No amount was charged. Click below to open Razorpay again.";
    $("#checkoutRetryBox").classList.remove("hidden");
  }

  async function handlePaymentSuccess({ name, code, digits, phoneKey, displayPhone, paymentId }) {
    isLaunchingCheckout = false;
    const paymentTimestamp = formatIstTimestamp();

    const resp = await apiPost("/api/payments/confirm", {
      name,
      code,
      phone: digits,
      paymentId,
      paymentTimestamp,
    });

    if (resp.ok && resp.data?.user) {
      upsertUser(resp.data.user);
    } else {
      upsertUser({
        name,
        code,
        rawPhone: digits,
        phoneKey,
        displayPhone,
        paid: true,
        paymentId,
        paymentTimestamp,
      });
    }

    syncAuthHeader();
    hidePlayerLockOverlay();

    const waUrl = buildWhatsAppConfirmationUrl({
      name,
      phone: displayPhone,
      paymentId,
      paymentTimestamp,
    });

    const modal = $("#offerModal");
    modal.classList.remove("hidden");
    $("#offerActionBtn").classList.add("hidden");
    $("#checkoutRetryBox").classList.add("hidden");

    const statusBox = $("#checkoutStatus");
    statusBox.innerHTML = "";
    const title = el("strong", "", `Payment Confirmed (${paymentId})!`);
    const meta = el("p", "", `Timestamp: ${paymentTimestamp} IST. Redirecting you to WhatsApp for instant verification & Parts 02–06 delivery...`);

    const waLink = el("a", "wa-btn", "Open WhatsApp Verification Now");
    waLink.href = waUrl;
    waLink.target = "_blank";
    waLink.rel = "noopener noreferrer";

    statusBox.append(title, meta, waLink);
    statusBox.classList.remove("hidden");
    toast("Payment confirmed! Redirecting to WhatsApp...");

    window.setTimeout(() => {
      window.location.href = waUrl;
    }, 1500);
  }

  function launchRazorpay(details) {
    if (isLaunchingCheckout) return;
    const errBox = $("#checkoutErr");

    if (typeof window.Razorpay !== "function") {
      errBox.textContent = "Unable to load Razorpay checkout.js. Please check your internet connection and retry.";
      errBox.classList.remove("hidden");
      return;
    }

    isLaunchingCheckout = true;
    errBox.classList.add("hidden");
    closeCheckoutModal();

    const options = {
      key: cfg.razorpay.keyId,
      amount: cfg.razorpay.amountPaise,
      currency: cfg.razorpay.currency,
      name: cfg.razorpay.name,
      description: cfg.razorpay.description,
      image: new URL(cfg.brand.logoImg, window.location.href).href,
      prefill: {
        name: details.name,
        contact: details.phoneKey,
      },
      notes: {
        product: "PenduGPT GTA 6 Clipping Guide (Parts 02-06)",
        name: details.name,
        whatsapp: details.displayPhone,
      },
      theme: {
        color: "#2563eb",
        backdrop_color: "rgba(9, 9, 11, 0.88)",
      },
      config: {
        display: {
          blocks: {
            upi: {
              name: "Instant UPI & QR (GPay / PhonePe / Paytm / BHIM)",
              instruments: [
                {
                  method: "upi",
                  flows: ["intent", "qr", "collect"],
                  apps: ["phonepe", "google_pay", "paytm", "bhim"],
                },
              ],
            },
            cards_and_more: {
              name: "Cards, NetBanking & Wallets",
              instruments: [{ method: "card" }, { method: "netbanking" }, { method: "wallet" }],
            },
          },
          sequence: ["block.upi", "block.cards_and_more"],
          preferences: { show_default_blocks: true },
        },
      },
      modal: {
        confirm_close: false,
        backdropclose: true,
        escape: true,
        handleback: true,
        ondismiss: () => {
          showPaymentRetry("Payment window closed before completion. No amount was charged.");
        },
      },
      handler: (response) => {
        const payId = response?.razorpay_payment_id || `pay_${Date.now().toString(36)}`;
        handlePaymentSuccess({ ...details, paymentId: payId });
      },
    };

    try {
      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (resp) => {
        const reason = resp?.error?.description || "Payment was not completed. Click below to try again.";
        showPaymentRetry(reason);
      });
      rzp.open();
    } catch {
      showPaymentRetry("Could not open the Razorpay payment page. Click below to try again.");
    }
  }

  function setupRazorpayCheckout() {
    $("#closeOfferBtn").addEventListener("click", closeCheckoutModal);

    $("#offerModal").addEventListener("click", (e) => {
      if (e.target === $("#offerModal")) closeCheckoutModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("#offerModal").classList.contains("hidden")) {
        closeCheckoutModal();
      }
    });

    $("#checkoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const err = $("#checkoutErr");
      err.classList.add("hidden");

      const name = $("#coName").value.trim();
      const code = $("#coCode").value;
      const phoneInfo = normalizePhone(code, $("#coPhone").value);

      if (name.length < 2) {
        err.textContent = "Please enter your name.";
        err.classList.remove("hidden");
        $("#coName").focus();
        return;
      }

      if (!phoneInfo.valid) {
        err.textContent =
          code === "+91"
            ? "Please enter a valid 10-digit WhatsApp / mobile number."
            : "Please enter a valid WhatsApp / mobile number (7–15 digits).";
        err.classList.remove("hidden");
        $("#coPhone").focus();
        return;
      }

      lastCheckoutDetails = { name, ...phoneInfo };
      launchRazorpay(lastCheckoutDetails);
    });

    $("#checkoutRetryBtn").addEventListener("click", () => {
      if (lastCheckoutDetails) {
        launchRazorpay(lastCheckoutDetails);
      } else {
        $("#checkoutRetryBox").classList.add("hidden");
        $("#offerActionBtn").classList.remove("hidden");
      }
    });
  }

  /* =========================
     Boot
  ========================= */
  setupSiteLoader();
  setupThemeToggle();
  hydrateSite();
  setupCountrySelects();
  setupScrollEffects();
  setupJoinAndResume();
  setupWatchPlayer();
  setupRazorpayCheckout();
  syncAuthHeader();
})();
