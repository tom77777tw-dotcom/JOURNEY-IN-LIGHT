/**
 * 光的旅程｜性格 × 聖經 × 人生 (JOURNEY IN LIGHT)
 * 應用程式引擎：Hash 狀態路由、性格探索測驗、四維偏好光譜、分享圖卡匯出、
 * 每日靈修節奏與筆記、小組討論 CRUD、版權宣告／警語／聯絡站長互動視窗
 *
 * Copyright © 2026 光的旅程 JOURNEY IN LIGHT · 版權所有 開發者 Tom Chen（All Rights Reserved.）
 */
"use strict";

const APP = document.getElementById("app");
const toastEl = document.getElementById("toast");
const navEl = document.getElementById("nav");
const navBackdrop = document.getElementById("navBackdrop");
const menuBtn = document.querySelector(".menu-toggle");
const profileNavLink = document.getElementById("profileNavLink");
const displayControl = document.getElementById("displayControl");
const displayToggleBtn = document.getElementById("displayToggleBtn");
const displayPanel = document.getElementById("displayPanel");
const displayPanelClose = document.getElementById("displayPanelClose");
const displayResetBtn = document.getElementById("displayResetBtn");
const displayThemeLabel = document.getElementById("displayThemeLabel");
const displayFontLabel = document.getElementById("displayFontLabel");
const mediaDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

const VALID_FONTS = { small: "小 · 94%", normal: "標準 · 100%", large: "偏大 · 112%", xlarge: "特大 · 125%" };
const VALID_THEMES = { light: "明亮模式", dark: "暗黑模式", system: "跟隨系統" };

const infoDialog = document.getElementById("infoDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogBody = document.getElementById("dialogBody");
const confirmDialog = document.getElementById("confirmDialog");
const confirmTitle = document.getElementById("confirmTitle");
const confirmDesc = document.getElementById("confirmDesc");
const confirmOkBtn = document.getElementById("confirmOkBtn");

const bibleNoticeDialog = document.getElementById("bibleNoticeDialog");
const bibleDialogRef = document.getElementById("bibleDialogRef");
const bibleDialogRefInline = document.getElementById("bibleDialogRefInline");
const bibleSkipSession = document.getElementById("bibleSkipSession");
const bibleStayBtn = document.getElementById("bibleStayBtn");
const bibleProceedLink = document.getElementById("bibleProceedLink");
const bibleDialogCloseX = document.getElementById("bibleDialogCloseX");

const shareDialog = document.getElementById("shareDialog");
const shareDialogTitle = document.getElementById("shareDialogTitle");
const shareDialogSubtitle = document.getElementById("shareDialogSubtitle");
const shareDialogCloseX = document.getElementById("shareDialogCloseX");
const shareDialogCloseBtn = document.getElementById("shareDialogCloseBtn");
const sharePreviewLoading = document.getElementById("sharePreviewLoading");
const shareCardPreviewImg = document.getElementById("shareCardPreviewImg");
const sharePreviewMeta = document.getElementById("sharePreviewMeta");
const shareIgHint = document.getElementById("shareIgHint");
const shareIgPrimaryBtn = document.getElementById("shareIgPrimaryBtn");
const shareIgDownloadBtn = document.getElementById("shareIgDownloadBtn");
const shareCopyLinkBtn = document.getElementById("shareCopyLinkBtn");
const shareFbHint = document.getElementById("shareFbHint");
const shareFbLink = document.getElementById("shareFbLink");
const shareDownloadPngBtn = document.getElementById("shareDownloadPngBtn");
const shareCaptionPreview = document.getElementById("shareCaptionPreview");
const shareCopyCaptionBtn = document.getElementById("shareCopyCaptionBtn");
const shareCopyFullTextBtn = document.getElementById("shareCopyFullTextBtn");
const shareNativeBtn = document.getElementById("shareNativeBtn");

const STORE_KEY = SITE_META.storageKey;
const DRAFT_KEY = SITE_META.draftKey;
const BIBLE_SKIP_KEY = "lightJourney.skipBibleNotice.v1";

const INITIAL_STATE = {
  type: null,
  stage: "student",
  name: "",
  answers: [],
  read: {},
  journal: {},
  notes: [],
  prefs: { fontSize: "normal", theme: "light", autoAdvance: true }
};

const INITIAL_QUIZ = {
  mode: "intro",
  idx: 0,
  answers: [],
  chosen: null
};

let state = loadState();
let quiz = loadDraft();
let dailyOffset = 0;
let themeOverride = null; // integer 0..D.length-1 or null
let activeUnit = null; // 1..12 or null (defaults to active devotional unit)
let themeSearch = "";
let discussionSource = "daily";
let editingNoteId = null;
let autoAdvanceTimer = null;
let toastTimer = null;
let pendingConfirmAction = null;
let currentSharePayload = null;
let currentShareFormat = "story";
let currentShareBlob = null;
let currentShareFile = null;
let currentSharePreviewUrl = null;
let shareRenderSeq = 0;

/* ==========================================================================
   Storage & Utilities
   ========================================================================== */
function clone(obj) {
  return typeof structuredClone === "function"
    ? structuredClone(obj)
    : JSON.parse(JSON.stringify(obj));
}

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (raw && typeof raw === "object") {
      return {
        ...clone(INITIAL_STATE),
        ...raw,
        type: raw.type && P[raw.type] ? raw.type : null,
        stage: STAGES.some((s) => s.id === raw.stage) ? raw.stage : "student",
        name: typeof raw.name === "string" ? raw.name.slice(0, 30) : "",
        answers: Array.isArray(raw.answers) ? raw.answers : [],
        read: raw.read && typeof raw.read === "object" ? raw.read : {},
        journal: raw.journal && typeof raw.journal === "object" ? raw.journal : {},
        notes: Array.isArray(raw.notes) ? raw.notes : [],
        prefs: {
          fontSize: VALID_FONTS[raw.prefs?.fontSize] ? raw.prefs.fontSize : "normal",
          theme: VALID_THEMES[raw.prefs?.theme] ? raw.prefs.theme : "light",
          autoAdvance: raw.prefs?.autoAdvance !== false
        }
      };
    }
  } catch {
    /* ignore corrupted or blocked storage */
  }
  return clone(INITIAL_STATE);
}

function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
    return true;
  } catch {
    showToast("瀏覽器目前無法保存資料，變更僅保留於本次工作階段。");
    return false;
  }
}

function loadDraft() {
  try {
    const raw = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || "null");
    if (raw && typeof raw === "object") {
      return {
        mode: ["intro", "test", "direct", "stage"].includes(raw.mode) ? raw.mode : "intro",
        idx: Number.isInteger(raw.idx) && raw.idx >= 0 && raw.idx < QUESTIONS.length ? raw.idx : 0,
        answers: Array.isArray(raw.answers) ? raw.answers : [],
        chosen: raw.chosen && P[raw.chosen] ? raw.chosen : null
      };
    }
  } catch {
    /* ignore */
  }
  return clone(INITIAL_QUIZ);
}

function saveDraft() {
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(quiz));
  } catch {
    /* ignore */
  }
}

function clearDraft() {
  quiz = clone(INITIAL_QUIZ);
  try {
    sessionStorage.removeItem(DRAFT_KEY);
  } catch {
    /* ignore */
  }
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3600);
}

function resolveTheme(pref) {
  if (pref === "system") return mediaDark && mediaDark.matches ? "dark" : "light";
  return pref === "dark" ? "dark" : "light";
}

function applyDisplayPreferences() {
  const font = VALID_FONTS[state.prefs.fontSize] ? state.prefs.fontSize : "normal";
  const themePref = VALID_THEMES[state.prefs.theme] ? state.prefs.theme : "light";
  const resolved = resolveTheme(themePref);

  if (font === "normal") delete document.documentElement.dataset.font;
  else document.documentElement.dataset.font = font;
  document.documentElement.dataset.theme = resolved;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", resolved === "dark" ? "#0c1713" : "#0f3424");

  if (displayThemeLabel) {
    displayThemeLabel.textContent =
      themePref === "system"
        ? `系統（${resolved === "dark" ? "暗黑" : "明亮"}）`
        : VALID_THEMES[themePref];
  }
  if (displayFontLabel) displayFontLabel.textContent = VALID_FONTS[font];

  document.querySelectorAll("[data-set-theme]").forEach((el) => {
    el.setAttribute("aria-checked", String(el.dataset.setTheme === themePref));
  });
  document.querySelectorAll("[data-set-font]").forEach((el) => {
    el.setAttribute("aria-checked", String(el.dataset.setFont === font));
  });
  if (displayToggleBtn) {
    const isCustom = font !== "normal" || themePref !== "light";
    displayToggleBtn.setAttribute("aria-pressed", String(isCustom));
  }
}

function setDisplayPanelOpen(open) {
  if (!displayPanel || !displayToggleBtn) return;
  displayPanel.hidden = !open;
  displayToggleBtn.setAttribute("aria-expanded", String(open));
}

function getStage(id = state.stage) {
  return STAGES.find((s) => s.id === id) || STAGES[0];
}

function getProfile(type = state.type) {
  return type && P[type] ? P[type] : null;
}

function getTypeGuide(type = state.type) {
  return type && typeof TYPE_GUIDES !== "undefined" && TYPE_GUIDES[type] ? TYPE_GUIDES[type] : null;
}

function typePortraitSrc(type) {
  return type && P[type] ? `assets/types/${type.toLowerCase()}.png?v=1` : "";
}

function typePortraitImg(type, className = "type-portrait", { eager = false, decorative = false } = {}) {
  const p = getProfile(type);
  if (!p) return "";
  const alt = decorative ? "" : `${type} ${p[0]} 性格插畫徽章`;
  const aria = decorative ? ' aria-hidden="true"' : "";
  const loading = eager ? 'decoding="async"' : 'loading="lazy" decoding="async"';
  return `<img class="${className}" src="${typePortraitSrc(type)}" alt="${esc(alt)}"${aria} width="340" height="272" ${loading}>`;
}

function mailtoHref(subject = SITE_META.contactSubject) {
  return `mailto:${SITE_META.contactEmail}?subject=${encodeURIComponent(subject)}`;
}

function keyDate(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function parseKeyDate(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || "");
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0, 0);
  if (Number.isNaN(d.getTime())) return null;
  return d;
}

function dateFromOffset(offset = 0) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return d;
}

function dayVerse(offset = 0) {
  const date = dateFromOffset(offset);
  const startOfYear = Date.UTC(date.getFullYear(), 0, 1);
  const curDay = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const dayOfYear = Math.floor((curDay - startOfYear) / 864e5) + 1;
  const index = (dayOfYear - 1) % D.length;
  return { d: D[index], index, dayOfYear, key: keyDate(date), date };
}

function getUnit(unitId) {
  return DEVOTIONAL_UNITS.find((u) => u.id === unitId) || DEVOTIONAL_UNITS[0];
}

function activeDevotional() {
  const base = dayVerse(dailyOffset);
  if (themeOverride !== null && Number.isInteger(themeOverride) && D[themeOverride]) {
    return {
      d: D[themeOverride],
      index: themeOverride,
      dayOfYear: base.dayOfYear,
      key: base.key,
      date: base.date,
      isCustomTheme: true
    };
  }
  return { ...base, isCustomTheme: false };
}

function formatDate(d) {
  return new Intl.DateTimeFormat("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long"
  }).format(d);
}

function formatShortWeekday(d) {
  return new Intl.DateTimeFormat("zh-TW", { weekday: "narrow" }).format(d);
}

function bibleUrl(d) {
  return `https://www.biblegateway.com/passage/?search=${encodeURIComponent(d.query)}&version=CUV`;
}

function verseLinkHtml(d) {
  return `
    <div class="verse-link-group">
      <a class="verse-link" href="${bibleUrl(d)}" target="_blank" rel="noopener noreferrer" data-external-bible="true" data-ref="${esc(d.ref)}" data-title="${esc(d.title)}">閱讀完整經文（前往外部網站 Bible Gateway）↗</a>
      <p class="verse-link-hint">將開啟外部聖經網站（僅為方便線上閱讀），亦鼓勵翻閱您手邊的聖經，對照上下文更能深入研讀。</p>
    </div>`;
}

function noteId() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function btn(label, action, css = "", extra = "") {
  return `<button type="button" class="btn ${css}" data-action="${action}" ${extra}>${label}</button>`;
}

function linkBtn(label, hash, css = "") {
  return `<a class="btn ${css}" href="#${hash}">${label}</a>`;
}

function pageHead(eyebrow, title, desc) {
  return `
    <div class="page-head">
      <div class="eyebrow">${eyebrow}</div>
      <h1>${title}</h1>
      <p>${desc}</p>
    </div>`;
}

/* ==========================================================================
   Hash State Routing
   ========================================================================== */
function parseRoute() {
  const raw = location.hash.replace(/^#/, "");
  if (!raw) return { page: "home", sub: "", param: "", query: new URLSearchParams(), badHash: "" };
  const qIdx = raw.indexOf("?");
  const pathPart = qIdx >= 0 ? raw.slice(0, qIdx) : raw;
  const query = new URLSearchParams(qIdx >= 0 ? raw.slice(qIdx + 1) : "");
  const parts = pathPart.split("/").filter(Boolean);
  const page = parts[0] || "home";
  const sub = parts[1] || "";
  const param = parts[2] || "";
  if (!["home", "explore", "result", "daily", "discuss"].includes(page)) {
    return { page: "notfound", sub, param, query, badHash: `#${raw}` };
  }
  if (page === "explore" && sub) {
    if (!["quiz", "direct", "stage"].includes(sub)) {
      return { page: "notfound", sub, param, query, badHash: `#${raw}` };
    }
    if (sub === "quiz") {
      const num = parseInt(param, 10);
      if (!/^[0-9]+$/.test(param) || num < 1 || num > QUESTIONS.length) {
        return { page: "notfound", sub, param, query, badHash: `#${raw}` };
      }
    }
  }
  return { page, sub, param, query, badHash: "" };
}

function viewNotFound(badHash) {
  return `
    <div class="container">
      <section class="not-found-box">
        <img class="not-found-emblem" src="assets/logo-192.png?v=2" alt="" aria-hidden="true" width="76" height="76">
        <div class="eyebrow" style="justify-content:center;margin-bottom:8px">頁面不存在</div>
        <div class="not-found-code">404</div>
        <h1>找不到此頁</h1>
        <p class="muted" style="margin:14px 0 10px">無法辨識的頁面路徑：<code>${esc(badHash)}</code></p>
        <p class="muted" style="margin:0 0 26px">可能是書籤或分享連結輸入有誤。你可以回到首頁，或直接前往下列常用頁面。</p>
        <div class="btns" style="justify-content:center">
          ${linkBtn("返回首頁", "home")}
          ${linkBtn("開始性格探索", "explore", "secondary")}
          ${linkBtn("今日靈修", "daily", "secondary")}
          ${linkBtn("我的導讀", "result", "ghost")}
        </div>
      </section>
    </div>`;
}

function navigate(hash, { replace = false, resetScroll = true } = {}) {
  clearTimeout(autoAdvanceTimer);
  const target = `#${hash}`;
  if (location.hash === target) {
    render();
    if (resetScroll) window.scrollTo({ top: 0 });
    return;
  }
  if (replace) {
    history.replaceState(null, "", target);
    render();
    if (resetScroll) window.scrollTo({ top: 0 });
  } else {
    location.hash = hash;
  }
}

function syncRouteToExploreQuiz() {
  const route = parseRoute();
  if (route.page !== "explore") return;
  if (route.sub === "quiz") {
    const num = parseInt(route.param, 10);
    if (Number.isInteger(num) && num >= 1 && num <= QUESTIONS.length) {
      quiz.mode = "test";
      quiz.idx = num - 1;
      saveDraft();
    }
  } else if (route.sub === "direct") {
    quiz.mode = "direct";
    saveDraft();
  } else if (route.sub === "stage" && quiz.chosen && P[quiz.chosen]) {
    quiz.mode = "stage";
    saveDraft();
  } else if (!route.sub && quiz.mode !== "intro") {
    quiz.mode = "intro";
    saveDraft();
  }
}

function syncDailyFromQuery(query) {
  const themeParam = query.get("theme");
  if (themeParam !== null && /^\d+$/.test(themeParam)) {
    const idx = Number(themeParam);
    if (idx >= 0 && idx < D.length) themeOverride = idx;
  }
  const dayParam = query.get("day");
  if (dayParam) {
    const parsed = parseKeyDate(dayParam);
    if (parsed) {
      const today = dateFromOffset(0);
      const diff = Math.round((parsed.getTime() - today.getTime()) / 864e5);
      if (diff <= 0 && diff >= -3650) {
        dailyOffset = diff;
        if (themeParam === null) themeOverride = null;
      }
    }
  }
}

/* ==========================================================================
   Computation Helpers
   ========================================================================== */
function computeType(answers = quiz.answers) {
  const count = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  for (const x of answers) if (x in count) count[x]++;
  return ["EI", "SN", "TF", "JP"]
    .map((pair) => (count[pair[0]] >= count[pair[1]] ? pair[0] : pair[1]))
    .join("");
}

function computeBreakdown(answers = state.answers) {
  if (!Array.isArray(answers) || answers.length < QUESTIONS.length) return null;
  const count = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  let valid = 0;
  for (const x of answers) {
    if (x in count) {
      count[x]++;
      valid++;
    }
  }
  if (valid < QUESTIONS.length) return null;
  return DIMENSIONS.map((dim) => {
    const lc = count[dim.left.code];
    const rc = count[dim.right.code];
    const total = lc + rc || 1;
    const leftPct = Math.round((lc / total) * 100);
    const rightPct = 100 - leftPct;
    const diff = Math.abs(lc - rc);
    return {
      ...dim,
      leftCount: lc,
      rightCount: rc,
      leftPct,
      rightPct,
      diff,
      isNearTie: diff <= 1,
      isExactTie: lc === rc,
      dominant: lc >= rc ? dim.left.code : dim.right.code,
      oppositeCode: lc >= rc ? dim.right.code : dim.left.code
    };
  });
}

function computeStats() {
  const today = keyDate();
  let streak = 0;
  let offset = state.read[today] ? 0 : -1;
  while (state.read[keyDate(dateFromOffset(offset))]) {
    streak++;
    offset--;
    if (streak > 3650) break;
  }
  const total = Object.values(state.read).filter(Boolean).length;
  return { total, streak };
}

function stageCardsHtml(selected, action) {
  return `
    <div class="stage-grid">
      ${STAGES.map((s) => `
        <button type="button" class="stage-card ${selected === s.id ? "active" : ""}" data-action="${action}" data-stage="${s.id}" ${selected ? `aria-pressed="${selected === s.id}"` : ""}>
          <span class="stage-symbol" aria-hidden="true">${s.icon}</span>
          <strong>${esc(s.name)}</strong>
          <span class="stage-theme">${esc(s.theme)}</span>
          <span class="stage-desc">${esc(s.desc)}</span>
        </button>`).join("")}
    </div>`;
}

/* ==========================================================================
   Views
   ========================================================================== */
function viewHome() {
  const { d } = dayVerse(0);
  const hasProfile = Boolean(getProfile());
  const p = getProfile();
  const st = getStage();

  const welcomeRibbon = hasProfile
    ? `
      <div class="welcome-ribbon">
        <div class="welcome-ribbon-lead">
          ${typePortraitImg(state.type, "ribbon-portrait", { decorative: true })}
          <div>
            <strong>歡迎回來${state.name ? `，${esc(state.name)}` : ""}！</strong>
            <p>你目前的導讀設定為 <strong>${esc(state.type)}・${esc(p[0])}</strong>（${esc(st.name)}）</p>
          </div>
        </div>
        <div class="btns">
          ${linkBtn("繼續查看我的導讀", "result", "small-btn")}
          ${linkBtn("今日靈修打卡", "daily", "secondary small-btn")}
        </div>
      </div>`
    : "";

  return `
    <div class="container">
      <section class="hero">
        <div class="hero-copy">
          <div class="eyebrow">性格 × 聖經 × 人生</div>
          <h1>認識自己，<br>在光中成長。</h1>
          <p class="lead">每一種性格都有獨特的生命故事。透過性格探索與聖經導讀，在人生不同的季節，學習認識自己、愛人，也更親近神。</p>
          <div class="btns">
            ${linkBtn(hasProfile ? "查看我的導讀" : "開始性格探索", hasProfile ? "result" : "explore")}
            ${linkBtn("讀今日經文", "daily", "secondary")}
          </div>
          <div class="hero-benefits">
            <span>20 道自我探索題</span>
            <span>16 種生命稱號</span>
            <span>4 個人生階段</span>
            <span>365 則年度靈修</span>
          </div>
        </div>
        <div class="hero-media">
          <picture>
            <source srcset="assets/hero-main.webp?v=2" type="image/webp">
            <img src="assets/hero-main.jpg?v=2" alt="晨光灑落在打開的聖經與橄欖枝上" width="1440" height="810" decoding="async" fetchpriority="high">
          </picture>
          <div class="hero-crest" aria-hidden="true">
            <img src="assets/logo-192.png?v=2" alt="" width="38" height="38">
            <span>
              <strong>光的旅程</strong>
              <small>JOURNEY IN LIGHT</small>
            </span>
          </div>
          <div class="quote-overlay">
            <p>「你的話是我腳前的燈，是我路上的光。」</p>
            <small>詩篇 119:105（中文和合本）</small>
          </div>
        </div>
      </section>

      ${welcomeRibbon}

      <section class="section" style="padding-top:12px">
        <div class="home-grid">
          <article class="card verse-home">
            <div class="verse-home-header">
              <div class="eyebrow">今日經文</div>
              <time datetime="${keyDate()}">${new Intl.DateTimeFormat("zh-TW", { month: "long", day: "numeric", weekday: "short" }).format(new Date())}</time>
            </div>
            <blockquote>「${esc(d.verse)}」</blockquote>
            <p class="verse-home-ref">${esc(d.ref)} · ${esc(d.title)}</p>
            <div class="btns">
              ${linkBtn("開始今日靈修", "daily", "light")}
              ${btn("分享經文（IG / FB）", "shareToday", "on-dark")}
            </div>
          </article>

          <article class="card quick-guide">
            <div class="eyebrow">陪你一起</div>
            <h2>讓讀經進入生活</h2>
            <div class="steps">
              <div class="step">
                <div class="step-icon" aria-hidden="true">✦</div>
                <div>
                  <h3>認識我的性格偏好</h3>
                  <p>透過 20 道日常情境，看見四維偏好光譜、5 點個性優勢實踐與 5 點生活態度提醒。</p>
                </div>
              </div>
              <div class="step">
                <div class="step-icon" aria-hidden="true">▤</div>
                <div>
                  <h3>讀一段貼近此刻的經文</h3>
                  <p>依人生階段切換導讀，將真理與學業、工作、家庭及傳承連結。</p>
                </div>
              </div>
              <div class="step">
                <div class="step-icon" aria-hidden="true">♡</div>
                <div>
                  <h3>記下領受與小組同行</h3>
                  <p>在每日靈修留下紀錄，還能匯出精美的導讀圖卡或分享討論題。</p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section class="section" style="padding-top:8px">
        <div class="section-title">
          <div>
            <div class="eyebrow">生命的季節</div>
            <h2>你現在走到哪個階段？</h2>
            <p>選擇最貼近此刻處境的階段，導讀內容與實踐建議會隨你的需要調整。</p>
          </div>
          <a href="#explore">前往性格探索 →</a>
        </div>
        ${stageCardsHtml(hasProfile ? state.stage : null, "homeStage")}
      </section>
    </div>`;
}

function renderStepper(activeStep) {
  const items = [
    { num: 1, label: "稱呼與方式" },
    { num: 2, label: quiz.mode === "direct" ? "選擇類型" : "20 題探索" },
    { num: 3, label: "人生階段" }
  ];
  return `
    <div class="stepper" aria-label="探索步驟">
      ${items.map((item, i) => `
        <span class="stepper-item ${activeStep === item.num ? "active" : activeStep > item.num ? "done" : ""}">
          <span class="stepper-num">${activeStep > item.num ? "✓" : item.num}</span>
          <span>${item.label}</span>
        </span>
        ${i < items.length - 1 ? `<span class="stepper-sep" aria-hidden="true"></span>` : ""}
      `).join("")}
    </div>`;
}

function dimSidebarHtml() {
  return `
    <aside class="card side-card">
      <div class="eyebrow">探索說明</div>
      <h3>四個偏好面向</h3>
      ${DIMENSIONS.map((d) => `
        <div class="dimension">
          <span class="dim-letter">${d.badge}</span>
          <div class="dim-desc">
            <strong>${d.title}</strong>
            ${d.summary}
          </div>
        </div>`).join("")}
      <div class="callout">
        沒有比較屬靈或比較好的類型。此為非正式自我反思工具，<strong>非 MBTI® 官方心理測評或醫療診斷</strong>。
        <button type="button" class="inline-text-link" data-open-legal="disclaimer">查看完整警語</button>
      </div>
    </aside>`;
}

function viewExplore() {
  let content = "";

  if (quiz.mode === "intro") {
    content = `
      ${renderStepper(1)}
      <h2>找到你的生命稱號</h2>
      <p class="description">請選擇「平常比較自然的自己」，而不是理想中的自己。沒有標準答案，兩種選項都值得被尊重與理解。</p>
      <div class="intro-meta">
        <span>約 3–5 分鐘</span>
        <span>20 題生活情境</span>
        <span>4 面向各 5 題透明計分</span>
        <span>四維偏好光譜</span>
        <span>完全本機運算</span>
      </div>
      <div style="margin:18px 0 24px">
        <label class="form-label" for="name">你的稱呼（選填，僅用於本機顯示與分享圖卡）</label>
        <input class="field" id="name" maxlength="30" placeholder="例如：小恩" value="${esc(state.name)}" autocomplete="nickname">
      </div>
      <div class="btns">
        ${btn("開始 20 題探索", "startQuiz")}
        ${btn("我已知道 MBTI 類型", "directType", "secondary")}
      </div>
      ${getProfile() ? `
        <div class="callout saved-type-callout">
          ${typePortraitImg(state.type, "ribbon-portrait", { decorative: true })}
          <div>
            你目前已儲存 <strong>${esc(state.type)}・${esc(getProfile()[0])}</strong> 的結果。${linkBtn("查看上次導讀", "result", "ghost small-btn")}
          </div>
        </div>` : ""}`;
  } else if (quiz.mode === "test") {
    const q = QUESTIONS[quiz.idx];
    const answer = quiz.answers[quiz.idx];
    const answeredCount = quiz.answers.filter(Boolean).length;
    const pct = Math.round((answeredCount / QUESTIONS.length) * 100);
    content = `
      ${renderStepper(2)}
      <div class="quiz-controls-row">
        <span style="font-size:.88rem;font-weight:700;color:var(--forest)">第 ${quiz.idx + 1} 題 / 共 ${QUESTIONS.length} 題（已完成 ${answeredCount} 題）</span>
        <label class="toggle-switch">
          <input type="checkbox" id="autoAdvanceToggle" ${state.prefs.autoAdvance ? "checked" : ""}>
          <span>選答後自動下一題</span>
        </label>
      </div>
      <div class="progress-track" role="progressbar" aria-valuenow="${answeredCount}" aria-valuemax="${QUESTIONS.length}" aria-valuemin="0" aria-label="測驗完成進度 ${pct}%">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
      <h2 class="question">${esc(q[1])}</h2>
      <div class="options" role="group" aria-label="回答選項">
        ${[0, 1].map((i) => {
          const code = q[4 + i];
          const selected = answer === code;
          return `
            <button type="button" class="option ${selected ? "selected" : ""}" data-action="answer" data-choice="${code}" aria-pressed="${selected}">
              <span class="letter">${["A", "B"][i]}</span>
              <span>${esc(q[2 + i])}</span>
            </button>`;
        }).join("")}
      </div>
      <div class="quiz-actions">
        ${btn(quiz.idx === 0 ? "回到介紹" : "← 上一題", "prevQuestion", "secondary")}
        ${btn(quiz.idx === QUESTIONS.length - 1 ? "完成並選階段 →" : "下一題 →", "nextQuestion", "", answer ? "" : "disabled")}
      </div>
      <p class="kbd-hint">鍵盤捷徑：<kbd>A</kbd> / <kbd>1</kbd> 選 A，<kbd>B</kbd> / <kbd>2</kbd> 選 B，<kbd>←</kbd> 上一題，<kbd>→</kbd> 下一題</p>`;
  } else if (quiz.mode === "direct") {
    const selectedProfile = quiz.chosen ? P[quiz.chosen] : null;
    content = `
      ${renderStepper(2)}
      <h2>選擇你的 MBTI 類型</h2>
      <p class="description">如果你已經知道自己的性格偏好類型，可以直接點選插畫圖卡，查看相應的生命稱號與聖經導讀。</p>
      <div class="type-grid">
        ${Object.entries(P).map(([type, p]) => `
          <button type="button" class="type-selector ${quiz.chosen === type ? "chosen" : ""}" data-action="pickType" data-type="${type}" aria-pressed="${quiz.chosen === type}">
            <span class="type-chosen-badge" aria-hidden="true">✓</span>
            ${typePortraitImg(type, "selector-portrait", { decorative: true })}
            <strong>${type}</strong>
            <span>${esc(p[0])}</span>
          </button>`).join("")}
      </div>
      ${selectedProfile ? `
        <div class="selected-type-preview" role="status" aria-live="polite">
          <strong>已選取 ${esc(quiz.chosen)} · ${esc(selectedProfile[0])}</strong>
          <p>${esc(selectedProfile[1])}</p>
        </div>` : ""}
      <div class="quiz-actions">
        ${btn("← 返回", "backIntro", "secondary")}
        ${btn("選擇人生階段 →", "directNext", "", quiz.chosen ? "" : "disabled")}
      </div>`;
  } else if (quiz.mode === "stage") {
    const chosenProfile = P[quiz.chosen];
    content = `
      ${renderStepper(3)}
      <div class="stage-type-reveal">
        ${typePortraitImg(quiz.chosen, "stage-reveal-portrait", { eager: true })}
        <div>
          <div class="tag gold">${esc(quiz.chosen)} · ${esc(chosenProfile[0])}</div>
          <p>${esc(chosenProfile[1])}</p>
        </div>
      </div>
      <h2 style="margin-top:12px">選擇你此刻的生命階段</h2>
      <p class="description">這不是年齡限制，請選擇最貼近當下生活狀態的季節，完成後仍可隨時自由切換。</p>
      <div class="life-options">
        ${STAGES.map((s) => `
          <button type="button" class="stage-card ${state.stage === s.id ? "active" : ""}" data-action="quizStage" data-stage="${s.id}" aria-pressed="${state.stage === s.id}">
            <span class="stage-symbol" aria-hidden="true">${s.icon}</span>
            <strong>${esc(s.name)}</strong>
            <span class="stage-theme">${esc(s.theme)}</span>
            <span class="stage-desc">${esc(s.desc)}</span>
          </button>`).join("")}
      </div>
      <div class="quiz-actions">
        ${btn("← 重新探索", "backIntro", "secondary")}
        ${btn("查看我的專屬導讀 →", "finishQuiz")}
      </div>`;
  }

  return `
    <div class="container">
      ${pageHead("認識自己", "性格探索", "以四個偏好面向作為自我反思的起點，在溫和、無標籤的氛圍中，看見可以持續操練的生命方向。")}
      <div class="explore-layout">
        <section class="card quiz-card">${content}</section>
        ${dimSidebarHtml()}
      </div>
    </div>`;
}

function resolveResultContext(query) {
  const qType = (query.get("type") || "").toUpperCase();
  const qStage = query.get("stage") || "";
  const qName = (query.get("name") || "").trim().slice(0, 30);

  if (qType && P[qType]) {
    const isExactOwn =
      state.type === qType &&
      (!qStage || state.stage === qStage) &&
      (!qName || state.name === qName);
    return {
      isSharedPreview: !isExactOwn,
      type: qType,
      stageId: STAGES.some((s) => s.id === qStage) ? qStage : state.stage,
      name: qName,
      answers: state.type === qType ? state.answers : []
    };
  }

  return {
    isSharedPreview: false,
    type: state.type,
    stageId: state.stage,
    name: state.name,
    answers: state.answers
  };
}

function viewResult(query) {
  const rawQueryType = (query.get("type") || "").trim();
  const invalidTypeWarning =
    rawQueryType && !P[rawQueryType.toUpperCase()]
      ? `<div class="callout-warn" style="margin:20px 0 0"><strong>提醒：</strong>無法辨識連結中的性格類型代碼「${esc(rawQueryType)}」，以下改為顯示你本機已儲存的導讀或引導重新探索。</div>`
      : "";
  const ctx = resolveResultContext(query);
  const p = getProfile(ctx.type);
  if (!p) {
    return `
      <div class="container">
        ${invalidTypeWarning}
        ${pageHead("我的導讀", "找到你的個人化導讀", "先完成 20 題自我探索，或直接選擇已知的性格類型，即可開啟你的生命稱號與個人化經文。")}
        <div class="empty" style="margin:10px 0 48px">
          <h2 style="font-size:1.55rem;margin-bottom:10px">尚未建立你的性格結果</h2>
          <p class="muted" style="margin-bottom:22px">只需 3–5 分鐘，即可在這個季節收到一份貼近自己的聖經導讀。</p>
          ${linkBtn("開始性格探索", "explore")}
        </div>
      </div>`;
  }

  const d = D[p[4]];
  const s = getStage(ctx.stageId);
  const si = STAGES.indexOf(s);
  const tailored = p[7][si];
  const sd = D[tailored[0]];
  const displayName = ctx.name ? `${esc(ctx.name)}，` : "";
  const breakdown = computeBreakdown(ctx.answers);
  const guide = getTypeGuide(ctx.type);
  const typeGuideHtml = guide
    ? `
      <section class="type-guide-section" aria-labelledby="typeGuideHeading">
        <div class="section-title type-guide-head">
          <div>
            <div class="eyebrow">日常實踐指南 · ${esc(ctx.type)} ${esc(p[0])}</div>
            <h2 id="typeGuideHeading">善用個性優勢與生活態度提醒</h2>
            <p>把神所賜的性格特質化為祝福他人的行動，並在日常步調中守住恩典、界線與內心的安穩。</p>
          </div>
          ${btn("複製 5+5 實踐提醒", "copyTypeGuide", "secondary small-btn no-print")}
        </div>
        <div class="type-guide-grid">
          <article class="card guide-card guide-strengths">
            <div class="guide-card-head">
              <div class="tag">善用個性優勢 · 5 個實踐方向</div>
              <h3>把天賦活成祝福</h3>
            </div>
            <ol class="guide-list">
              ${guide.strengths.map((item, idx) => `
                <li class="guide-item">
                  <span class="guide-num" aria-hidden="true">${String(idx + 1).padStart(2, "0")}</span>
                  <div class="guide-content">
                    <strong>${esc(item.title)}</strong>
                    <p>${esc(item.desc)}</p>
                  </div>
                </li>`).join("")}
            </ol>
          </article>

          <article class="card guide-card guide-attitudes">
            <div class="guide-card-head">
              <div class="tag gold">生活態度的提醒 · 5 個溫柔守望</div>
              <h3>在恩典中保持平衡</h3>
            </div>
            <ol class="guide-list">
              ${guide.attitudes.map((item, idx) => `
                <li class="guide-item">
                  <span class="guide-num" aria-hidden="true">${String(idx + 1).padStart(2, "0")}</span>
                  <div class="guide-content">
                    <strong>${esc(item.title)}</strong>
                    <p>${esc(item.desc)}</p>
                  </div>
                </li>`).join("")}
            </ol>
          </article>
        </div>
      </section>`
    : "";

  const ownReturnBtn = ctx.isSharedPreview && state.type && P[state.type]
    ? linkBtn(`返回我的導讀 (${state.type})`, "result", "ghost small-btn")
    : "";

  const sharedBanner = ctx.isSharedPreview
    ? `
      <div class="shared-banner">
        <div>
          <strong>你正在檢視一份分享的導讀（${esc(ctx.type)} · ${esc(p[0])}）</strong>
          <div style="font-size:.86rem">此為唯讀預覽，不會覆蓋你原本的本機紀錄；以下已自動隱藏個人資料清除與重新探索按鈕，避免誤觸。</div>
        </div>
        <div class="btns">
          ${btn("套用為我的導讀", "applyShared", "small-btn", `data-type="${esc(ctx.type)}" data-stage="${esc(s.id)}" data-name="${esc(ctx.name)}"`)}
          ${linkBtn("開始我自己的探索", "explore", "secondary small-btn")}
          ${ownReturnBtn}
        </div>
      </div>`
    : "";

  const nearTieAxes = breakdown ? breakdown.filter((ax) => ax.isNearTie) : [];
  const flipNeighbor = (axisKey, newLetter) => {
    const idxMap = { EI: 0, SN: 1, TF: 2, JP: 3 };
    const chars = ctx.type.split("");
    chars[idxMap[axisKey]] = newLetter;
    return chars.join("");
  };
  const nearTieNoteHtml = nearTieAxes.length
    ? `
      <div class="scoring-near-note">
        <strong>有 ${nearTieAxes.length} 個面向非常接近平衡：</strong>
        ${nearTieAxes.map((ax) => ax.isExactTie
          ? `${ax.title}（${ax.leftCount} 題 : ${ax.rightCount} 題，平手預設歸入 ${ax.left.code}）`
          : `${ax.title}（${ax.leftCount} 題 : ${ax.rightCount} 題，僅差 1 題）`
        ).join("、")}。這表示你常能視處境彈性切換，不必被單一代碼框住，也可以參考相近類型：
        <div class="neighbor-chips">
          ${nearTieAxes.map((ax) => {
            const alt = flipNeighbor(ax.key, ax.oppositeCode);
            const altP = P[alt];
            return altP
              ? `<button type="button" class="neighbor-chip" data-action="previewType" data-type="${alt}">看看 ${alt} · ${esc(altP[0])} →</button>`
              : "";
          }).join("")}
        </div>
      </div>`
    : "";

  const spectrumHtml = breakdown
    ? `
      <section class="card spectrum-card">
        <div class="eyebrow">偏好分布與計分透明</div>
        <h2 style="font-size:1.45rem;margin:8px 0 4px">你的四維偏好光譜</h2>
        <p class="muted" style="margin:0;font-size:.9rem">依本次 20 題作答計算（每個面向各 5 題、每題等權重）。比例靠近中間代表你具雙向彈性，並無優劣之分。</p>
        <div class="spectrum-grid">
          ${breakdown.map((ax) => `
            <div class="axis-row">
              <div class="axis-labels">
                <span class="axis-pole ${ax.dominant === ax.left.code ? "dominant" : ""}">${ax.left.code} ${ax.left.label} <span class="axis-pct">${ax.leftPct}%</span></span>
                <span class="axis-pole ${ax.dominant === ax.right.code ? "dominant" : ""}"><span class="axis-pct">${ax.rightPct}%</span> ${ax.right.label} ${ax.right.code}</span>
              </div>
              <div class="axis-track" role="img" aria-label="${ax.title}：${ax.left.label} ${ax.leftPct}%（${ax.leftCount} 題），${ax.right.label} ${ax.rightPct}%（${ax.rightCount} 題）${ax.isNearTie ? "，接近平衡" : ""}">
                <div class="axis-fill-left" style="width:${ax.leftPct}%"></div>
                <div class="axis-fill-right" style="width:${ax.rightPct}%"></div>
              </div>
              <div class="axis-meta-row">
                <span class="axis-note">${ax.title}：${ax.leftCount} 題 : ${ax.rightCount} 題</span>
                ${ax.isExactTie
                  ? `<span class="axis-near-badge">平手 · 預設歸入 ${ax.left.code}</span>`
                  : ax.isNearTie
                    ? `<span class="axis-near-badge">接近平衡 · 僅差 1 題</span>`
                    : ""}
              </div>
            </div>`).join("")}
        </div>
        <div class="scoring-transparency">
          <strong>計分透明說明：</strong>共 20 題、4 個面向各 5 題（每題等權重，完整作答不會出現 50:50 平手；若因特殊異常缺答同分，系統預設歸入前者 E／S／T／J）。
          ${nearTieNoteHtml}
        </div>
      </section>`
    : `
      <div class="callout" style="margin:0 0 22px">
        ${ctx.isSharedPreview
          ? `目前為分享預覽模式，未包含對方的 20 題作答光譜；點擊上方「<strong>開始我自己的探索</strong>」完成 20 題情境問答，即可建立屬於你的<strong>四維偏好百分比光譜</strong>。`
          : `目前為直接選擇的類型，若想查看專屬的<strong>四維偏好百分比光譜</strong>與接近平衡提示，隨時可以點擊上方「重新探索」完成 20 題情境問答。`}
      </div>`;

  return `
    <div class="container">
      ${invalidTypeWarning}
      ${sharedBanner}
      <section class="result-hero">
        <div>
          <div class="eyebrow">${ctx.isSharedPreview ? "分享預覽" : "你的生命稱號"}</div>
          <h1>${displayName}${esc(p[0])}</h1>
          <p>${esc(p[1])}</p>
          <div class="btns">
            ${btn("分享至 IG / FB", "shareResult", "light")}
            ${btn("下載導讀圖卡 (.png)", "exportCard", "on-dark")}
            ${btn("複製分享連結", "copyResultLink", "on-dark")}
          </div>
        </div>
        <div class="type-mark type-mark-illustrated">
          ${typePortraitImg(ctx.type, "result-portrait", { eager: true })}
          <span class="type-mark-meta"><strong>${esc(ctx.type)}</strong> · ${esc(s.name)}</span>
        </div>
      </section>

      <div class="result-toolbar">
        ${btn("列印／另存 PDF", "printPage", "secondary small-btn")}
        ${ctx.isSharedPreview ? "" : btn("重新探索", "resetQuiz", "secondary small-btn")}
        ${btn("帶去一起討論", "discussResult", "secondary small-btn")}
        <button type="button" class="btn ghost small-btn" data-open-legal="disclaimer">ⓘ 非正式測驗警語</button>
        ${ctx.isSharedPreview ? "" : btn("清除所有本機資料", "clearAllData", "danger-ghost small-btn")}
      </div>

      ${spectrumHtml}

      <div class="result-grid">
        <article class="card">
          <div class="eyebrow">性格反思</div>
          <h2 style="font-size:1.52rem;margin:8px 0 6px">認識你的生命特質</h2>
          <div class="list-item">
            <strong>你可能的優勢</strong>
            <p>${esc(p[2])}</p>
          </div>
          <div class="list-item">
            <strong>成長的提醒</strong>
            <p>${esc(p[3])}</p>
          </div>
          <div class="list-item">
            <strong>信仰中的方向</strong>
            <p>${esc(p[5])}</p>
          </div>
          <div class="callout">
            <strong>提醒：</strong>生命稱號只是自我反思的比喻，不是聖經對 MBTI 的分類，也不代表神的呼召或屬靈成熟程度。
          </div>
        </article>

        <article class="card scripture-card">
          <div class="eyebrow">核心導讀經文</div>
          <blockquote>「${esc(d.verse)}」</blockquote>
          <p class="reference">${esc(d.ref)} · ${esc(d.title)}</p>
          <p class="muted">${esc(d.thought)}</p>
          ${verseLinkHtml(d)}
          <div class="list-item">
            <strong>個人默想問題</strong>
            <p>${esc(p[6])}</p>
          </div>
        </article>
      </div>

      ${typeGuideHtml}

      <section class="stage-guide">
        <div class="section-title">
          <div>
            <div class="eyebrow">人生階段導讀</div>
            <h2>在每個季節活出信仰</h2>
            <p>切換不同人生階段，讀出貼近此刻處境的提醒、本週實踐與對應經文。</p>
          </div>
        </div>
        ${stageCardsHtml(s.id, "resultStage")}
        <div class="stage-panel">
          <article class="card">
            <div class="tag">${esc(s.icon)} ${esc(s.name)} · ${esc(s.theme)}</div>
            <h2>當下的生命態度</h2>
            <p class="body">${esc(tailored[1])}</p>
            <div class="practice-box">
              <h3>本週實踐</h3>
              <p>${esc(s.practice)}</p>
            </div>
            <div class="list-item">
              <strong>一起反思</strong>
              <p>${esc(s.question)}</p>
            </div>
            <div class="btns" style="margin-top:20px">
              ${btn("分享此階段（IG / FB）", "shareStage", "secondary")}
              ${btn("前往小組討論 →", "discussResult")}
            </div>
          </article>

          <article class="card scripture-card">
            <div class="eyebrow">這個季節的經文</div>
            <blockquote>「${esc(sd.verse)}」</blockquote>
            <p class="reference">${esc(sd.ref)} · ${esc(sd.title)}</p>
            <p class="muted">${esc(sd.thought)}</p>
            ${verseLinkHtml(sd)}
            <div class="list-item">
              <strong>今日可以做</strong>
              <p>${esc(sd.act)}</p>
            </div>
          </article>
        </div>
      </section>

      <details class="drawer">
        <summary>瀏覽全部 16 種生命稱號與性格類型</summary>
        <div class="drawer-body">
          <div class="drawer-type-grid">
            ${Object.entries(P).map(([code, item]) => `
              <button type="button" class="mini-type-btn ${code === ctx.type ? "current" : ""}" data-action="previewType" data-type="${code}">
                ${typePortraitImg(code, "mini-portrait", { decorative: true })}
                <div class="mini-type-meta">
                  <strong>${code}</strong>
                  <span>${esc(item[0])}</span>
                </div>
              </button>`).join("")}
          </div>
        </div>
      </details>
    </div>`;
}

function viewDaily() {
  const active = activeDevotional();
  const { d, date, dayOfYear, key, index, isCustomTheme } = active;
  const isLeapFeb29 = !isCustomTheme && date.getMonth() === 1 && date.getDate() === 29;
  const isLeapDay366 = !isCustomTheme && dayOfYear === 366;
  const st = computeStats();
  const saved = state.journal[key] || "";
  const isRead = Boolean(state.read[key]);

  // 7-day reading rhythm strip (6 days ago -> today)
  const rhythmDays = [];
  for (let i = -6; i <= 0; i++) {
    const dt = dateFromOffset(i);
    const dk = keyDate(dt);
    const done = Boolean(state.read[dk]);
    const isSelected = !isCustomTheme && i === dailyOffset;
    rhythmDays.push(`
      <button type="button" class="rhythm-day ${done ? "done" : ""} ${isSelected ? "current" : ""}" data-action="jumpOffset" data-offset="${i}" aria-label="${formatDate(dt)}${done ? "（已完成）" : "（未完成）"}">
        <span>${i === 0 ? "今" : formatShortWeekday(dt)}</span>
        <span class="dot">${done ? "✓" : dt.getDate()}</span>
      </button>`);
  }

  return `
    <div class="container">
      ${pageHead("每日靈修 · 年度 365 則循環", "今日與神同行", "每天一段經文，一個默想，一個可以實踐的小行動。完整收錄 12 大主題單元共 365 則靈修，每年自動依日期循環。")}
      <div class="daily-layout">
        <article class="card daily-verse">
          <div class="daily-datebar">
            <button type="button" class="date-button" data-action="dayPrev" aria-label="前一天">‹</button>
            <div class="daily-date">
              ${formatDate(date)}${dailyOffset === 0 ? " · 今天" : ""}
              ${isCustomTheme ? `<div style="margin-top:4px"><span class="tag gold">自選主題 #${index + 1}</span></div>` : ""}
            </div>
            <button type="button" class="date-button" data-action="dayNext" aria-label="後一天" ${dailyOffset === 0 && !isCustomTheme ? "disabled" : ""}>›</button>
          </div>
          ${dailyOffset < 0 || isCustomTheme ? `<div style="margin-bottom:12px">${btn("返回今日經文", "dayToday", "ghost small-btn")}</div>` : ""}
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-bottom:4px">
            <div class="eyebrow">第 ${index + 1} / ${D.length} 則（每年 ${D.length} 則循環）</div>
            <span class="cycle-badge">單元 ${d.unit} · ${esc(getUnit(d.unit).name)}</span>
            ${isLeapFeb29 ? `<span class="cycle-badge">閏日 2/29 · 對應年度第 60 則</span>` : ""}
            ${isLeapDay366 ? `<span class="cycle-badge">閏年第 366 天 · 銜接第 1 則循環</span>` : ""}
          </div>
          <h2>${esc(d.title)}</h2>
          <blockquote>「${esc(d.verse)}」</blockquote>
          <p class="reference">${esc(d.ref)} <small>（中文和合本經文摘錄）</small></p>
          ${verseLinkHtml(d)}
          <div class="reflection">
            <h3>導讀默想</h3>
            <p>${esc(d.thought)}</p>
          </div>
          <div class="list-item">
            <strong>今日反思</strong>
            <p>${esc(d.q)}</p>
          </div>
          <div class="list-item">
            <strong>今日小行動</strong>
            <p>${esc(d.act)}</p>
          </div>
          <div class="btns" style="margin-top:24px">
            ${btn("分享經文與反思（IG / FB）", "shareDaily", "secondary")}
            ${btn("帶去一起討論 →", "discussDaily")}
          </div>
        </article>

        <aside class="daily-aside">
          <section class="card">
            <h3 style="margin-bottom:4px;font-family:var(--font-serif)">我的讀經節奏</h3>
            <div class="stats">
              <div class="stat">
                <strong>${st.streak}</strong>
                <span>連續讀經天數</span>
              </div>
              <div class="stat">
                <strong>${st.total}</strong>
                <span>累計完成</span>
              </div>
            </div>
            <div class="rhythm-strip" aria-label="近七日讀經紀錄">
              ${rhythmDays.join("")}
            </div>
            <div class="read-status ${isRead ? "" : "not"}">${isRead ? "✓ 已完成這一天的讀經" : "尚未標記這一天完成"}</div>
            ${btn(isRead ? "取消完成標記" : "標記這一天已完成", "toggleRead", isRead ? "secondary" : "", 'style="width:100%"')}
          </section>

          <section class="card">
            <h3 style="margin-bottom:6px;font-family:var(--font-serif)">我的靈修筆記</h3>
            <p class="muted" style="font-size:.89rem;margin-bottom:10px">把領受、祈禱或感恩寫下來。筆記只保存在此瀏覽器，不會上傳。</p>
            <label class="form-label" for="journal" style="margin-top:6px">今日領受（${key}）</label>
            <textarea id="journal" class="field" maxlength="3000" placeholder="這段經文對今天的我說了什麼？">${esc(saved)}</textarea>
            <div class="char-counter-row">
              <span>${saved ? "已儲存此日筆記" : "尚未儲存筆記"}</span>
              <span id="journalCount">${saved.length} / 3000</span>
            </div>
            <div class="btns" style="margin-top:12px">
              ${btn("儲存筆記", "saveJournal")}
              ${btn("分享筆記", "shareJournal", "secondary")}
            </div>
            <div class="backup-tools">
              <div class="backup-tools-title">跨裝置備份與還原</div>
              <div class="backup-tools-grid">
                ${btn("匯出完整備份 (.json)", "exportBackupJson", "secondary small-btn")}
                ${btn("匯入備份還原 (.json)", "triggerImportJson", "secondary small-btn")}
              </div>
              <input type="file" id="importJsonInput" accept="application/json,.json" hidden>
              ${btn("匯出純文字日記 (.txt)", "exportBackup", "ghost small-btn", 'style="width:100%"')}
              <p class="backup-note">換手機或更換瀏覽器時，可先匯出 <code>.json</code> 備份檔，再於新裝置匯入還原全部紀錄與偏好。</p>
            </div>
          </section>
        </aside>
      </div>

      ${renderThemeBrowser(index, d.unit, isCustomTheme)}
    </div>`;
}

function getFilteredThemes(selectedUnitId, searchQuery) {
  const q = (searchQuery || "").trim().toLowerCase();
  const list = [];
  for (let i = 0; i < D.length; i++) {
    const item = D[i];
    if (q) {
      const hay = `${i + 1} ${item.title} ${item.ref} ${item.query} ${item.verse} ${getUnit(item.unit).name}`.toLowerCase();
      if (!hay.includes(q)) continue;
    } else if (item.unit !== selectedUnitId) {
      continue;
    }
    list.push({ item, idx: i });
  }
  return list;
}

function renderThemeGridInner(activeIndex, selectedUnitId, searchQuery) {
  const list = getFilteredThemes(selectedUnitId, searchQuery);
  if (!list.length) {
    return `<div class="empty" style="grid-column:1/-1;padding:24px">找不到符合「${esc(searchQuery)}」的靈修主題，請嘗試其他關鍵字（例如：詩篇、平安、家庭）。</div>`;
  }
  return list
    .map(({ item, idx }) => `
      <button type="button" class="theme-chip ${idx === activeIndex ? "active" : ""}" data-action="pickTheme" data-index="${idx}">
        <strong>${idx + 1}. ${esc(item.title)}</strong>
        <small>${esc(item.ref)}</small>
      </button>`)
    .join("");
}

function renderThemeBrowser(activeIndex, currentUnitId, isOpen) {
  const selectedUnitId = activeUnit || currentUnitId || 1;
  const u = getUnit(selectedUnitId);
  const filtered = getFilteredThemes(selectedUnitId, themeSearch);
  const countText = themeSearch.trim()
    ? `搜尋到 ${filtered.length} 則`
    : `單元 ${u.id} 共 ${filtered.length} 則（第 ${u.start + 1}–${u.end + 1} 則）`;
  return `
      <details class="drawer" id="themeDrawer" ${isOpen || themeSearch.trim() ? "open" : ""}>
        <summary>瀏覽全部 ${D.length} 則年度靈修主題（12 主題單元與搜尋）</summary>
        <div class="drawer-body">
          <div class="theme-browser-controls">
            <div class="theme-search-row">
              <label class="sr-only" for="themeSearchInput">搜尋靈修主題、經文或書卷</label>
              <input type="search" id="themeSearchInput" class="theme-search" value="${esc(themeSearch)}" placeholder="搜尋主題、書卷或經文">
              <span class="theme-count" id="themeCount">${countText}</span>
            </div>
            <div class="unit-tabs" role="tablist" aria-label="年度靈修 12 主題單元">
              ${DEVOTIONAL_UNITS.map((unit) => `
                <button type="button" role="tab" aria-selected="${!themeSearch.trim() && unit.id === selectedUnitId}" class="unit-tab ${!themeSearch.trim() && unit.id === selectedUnitId ? "active" : ""}" data-action="pickUnit" data-unit="${unit.id}">${unit.id}. ${esc(unit.name)}</button>`).join("")}
            </div>
            <p class="unit-desc" id="unitDesc">${themeSearch.trim() ? "目前顯示跨單元搜尋結果，清空關鍵字即可回到所選單元。" : `${esc(u.name)}：${esc(u.desc)}`}</p>
            <p class="cycle-leap-note"><strong>循環與閏年對應說明：</strong>365 則靈修依公曆當年第 1–365 天依序對應；逢閏年時，<strong>2/29 對應年度第 60 則</strong>，12/31（第 366 天）自動銜接回第 1 則開始新一輪循環。</p>
          </div>
          <div class="theme-index-grid" id="themeIndexGrid">
            ${renderThemeGridInner(activeIndex, selectedUnitId, themeSearch)}
          </div>
        </div>
      </details>`;
}

function getTopic() {
  const { d, key } = activeDevotional();
  if (discussionSource === "result" && getProfile()) {
    const p = getProfile();
    const s = getStage();
    const si = STAGES.indexOf(s);
    const sd = D[p[7][si][0]];
    return {
      title: `${state.type} ${p[0]}・${s.name}`,
      ref: sd.ref,
      verse: sd.verse,
      question: s.question,
      extra: p[6],
      thought: p[7][si][1]
    };
  }
  return {
    title: d.title,
    ref: d.ref,
    verse: d.verse,
    question: d.q,
    extra: "這段經文在你目前的人生階段有什麼具體應用？",
    thought: d.thought,
    key
  };
}

function viewDiscuss() {
  if (discussionSource === "result" && !getProfile()) discussionSource = "daily";
  const t = getTopic();
  const stageSwitcher = discussionSource === "result" && getProfile()
    ? `
      <div class="stage-pills" role="group" aria-label="切換討論人生階段">
        ${STAGES.map((s) => `
          <button type="button" class="stage-pill ${state.stage === s.id ? "active" : ""}" data-action="discussStage" data-stage="${s.id}" aria-pressed="${state.stage === s.id}">${esc(s.icon)} ${esc(s.name)}</button>`).join("")}
      </div>`
    : "";

  const notesHtml = !state.notes.length
    ? `<div class="empty" style="padding:24px">還沒有討論筆記，寫下你的第一個領受吧。</div>`
    : `
      <div class="note-list">
        ${state.notes.map((n) => {
          if (editingNoteId === n.id) {
            return `
              <article class="note-item">
                <small>${esc(n.date)} · ${esc(n.title)}（編輯中）</small>
                <textarea class="field" id="editNoteField" maxlength="3000" style="margin:8px 0 10px">${esc(n.text)}</textarea>
                <div class="btns">
                  ${btn("取消", "cancelEditNote", "secondary small-btn")}
                  ${btn("儲存修改", "saveEditNote", "small-btn", `data-id="${esc(n.id)}"`)}
                </div>
              </article>`;
          }
          return `
            <article class="note-item">
              <small>${esc(n.date)} · ${esc(n.title)}</small>
              <p>${esc(n.text)}</p>
              <div class="btns">
                ${btn("編輯", "editNote", "ghost small-btn", `data-id="${esc(n.id)}"`)}
                ${btn("分享", "shareNote", "secondary small-btn", `data-id="${esc(n.id)}"`)}
                ${btn("刪除", "deleteNote", "danger-ghost small-btn", `data-id="${esc(n.id)}"`)}
              </div>
            </article>`;
        }).join("")}
      </div>`;

  return `
    <div class="container">
      ${pageHead("小組討論題本 · 本機筆記", "一起討論與分享", "挑選經文討論題並複製分享給家庭、朋友或教會小組。此頁撰寫的討論筆記僅保存於您的本機瀏覽器，非公開留言板或雲端同步聊天室。")}
      <div class="discuss-layout">
        <section class="card">
          <h2 style="font-size:1.52rem;margin:0 0 6px">今天的討論題</h2>
          <div class="topic-selector" role="group" aria-label="選擇討論主題來源">
            <button type="button" data-action="selectTopic" data-source="daily" aria-pressed="${discussionSource === "daily"}" class="${discussionSource === "daily" ? "active" : ""}">每日經文</button>
            <button type="button" data-action="selectTopic" data-source="result" aria-pressed="${discussionSource === "result"}" class="${discussionSource === "result" ? "active" : ""}">性格與人生階段</button>
          </div>
          ${stageSwitcher}
          <div class="topic-box">
            <div class="eyebrow">${esc(t.title)} · ${esc(t.ref)}</div>
            <h3>「${esc(t.verse)}」</h3>
            <p>${esc(t.thought)}</p>
          </div>
          <div class="list-item">
            <strong>討論問題一</strong>
            <p>${esc(t.question)}</p>
          </div>
          <div class="list-item">
            <strong>討論問題二</strong>
            <p>${esc(t.extra)}</p>
          </div>
          <div class="btns" style="margin:22px 0 8px">
            ${btn("分享討論題（IG / FB）", "shareTopic")}
            ${btn("複製討論題文字", "copyTopic", "secondary")}
          </div>
          <div class="list-item">
            <h3>留下我的想法</h3>
            <p class="muted" style="font-size:.9rem;margin-bottom:6px">記下討論中的領受、想問的問題或代禱事項。</p>
            <label class="form-label" for="discussionNote" style="margin-top:6px">討論筆記</label>
            <textarea id="discussionNote" class="field" maxlength="3000" placeholder="我從這段經文想到……"></textarea>
            <div class="char-counter-row">
              <span>保存於本機瀏覽器，支援後續編輯</span>
              <span id="discussionCount">0 / 3000</span>
            </div>
            <div class="btns" style="margin-top:12px">
              ${btn("儲存討論筆記", "saveDiscussion")}
            </div>
          </div>
        </section>

        <aside class="daily-aside">
          <section class="card">
            <h3 style="margin-bottom:6px;font-family:var(--font-serif)">我的討論紀錄（${state.notes.length}）</h3>
            <p class="muted" style="font-size:.89rem;margin-bottom:0">紀錄僅存於本機瀏覽器，可主動分享至 Instagram、Facebook、LINE 或其他社群軟體。</p>
            ${notesHtml}
          </section>

          <section class="card card-tinted">
            <h3 style="margin-bottom:14px;font-family:var(--font-serif)">健康的屬靈對話</h3>
            <div class="steps">
              <div class="step">
                <div class="step-icon" aria-hidden="true">♡</div>
                <div>
                  <h3>尊重差異與界線</h3>
                  <p>不以性格標籤評斷他人，不強迫任何人分享私密內容。</p>
                </div>
              </div>
              <div class="step">
                <div class="step-icon" aria-hidden="true">✧</div>
                <div>
                  <h3>以完整聖經為中心</h3>
                  <p>一起讀完整段落、理解上下文，帶著謙卑彼此聆聽。</p>
                </div>
              </div>
              <div class="step">
                <div class="step-icon" aria-hidden="true">❋</div>
                <div>
                  <h3>彼此代禱與同行</h3>
                  <p>讓每次交流以真誠的祝福、代禱與一個小行動結尾。</p>
                </div>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>`;
}

/* ==========================================================================
   Main Render
   ========================================================================== */
function render() {
  const route = parseRoute();
  if (route.page === "explore") syncRouteToExploreQuiz();
  if (route.page === "daily") syncDailyFromQuery(route.query);

  let html = "";
  if (route.page === "home") html = viewHome();
  else if (route.page === "explore") html = viewExplore();
  else if (route.page === "result") html = viewResult(route.query);
  else if (route.page === "daily") html = viewDaily();
  else if (route.page === "discuss") html = viewDiscuss();
  else html = viewNotFound(route.badHash);
  APP.innerHTML = html;

  document.querySelectorAll("nav [data-page]").forEach((a) => {
    const active = a.dataset.page === route.page;
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  if (profileNavLink) {
    profileNavLink.textContent = state.type ? `我的導讀 · ${state.type}` : "我的導讀";
  }

  const titles = {
    home: "光的旅程｜性格 × 聖經 × 人生",
    explore: "性格探索｜光的旅程",
    result: "我的導讀｜光的旅程",
    daily: "每日靈修｜光的旅程",
    discuss: "一起討論｜光的旅程",
    notfound: "找不到此頁｜光的旅程"
  };
  document.title = titles[route.page] || titles.home;
}

/* ==========================================================================
   Share, Copy & Export Helpers
   ========================================================================== */
function readingText(d) {
  return `【光的旅程｜${d.title}】\n「${d.verse}」\n— ${d.ref}（中文和合本經文摘錄）\n\n導讀：${d.thought}\n反思：${d.q}\n行動：${d.act}\n\n網站：${SITE_META.canonicalUrl}\n© 2026 光的旅程 JOURNEY IN LIGHT · Tom Chen`;
}

function formatGuideLines(guide) {
  if (!guide) return "";
  const strengthsLines = guide.strengths.map((item, i) => `${i + 1}. ${item.title}：${item.desc}`).join("\n");
  const attitudeLines = guide.attitudes.map((item, i) => `${i + 1}. ${item.title}：${item.desc}`).join("\n");
  return `【善用個性優勢・5 個實踐方向】\n${strengthsLines}\n\n【生活態度的提醒・5 個溫柔守望】\n${attitudeLines}`;
}

function shareUrlForType(type, stageId = "", name = "") {
  const slug = String(type || "").toLowerCase();
  const base = SITE_META.canonicalUrl.endsWith("/") ? SITE_META.canonicalUrl : `${SITE_META.canonicalUrl}/`;
  if (!slug || !P[type]) return base;
  const params = new URLSearchParams();
  if (stageId && STAGES.some((s) => s.id === stageId)) params.set("stage", stageId);
  if (name) params.set("name", String(name).trim().slice(0, 30));
  const qs = params.toString();
  return `${base}share/${slug}.html${qs ? `?${qs}` : ""}`;
}

function typeGuideText(ctx = null) {
  const type = ctx?.type || state.type;
  const p = getProfile(type);
  const guide = getTypeGuide(type);
  if (!p || !guide) return "";
  return `【光的旅程｜${type} ${p[0]}・5+5 日常實踐指南】\n\n${formatGuideLines(guide)}\n\n分享預覽頁：${shareUrlForType(type)}\n© 2026 光的旅程 JOURNEY IN LIGHT · Tom Chen`;
}

function resultText(withStage = false, ctx = null) {
  const type = ctx?.type || state.type;
  const stageId = ctx?.stageId || state.stage;
  const p = getProfile(type);
  if (!p) return "";
  const s = getStage(stageId);
  const si = STAGES.indexOf(s);
  const d = D[p[4]];
  const sD = D[p[7][si][0]];
  const guide = getTypeGuide(type);
  const guideBlock = guide ? `\n\n${formatGuideLines(guide)}` : "";
  const shareUrl = shareUrlForType(type, withStage ? stageId : "", ctx?.name || "");
  const intro = `【光的旅程｜${type} ${p[0]}】\n${p[1]}\n\n優勢：${p[2]}\n成長提醒：${p[3]}\n信仰方向：${p[5]}\n「${d.verse}」— ${d.ref}\n\n默想問題：${p[6]}${guideBlock}`;
  const tail = `\n\n（非正式自我反思工具，非心理測驗或醫療診斷）\n${type} 專屬導讀連結：${shareUrl}\n© 2026 光的旅程 JOURNEY IN LIGHT · Tom Chen`;
  if (!withStage) return intro + tail;
  return `${intro}\n\n${s.name}・${s.theme}\n${p[7][si][1]}\n「${sD.verse}」— ${sD.ref}\n討論：${s.question}\n本週實踐：${s.practice}${tail}`;
}

function topicText() {
  const t = getTopic();
  return `【光的旅程｜一起討論】\n${t.title} · ${t.ref}\n「${t.verse}」\n\n導讀：${t.thought}\n\n1. ${t.question}\n2. ${t.extra}\n\n一起分享領受與代禱。\n網站：${SITE_META.canonicalUrl}\n© 2026 光的旅程 JOURNEY IN LIGHT · Tom Chen`;
}

function buildShareLink(type, stageId, name) {
  const slug = String(type || "").toLowerCase();
  if (location.protocol === "file:") {
    const base = location.href.split("#")[0];
    const params = new URLSearchParams({ type, stage: stageId });
    if (name) params.set("name", name);
    return `${base}#result?${params.toString()}`;
  }
  const cleanUrl = location.href.split("#")[0].split("?")[0];
  const dirBase = cleanUrl.endsWith("/") ? cleanUrl : cleanUrl.replace(/[^/]*$/, "");
  const params = new URLSearchParams();
  if (stageId && STAGES.some((s) => s.id === stageId)) params.set("stage", stageId);
  if (name) params.set("name", String(name).trim().slice(0, 30));
  const qs = params.toString();
  return `${dirBase}share/${slug}.html${qs ? `?${qs}` : ""}`;
}

const feedbackTimers = new WeakMap();

function flashButtonFeedback(btnEl, label = "✓ 已複製到剪貼簿") {
  if (!btnEl || typeof btnEl.textContent !== "string") return;
  if (!btnEl.dataset.origLabel) btnEl.dataset.origLabel = btnEl.textContent;
  btnEl.dataset.copied = "true";
  btnEl.textContent = label;
  const prev = feedbackTimers.get(btnEl);
  if (prev) clearTimeout(prev);
  const t = setTimeout(() => {
    btnEl.textContent = btnEl.dataset.origLabel;
    delete btnEl.dataset.copied;
    feedbackTimers.delete(btnEl);
  }, 2200);
  feedbackTimers.set(btnEl, t);
}

async function copyText(text, successMsg = "已複製到剪貼簿，可直接貼到 LINE 或社群軟體。", triggerBtn = null) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const el = document.createElement("textarea");
      el.value = text;
      el.style.cssText = "position:fixed;left:-10000px;top:0";
      document.body.appendChild(el);
      el.select();
      const ok = document.execCommand("copy");
      el.remove();
      if (!ok) throw new Error("copy failed");
    }
    if (triggerBtn) flashButtonFeedback(triggerBtn, "✓ 已複製到剪貼簿");
    showToast(successMsg);
  } catch {
    showToast(`無法自動複製，請手動複製：${text.slice(0, 60)}`);
  }
}

async function shareText(text, title = "光的旅程", triggerBtn = null, url = "") {
  try {
    if (navigator.share) {
      const payload = { title, text };
      if (url && /^https?:\/\//i.test(url)) payload.url = url;
      await navigator.share(payload);
      if (triggerBtn) flashButtonFeedback(triggerBtn, "✓ 已分享");
      showToast("分享已完成。");
      return;
    }
  } catch (err) {
    if (err && err.name === "AbortError") return;
  }
  await copyText(text, "已複製分享文字到剪貼簿，可直接貼到 LINE 或社群軟體。", triggerBtn);
}

async function waitFontsReady(timeoutMs = 450) {
  try {
    if (document.fonts && document.fonts.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, timeoutMs))
      ]);
    }
  } catch {
    /* ignore font loading issues in offline/sandbox environments */
  }
}

function canvasToBlob(canvas) {
  return new Promise((resolve) => {
    try {
      canvas.toBlob((blob) => resolve(blob || null), "image/png");
    } catch {
      resolve(null);
    }
  });
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function canSharePngFile(file) {
  try {
    return Boolean(file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] }));
  } catch {
    return false;
  }
}

function buildFacebookSharerUrl(canonicalUrl, quoteText = "") {
  const safeUrl = typeof canonicalUrl === "string" && /^https:\/\//i.test(canonicalUrl)
    ? canonicalUrl
    : SITE_META.canonicalUrl;
  const params = new URLSearchParams({ u: safeUrl });
  const trimmedQuote = String(quoteText || "").trim().slice(0, 360);
  if (trimmedQuote) params.set("quote", trimmedQuote);
  return `https://www.facebook.com/sharer/sharer.php?${params.toString()}`;
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 10) {
  const chars = Array.from(String(text || ""));
  let line = "";
  let lineCount = 0;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (ch === "\n") {
      ctx.fillText(line, x, y);
      y += lineHeight;
      line = "";
      lineCount++;
      if (lineCount >= maxLines) {
        return y;
      }
      continue;
    }
    const testLine = line + ch;
    if (ctx.measureText(testLine).width > maxWidth && line.length > 0) {
      if (lineCount + 1 >= maxLines) {
        const clipped = line.length > 1 ? `${line.slice(0, -1)}…` : `${line}…`;
        ctx.fillText(clipped, x, y);
        return y + lineHeight;
      }
      ctx.fillText(line, x, y);
      y += lineHeight;
      line = ch;
      lineCount++;
    } else {
      line = testLine;
    }
  }
  if (line && lineCount < maxLines) {
    ctx.fillText(line, x, y);
    y += lineHeight;
  }
  return y;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawBrandEmblem(ctx, logoImg, x, y, size) {
  if (logoImg) {
    ctx.drawImage(logoImg, x, y, size, size);
    return;
  }
  drawRoundedRect(ctx, x + 4, y + 6, size - 12, size - 12, Math.round(size * 0.22));
  ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
  ctx.fill();
  ctx.strokeStyle = "rgba(242, 220, 162, 0.72)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#f2dca2";
  ctx.font = `600 ${Math.round(size * 0.46)}px "Noto Serif TC", "Songti TC", serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("光", x + size / 2 - 2, y + size / 2);
}

function drawPillBadge(ctx, text, cx, y, bgColor, strokeColor, textColor, font = '700 20px "PingFang TC", "Microsoft JhengHei", "Noto Sans CJK TC", system-ui, sans-serif', padX = 24, height = 40) {
  ctx.font = font;
  const w = Math.min(Math.max(ctx.measureText(text).width + padX * 2, 120), 920);
  drawRoundedRect(ctx, cx - w / 2, y, w, height, height / 2);
  ctx.fillStyle = bgColor;
  ctx.fill();
  if (strokeColor) {
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.fillStyle = textColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, cx, y + height / 2 + 1);
}

async function renderResultCardCanvas(ctxInfo, format = "post", withStage = false) {
  const p = getProfile(ctxInfo.type);
  if (!p) return null;
  const s = getStage(ctxInfo.stageId);
  const si = STAGES.indexOf(s);
  const d = withStage ? D[p[7][si][0]] : D[p[4]];
  const tailored = p[7][si];

  const [, logoImg, portraitImg] = await Promise.all([
    waitFontsReady(),
    loadImage("assets/logo-192.png?v=2"),
    loadImage(typePortraitSrc(ctxInfo.type))
  ]);

  const isStory = format === "story";
  const W = 1080;
  const H = isStory ? 1920 : 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const sansFont = '"PingFang TC", "Microsoft JhengHei", "Noto Sans CJK TC", system-ui, sans-serif';
  const serifFont = '"Noto Serif TC", "Songti TC", serif';

  // Warm parchment background
  ctx.fillStyle = "#f8f6ef";
  ctx.fillRect(0, 0, W, H);

  if (isStory) {
    // Upper deep emerald hero band (safe zone top y >= 148)
    const grad = ctx.createLinearGradient(0, 0, W, 860);
    grad.addColorStop(0, "#0b2b1f");
    grad.addColorStop(0.6, "#144333");
    grad.addColorStop(1, "#0d3023");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, 842);

    // Subtle gold outer border
    ctx.strokeStyle = "rgba(242, 220, 162, 0.48)";
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    // Decorative watermark
    ctx.fillStyle = "rgba(255, 255, 255, 0.035)";
    ctx.font = `600 320px ${serifFont}`;
    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillText("光", W - 46, 120);

    // Header brand row
    drawBrandEmblem(ctx, logoImg, 84, 148, 72);
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#f2dca2";
    ctx.font = '600 20px Georgia, "Times New Roman", serif';
    ctx.fillText("JOURNEY IN LIGHT · 光的旅程", 172, 160);
    ctx.fillStyle = "rgba(220, 232, 224, 0.88)";
    ctx.font = `500 18px ${sansFont}`;
    ctx.fillText("性格 × 聖經 × 人生", 172, 188);

    // Right gold badge
    drawPillBadge(ctx, withStage ? `${s.name}導讀` : "生命稱號導讀", W - 186, 164, "rgba(242, 220, 162, 0.14)", "rgba(242, 220, 162, 0.55)", "#faeac0", `700 19px ${sansFont}`, 20, 38);

    // Centered portrait card
    drawRoundedRect(ctx, 360, 266, 360, 296, 30);
    ctx.fillStyle = "rgba(255, 255, 255, 0.09)";
    ctx.fill();
    ctx.strokeStyle = "rgba(242, 220, 162, 0.45)";
    ctx.lineWidth = 2;
    ctx.stroke();

    if (portraitImg) {
      ctx.drawImage(portraitImg, 395, 274, 290, 232);
    } else {
      ctx.fillStyle = "#faeac0";
      ctx.font = '600 72px Georgia, "Times New Roman", serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(ctxInfo.type, W / 2, 392);
    }
    drawPillBadge(ctx, `${ctxInfo.type} · ${s.name}`, W / 2, 514, "rgba(11, 43, 31, 0.72)", "rgba(242, 220, 162, 0.6)", "#faeac0", `700 20px ${sansFont}`, 20, 36);

    // Centered greeting, title & summary
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#efd79f";
    ctx.font = `700 24px ${sansFont}`;
    const greeting = ctxInfo.name ? `${ctxInfo.name} 的生命稱號` : "我的生命稱號";
    ctx.fillText(greeting, W / 2, 592);

    ctx.fillStyle = "#fffdf8";
    ctx.font = `600 74px ${serifFont}`;
    ctx.fillText(p[0], W / 2, 634);

    ctx.fillStyle = "#c79d52";
    ctx.fillRect(W / 2 - 68, 728, 136, 4);

    ctx.fillStyle = "rgba(232, 242, 235, 0.94)";
    ctx.font = `500 25px ${sansFont}`;
    wrapCanvasText(ctx, p[1], W / 2, 748, W - 180, 36, 2);

    // Framed Scripture Card
    drawRoundedRect(ctx, 76, 876, W - 152, 352, 24);
    ctx.fillStyle = "#eef2e8";
    ctx.fill();
    ctx.strokeStyle = "rgba(23, 73, 60, 0.16)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#245c49";
    ctx.font = `700 22px ${sansFont}`;
    ctx.fillText(withStage ? `${s.name}導讀經文` : "核心導讀經文", 116, 910);

    ctx.fillStyle = "#0f3229";
    ctx.font = `600 38px ${serifFont}`;
    const vy = wrapCanvasText(ctx, `「${d.verse}」`, 116, 960, W - 232, 58, 3);

    ctx.fillStyle = "#245c49";
    ctx.font = `700 22px ${sansFont}`;
    ctx.fillText(`— ${d.ref} · ${d.title}（中文和合本）`, 116, Math.min(Math.max(vy + 18, 1144), 1178));

    // Strengths & Growth Card
    drawRoundedRect(ctx, 76, 1256, W - 152, 174, 22);
    ctx.fillStyle = "#fffdf8";
    ctx.fill();
    ctx.strokeStyle = "rgba(23, 73, 60, 0.14)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#163028";
    ctx.font = `700 24px ${sansFont}`;
    ctx.fillText("優勢特質", 114, 1288);
    ctx.fillStyle = "#4c6057";
    ctx.font = `500 24px ${sansFont}`;
    wrapCanvasText(ctx, p[2], 244, 1288, W - 356, 34, 1);

    ctx.fillStyle = "#163028";
    ctx.font = `700 24px ${sansFont}`;
    ctx.fillText("成長提醒", 114, 1338);
    ctx.fillStyle = "#4c6057";
    ctx.font = `500 24px ${sansFont}`;
    wrapCanvasText(ctx, p[3], 244, 1338, W - 356, 35, 2);

    // Current Life Stage Box
    drawRoundedRect(ctx, 76, 1456, W - 152, 196, 22);
    ctx.fillStyle = "#fffdf8";
    ctx.fill();
    ctx.strokeStyle = "rgba(199, 157, 82, 0.58)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#755215";
    ctx.font = `700 23px ${sansFont}`;
    ctx.fillText(`${s.icon} ${s.name}・${s.theme}`, 114, 1486);
    ctx.fillStyle = "#2d453b";
    ctx.font = `500 25px ${sansFont}`;
    wrapCanvasText(ctx, tailored[1], 114, 1528, W - 228, 36, 3);

    // Bottom safe-zone footer (above IG bottom ~140px bar)
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#4c6057";
    ctx.font = `500 18px ${sansFont}`;
    ctx.fillText("非正式自我反思工具 · © 2026 光的旅程 JOURNEY IN LIGHT · Tom Chen", W / 2, 1676);
    ctx.fillStyle = "#245c49";
    ctx.font = `600 17px ${sansFont}`;
    ctx.fillText(SITE_META.canonicalUrl, W / 2, 1706);

    drawPillBadge(ctx, "✦ 可加上 IG「連結貼紙」邀請好友探索", W / 2, 1738, "#eef2e8", "rgba(199, 157, 82, 0.58)", "#17493c", `700 18px ${sansFont}`, 24, 38);
    return canvas;
  }

  // 4:5 Post Card (1080 × 1350)
  const grad = ctx.createLinearGradient(0, 0, W, 470);
  grad.addColorStop(0, "#0d2f22");
  grad.addColorStop(1, "#164836");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, 460);

  ctx.strokeStyle = "rgba(242, 220, 162, 0.48)";
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, W - 72, H - 72);

  drawBrandEmblem(ctx, logoImg, 80, 72, 74);

  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillStyle = "#f2dca2";
  ctx.font = '600 20px Georgia, "Times New Roman", serif';
  ctx.fillText("JOURNEY IN LIGHT · 光的旅程", 172, 86);
  ctx.fillStyle = "rgba(220, 232, 224, 0.88)";
  ctx.font = `500 18px ${sansFont}`;
  ctx.fillText("性格 × 聖經 × 人生", 172, 114);

  if (portraitImg) {
    drawRoundedRect(ctx, 718, 122, 286, 260, 28);
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    ctx.fill();
    ctx.strokeStyle = "rgba(242, 220, 162, 0.42)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.drawImage(portraitImg, 728, 146, 266, 213);
  }

  ctx.fillStyle = "#efd79f";
  ctx.font = `700 24px ${sansFont}`;
  const greeting = ctxInfo.name ? `${ctxInfo.name} 的生命稱號` : "我的生命稱號";
  ctx.fillText(`${greeting} · ${ctxInfo.type}`, 84, 196);

  ctx.fillStyle = "#fffdf8";
  ctx.font = `600 72px ${serifFont}`;
  ctx.fillText(p[0], 84, 240);

  ctx.fillStyle = "#c79d52";
  ctx.fillRect(84, 342, 130, 4);

  ctx.fillStyle = "rgba(230, 240, 233, 0.92)";
  ctx.font = `500 26px ${sansFont}`;
  wrapCanvasText(ctx, p[1], 84, 368, portraitImg ? W - 456 : W - 168, 38, 2);

  // Scripture card
  drawRoundedRect(ctx, 76, 504, W - 152, 286, 22);
  ctx.fillStyle = "#eef2e8";
  ctx.fill();
  ctx.strokeStyle = "rgba(23, 73, 60, 0.16)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#245c49";
  ctx.font = `700 21px ${sansFont}`;
  ctx.fillText(withStage ? `${s.name}導讀經文` : "核心導讀經文", 116, 540);

  ctx.fillStyle = "#0f3229";
  ctx.font = `600 35px ${serifFont}`;
  const vy = wrapCanvasText(ctx, `「${d.verse}」`, 116, 588, W - 232, 52, 3);

  ctx.fillStyle = "#245c49";
  ctx.font = `700 22px ${sansFont}`;
  ctx.fillText(`— ${d.ref} · ${d.title}（中文和合本）`, 116, Math.min(Math.max(vy + 12, 734), 748));

  // Strengths & Growth
  ctx.fillStyle = "#163028";
  ctx.font = `700 24px ${sansFont}`;
  ctx.fillText("優勢特質", 84, 838);
  ctx.fillStyle = "#4c6057";
  ctx.font = `500 24px ${sansFont}`;
  wrapCanvasText(ctx, p[2], 216, 838, W - 300, 34, 1);

  ctx.fillStyle = "#163028";
  ctx.font = `700 24px ${sansFont}`;
  ctx.fillText("成長提醒", 84, 892);
  ctx.fillStyle = "#4c6057";
  ctx.font = `500 24px ${sansFont}`;
  wrapCanvasText(ctx, p[3], 216, 892, W - 300, 36, 2);

  // Current Life Stage Box
  drawRoundedRect(ctx, 76, 992, W - 152, 186, 20);
  ctx.fillStyle = "#fffdf8";
  ctx.fill();
  ctx.strokeStyle = "rgba(199, 157, 82, 0.55)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#755215";
  ctx.font = `700 22px ${sansFont}`;
  ctx.fillText(`${s.icon} ${s.name}・${s.theme}`, 114, 1028);
  ctx.fillStyle = "#2d453b";
  ctx.font = `500 24px ${sansFont}`;
  wrapCanvasText(ctx, tailored[1], 114, 1072, W - 228, 36, 2);

  // Footer
  ctx.fillStyle = "#4c6057";
  ctx.font = `500 18px ${sansFont}`;
  ctx.fillText("非正式自我反思工具，非臨床心理測驗或醫療診斷。", 84, 1212);
  ctx.fillStyle = "#163028";
  ctx.font = `700 19px ${sansFont}`;
  ctx.fillText("© 2026 光的旅程 JOURNEY IN LIGHT · 版權所有 Tom Chen", 84, 1244);
  ctx.fillStyle = "#245c49";
  ctx.font = `600 17px ${sansFont}`;
  ctx.fillText(SITE_META.canonicalUrl, 84, 1274);

  return canvas;
}

async function renderVerseCardCanvas(cardData, format = "story") {
  const [, logoImg] = await Promise.all([
    waitFontsReady(),
    loadImage("assets/logo-192.png?v=2")
  ]);

  const isStory = format === "story";
  const W = 1080;
  const H = isStory ? 1920 : 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const sansFont = '"PingFang TC", "Microsoft JhengHei", "Noto Sans CJK TC", system-ui, sans-serif';
  const serifFont = '"Noto Serif TC", "Songti TC", serif';

  // Full-bleed luxury emerald gradient
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#0b2b1f");
  grad.addColorStop(0.5, "#144333");
  grad.addColorStop(1, "#0d3023");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Double gold inner borders
  ctx.strokeStyle = "rgba(242, 220, 162, 0.42)";
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, W - 72, H - 72);
  ctx.strokeStyle = "rgba(242, 220, 162, 0.18)";
  ctx.lineWidth = 1;
  ctx.strokeRect(48, 48, W - 96, H - 96);

  // Subtle watermark
  ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
  ctx.font = `600 360px ${serifFont}`;
  ctx.textAlign = "right";
  ctx.textBaseline = "top";
  ctx.fillText("光", W - 40, isStory ? 100 : 40);

  if (isStory) {
    // Header inside top safe zone (y >= 152)
    drawBrandEmblem(ctx, logoImg, 84, 152, 72);
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#f2dca2";
    ctx.font = '600 20px Georgia, "Times New Roman", serif';
    ctx.fillText("JOURNEY IN LIGHT · 光的旅程", 172, 162);
    ctx.fillStyle = "rgba(220, 232, 224, 0.88)";
    ctx.font = `500 18px ${sansFont}`;
    ctx.fillText("性格 × 聖經 × 人生", 172, 190);

    drawPillBadge(ctx, cardData.badge || "每日靈修", W / 2, 252, "rgba(242, 220, 162, 0.14)", "rgba(242, 220, 162, 0.58)", "#faeac0", `700 20px ${sansFont}`, 24, 40);

    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#fffdf8";
    ctx.font = `600 48px ${serifFont}`;
    wrapCanvasText(ctx, cardData.title || "今日經文", W / 2, 312, W - 180, 62, 2);

    ctx.fillStyle = "#c79d52";
    ctx.fillRect(W / 2 - 64, 438, 128, 4);

    // Framed warm parchment scripture card
    drawRoundedRect(ctx, 76, 466, W - 152, 608, 28);
    ctx.fillStyle = "#f8f6ef";
    ctx.fill();
    ctx.strokeStyle = "rgba(242, 220, 162, 0.65)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "rgba(199, 157, 82, 0.28)";
    ctx.font = '600 96px Georgia, "Times New Roman", serif';
    ctx.fillText("“", 104, 474);

    ctx.fillStyle = "#0f3229";
    ctx.font = `600 40px ${serifFont}`;
    const vy = wrapCanvasText(ctx, `「${cardData.verse}」`, 124, 542, W - 248, 66, 6);

    ctx.fillStyle = "#245c49";
    ctx.font = `700 24px ${sansFont}`;
    ctx.fillText(`— ${cardData.ref}（中文和合本）`, 124, Math.min(Math.max(vy + 22, 990), 1018));

    // Translucent smoky emerald reflection/note card
    drawRoundedRect(ctx, 76, 1108, W - 152, 476, 24);
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    ctx.fill();
    ctx.strokeStyle = "rgba(242, 220, 162, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#faeac0";
    ctx.font = `700 24px ${sansFont}`;
    ctx.fillText(cardData.subLabel || "導讀默想", 120, 1144);

    ctx.fillStyle = "rgba(246, 249, 245, 0.96)";
    ctx.font = `500 27px ${sansFont}`;
    wrapCanvasText(ctx, cardData.subText || "", 120, 1196, W - 240, 44, 7);

    // Bottom safe-zone footer
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = "rgba(220, 232, 224, 0.88)";
    ctx.font = `500 18px ${sansFont}`;
    ctx.fillText("© 2026 光的旅程 JOURNEY IN LIGHT · 版權所有 Tom Chen", W / 2, 1632);
    ctx.fillStyle = "#faeac0";
    ctx.font = `600 17px ${sansFont}`;
    ctx.fillText(SITE_META.canonicalUrl, W / 2, 1664);

    drawPillBadge(ctx, cardData.footerNote || "✦ 可加上 IG「連結貼紙」或分享給好友", W / 2, 1712, "rgba(242, 220, 162, 0.14)", "rgba(242, 220, 162, 0.52)", "#faeac0", `700 18px ${sansFont}`, 24, 40);
    return canvas;
  }

  // 4:5 Post Card (1080 × 1350)
  drawBrandEmblem(ctx, logoImg, 80, 68, 68);
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillStyle = "#f2dca2";
  ctx.font = '600 20px Georgia, "Times New Roman", serif';
  ctx.fillText("JOURNEY IN LIGHT · 光的旅程", 164, 78);
  ctx.fillStyle = "rgba(220, 232, 224, 0.88)";
  ctx.font = `500 18px ${sansFont}`;
  ctx.fillText("性格 × 聖經 × 人生", 164, 106);

  drawPillBadge(ctx, cardData.badge || "每日靈修", W - 196, 82, "rgba(242, 220, 162, 0.14)", "rgba(242, 220, 162, 0.58)", "#faeac0", `700 18px ${sansFont}`, 20, 38);

  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillStyle = "#fffdf8";
  ctx.font = `600 42px ${serifFont}`;
  wrapCanvasText(ctx, cardData.title || "今日經文", W / 2, 162, W - 160, 52, 1);

  ctx.fillStyle = "#c79d52";
  ctx.fillRect(W / 2 - 58, 226, 116, 4);

  // Parchment scripture card
  drawRoundedRect(ctx, 76, 260, W - 152, 494, 24);
  ctx.fillStyle = "#f8f6ef";
  ctx.fill();
  ctx.strokeStyle = "rgba(242, 220, 162, 0.65)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillStyle = "rgba(199, 157, 82, 0.28)";
  ctx.font = '600 84px Georgia, "Times New Roman", serif';
  ctx.fillText("“", 104, 264);

  ctx.fillStyle = "#0f3229";
  ctx.font = `600 37px ${serifFont}`;
  const vy = wrapCanvasText(ctx, `「${cardData.verse}」`, 120, 326, W - 240, 58, 5);

  ctx.fillStyle = "#245c49";
  ctx.font = `700 22px ${sansFont}`;
  ctx.fillText(`— ${cardData.ref}（中文和合本）`, 120, Math.min(Math.max(vy + 18, 682), 700));

  // Translucent reflection/note box
  drawRoundedRect(ctx, 76, 788, W - 152, 366, 22);
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.fill();
  ctx.strokeStyle = "rgba(242, 220, 162, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#faeac0";
  ctx.font = `700 22px ${sansFont}`;
  ctx.fillText(cardData.subLabel || "導讀默想", 116, 822);

  ctx.fillStyle = "rgba(246, 249, 245, 0.96)";
  ctx.font = `500 25px ${sansFont}`;
  wrapCanvasText(ctx, cardData.subText || "", 116, 870, W - 232, 40, 6);

  // Footer
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillStyle = "rgba(220, 232, 224, 0.88)";
  ctx.font = `500 18px ${sansFont}`;
  ctx.fillText("© 2026 光的旅程 JOURNEY IN LIGHT · 版權所有 Tom Chen", W / 2, 1196);
  ctx.fillStyle = "#faeac0";
  ctx.font = `600 17px ${sansFont}`;
  ctx.fillText(SITE_META.canonicalUrl, W / 2, 1228);
  if (cardData.footerNote) {
    ctx.fillStyle = "rgba(232, 242, 235, 0.82)";
    ctx.font = `500 16px ${sansFont}`;
    ctx.fillText(cardData.footerNote, W / 2, 1262);
  }

  return canvas;
}

async function exportResultCardPng(ctxInfo, format = "post", withStage = false) {
  const p = getProfile(ctxInfo?.type);
  if (!p) return;
  const canvas = await renderResultCardCanvas(ctxInfo, format, withStage);
  const blob = canvas ? await canvasToBlob(canvas) : null;
  if (!blob) {
    showToast("產生圖卡失敗，請改用「複製完整文字」或「列印／另存 PDF」。");
    return;
  }
  const suffix = format === "story" ? "IG限動" : "圖卡";
  downloadBlob(blob, `光的旅程-${ctxInfo.type}-${p[0]}-${suffix}.png`);
  showToast("已下載導讀圖卡 (.png)。");
}

function buildSharePayload(kind, opts = {}) {
  const siteUrl = SITE_META.canonicalUrl;
  if (kind === "result" || kind === "stage") {
    const withStage = kind === "stage";
    const ctx = opts.ctx || resolveResultContext(parseRoute().query);
    const p = getProfile(ctx.type);
    if (!p) return null;
    const s = getStage(ctx.stageId);
    const si = STAGES.indexOf(s);
    const d = withStage ? D[p[7][si][0]] : D[p[4]];
    const canonicalUrl = shareUrlForType(ctx.type, withStage ? ctx.stageId : "", ctx.name);
    const copyUrl = buildShareLink(ctx.type, withStage ? ctx.stageId : "", ctx.name);
    const titlePrefix = ctx.name ? `${ctx.name}｜` : "";
    const fbQuote = `我在《光的旅程》探索出的生命稱號是「${ctx.type}・${p[0]}」${withStage ? `（${s.name}）` : ""}：「${d.verse}」— ${d.ref}`;
    const socialCaption = [
      `${titlePrefix}我在《光的旅程》的生命稱號是【${ctx.type}・${p[0]}】${withStage ? `（${s.name}・${s.theme}）` : ""}`,
      `「${d.verse}」— ${d.ref}`,
      withStage ? `${s.name}提醒：${p[7][si][1]}` : p[1],
      "",
      "（非正式自我反思工具，非臨床心理測驗或醫療診斷）",
      `專屬導讀頁：${canonicalUrl}`,
      `#光的旅程 #性格探索 #每日靈修 #聖經經文 #${ctx.type}`
    ].join("\n");
    return {
      kind,
      title: withStage ? `分享 ${ctx.type} ${s.name}導讀` : `分享 ${ctx.type} 生命稱號導讀`,
      subtitle: `${ctx.type}・${p[0]}${withStage ? ` · ${s.name}` : ""}｜可一鍵製作 IG / FB 圖卡與連結`,
      canonicalUrl,
      copyUrl,
      socialCaption,
      fbQuote,
      fullText: resultText(withStage, ctx),
      filenameBase: `光的旅程-${ctx.type}-${p[0]}${withStage ? `-${s.name}` : ""}`,
      defaultFormat: "story",
      cardKind: "result",
      ctxInfo: ctx,
      withStage,
      cardData: null,
      fbHint: `將開啟 Facebook 分享視窗顯示 ${ctx.type} 專屬封面預覽卡，並自動複製貼文文案方便直接貼上。`
    };
  }

  if (kind === "today" || kind === "daily") {
    const d = opts.d || activeDevotional().d;
    const isToday = kind === "today";
    const fbQuote = `「${d.verse}」— ${d.ref}（${d.title}）\n${d.thought}`;
    const socialCaption = [
      `【光的旅程｜${isToday ? "今日經文" : "每日靈修"}】${d.title}`,
      `「${d.verse}」— ${d.ref}`,
      `導讀：${d.thought}`,
      `今日小行動：${d.act}`,
      "",
      siteUrl,
      "#光的旅程 #每日靈修 #今日經文 #聖經金句 #信仰生活"
    ].join("\n");
    return {
      kind,
      title: isToday ? "分享今日經文至 IG / FB" : "分享每日靈修至 IG / FB",
      subtitle: `${d.title} · ${d.ref}`,
      canonicalUrl: siteUrl,
      copyUrl: siteUrl,
      socialCaption,
      fbQuote,
      fullText: readingText(d),
      filenameBase: `光的旅程-${d.title}`,
      defaultFormat: "story",
      cardKind: "verse",
      ctxInfo: null,
      withStage: false,
      cardData: {
        badge: isToday ? "今日經文" : `每日靈修 · 單元 ${d.unit}`,
        title: d.title,
        verse: d.verse,
        ref: d.ref,
        subLabel: "導讀默想與今日小行動",
        subText: `${d.thought}\n\n今日小行動：${d.act}`,
        footerNote: "✦ 可加上 IG「連結貼紙」邀請親友一起讀經"
      },
      fbHint: "將開啟 Facebook 分享視窗顯示網站封面預覽卡，並自動複製經文文案方便直接貼上。"
    };
  }

  if (kind === "journal") {
    const d = opts.d || activeDevotional().d;
    const note = String(opts.journal || "").trim();
    const fbQuote = `「${d.verse}」— ${d.ref}\n我的靈修領受：${note}`;
    const socialCaption = [
      `【光的旅程｜靈修筆記】${d.title}`,
      `「${d.verse}」— ${d.ref}`,
      "",
      `我的靈修領受：${note}`,
      "",
      siteUrl,
      "#光的旅程 #靈修筆記 #每日靈修 #聖經經文"
    ].join("\n");
    return {
      kind,
      title: "分享靈修筆記至 IG / FB",
      subtitle: `${d.title} · ${d.ref}（筆記僅渲染於本機圖卡與複製文字）`,
      canonicalUrl: siteUrl,
      copyUrl: siteUrl,
      socialCaption,
      fbQuote,
      fullText: `${readingText(d)}\n\n我的靈修領受：\n${note}`,
      filenameBase: `光的旅程-靈修筆記-${d.title}`,
      defaultFormat: "story",
      cardKind: "verse",
      ctxInfo: null,
      withStage: false,
      cardData: {
        badge: "每日靈修 · 我的筆記",
        title: d.title,
        verse: d.verse,
        ref: d.ref,
        subLabel: "我的靈修領受",
        subText: note,
        footerNote: "✦ 筆記僅於本機產生圖卡，不會上傳至網站伺服器"
      },
      fbHint: "筆記不會放進網址；將開啟 Facebook 分享視窗並自動複製你的筆記文案方便貼上。"
    };
  }

  if (kind === "topic") {
    const t = opts.topic || getTopic();
    const fbQuote = `【一起討論】${t.title}（${t.ref}）：「${t.verse}」\n${t.question}`;
    const socialCaption = [
      `【光的旅程｜小組討論題】${t.title}`,
      `「${t.verse}」— ${t.ref}`,
      `1. ${t.question}`,
      `2. ${t.extra}`,
      "",
      siteUrl,
      "#光的旅程 #小組討論 #讀經分享 #聖經經文"
    ].join("\n");
    return {
      kind,
      title: "分享討論題至 IG / FB",
      subtitle: `${t.title} · ${t.ref}`,
      canonicalUrl: siteUrl,
      copyUrl: siteUrl,
      socialCaption,
      fbQuote,
      fullText: topicText(),
      filenameBase: `光的旅程-討論題-${t.title}`,
      defaultFormat: "story",
      cardKind: "verse",
      ctxInfo: null,
      withStage: false,
      cardData: {
        badge: "一起討論 · 小組題本",
        title: t.title,
        verse: t.verse,
        ref: t.ref,
        subLabel: "邀請彼此一起反思",
        subText: `1. ${t.question}\n\n2. ${t.extra}`,
        footerNote: "✦ 可傳給家人或教會小組開啟真誠對話"
      },
      fbHint: "將開啟 Facebook 分享視窗並自動複製討論題文案，方便貼上到社團或動態消息。"
    };
  }

  if (kind === "note") {
    const n = opts.note;
    if (!n) return null;
    const fbQuote = `【討論筆記】${n.title}（${n.ref}）：${n.text}`;
    const socialCaption = [
      `【光的旅程｜討論筆記】${n.title} · ${n.ref}`,
      n.text,
      "",
      siteUrl,
      "#光的旅程 #小組討論 #讀經分享 #聖經經文"
    ].join("\n");
    return {
      kind,
      title: "分享討論筆記至 IG / FB",
      subtitle: `${n.title} · ${n.ref}`,
      canonicalUrl: siteUrl,
      copyUrl: siteUrl,
      socialCaption,
      fbQuote,
      fullText: `【光的旅程｜討論筆記】\n${n.title} · ${n.ref}\n${n.text}\n\n網站：${siteUrl}\n© 2026 光的旅程`,
      filenameBase: `光的旅程-討論筆記-${n.title}`,
      defaultFormat: "story",
      cardKind: "verse",
      ctxInfo: null,
      withStage: false,
      cardData: {
        badge: "一起討論 · 我的筆記",
        title: n.title,
        verse: n.text.slice(0, 140),
        ref: `${n.ref} · ${n.date}`,
        subLabel: "延伸對話紀錄",
        subText: n.text.length > 140 ? n.text : "這段筆記保存於本機瀏覽器，歡迎分享給同伴彼此鼓勵與代禱。",
        footerNote: "✦ 筆記僅於本機產生圖卡，不會上傳至網站伺服器"
      },
      fbHint: "將開啟 Facebook 分享視窗並自動複製你的討論筆記文案方便貼上。"
    };
  }

  return null;
}

function revokeSharePreviewUrl() {
  if (currentSharePreviewUrl) {
    URL.revokeObjectURL(currentSharePreviewUrl);
    currentSharePreviewUrl = null;
  }
}

function updateIgActionUI() {
  if (!shareIgPrimaryBtn || !shareIgDownloadBtn || !shareIgHint) return;
  const canFile = canSharePngFile(currentShareFile);
  if (canFile) {
    shareIgPrimaryBtn.textContent = "開啟手機分享（傳送圖卡到 IG）";
    shareIgDownloadBtn.hidden = false;
    shareIgHint.textContent = "偵測到此裝置支援原生圖片分享；點擊後可直接選擇 Instagram 限時動態或貼文（並同步複製文案）。";
  } else {
    shareIgPrimaryBtn.textContent = "下載圖卡並複製 IG 文案";
    shareIgDownloadBtn.hidden = true;
    shareIgHint.textContent = "IG 網頁不支援直接帶圖發文；點擊下方即可一次下載高畫質圖卡並複製推薦文案。";
  }
}

function currentShareFilename() {
  const base = currentSharePayload?.filenameBase || "光的旅程-分享圖卡";
  const tag = currentShareFormat === "story" ? "IG限動-9x16" : "貼文-4x5";
  return `${base}-${tag}.png`;
}

async function renderShareCardPreview(format) {
  const seq = ++shareRenderSeq;
  if (!currentSharePayload) return;

  if (sharePreviewLoading) {
    sharePreviewLoading.hidden = false;
    sharePreviewLoading.textContent = "正在產生高畫質圖卡…";
  }
  if (shareCardPreviewImg) shareCardPreviewImg.hidden = true;
  currentShareBlob = null;
  currentShareFile = null;

  const canvas = currentSharePayload.cardKind === "result"
    ? await renderResultCardCanvas(currentSharePayload.ctxInfo, format, currentSharePayload.withStage)
    : await renderVerseCardCanvas(currentSharePayload.cardData, format);

  if (seq !== shareRenderSeq) return;

  const blob = canvas ? await canvasToBlob(canvas) : null;
  if (seq !== shareRenderSeq) return;

  if (!blob) {
    if (sharePreviewLoading) sharePreviewLoading.textContent = "圖卡產生失敗，仍可複製文案或分享連結至 FB。";
    updateIgActionUI();
    return;
  }

  revokeSharePreviewUrl();
  currentShareBlob = blob;
  try {
    currentShareFile = typeof File === "function"
      ? new File([blob], currentShareFilename(), { type: "image/png" })
      : null;
  } catch {
    currentShareFile = null;
  }

  const previewUrl = URL.createObjectURL(blob);
  currentSharePreviewUrl = previewUrl;
  if (shareCardPreviewImg) {
    shareCardPreviewImg.src = previewUrl;
    shareCardPreviewImg.hidden = false;
  }
  if (sharePreviewLoading) sharePreviewLoading.hidden = true;
  updateIgActionUI();
}

function updateShareFormatUI(format) {
  currentShareFormat = format === "post" ? "post" : "story";
  document.querySelectorAll("[data-share-format]").forEach((btnEl) => {
    btnEl.setAttribute("aria-checked", String(btnEl.dataset.shareFormat === currentShareFormat));
  });
  if (sharePreviewMeta) {
    sharePreviewMeta.textContent = currentShareFormat === "story"
      ? "1080 × 1920 · IG / FB 限時動態"
      : "1080 × 1350 · IG / FB 貼文";
  }
  renderShareCardPreview(currentShareFormat);
}

function openShareModal(payload) {
  if (!payload || !shareDialog) return;
  currentSharePayload = payload;
  if (shareDialogTitle) shareDialogTitle.textContent = payload.title || "分享至 IG / Facebook";
  if (shareDialogSubtitle) shareDialogSubtitle.textContent = payload.subtitle || "";
  if (shareCaptionPreview) shareCaptionPreview.value = payload.socialCaption || "";
  if (shareFbLink) shareFbLink.href = buildFacebookSharerUrl(payload.canonicalUrl, payload.fbQuote);
  if (shareFbHint) shareFbHint.textContent = payload.fbHint || "將開啟 Facebook 分享視窗顯示專屬封面預覽卡，並自動複製貼文文案方便直接貼上。";
  if (shareNativeBtn) shareNativeBtn.hidden = !Boolean(navigator.share);
  updateIgActionUI();

  if (typeof shareDialog.showModal === "function") {
    if (!shareDialog.open) shareDialog.showModal();
  } else {
    shareDialog.setAttribute("open", "");
  }
  updateShareFormatUI(payload.defaultFormat || "story");
}

function closeShareModal() {
  shareRenderSeq++;
  if (shareDialog) {
    if (typeof shareDialog.close === "function" && shareDialog.open) shareDialog.close();
    else shareDialog.removeAttribute("open");
  }
  revokeSharePreviewUrl();
}

function exportBackupTxt() {
  const st = computeStats();
  const lines = [
    "光的旅程｜個人靈修與討論紀錄備份",
    `匯出日期：${keyDate()}`,
    `目前類型：${state.type ? `${state.type}（${P[state.type]?.[0] || ""}）` : "尚未設定"}`,
    `目前階段：${getStage().name}`,
    `稱呼：${state.name || "（未填寫）"}`,
    `讀經統計：連續 ${st.streak} 天 / 累計完成 ${st.total} 天`,
    "",
    "=== 每日靈修筆記 ==="
  ];
  const jKeys = Object.keys(state.journal).sort().reverse();
  if (!jKeys.length) {
    lines.push("（尚無靈修筆記）");
  } else {
    for (const k of jKeys) {
      lines.push(`\n[${k}]${state.read[k] ? " ✓已完成" : ""}\n${state.journal[k]}`);
    }
  }
  lines.push("\n\n=== 小組討論筆記 ===");
  if (!state.notes.length) {
    lines.push("（尚無討論筆記）");
  } else {
    for (const n of state.notes) {
      lines.push(`\n[${n.date}] ${n.title} · ${n.ref}\n${n.text}`);
    }
  }
  lines.push("\n\n---");
  lines.push(SITE_META.copyrightLine);
  lines.push(`聯絡站長：${SITE_META.contactEmail}`);

  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `光的旅程-靈修紀錄備份-${keyDate()}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("已匯出全部靈修與討論紀錄 (.txt)。");
}

function exportBackupJson() {
  const payload = {
    app: "journey-in-light",
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data: state
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `光的旅程-完整備份-${keyDate()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("已匯出完整 JSON 備份檔，可用於跨裝置還原。");
}

function sanitizeImportedState(rawObj) {
  if (!rawObj || typeof rawObj !== "object" || Array.isArray(rawObj)) {
    return { ok: false, error: "檔案格式錯誤：內容不是有效的 JSON 物件。" };
  }
  const srcData = rawObj.app === "journey-in-light" && rawObj.data && typeof rawObj.data === "object"
    ? rawObj.data
    : rawObj;
  const looksValid = ["type", "stage", "read", "journal", "notes", "prefs", "answers"].some((k) => k in srcData);
  if (!looksValid) {
    return { ok: false, error: "找不到《光的旅程》備份欄位，請確認選取的是本站匯出的 .json 檔案。" };
  }
  const validLetters = new Set(["E", "I", "S", "N", "T", "F", "J", "P"]);
  const dateRe = /^\d{4}-\d{2}-\d{2}$/;
  const cleanRead = {};
  if (srcData.read && typeof srcData.read === "object" && !Array.isArray(srcData.read)) {
    for (const [k, v] of Object.entries(srcData.read)) {
      if (dateRe.test(k) && v) cleanRead[k] = true;
    }
  }
  const cleanJournal = {};
  if (srcData.journal && typeof srcData.journal === "object" && !Array.isArray(srcData.journal)) {
    for (const [k, v] of Object.entries(srcData.journal)) {
      if (dateRe.test(k) && typeof v === "string" && v.trim()) {
        cleanJournal[k] = v.slice(0, 3000);
      }
    }
  }
  const cleanNotes = [];
  if (Array.isArray(srcData.notes)) {
    for (const n of srcData.notes.slice(0, 1000)) {
      if (!n || typeof n !== "object" || typeof n.text !== "string" || !n.text.trim()) continue;
      cleanNotes.push({
        id: typeof n.id === "string" && n.id.trim() ? n.id.slice(0, 80) : noteId(),
        date: typeof n.date === "string" && dateRe.test(n.date) ? n.date : keyDate(),
        title: typeof n.title === "string" ? n.title.slice(0, 80) : "討論紀錄",
        ref: typeof n.ref === "string" ? n.ref.slice(0, 80) : "",
        text: n.text.slice(0, 3000)
      });
    }
  }
  const nextState = {
    ...clone(INITIAL_STATE),
    type: srcData.type && P[String(srcData.type).toUpperCase()] ? String(srcData.type).toUpperCase() : null,
    stage: STAGES.some((s) => s.id === srcData.stage) ? srcData.stage : "student",
    name: typeof srcData.name === "string" ? srcData.name.trim().slice(0, 30) : "",
    answers: Array.isArray(srcData.answers)
      ? srcData.answers.filter((a) => validLetters.has(a)).slice(0, QUESTIONS.length)
      : [],
    read: cleanRead,
    journal: cleanJournal,
    notes: cleanNotes,
    prefs: {
      fontSize: VALID_FONTS[srcData.prefs?.fontSize] ? srcData.prefs.fontSize : "normal",
      theme: VALID_THEMES[srcData.prefs?.theme] ? srcData.prefs.theme : "light",
      autoAdvance: srcData.prefs?.autoAdvance !== false
    }
  };
  return {
    ok: true,
    nextState,
    summary: {
      typeLabel: nextState.type ? `${nextState.type} · ${P[nextState.type][0]}` : "未設定",
      readDays: Object.keys(cleanRead).length,
      journalCount: Object.keys(cleanJournal).length,
      noteCount: cleanNotes.length
    }
  };
}

function importBackupJsonFile(file) {
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    showToast("備份檔超過 2 MB 上限，請確認檔案是否正確。");
    return;
  }
  const reader = new FileReader();
  reader.onerror = () => showToast("讀取檔案失敗，請再試一次。");
  reader.onload = () => {
    let parsed;
    try {
      parsed = JSON.parse(String(reader.result || ""));
    } catch {
      showToast("無法解析 JSON 檔案，請確認檔案未損毀。");
      return;
    }
    const res = sanitizeImportedState(parsed);
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    const { nextState, summary } = res;
    openConfirm(
      "確認匯入並還原備份資料？",
      `這將以備份檔內容覆蓋目前瀏覽器紀錄：類型「${summary.typeLabel}」、讀經完成 ${summary.readDays} 天、靈修筆記 ${summary.journalCount} 篇、討論紀錄 ${summary.noteCount} 則。建議必要時先匯出目前備份。`,
      "確定匯入還原",
      () => {
        state = nextState;
        dailyOffset = 0;
        themeOverride = null;
        editingNoteId = null;
        applyDisplayPreferences();
        saveState();
        render();
        showToast(`已成功匯入備份：${summary.readDays} 天打卡、${summary.journalCount} 篇筆記、${summary.noteCount} 則討論紀錄。`);
      }
    );
  };
  reader.readAsText(file, "utf-8");
}

/* ==========================================================================
   Accessible Legal / About / Contact & Confirm Dialogs
   ========================================================================== */
function renderLegalTab(tabKey) {
  const validTab = LEGAL_SECTIONS[tabKey] ? tabKey : "about";
  const sec = LEGAL_SECTIONS[validTab];
  dialogTitle.textContent = sec.title;

  document.querySelectorAll("[data-legal-tab]").forEach((t) => {
    const active = t.dataset.legalTab === validTab;
    t.classList.toggle("active", active);
    t.setAttribute("aria-selected", String(active));
  });

  if (validTab === "about") {
    dialogBody.innerHTML =
      sec.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("") +
      `<div class="btns" style="margin-top:16px">
        <a class="btn secondary small-btn" href="privacy.html">閱讀完整《隱私權政策》→</a>
        <button type="button" class="btn small-btn" data-legal-tab="contact">聯絡站長</button>
      </div>`;
  } else if (validTab === "contact") {
    dialogBody.innerHTML = `
      <p>${esc(sec.intro)}</p>
      <div class="dialog-contact-box">
        <div>
          <strong>站長／開發者：${esc(SITE_META.developer)}</strong><br>
          <span>電子郵件：${esc(SITE_META.contactEmail)}</span>
        </div>
        <div class="btns">
          <a class="mailto-link" href="${mailtoHref()}">✉ 開啟郵件軟體寄信給站長</a>
          <button type="button" class="btn secondary small-btn" data-copy-email="${esc(SITE_META.contactEmail)}">複製站長信箱</button>
        </div>
      </div>
      <div class="legal-block">
        <h3>歡迎來信交流的事項</h3>
        <ul style="margin:6px 0 0;padding-left:20px;color:var(--muted);font-size:.9rem">
          ${sec.topics.map((item) => `<li>${esc(item)}</li>`).join("")}
        </ul>
      </div>
      <div class="callout-warn" style="margin-bottom:0">${esc(sec.responseNote)}</div>`;
  } else {
    const ownerHtml = sec.owner ? `<div class="legal-owner-banner">${esc(sec.owner)}</div>` : "";
    const warnHtml = sec.importantBanner ? `<div class="callout-warn" style="margin-top:0">${esc(sec.importantBanner)}</div>` : "";
    const itemsHtml = sec.items
      .map((item) => `
        <div class="legal-block">
          <h3>${esc(item.heading)}</h3>
          <p>${esc(item.body)}</p>
        </div>`)
      .join("");
    dialogBody.innerHTML = ownerHtml + warnHtml + itemsHtml;
  }
}

function openLegalModal(tabKey = "about") {
  renderLegalTab(tabKey);
  if (typeof infoDialog.showModal === "function") {
    if (!infoDialog.open) infoDialog.showModal();
  } else {
    infoDialog.setAttribute("open", "");
  }
}

function closeLegalModal() {
  if (typeof infoDialog.close === "function" && infoDialog.open) infoDialog.close();
  else infoDialog.removeAttribute("open");
}

function openConfirm(title, message, okLabel, onConfirm) {
  confirmTitle.textContent = title;
  confirmDesc.textContent = message;
  confirmOkBtn.textContent = okLabel;
  pendingConfirmAction = onConfirm;
  if (typeof confirmDialog.showModal === "function") {
    if (!confirmDialog.open) confirmDialog.showModal();
  } else {
    confirmDialog.setAttribute("open", "");
  }
}

function closeConfirm() {
  pendingConfirmAction = null;
  if (typeof confirmDialog.close === "function" && confirmDialog.open) confirmDialog.close();
  else confirmDialog.removeAttribute("open");
}

let activeBibleRef = "";

function openBibleNotice({ url, ref, title }) {
  activeBibleRef = ref || "這段經文";
  bibleDialogRef.textContent = title ? `${activeBibleRef} · ${title}` : activeBibleRef;
  bibleDialogRefInline.textContent = activeBibleRef;
  bibleProceedLink.href = url;
  bibleSkipSession.checked = false;
  if (typeof bibleNoticeDialog.showModal === "function") {
    if (!bibleNoticeDialog.open) bibleNoticeDialog.showModal();
  } else {
    bibleNoticeDialog.setAttribute("open", "");
  }
}

function closeBibleNotice() {
  if (typeof bibleNoticeDialog.close === "function" && bibleNoticeDialog.open) bibleNoticeDialog.close();
  else bibleNoticeDialog.removeAttribute("open");
}

function persistBibleSkipIfChecked() {
  if (!bibleSkipSession.checked) return;
  try {
    sessionStorage.setItem(BIBLE_SKIP_KEY, "1");
  } catch {
    /* ignore */
  }
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */
function captureNameInput() {
  const el = document.getElementById("name");
  if (el) {
    state.name = el.value.trim().slice(0, 30);
    saveState();
  }
}

function closeMobileNav() {
  navEl.classList.remove("open");
  navBackdrop.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}

menuBtn.addEventListener("click", () => {
  const open = navEl.classList.toggle("open");
  navBackdrop.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
});

navBackdrop.addEventListener("click", closeMobileNav);

if (displayToggleBtn && displayPanel) {
  displayToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeMobileNav();
    setDisplayPanelOpen(displayPanel.hidden);
  });
  displayPanelClose?.addEventListener("click", () => {
    setDisplayPanelOpen(false);
    displayToggleBtn.focus();
  });
  displayPanel.addEventListener("click", (e) => {
    const tBtn = e.target.closest("[data-set-theme]");
    if (tBtn && VALID_THEMES[tBtn.dataset.setTheme]) {
      state.prefs.theme = tBtn.dataset.setTheme;
      applyDisplayPreferences();
      saveState();
      const label = state.prefs.theme === "system"
        ? `跟隨系統（目前為${resolveTheme("system") === "dark" ? "暗黑" : "明亮"}）`
        : VALID_THEMES[state.prefs.theme];
      showToast(`已切換為${label}。`);
      return;
    }
    const fBtn = e.target.closest("[data-set-font]");
    if (fBtn && VALID_FONTS[fBtn.dataset.setFont]) {
      state.prefs.fontSize = fBtn.dataset.setFont;
      applyDisplayPreferences();
      saveState();
      showToast(`已將文字大小調整為「${VALID_FONTS[state.prefs.fontSize]}」。`);
    }
  });
  displayResetBtn?.addEventListener("click", () => {
    state.prefs.theme = "light";
    state.prefs.fontSize = "normal";
    applyDisplayPreferences();
    saveState();
    showToast("已恢復預設顯示設定（明亮模式 · 標準 100%）。");
  });
  document.addEventListener("click", (e) => {
    if (!displayPanel.hidden && displayControl && !displayControl.contains(e.target)) {
      setDisplayPanelOpen(false);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !displayPanel.hidden) {
      setDisplayPanelOpen(false);
      displayToggleBtn.focus();
    }
  });
}

mediaDark?.addEventListener?.("change", () => {
  if (state.prefs.theme === "system") applyDisplayPreferences();
});

window.addEventListener("storage", (e) => {
  if (e.key === STORE_KEY || e.key === null) {
    state = loadState();
    applyDisplayPreferences();
  }
});

document.getElementById("closeDialogX").addEventListener("click", closeLegalModal);
document.getElementById("closeDialogBtn").addEventListener("click", closeLegalModal);
infoDialog.addEventListener("click", (e) => {
  if (e.target === infoDialog) closeLegalModal();
  const tabBtn = e.target.closest("[data-legal-tab]");
  if (tabBtn) renderLegalTab(tabBtn.dataset.legalTab);
});

document.getElementById("confirmCloseX").addEventListener("click", closeConfirm);
document.getElementById("confirmCancelBtn").addEventListener("click", closeConfirm);
confirmOkBtn.addEventListener("click", () => {
  const fn = pendingConfirmAction;
  closeConfirm();
  if (typeof fn === "function") fn();
});
confirmDialog.addEventListener("click", (e) => {
  if (e.target === confirmDialog) closeConfirm();
});

bibleDialogCloseX.addEventListener("click", closeBibleNotice);
bibleStayBtn.addEventListener("click", () => {
  const refLabel = activeBibleRef;
  persistBibleSkipIfChecked();
  closeBibleNotice();
  showToast(`願你在翻閱「${refLabel}」手邊聖經時，領受安靜與亮光。`);
});
bibleProceedLink.addEventListener("click", () => {
  persistBibleSkipIfChecked();
  closeBibleNotice();
});
bibleNoticeDialog.addEventListener("click", (e) => {
  if (e.target === bibleNoticeDialog) closeBibleNotice();
});

if (shareDialog) {
  shareDialogCloseX?.addEventListener("click", closeShareModal);
  shareDialogCloseBtn?.addEventListener("click", closeShareModal);
  shareDialog.addEventListener("close", revokeSharePreviewUrl);
  shareDialog.addEventListener("click", (e) => {
    if (e.target === shareDialog) {
      closeShareModal();
      return;
    }
    const fmtBtn = e.target.closest("[data-share-format]");
    if (fmtBtn) {
      updateShareFormatUI(fmtBtn.dataset.shareFormat);
    }
  });

  shareIgPrimaryBtn?.addEventListener("click", () => {
    if (!currentSharePayload) return;
    if (!currentShareBlob) {
      showToast("圖卡仍在產生中，請稍候再試。");
      return;
    }
    const filename = currentShareFilename();
    if (currentShareFile && canSharePngFile(currentShareFile)) {
      const sharePromise = navigator.share({
        files: [currentShareFile],
        title: currentSharePayload.title,
        text: currentSharePayload.socialCaption
      });
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(currentSharePayload.socialCaption).catch(() => {});
      }
      sharePromise
        .then(() => {
          flashButtonFeedback(shareIgPrimaryBtn, "✓ 已開啟分享");
          showToast("已傳送圖卡並複製推薦文案，可直接貼到 IG。");
        })
        .catch((err) => {
          if (err && err.name === "AbortError") return;
          downloadBlob(currentShareBlob, filename);
          copyText(currentSharePayload.socialCaption, "已下載 IG 高畫質圖卡並複製推薦文案，可直接開啟 Instagram 發布！", shareIgPrimaryBtn);
        });
      return;
    }
    downloadBlob(currentShareBlob, filename);
    copyText(currentSharePayload.socialCaption, "已下載 IG 高畫質圖卡並複製推薦文案，可直接開啟 Instagram 發布！", shareIgPrimaryBtn);
  });

  shareIgDownloadBtn?.addEventListener("click", () => {
    if (!currentShareBlob) {
      showToast("圖卡仍在產生中，請稍候再試。");
      return;
    }
    downloadBlob(currentShareBlob, currentShareFilename());
    flashButtonFeedback(shareIgDownloadBtn, "✓ 已下載圖卡");
    showToast("已下載高畫質圖卡 (.png)。");
  });

  shareDownloadPngBtn?.addEventListener("click", () => {
    if (!currentShareBlob) {
      showToast("圖卡仍在產生中，請稍候再試。");
      return;
    }
    downloadBlob(currentShareBlob, currentShareFilename());
    flashButtonFeedback(shareDownloadPngBtn, "✓ 已下載圖卡");
    showToast("已下載高畫質圖卡 (.png)，可於 Facebook 新增圖片貼文。");
  });

  shareFbLink?.addEventListener("click", () => {
    if (!currentSharePayload) return;
    copyText(currentSharePayload.socialCaption, "已開啟 Facebook 分享視窗，並已複製推薦貼文文案，可直接貼上使用。");
  });

  shareCopyLinkBtn?.addEventListener("click", () => {
    if (!currentSharePayload) return;
    const targetUrl = currentSharePayload.copyUrl || currentSharePayload.canonicalUrl;
    copyText(targetUrl, "已複製分享網址，可貼到 IG 限時動態「連結貼紙」或個人簡介。", shareCopyLinkBtn);
  });

  shareCopyCaptionBtn?.addEventListener("click", () => {
    if (!currentSharePayload) return;
    copyText(currentSharePayload.socialCaption, "已複製 IG / FB 推薦社群文案到剪貼簿。", shareCopyCaptionBtn);
  });

  shareCopyFullTextBtn?.addEventListener("click", () => {
    if (!currentSharePayload) return;
    copyText(currentSharePayload.fullText, "已複製完整導讀文字到剪貼簿，可直接貼到 LINE 或群組。", shareCopyFullTextBtn);
  });

  shareNativeBtn?.addEventListener("click", () => {
    if (!currentSharePayload) return;
    shareText(currentSharePayload.socialCaption, currentSharePayload.title, shareNativeBtn, currentSharePayload.canonicalUrl);
  });
}

function removePrefixedKeys(storage, prefix) {
  try {
    const keys = [];
    for (let i = 0; i < storage.length; i++) {
      const k = storage.key(i);
      if (k && k.startsWith(prefix)) keys.push(k);
    }
    keys.forEach((k) => storage.removeItem(k));
  } catch {
    /* ignore */
  }
}

function clearAllLocalData() {
  removePrefixedKeys(localStorage, "lightJourney.");
  removePrefixedKeys(sessionStorage, "lightJourney.");
  clearDraft();
  state = clone(INITIAL_STATE);
  dailyOffset = 0;
  themeOverride = null;
  activeUnit = null;
  themeSearch = "";
  discussionSource = "daily";
  editingNoteId = null;
  applyDisplayPreferences();
  navigate("home");
  showToast("已完整清除此瀏覽器中的所有本機紀錄與偏好設定。");
}

function promptClearAllLocalData() {
  openConfirm(
    "清除所有本機資料與偏好設定？",
    "這將完整移除此瀏覽器中保存的性格探索結果、作答草稿、讀經打卡、靈修與討論筆記、字體大小與明暗模式偏好、自動跳題開關，以及外部聖經提醒的本次瀏覽設定，且無法復原。建議先至每日靈修頁匯出備份。",
    "確定全部清除",
    clearAllLocalData
  );
}

document.getElementById("clearLocalDataBtn").addEventListener("click", promptClearAllLocalData);

document.addEventListener("click", (e) => {
  const bibleLink = e.target.closest('a[data-external-bible="true"]');
  if (bibleLink) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    let skip = false;
    try {
      skip = sessionStorage.getItem(BIBLE_SKIP_KEY) === "1";
    } catch {
      /* ignore */
    }
    if (!skip) {
      e.preventDefault();
      openBibleNotice({
        url: bibleLink.href,
        ref: bibleLink.dataset.ref || "",
        title: bibleLink.dataset.title || ""
      });
    }
    return;
  }
  const legalTrigger = e.target.closest("[data-open-legal]");
  if (legalTrigger) {
    closeMobileNav();
    openLegalModal(legalTrigger.dataset.openLegal);
    return;
  }
  const copyEmailBtn = e.target.closest("[data-copy-email]");
  if (copyEmailBtn) {
    const email = copyEmailBtn.dataset.copyEmail || SITE_META.contactEmail;
    copyText(email, `已複製站長信箱：${email}`, copyEmailBtn);
  }
});

// Live character counters & auto-advance toggle
APP.addEventListener("input", (e) => {
  if (e.target.id === "journal") {
    const c = document.getElementById("journalCount");
    if (c) c.textContent = `${e.target.value.length} / 3000`;
  } else if (e.target.id === "discussionNote") {
    const c = document.getElementById("discussionCount");
    if (c) c.textContent = `${e.target.value.length} / 3000`;
  } else if (e.target.id === "themeSearchInput") {
    themeSearch = e.target.value;
    const active = activeDevotional();
    const selUnit = activeUnit || active.d.unit || 1;
    const list = getFilteredThemes(selUnit, themeSearch);
    const grid = document.getElementById("themeIndexGrid");
    const cnt = document.getElementById("themeCount");
    const desc = document.getElementById("unitDesc");
    if (grid) grid.innerHTML = renderThemeGridInner(active.index, selUnit, themeSearch);
    if (cnt) {
      const u = getUnit(selUnit);
      cnt.textContent = themeSearch.trim()
        ? `搜尋到 ${list.length} 則`
        : `單元 ${u.id} 共 ${list.length} 則（第 ${u.start + 1}–${u.end + 1} 則）`;
    }
    if (desc) {
      const u = getUnit(selUnit);
      desc.textContent = themeSearch.trim()
        ? "目前顯示跨單元搜尋結果，清空關鍵字即可回到所選單元。"
        : `${u.name}：${u.desc}`;
    }
  }
});

APP.addEventListener("change", (e) => {
  if (e.target.id === "autoAdvanceToggle") {
    state.prefs.autoAdvance = e.target.checked;
    saveState();
  } else if (e.target.id === "importJsonInput") {
    const file = e.target.files?.[0];
    e.target.value = "";
    importBackupJsonFile(file);
  }
});

// Keyboard shortcuts during quiz
document.addEventListener("keydown", (e) => {
  if (infoDialog.open || confirmDialog.open || bibleNoticeDialog.open || shareDialog?.open) return;
  const tag = (e.target?.tagName || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return;
  const route = parseRoute();
  if (route.page !== "explore" || quiz.mode !== "test") return;

  const q = QUESTIONS[quiz.idx];
  if (e.key === "a" || e.key === "A" || e.key === "1") {
    e.preventDefault();
    handleQuizAnswer(q[4]);
  } else if (e.key === "b" || e.key === "B" || e.key === "2") {
    e.preventDefault();
    handleQuizAnswer(q[5]);
  } else if (e.key === "ArrowLeft") {
    e.preventDefault();
    if (quiz.idx > 0) navigate(`explore/quiz/${quiz.idx}`);
    else navigate("explore");
  } else if ((e.key === "ArrowRight" || e.key === "Enter") && quiz.answers[quiz.idx]) {
    if (tag === "button" || tag === "a") return;
    e.preventDefault();
    advanceQuizQuestion();
  }
});

function advanceQuizQuestion() {
  if (!quiz.answers[quiz.idx]) return;
  if (quiz.idx === QUESTIONS.length - 1) {
    quiz.chosen = computeType(quiz.answers);
    quiz.mode = "stage";
    saveDraft();
    navigate("explore/stage");
  } else {
    quiz.idx++;
    saveDraft();
    navigate(`explore/quiz/${quiz.idx + 1}`);
  }
}

function handleQuizAnswer(choice) {
  clearTimeout(autoAdvanceTimer);
  quiz.answers[quiz.idx] = choice;
  saveDraft();
  render();
  if (state.prefs.autoAdvance) {
    autoAdvanceTimer = setTimeout(() => {
      const currentRoute = parseRoute();
      if (currentRoute.page === "explore" && quiz.mode === "test") {
        advanceQuizQuestion();
      }
    }, 260);
  }
}

APP.addEventListener("click", (e) => {
  const b = e.target.closest("[data-action]");
  if (!b || b.disabled) return;
  const action = b.dataset.action;

  switch (action) {
    case "homeStage":
      state.stage = b.dataset.stage;
      saveState();
      navigate(getProfile() ? "result" : "explore");
      break;

    case "startQuiz":
      captureNameInput();
      quiz = { mode: "test", idx: 0, answers: [], chosen: null };
      saveDraft();
      navigate("explore/quiz/1");
      break;

    case "directType":
      captureNameInput();
      quiz = { mode: "direct", idx: 0, answers: [], chosen: state.type };
      saveDraft();
      navigate("explore/direct");
      break;

    case "answer":
      handleQuizAnswer(b.dataset.choice);
      break;

    case "prevQuestion":
      clearTimeout(autoAdvanceTimer);
      if (quiz.idx > 0) {
        quiz.idx--;
        saveDraft();
        navigate(`explore/quiz/${quiz.idx + 1}`);
      } else {
        quiz.mode = "intro";
        saveDraft();
        navigate("explore");
      }
      break;

    case "nextQuestion":
      advanceQuizQuestion();
      break;

    case "backIntro":
      clearDraft();
      navigate("explore");
      break;

    case "pickType":
      if (P[b.dataset.type]) {
        quiz.chosen = b.dataset.type;
        saveDraft();
        render();
      }
      break;

    case "directNext":
      if (quiz.chosen && P[quiz.chosen]) {
        quiz.mode = "stage";
        saveDraft();
        navigate("explore/stage");
      }
      break;

    case "quizStage":
      state.stage = b.dataset.stage;
      saveState();
      render();
      break;

    case "finishQuiz":
      if (quiz.chosen && P[quiz.chosen]) {
        state.type = quiz.chosen;
        state.answers = quiz.answers.length === QUESTIONS.length ? quiz.answers.slice() : [];
        saveState();
        clearDraft();
        navigate("result");
      }
      break;

    case "resetQuiz":
      clearDraft();
      navigate("explore");
      break;

    case "resultStage": {
      const route = parseRoute();
      if (route.query.get("type") && P[route.query.get("type").toUpperCase()]) {
        const params = new URLSearchParams(route.query);
        params.set("stage", b.dataset.stage);
        navigate(`result?${params.toString()}`, { replace: true, resetScroll: false });
      } else {
        state.stage = b.dataset.stage;
        saveState();
        render();
      }
      break;
    }

    case "applyShared": {
      const t = b.dataset.type;
      const st = b.dataset.stage;
      if (P[t]) {
        state.type = t;
        if (STAGES.some((x) => x.id === st)) state.stage = st;
        if (b.dataset.name) state.name = b.dataset.name.slice(0, 30);
        state.answers = [];
        saveState();
        navigate("result", { replace: true });
        showToast(`已將 ${t} 套用為你的本機導讀。`);
      }
      break;
    }

    case "previewType":
      if (P[b.dataset.type]) {
        const params = new URLSearchParams({ type: b.dataset.type, stage: state.stage });
        navigate(`result?${params.toString()}`);
      }
      break;

    case "exportCard": {
      const ctx = resolveResultContext(parseRoute().query);
      exportResultCardPng(ctx);
      break;
    }

    case "clearAllData":
      promptClearAllLocalData();
      break;

    case "copyResultLink": {
      const ctx = resolveResultContext(parseRoute().query);
      const url = buildShareLink(ctx.type, ctx.stageId, ctx.name);
      copyText(url, `已複製 ${ctx.type} 專屬分享連結（貼至社群可顯示此類型專屬預覽，且不會覆蓋對方紀錄）。`, b);
      break;
    }

    case "copyTypeGuide": {
      const ctx = resolveResultContext(parseRoute().query);
      const text = typeGuideText(ctx);
      if (text) copyText(text, "已複製 5 點個性優勢與 5 點生活態度提醒到剪貼簿。", b);
      break;
    }

    case "shareToday":
      openShareModal(buildSharePayload("today", { d: dayVerse(0).d }));
      break;

    case "shareResult": {
      const ctx = resolveResultContext(parseRoute().query);
      openShareModal(buildSharePayload("result", { ctx }));
      break;
    }

    case "shareStage": {
      const ctx = resolveResultContext(parseRoute().query);
      openShareModal(buildSharePayload("stage", { ctx }));
      break;
    }

    case "printPage":
      window.print();
      break;

    case "discussResult":
      discussionSource = "result";
      navigate("discuss");
      break;

    case "dayPrev":
      themeOverride = null;
      dailyOffset--;
      render();
      break;

    case "dayNext":
      themeOverride = null;
      if (dailyOffset < 0) dailyOffset++;
      render();
      break;

    case "dayToday":
      themeOverride = null;
      activeUnit = null;
      themeSearch = "";
      dailyOffset = 0;
      navigate("daily", { replace: true });
      break;

    case "jumpOffset":
      themeOverride = null;
      dailyOffset = Number(b.dataset.offset) || 0;
      render();
      break;

    case "pickUnit":
      activeUnit = Number(b.dataset.unit) || 1;
      themeSearch = "";
      render();
      {
        const drawer = document.getElementById("themeDrawer");
        if (drawer) drawer.open = true;
      }
      break;

    case "pickTheme":
      themeOverride = Number(b.dataset.index);
      activeUnit = D[themeOverride]?.unit || activeUnit;
      render();
      window.scrollTo({ top: 0 });
      break;

    case "toggleRead": {
      const k = activeDevotional().key;
      const j = document.getElementById("journal");
      if (j && j.value.trim()) state.journal[k] = j.value.trim();
      if (state.read[k]) delete state.read[k];
      else state.read[k] = true;
      saveState();
      render();
      showToast(state.read[k] ? "已標記讀經完成。" : "已取消完成標記。");
      break;
    }

    case "saveJournal": {
      const j = document.getElementById("journal");
      const k = activeDevotional().key;
      if (j.value.trim()) state.journal[k] = j.value.trim();
      else delete state.journal[k];
      if (saveState()) showToast("已儲存靈修筆記。");
      render();
      break;
    }

    case "shareJournal": {
      const j = document.getElementById("journal").value.trim();
      if (!j) {
        showToast("請先寫下你的靈修筆記。");
        return;
      }
      openShareModal(buildSharePayload("journal", { d: activeDevotional().d, journal: j }));
      break;
    }

    case "exportBackup":
      exportBackupTxt();
      break;

    case "exportBackupJson":
      exportBackupJson();
      break;

    case "triggerImportJson":
      document.getElementById("importJsonInput")?.click();
      break;

    case "shareDaily":
      openShareModal(buildSharePayload("daily", { d: activeDevotional().d }));
      break;

    case "discussDaily":
      discussionSource = "daily";
      navigate("discuss");
      break;

    case "selectTopic":
      if (b.dataset.source === "result" && !getProfile()) {
        showToast("請先完成性格探索或選擇已知類型。");
        navigate("explore");
        return;
      }
      discussionSource = b.dataset.source;
      render();
      break;

    case "discussStage":
      if (STAGES.some((s) => s.id === b.dataset.stage)) {
        state.stage = b.dataset.stage;
        saveState();
        render();
      }
      break;

    case "shareTopic":
      openShareModal(buildSharePayload("topic", { topic: getTopic() }));
      break;

    case "copyTopic":
      copyText(topicText(), "已複製討論題文字到剪貼簿。", b);
      break;

    case "saveDiscussion": {
      const el = document.getElementById("discussionNote");
      const msg = el.value.trim();
      if (!msg) {
        showToast("請先寫下你的想法。");
        return;
      }
      const t = getTopic();
      state.notes.unshift({
        id: noteId(),
        date: keyDate(),
        title: t.title,
        ref: t.ref,
        text: msg
      });
      if (saveState()) showToast("已儲存討論筆記。");
      render();
      break;
    }

    case "editNote":
      editingNoteId = b.dataset.id;
      render();
      document.getElementById("editNoteField")?.focus();
      break;

    case "cancelEditNote":
      editingNoteId = null;
      render();
      break;

    case "saveEditNote": {
      const field = document.getElementById("editNoteField");
      const msg = (field?.value || "").trim();
      if (!msg) {
        showToast("筆記內容不可為空白。");
        return;
      }
      const note = state.notes.find((n) => n.id === b.dataset.id);
      if (note) {
        note.text = msg;
        saveState();
        showToast("已更新討論筆記。");
      }
      editingNoteId = null;
      render();
      break;
    }

    case "shareNote": {
      const n = state.notes.find((x) => x.id === b.dataset.id);
      if (n) {
        openShareModal(buildSharePayload("note", { note: n }));
      }
      break;
    }

    case "deleteNote": {
      const id = b.dataset.id;
      openConfirm("刪除這則討論筆記？", "刪除後將無法從本機紀錄中復原。", "確定刪除", () => {
        state.notes = state.notes.filter((n) => n.id !== id);
        if (editingNoteId === id) editingNoteId = null;
        saveState();
        render();
        showToast("已刪除討論筆記。");
      });
      break;
    }
  }
});

window.addEventListener("hashchange", () => {
  closeMobileNav();
  clearTimeout(autoAdvanceTimer);
  render();
  window.scrollTo({ top: 0 });
  APP.focus({ preventScroll: true });
});

applyDisplayPreferences();
render();
