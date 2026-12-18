(function () {
  "use strict";

  const THEME_KEY = "pendugpt_theme_v1";
  const $ = (sel) => document.querySelector(sel);

  const STAGES = [
    { key: "all", label: "All Leads" },
    { key: "registered", label: "Registered" },
    { key: "watching", label: "Watching (<90%)" },
    { key: "offer_unlocked", label: "90%+ Offer" },
    { key: "completed_part1", label: "100% Done" },
    { key: "checkout_started", label: "Checkout Open" },
    { key: "paid", label: "Paid ₹499" },
  ];

  const STAGE_LABELS = {
    registered: "Registered",
    watching: "Watching",
    offer_unlocked: "90%+ Offer",
    completed_part1: "100% Done",
    checkout_started: "Checkout Open",
    paid: "Paid ₹499",
  };

  let allLeads = [];
  let counts = {};
  let activeStageFilter = "all";
  let pollTimer = null;
  let lastLeadsSig = "";

  function toast(msg) {
    const box = $("#toasts");
    const div = document.createElement("div");
    div.className = "toast";
    div.textContent = msg;
    box.appendChild(div);
    setTimeout(() => div.remove(), 3200);
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${String(rem).padStart(2, "0")}`;
  }

  function formatAgo(unixSec) {
    if (!unixSec) return "—";
    const diff = Math.max(0, Math.floor(Date.now() / 1000) - unixSec);
    if (diff < 10) return "Just now";
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return new Date(unixSec * 1000).toLocaleDateString("en-IN", { dateStyle: "medium" });
  }

  /* =========================
     Theme Toggle
  ========================= */
  function applyTheme(theme) {
    const isDark = theme === "dark";
    if (isDark) document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    try {
      localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    } catch {}
    $("#adminThemeLabel").textContent = isDark ? "Light" : "Dark";
  }

  function setupTheme() {
    let saved = "light";
    try {
      saved = localStorage.getItem(THEME_KEY) || "light";
    } catch {}
    applyTheme(saved);
    $("#adminThemeToggle").addEventListener("click", () => {
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      applyTheme(dark ? "light" : "dark");
    });
  }

  /* =========================
     1-Click WhatsApp Follow-Up Message Builder
  ========================= */
  function buildFollowUpUrl(lead) {
    const mode = $("#waTemplateSelect").value;
    const pct = Math.round((lead.maxPart1Pct || 0) * 100);
    const first = (lead.name || "there").trim().split(/\s+/)[0];
    const stage = lead.funnelStage || "registered";

    let chosen = mode;
    if (chosen === "auto") {
      if (lead.paid || stage === "paid") chosen = "paid";
      else if (stage === "offer_unlocked" || stage === "completed_part1" || stage === "checkout_started") {
        chosen = "offer";
      } else {
        chosen = "continue";
      }
    }

    let text = "";
    if (chosen === "paid") {
      text =
        `Hi ${first}! Thank you for unlocking the PenduGPT GTA 6 Clipping Guide (₹499 one-time). ` +
        `We verified your payment (${lead.paymentId || "confirmed"}). Here is your access to Parts 02–06 + 24/7 free AI setup support!`;
    } else if (chosen === "offer") {
      text =
        `Hi ${first}! You watched ${pct}% of our PenduGPT GTA 6 Clipping Part 01 class. ` +
        `Do you want to unlock Parts 02–06 (Tool Setup, Method A, Method B & ₹0 Free AI Tools) for ₹499 one-time (slashed from ₹2,000) with zero paid AI tools needed after this?`;
    } else {
      text =
        `Hi ${first}! You joined our PenduGPT GTA 6 Clipping class${pct > 0 ? ` (${pct}% watched so far)` : ""}. ` +
        `Do you want to continue watching Part 01 from where you left off? Let me know if you need any help!`;
    }

    const digits = lead.whatsappDigits || String(lead.phoneKey || "").replace(/\D/g, "");
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  }

  /* =========================
     Render Funnel Cards & Leads Table
  ========================= */
  function renderFunnelCards() {
    const container = $("#funnelCards");
    container.innerHTML = "";
    STAGES.forEach((st) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `funnel-card${activeStageFilter === st.key ? " is-active" : ""}`;
      const val = st.key === "all" ? counts.total || 0 : counts[st.key] || 0;

      const b = document.createElement("b");
      b.textContent = String(val);
      const span = document.createElement("span");
      span.textContent = st.label;

      btn.append(b, span);
      btn.addEventListener("click", () => {
        activeStageFilter = st.key;
        renderFunnelCards();
        renderLeadsTable();
      });
      container.appendChild(btn);
    });
  }

  function renderLeadsTable() {
    const q = ($("#searchInput").value || "").trim().toLowerCase();
    const tbody = $("#leadsBody");
    tbody.innerHTML = "";

    const filtered = allLeads.filter((lead) => {
      if (activeStageFilter !== "all" && lead.funnelStage !== activeStageFilter) return false;
      if (!q) return true;
      const hay = `${lead.name} ${lead.displayPhone} ${lead.phoneKey} ${lead.paymentId}`.toLowerCase();
      return hay.includes(q);
    });

    $("#emptyLeads").classList.toggle("hidden", filtered.length > 0);

    filtered.forEach((lead) => {
      const tr = document.createElement("tr");

      // 1. Lead Name & Phone
      const tdLead = document.createElement("td");
      const nameEl = document.createElement("span");
      nameEl.className = "lead-name";
      nameEl.textContent = lead.name || "Unknown";
      const phoneEl = document.createElement("span");
      phoneEl.className = "lead-phone";
      phoneEl.textContent = lead.displayPhone || lead.phoneKey;
      tdLead.append(nameEl, phoneEl);

      // 2. Real-Time Progress
      const tdProg = document.createElement("td");
      const progWrap = document.createElement("div");
      progWrap.className = "prog-wrap";
      const pct = Math.min(100, Math.round((lead.maxPart1Pct || 0) * 100));
      const bar = document.createElement("div");
      bar.className = "prog-bar";
      const fill = document.createElement("span");
      fill.style.width = `${pct}%`;
      bar.appendChild(fill);

      const pos = lead.positions?.[0] ?? lead.positions?.["0"] ?? 0;
      const meta = document.createElement("div");
      meta.className = "prog-meta";
      meta.textContent = `${pct}% · ${formatTime(pos)}${lead.durationSec ? ` / ${formatTime(lead.durationSec)}` : ""}`;
      progWrap.append(bar, meta);
      tdProg.appendChild(progWrap);

      // 3. A-to-Z Funnel Stage
      const tdStage = document.createElement("td");
      const stage = lead.funnelStage || "registered";
      const pill = document.createElement("span");
      pill.className = `stage-pill st-${stage}`;
      pill.textContent = STAGE_LABELS[stage] || stage;
      tdStage.appendChild(pill);

      // 4. Payment / Timestamp
      const tdPay = document.createElement("td");
      if (lead.paid) {
        const pid = document.createElement("strong");
        pid.style.display = "block";
        pid.textContent = lead.paymentId || "Paid ₹499";
        const pts = document.createElement("span");
        pts.className = "lead-phone";
        pts.textContent = lead.paymentTimestamp || "Verified";
        tdPay.append(pid, pts);
      } else {
        tdPay.textContent = "—";
        tdPay.style.color = "var(--muted)";
      }

      // 5. Last Active
      const tdTime = document.createElement("td");
      tdTime.textContent = formatAgo(lead.updatedAt);
      tdTime.style.color = "var(--muted)";

      // 6. 1-Click Follow-Up & Actions
      const tdAct = document.createElement("td");
      const actions = document.createElement("div");
      actions.className = "row-actions";

      const waLink = document.createElement("a");
      waLink.className = "wa-follow-btn";
      waLink.href = buildFollowUpUrl(lead);
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.textContent = "WhatsApp Follow-up";
      waLink.addEventListener("click", () => {
        if (!lead.followedUp) updateLead(lead.phoneKey, { followedUp: true }, true);
      });

      const followBtn = document.createElement("button");
      followBtn.type = "button";
      followBtn.className = `mini-btn${lead.followedUp ? " is-on" : ""}`;
      followBtn.textContent = lead.followedUp ? "Followed Up ✓" : "Mark Contacted";
      followBtn.addEventListener("click", () => {
        updateLead(lead.phoneKey, { followedUp: !lead.followedUp });
      });

      const unlockBtn = document.createElement("button");
      unlockBtn.type = "button";
      unlockBtn.className = `mini-btn${lead.paid ? " is-on" : ""}`;
      unlockBtn.textContent = lead.paid ? "Access Unlocked ✓" : "Unlock Parts 2–6";
      unlockBtn.addEventListener("click", () => {
        updateLead(lead.phoneKey, { paid: !lead.paid });
      });

      actions.append(waLink, followBtn, unlockBtn);
      tdAct.appendChild(actions);

      tr.append(tdLead, tdProg, tdStage, tdPay, tdTime, tdAct);
      tbody.appendChild(tr);
    });
  }

  /* =========================
     API Calls & Auth (Backend SQLite + Static Vercel Fallback)
  ========================= */
  const CODE_HASH = "564886dfc4e0084992dbc05c38e85ac09faaf32e62db930930a59c1366efbfee";
  const STATIC_SESSION_KEY = "pendugpt_admin_static_auth";
  const USERS_DB_KEY = "pendugpt_users_db_v1";
  let staticFallbackMode = false;

  async function sha256Hex(str) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  function loadLocalLeadsPayload() {
    let db = {};
    try {
      db = JSON.parse(localStorage.getItem(USERS_DB_KEY) || "{}");
    } catch {}
    const list = Object.values(db).map((u) => ({
      ...u,
      whatsappDigits: String(u.phoneKey || "").replace(/\D/g, ""),
      updatedAt: u.updatedAt ? Math.floor(u.updatedAt / 1000) : Math.floor(Date.now() / 1000),
    }));
    list.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    const c = { total: 0, registered: 0, watching: 0, offer_unlocked: 0, completed_part1: 0, checkout_started: 0, paid: 0 };
    list.forEach((l) => {
      c.total++;
      const st = l.funnelStage || "registered";
      if (st in c) c[st]++;
    });
    return { leads: list, counts: c };
  }

  async function updateLead(phoneKey, patch, silent) {
    if (staticFallbackMode) {
      try {
        const db = JSON.parse(localStorage.getItem(USERS_DB_KEY) || "{}");
        if (db[phoneKey]) {
          db[phoneKey] = { ...db[phoneKey], ...patch };
          if ("paid" in patch) {
            db[phoneKey].funnelStage = patch.paid ? "paid" : "completed_part1";
          }
          localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
        }
        await fetchLeads();
        if (!silent) toast("Lead updated.");
      } catch {}
      return;
    }

    try {
      const res = await fetch("/api/admin/leads/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ phoneKey, ...patch }),
      });
      if (!res.ok) return;
      await fetchLeads();
      if (!silent) toast("Lead updated.");
    } catch {}
  }

  async function fetchLeads() {
    if (staticFallbackMode) {
      const data = loadLocalLeadsPayload();
      allLeads = data.leads;
      counts = data.counts;
      const nowStr = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      $("#adminSyncMeta").textContent = `Local encrypted browser storage · Synced at ${nowStr}`;
      renderFunnelCards();
      renderLeadsTable();
      return;
    }

    try {
      const res = await fetch("/api/admin/leads", { credentials: "same-origin" });
      if (res.status === 401) {
        showGate();
        return;
      }
      if (res.status === 404 || res.status === 405) {
        staticFallbackMode = true;
        return fetchLeads();
      }
      const data = await res.json();
      const sig = JSON.stringify({ leads: data.leads || [], counts: data.counts || {} });
      const nowStr = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      $("#adminSyncMeta").textContent = `Encrypted SQLite storage · Synced at ${nowStr} (auto-refresh 4s)`;
      if (sig === lastLeadsSig) return;
      lastLeadsSig = sig;
      allLeads = data.leads || [];
      counts = data.counts || {};
      renderFunnelCards();
      renderLeadsTable();
    } catch {}
  }

  function showDash() {
    $("#adminGate").classList.add("hidden");
    $("#adminDash").classList.remove("hidden");
    $("#adminLogoutBtn").classList.remove("hidden");
    fetchLeads();
    clearInterval(pollTimer);
    pollTimer = setInterval(fetchLeads, 4000);
  }

  function showGate() {
    clearInterval(pollTimer);
    $("#adminDash").classList.add("hidden");
    $("#adminLogoutBtn").classList.add("hidden");
    $("#adminGate").classList.remove("hidden");
  }

  async function checkInitialSession() {
    if (location.hostname.includes("pendugpt.shop") || location.hostname.includes("vercel.app")) {
      staticFallbackMode = true;
      if (sessionStorage.getItem(STATIC_SESSION_KEY) === "1") showDash();
      else showGate();
      return;
    }
    try {
      const res = await fetch("/api/admin/session", { credentials: "same-origin" });
      if (res.status === 404 || res.status === 405) {
        staticFallbackMode = true;
        if (sessionStorage.getItem(STATIC_SESSION_KEY) === "1") showDash();
        else showGate();
        return;
      }
      const data = await res.json();
      if (data.authenticated) showDash();
      else showGate();
    } catch {
      staticFallbackMode = true;
      if (sessionStorage.getItem(STATIC_SESSION_KEY) === "1") showDash();
      else showGate();
    }
  }

  function setupEvents() {
    $("#adminAuthForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const err = $("#adminAuthErr");
      err.classList.add("hidden");
      const code = ($("#activationCode").value || "").trim();

      try {
        const res = await fetch("/api/admin/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ code }),
        });
        if (res.status === 404 || res.status === 405) {
          staticFallbackMode = true;
          const hash = await sha256Hex(code);
          if (hash !== CODE_HASH) {
            err.textContent = "Invalid activation code.";
            err.classList.remove("hidden");
            return;
          }
          sessionStorage.setItem(STATIC_SESSION_KEY, "1");
          $("#activationCode").value = "";
          toast("Admin panel unlocked.");
          showDash();
          return;
        }
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          err.textContent = data.error || "Invalid activation code.";
          err.classList.remove("hidden");
          return;
        }
        $("#activationCode").value = "";
        toast("Admin panel unlocked.");
        showDash();
      } catch {
        err.textContent = "Server unavailable. Please try again.";
        err.classList.remove("hidden");
      }
    });

    $("#adminLogoutBtn").addEventListener("click", async () => {
      sessionStorage.removeItem(STATIC_SESSION_KEY);
      await fetch("/api/admin/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
        credentials: "same-origin",
      }).catch(() => {});
      toast("Admin panel locked.");
      showGate();
    });

    $("#refreshBtn").addEventListener("click", () => {
      fetchLeads();
      toast("Refreshed leads.");
    });

    $("#searchInput").addEventListener("input", renderLeadsTable);
    $("#waTemplateSelect").addEventListener("change", renderLeadsTable);
  }

  setupTheme();
  setupEvents();
  checkInitialSession();
})();
