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
const langToggleBtn = document.getElementById("langToggleBtn");

const VALID_LANGS = { zh: "繁體中文", en: "English" };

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
  prefs: { fontSize: "normal", theme: "light", lang: "zh", autoAdvance: true }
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
   Internationalization (Traditional Chinese / English)
   ========================================================================== */
function getLangFromUrl() {
  try {
    const sq = new URLSearchParams(location.search).get("lang");
    if (sq === "en" || sq === "zh") return sq;
    const rawHash = location.hash || "";
    const qIdx = rawHash.indexOf("?");
    if (qIdx >= 0) {
      const hq = new URLSearchParams(rawHash.slice(qIdx + 1)).get("lang");
      if (hq === "en" || hq === "zh") return hq;
    }
  } catch {
    /* ignore */
  }
  return null;
}

function isEn() {
  return state?.prefs?.lang === "en";
}

function t(zh, en) {
  return isEn() ? en : zh;
}

function curSiteMeta() {
  return isEn() && typeof SITE_META_EN !== "undefined" ? SITE_META_EN : SITE_META;
}

function curDimensions() {
  return isEn() && typeof DIMENSIONS_EN !== "undefined" ? DIMENSIONS_EN : DIMENSIONS;
}

function curStages() {
  return isEn() && typeof STAGES_EN !== "undefined" ? STAGES_EN : STAGES;
}

function curProfiles() {
  return isEn() && typeof P_EN !== "undefined" ? P_EN : P;
}

function curTypeGuides() {
  return isEn() && typeof TYPE_GUIDES_EN !== "undefined" ? TYPE_GUIDES_EN : (typeof TYPE_GUIDES !== "undefined" ? TYPE_GUIDES : null);
}

function curQuestions() {
  return isEn() && typeof QUESTIONS_EN !== "undefined" ? QUESTIONS_EN : QUESTIONS;
}

function curLegalSections() {
  return isEn() && typeof LEGAL_SECTIONS_EN !== "undefined" ? LEGAL_SECTIONS_EN : LEGAL_SECTIONS;
}

function curDevotionals() {
  return isEn() && typeof D_EN !== "undefined" ? D_EN : D;
}

function curUnits() {
  return isEn() && typeof DEVOTIONAL_UNITS_EN !== "undefined" ? DEVOTIONAL_UNITS_EN : DEVOTIONAL_UNITS;
}

function privacyHref() {
  return isEn() ? "privacy.html?lang=en" : "privacy.html";
}

function applyLanguageChrome() {
  const en = isEn();
  document.documentElement.dataset.lang = en ? "en" : "zh";
  document.documentElement.lang = en ? "en" : "zh-Hant-TW";

  const setText = (id, zh, enText) => {
    const el = document.getElementById(id);
    if (el) el.textContent = en ? enText : zh;
  };
  const setAttr = (id, attr, zh, enText) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute(attr, en ? enText : zh);
  };

  setText("skipLink", "跳至主要內容", "Skip to main content");
  setAttr("brandHomeLink", "aria-label", "光的旅程首頁", "Journey in Light Home");
  setAttr("footerBrandLink", "aria-label", "光的旅程首頁", "Journey in Light Home");
  setAttr("nav", "aria-label", "主要導覽", "Main navigation");

  const navLabels = en
    ? { home: "Home", explore: "Personality", daily: "Devotionals", discuss: "Discuss" }
    : { home: "首頁", explore: "性格探索", daily: "每日靈修", discuss: "一起討論" };
  document.querySelectorAll("nav [data-page]").forEach((a) => {
    if (a.dataset.page !== "result" && navLabels[a.dataset.page]) a.textContent = navLabels[a.dataset.page];
  });

  if (langToggleBtn) {
    const shortSpan = langToggleBtn.querySelector(".lang-btn-short");
    if (shortSpan) shortSpan.textContent = en ? "中文" : "EN";
    langToggleBtn.setAttribute("aria-label", en ? "切換為繁體中文 / Switch to Traditional Chinese" : "Switch to English / 切換為英文");
    langToggleBtn.setAttribute("title", en ? "切換為繁體中文" : "Switch to English");
  }

  setText("displayToggleText", "顯示", "Display");
  setAttr("displayToggleBtn", "aria-label", "調整顯示：文字大小與明亮暗黑模式", "Display settings: text size and light/dark mode");
  setAttr("displayToggleBtn", "title", "調整顯示", "Display settings");
  setText("displayPanelTitle", "調整顯示", "Display Settings");
  setAttr("displayPanelClose", "aria-label", "關閉顯示設定面板", "Close display settings");
  setText("displayThemeGroupTitle", "外觀模式", "Appearance");
  setAttr("displayThemeGroup", "aria-label", "外觀模式", "Appearance mode");
  setText("displayFontGroupTitle", "文字大小", "Text Size");
  setAttr("displayFontGroup", "aria-label", "文字大小", "Text size");
  setText("displayNoteText", "套用至全站所有頁面，僅保存於本機瀏覽器。", "Applies across the entire site. Saved locally in your browser.");
  setText("displayResetBtn", "恢復預設", "Reset");

  const themeBtns = en ? { light: "☀ Light", dark: "☾ Dark", system: "◐ System" } : { light: "☀ 明亮", dark: "☾ 暗黑", system: "◐ 系統" };
  document.querySelectorAll("[data-set-theme]").forEach((el) => {
    if (themeBtns[el.dataset.setTheme]) el.textContent = themeBtns[el.dataset.setTheme];
  });
  const fontBtns = en
    ? { small: "Sm<small>94%</small>", normal: "Std<small>100%</small>", large: "Lg<small>112%</small>", xlarge: "XL<small>125%</small>" }
    : { small: "小<small>94%</small>", normal: "標準<small>100%</small>", large: "偏大<small>112%</small>", xlarge: "特大<small>125%</small>" };
  document.querySelectorAll("[data-set-font]").forEach((el) => {
    if (fontBtns[el.dataset.setFont]) el.innerHTML = fontBtns[el.dataset.setFont];
  });

  setText("legalToolText", "聲明", "Info");
  setAttr("legalToolBtn", "aria-label", "開啟關於、版權宣告、警語與聯絡站長", "Open about, copyright, disclaimer, and contact");
  if (menuBtn) menuBtn.setAttribute("aria-label", en ? "Open navigation menu" : "開啟導覽選單");

  // Footer
  setText("footerMission", "願你的每一天，都在真理與恩典中認識自己、穩步成長。", "May each day invite you to know yourself and grow steadily in truth and grace.");
  const fp = document.getElementById("footerPrivacy");
  if (fp) {
    fp.innerHTML = en
      ? `Privacy: Quiz answers and notes stay in your local browser storage and are never sent to our servers. Hosting (GitHub Pages) and fonts (Google Fonts) follow their respective policies. Read the <a class="inline-text-link" href="privacy.html?lang=en">Privacy Policy</a>.`
      : `隱私說明：測驗與筆記僅存於本機瀏覽器，不送出至本站伺服器；網頁託管（GitHub Pages）與字型載入（Google Fonts）另依第三方隱私政策，詳見 <a class="inline-text-link" href="privacy.html">隱私權政策</a>。`;
  }
  setAttr("footerPageLinks", "aria-label", "網站頁面連結", "Site pages");
  setAttr("footerLegalLinks", "aria-label", "網站聲明與資料管理", "Legal & data management");
  const fpLabels = en
    ? { home: "Home", explore: "Personality", daily: "Devotionals", discuss: "Discuss", result: "My Guide" }
    : { home: "首頁", explore: "性格探索", daily: "每日靈修", discuss: "一起討論", result: "我的導讀" };
  document.querySelectorAll("[data-footer-page]").forEach((a) => {
    if (fpLabels[a.dataset.footerPage]) a.textContent = fpLabels[a.dataset.footerPage];
  });
  const legalBtns = document.querySelectorAll("#footerLegalLinks [data-open-legal]");
  const legalFooterLabels = en
    ? { about: "About", copyright: "Copyright", disclaimer: "Disclaimer" }
    : { about: "關於本站", copyright: "版權宣告", disclaimer: "警語與免責聲明" };
  legalBtns.forEach((b) => {
    if (legalFooterLabels[b.dataset.openLegal]) b.textContent = legalFooterLabels[b.dataset.openLegal];
  });
  const pLink = document.getElementById("footerPrivacyLink");
  if (pLink) {
    pLink.textContent = en ? "Privacy Policy" : "隱私權政策";
    pLink.href = privacyHref();
  }
  setText("clearLocalDataBtn", "清除所有本機資料", "Clear All Local Data");
  setText("footerContactHeading", "聯絡站長｜開發者 Tom Chen", "Contact | Developer Tom Chen");
  setText("footerContactDesc", "經文勘誤、使用建議、小組非商業使用或版權授權洽詢，歡迎來信。", "Questions, Scripture corrections, feedback, small-group use, or licensing inquiries are welcome.");
  const fMail = document.getElementById("footerMailtoLink");
  if (fMail) {
    fMail.href = mailtoHref();
    fMail.textContent = en ? "✉ Email: tom77777tw@gmail.com" : "✉ 聯絡站長：tom77777tw@gmail.com";
  }
  setText("footerCopyEmailBtn", "複製信箱", "Copy Email");
  setText("footerContactInfoBtn", "聯絡說明", "Contact Info");
  setText("footerCopyright", SITE_META.copyrightLine, curSiteMeta().copyrightLine);
  const fWarn = document.getElementById("footerWarning");
  if (fWarn) {
    fWarn.innerHTML = en
      ? `<strong>[Disclaimer]</strong> This personality exploration is an informal MBTI-concept reflection tool—not a standardized psychological assessment, clinical evaluation, medical diagnosis, or substitute for pastoral care. Scripture excerpts use public-domain World English Bible (WEB) style (and CUV in Chinese); all reflections and prompts are original. If you or someone close to you is experiencing severe emotional distress or a safety crisis, please seek professional help immediately (Taiwan: <strong>1925</strong>, <strong>1995</strong>, <strong>1980</strong>, <strong>113</strong>, <strong>110 / 119</strong>; US/Canada: <strong>988</strong>; or local emergency services).`
      : `<strong>【警語】</strong>本站性格探索為非正式 MBTI 概念自我反思工具，並非標準化心理測驗、臨床心理評估、醫療診斷或教會牧養之替代；經文摘錄參考中文和合本（CUV），導讀與討論題均為本站自編，請勿用於貼標籤或重大決策唯一依據。若您或親友正面臨嚴重情緒困擾、身心危機或安全威脅，請優先聯繫專業協助（台灣地區：<strong>1925</strong> 安心專線、<strong>1995</strong> 生命線、<strong>1980</strong> 張老師、<strong>113</strong> 保護專線、<strong>110 / 119</strong>）。`;
  }

  // Legal modal static chrome
  setAttr("closeDialogX", "aria-label", "關閉視窗", "Close dialog");
  setAttr("legalDialogTabs", "aria-label", "網站資訊與聲明分頁", "Information and legal tabs");
  const curLegal = curLegalSections();
  document.querySelectorAll("#legalDialogTabs [data-legal-tab]").forEach((tab) => {
    const key = tab.dataset.legalTab;
    if (curLegal[key]) tab.textContent = curLegal[key].tabLabel;
  });
  setText("legalDialogFoot", "© 2026 光的旅程 JOURNEY IN LIGHT · 版權所有 Tom Chen", "© 2026 Journey in Light · All Rights Reserved · Tom Chen");
  setText("closeDialogBtn", "了解了", "Got It");

  // Confirm modal static chrome
  setAttr("confirmCloseX", "aria-label", "取消並關閉視窗", "Cancel and close");
  setText("confirmCancelBtn", "取消", "Cancel");

  // External Bible modal static chrome
  setText("bibleDialogTitle", "即將前往外部聖經網站", "Opening External Bible Website");
  setAttr("bibleDialogCloseX", "aria-label", "關閉並留在目前頁面", "Close and stay here");
  setText("bibleRefBannerLabel", "查閱經文", "Passage");
  const bDesc = document.getElementById("bibleDialogDesc");
  if (bDesc) {
    bDesc.innerHTML = en
      ? `You are leaving Journey in Light to open <strong>Bible Gateway</strong> (World English Bible, WEB) in a new tab. This external link is provided purely for reading convenience; we are not affiliated with Bible Gateway, and its content and privacy policy are independently managed.`
      : `您即將離開《光的旅程》，於新分頁前往第三方網站 <strong>Bible Gateway</strong>（中文和合本 CUV）。此外部連結僅為方便您即時線上查閱完整章節，本站與該外部網站無隸屬關係，其版面內容與隱私權政策皆由該網站獨立管理。`;
  }
  setText("bibleTipHeading", "📖 邀請您翻閱手邊的聖經，更能深入研讀", "📖 Consider Opening Your Own Bible for Deeper Study");
  const bTip = document.getElementById("bibleTipBody");
  if (bTip) {
    const savedRef = bibleDialogRefInline?.textContent || "";
    bTip.innerHTML = en
      ? `If you have a print Bible or preferred study tool nearby, we warmly encourage opening <strong id="bibleDialogRefInline">${esc(savedRef)}</strong> in context—highlighting, journaling, and quiet prayer often deepen what you receive.`
      : `若您手邊有實體聖經或習慣使用的讀經工具，非常鼓勵您直接翻開 <strong id="bibleDialogRefInline">${esc(savedRef)}</strong> 的前後上下文，搭配紙筆劃記與靜默禱告，往往更能安靜、深入地領受神話語的整全脈絡。`;
  }
  setText("bibleSkipLabel", "本次瀏覽直接前往外部網站，不再顯示此提醒", "Skip this notice for the rest of this session");
  setText("bibleStayBtn", "留在這裡，翻閱手邊聖經", "Stay Here & Read My Bible");
  setText("bibleProceedLink", "前往 Bible Gateway 閱讀 ↗", "Continue to Bible Gateway ↗");

  // Share modal static chrome
  setAttr("shareDialogCloseX", "aria-label", "關閉分享視窗", "Close share dialog");
  setAttr("shareFormatGroup", "aria-label", "選擇分享圖卡比例", "Select share card aspect ratio");
  const fStory = document.querySelector('[data-share-format="story"]');
  if (fStory) fStory.innerHTML = en ? "IG Story<small>9:16</small>" : "IG 限動<small>9:16</small>";
  const fPost = document.querySelector('[data-share-format="post"]');
  if (fPost) fPost.innerHTML = en ? "IG / FB Post<small>4:5</small>" : "IG / FB 貼文<small>4:5</small>";
  setAttr("shareCardPreviewImg", "alt", "社群分享圖卡預覽", "Social share card preview");
  setAttr("shareIgSection", "aria-label", "Instagram 分享", "Share to Instagram");
  setText("shareIgHeading", "Instagram 限動／貼文", "Instagram Story / Post");
  setText("shareIgDownloadBtn", "下載圖卡 (.png)", "Download Card (.png)");
  setText("shareCopyLinkBtn", "複製 IG 連結貼紙網址", "Copy IG Link Sticker URL");
  setText("shareOpenIgLink", "開啟 Instagram ↗", "Open Instagram ↗");
  setAttr("shareFbSection", "aria-label", "Facebook 分享", "Share to Facebook");
  setText("shareFbHeading", "Facebook 動態／圖卡", "Facebook Feed / Card");
  setText("shareFbLink", "分享到 Facebook ↗", "Share to Facebook ↗");
  setText("shareDownloadPngBtn", "下載圖卡給 FB 發文", "Download Card for FB");
  setText("shareCaptionLabel", "推薦社群文案（含標籤與連結）", "Suggested Caption (with Hashtags & Link)");
  setText("shareCopyCaptionBtn", "複製社群文案", "Copy Caption");
  setText("shareCopyFullTextBtn", "複製完整文字", "Copy Full Text");
  setText("shareNativeBtn", "系統分享（LINE 等）", "System Share");
  setText("shareDialogFoot", "零追蹤設計：本站不載入 Meta 追蹤碼，僅於點擊後開啟分享視窗或於本機匯出圖卡。", "Zero Tracking: We load no Meta pixels or SDKs—shares only open links or generate images locally.");
  setText("shareDialogCloseBtn", "完成關閉", "Done");
}

function setLanguage(nextLang) {
  const valid = nextLang === "en" ? "en" : "zh";
  if (state.prefs.lang === valid) return;
  state.prefs.lang = valid;
  saveState();
  try {
    if (history.replaceState) {
      const url = new URL(location.href);
      url.searchParams.set("lang", valid);
      history.replaceState(null, "", url.toString());
    }
  } catch {
    /* ignore */
  }
  applyLanguageChrome();
  applyDisplayPreferences();
  render();
  if (infoDialog?.open) {
    const activeTab = document.querySelector("#legalDialogTabs .dialog-tab.active")?.dataset.legalTab || "about";
    renderLegalTab(activeTab);
  }
  showToast(valid === "en" ? "Switched to English." : "已切換為繁體中文。");
}

/* ==========================================================================
   Storage & Utilities
   ========================================================================== */
function clone(obj) {
  return typeof structuredClone === "function"
    ? structuredClone(obj)
    : JSON.parse(JSON.stringify(obj));
}

function loadState() {
  const urlLang = getLangFromUrl();
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (raw && typeof raw === "object") {
      const savedLang = VALID_LANGS[raw.prefs?.lang] ? raw.prefs.lang : "zh";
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
          lang: urlLang || savedLang,
          autoAdvance: raw.prefs?.autoAdvance !== false
        }
      };
    }
  } catch {
    /* ignore corrupted or blocked storage */
  }
  const init = clone(INITIAL_STATE);
  if (urlLang) init.prefs.lang = urlLang;
  return init;
}

function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
    return true;
  } catch {
    showToast(t(
      "瀏覽器目前無法保存資料，變更僅保留於本次工作階段。",
      "Storage is unavailable right now; changes apply to this session only."
    ));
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

function themeDisplayLabel(themePref, resolved = resolveTheme(themePref)) {
  if (isEn()) {
    const map = { light: "Light Mode", dark: "Dark Mode", system: "Follow System" };
    return themePref === "system" ? `System (${resolved === "dark" ? "Dark" : "Light"})` : (map[themePref] || map.light);
  }
  return themePref === "system"
    ? `系統（${resolved === "dark" ? "暗黑" : "明亮"}）`
    : (VALID_THEMES[themePref] || VALID_THEMES.light);
}

function fontDisplayLabel(font) {
  if (isEn()) {
    const map = { small: "Small · 94%", normal: "Normal · 100%", large: "Large · 112%", xlarge: "XL · 125%" };
    return map[font] || map.normal;
  }
  return VALID_FONTS[font] || VALID_FONTS.normal;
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

  if (displayThemeLabel) displayThemeLabel.textContent = themeDisplayLabel(themePref, resolved);
  if (displayFontLabel) displayFontLabel.textContent = fontDisplayLabel(font);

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
  const list = curStages();
  return list.find((s) => s.id === id) || list[0];
}

function getProfile(type = state.type) {
  const profiles = curProfiles();
  return type && profiles[type] ? profiles[type] : null;
}

function getTypeGuide(type = state.type) {
  const guides = curTypeGuides();
  return type && guides && guides[type] ? guides[type] : null;
}

function typePortraitSrc(type) {
  return type && P[type] ? `assets/types/${type.toLowerCase()}.png?v=1` : "";
}

function typePortraitImg(type, className = "type-portrait", { eager = false, decorative = false } = {}) {
  const p = getProfile(type);
  if (!p) return "";
  const alt = decorative ? "" : t(`${type} ${p[0]} 性格插畫徽章`, `${type} ${p[0]} illustrated badge`);
  const aria = decorative ? ' aria-hidden="true"' : "";
  const loading = eager ? 'decoding="async"' : 'loading="lazy" decoding="async"';
  return `<img class="${className}" src="${typePortraitSrc(type)}" alt="${esc(alt)}"${aria} width="340" height="272" ${loading}>`;
}

function mailtoHref(subject = curSiteMeta().contactSubject) {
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
  const list = curDevotionals();
  const date = dateFromOffset(offset);
  const startOfYear = Date.UTC(date.getFullYear(), 0, 1);
  const curDay = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const dayOfYear = Math.floor((curDay - startOfYear) / 864e5) + 1;
  const index = (dayOfYear - 1) % list.length;
  return { d: list[index], index, dayOfYear, key: keyDate(date), date };
}

function getUnit(unitId) {
  const units = curUnits();
  return units.find((u) => u.id === unitId) || units[0];
}

function activeDevotional() {
  const list = curDevotionals();
  const base = dayVerse(dailyOffset);
  if (themeOverride !== null && Number.isInteger(themeOverride) && list[themeOverride]) {
    return {
      d: list[themeOverride],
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
  return new Intl.DateTimeFormat(isEn() ? "en-US" : "zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long"
  }).format(d);
}

function formatShortWeekday(d) {
  return new Intl.DateTimeFormat(isEn() ? "en-US" : "zh-TW", { weekday: "narrow" }).format(d);
}

function bibleUrl(d) {
  const ver = isEn() ? "WEB" : "CUV";
  return `https://www.biblegateway.com/passage/?search=${encodeURIComponent(d.query)}&version=${ver}`;
}

function verseLinkHtml(d) {
  return `
    <div class="verse-link-group">
      <a class="verse-link" href="${bibleUrl(d)}" target="_blank" rel="noopener noreferrer" data-external-bible="true" data-ref="${esc(d.ref)}" data-title="${esc(d.title)}">${t("閱讀完整經文（前往外部網站 Bible Gateway）↗", "Read full passage on Bible Gateway ↗")}</a>
      <p class="verse-link-hint">${t("將開啟外部聖經網站（僅為方便線上閱讀），亦鼓勵翻閱您手邊的聖經，對照上下文更能深入研讀。", "Opens an external Bible site for convenience. We also encourage opening your own print Bible to read the passage in full context.")}</p>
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
        <div class="eyebrow" style="justify-content:center;margin-bottom:8px">${t("頁面不存在", "Page Not Found")}</div>
        <div class="not-found-code">404</div>
        <h1>${t("找不到此頁", "We Couldn't Find That Page")}</h1>
        <p class="muted" style="margin:14px 0 10px">${t("無法辨識的頁面路徑：", "Unrecognized route: ")}<code>${esc(badHash)}</code></p>
        <p class="muted" style="margin:0 0 26px">${t("可能是書籤或分享連結輸入有誤。你可以回到首頁，或直接前往下列常用頁面。", "The bookmark or shared link may have a typo. Head back home or jump directly to a page below.")}</p>
        <div class="btns" style="justify-content:center">
          ${linkBtn(t("返回首頁", "Back Home"), "home")}
          ${linkBtn(t("開始性格探索", "Start Reflection"), "explore", "secondary")}
          ${linkBtn(t("今日靈修", "Today's Devotional"), "daily", "secondary")}
          ${linkBtn(t("我的導讀", "My Guide"), "result", "ghost")}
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
  return curDimensions().map((dim) => {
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
      ${curStages().map((s) => `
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
  const todayLabel = new Intl.DateTimeFormat(isEn() ? "en-US" : "zh-TW", { month: "long", day: "numeric", weekday: "short" }).format(new Date());

  const welcomeRibbon = hasProfile
    ? `
      <div class="welcome-ribbon">
        <div class="welcome-ribbon-lead">
          ${typePortraitImg(state.type, "ribbon-portrait", { decorative: true })}
          <div>
            <strong>${isEn()
              ? `Welcome back${state.name ? `, ${esc(state.name)}` : ""}!`
              : `歡迎回來${state.name ? `，${esc(state.name)}` : ""}！`}</strong>
            <p>${isEn()
              ? `Your current guide is <strong>${esc(state.type)} · ${esc(p[0])}</strong> (${esc(st.name)})`
              : `你目前的導讀設定為 <strong>${esc(state.type)}・${esc(p[0])}</strong>（${esc(st.name)}）`}</p>
          </div>
        </div>
        <div class="btns">
          ${linkBtn(t("繼續查看我的導讀", "Open My Guide"), "result", "small-btn")}
          ${linkBtn(t("今日靈修打卡", "Today's Devotional"), "daily", "secondary small-btn")}
        </div>
      </div>`
    : "";

  return `
    <div class="container">
      <section class="hero">
        <div class="hero-copy">
          <div class="hero-eyebrow-row">
            <div class="eyebrow">${t("性格 × 聖經 × 人生", "Personality × Scripture × Life")}</div>
            <div class="lang-pill-group" role="group" aria-label="${t("語言切換", "Language switcher")}">
              <button type="button" class="lang-pill-btn" data-set-lang="zh" aria-pressed="${!isEn()}">中文</button>
              <button type="button" class="lang-pill-btn" data-set-lang="en" aria-pressed="${isEn()}">EN</button>
            </div>
          </div>
          <h1>${t("認識自己，<br>在光中成長。", "Know Yourself,<br>Grow in the Light.")}</h1>
          <p class="lead">${t(
            "每一種性格都有獨特的生命故事。透過性格探索與聖經導讀，在人生不同的季節，學習認識自己、愛人，也更親近神。",
            "Every personality carries a unique story. Through gentle self-reflection and Scripture, learn to know yourself, love others, and draw nearer to God in every season."
          )}</p>
          <div class="btns">
            ${linkBtn(hasProfile ? t("查看我的導讀", "View My Guide") : t("開始性格探索", "Start Reflection"), hasProfile ? "result" : "explore")}
            ${linkBtn(t("讀今日經文", "Read Today's Verse"), "daily", "secondary")}
          </div>
          <div class="hero-benefits">
            <span>${t("20 道自我探索題", "20 Reflection Questions")}</span>
            <span>${t("16 種生命稱號", "16 Life Titles")}</span>
            <span>${t("4 個人生階段", "4 Life Stages")}</span>
            <span>${t("365 則年度靈修", "365 Daily Devotionals")}</span>
          </div>
        </div>
        <div class="hero-media">
          <picture>
            <source srcset="assets/hero-main.webp?v=3" type="image/webp">
            <img src="assets/hero-main.jpg?v=3" alt="${t("與光前行：晨光灑落在打開的聖經與橄欖枝上", "Walk in the light: morning sunlight falling across an open Bible and olive branch")}" width="1024" height="577" decoding="async" fetchpriority="high">
          </picture>
        </div>
      </section>

      ${welcomeRibbon}

      <section class="section" style="padding-top:12px">
        <div class="home-grid">
          <article class="card verse-home">
            <div class="verse-home-header">
              <div class="eyebrow">${t("今日經文", "Today's Verse")}</div>
              <time datetime="${keyDate()}">${todayLabel}</time>
            </div>
            <blockquote>${isEn() ? `“${esc(d.verse)}”` : `「${esc(d.verse)}」`}</blockquote>
            <p class="verse-home-ref">${esc(d.ref)} · ${esc(d.title)}</p>
            <div class="btns">
              ${linkBtn(t("開始今日靈修", "Start Devotional"), "daily", "light")}
              ${btn(t("分享經文（IG / FB）", "Share (IG / FB)"), "shareToday", "on-dark")}
            </div>
          </article>

          <article class="card quick-guide">
            <div class="eyebrow">${t("陪你一起", "Along the Way")}</div>
            <h2>${t("讓讀經進入生活", "Bring Scripture Into Everyday Life")}</h2>
            <div class="steps">
              <div class="step">
                <div class="step-icon" aria-hidden="true">✦</div>
                <div>
                  <h3>${t("認識我的性格偏好", "Discover Your Preferences")}</h3>
                  <p>${t("透過 20 道日常情境，看見四維偏好光譜、5 點個性優勢實踐與 5 點生活態度提醒。", "Explore 20 everyday scenarios with a transparent 4-axis spectrum, 5 strength practices, and 5 life attitude reminders.")}</p>
                </div>
              </div>
              <div class="step">
                <div class="step-icon" aria-hidden="true">▤</div>
                <div>
                  <h3>${t("讀一段貼近此刻的經文", "Read for Your Current Season")}</h3>
                  <p>${t("依人生階段切換導讀，將真理與學業、工作、家庭及傳承連結。", "Switch between 4 life stages to connect Scripture with studies, work, family, and legacy.")}</p>
                </div>
              </div>
              <div class="step">
                <div class="step-icon" aria-hidden="true">♡</div>
                <div>
                  <h3>${t("記下領受與小組同行", "Journal & Discuss Together")}</h3>
                  <p>${t("在每日靈修留下紀錄，還能匯出精美的導讀圖卡或分享討論題。", "Save local devotional reflections, export elegant share cards, or share small-group discussion prompts.")}</p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section class="section" style="padding-top:8px">
        <div class="section-title">
          <div>
            <div class="eyebrow">${t("生命的季節", "Seasons of Life")}</div>
            <h2>${t("你現在走到哪個階段？", "Which Season Are You Walking Through?")}</h2>
            <p>${t("選擇最貼近此刻處境的階段，導讀內容與實踐建議會隨你的需要調整。", "Choose the season closest to your current life—guidance and practices adapt to meet you where you are.")}</p>
          </div>
          <a href="#explore">${t("前往性格探索 →", "Go to Reflection →")}</a>
        </div>
        ${stageCardsHtml(hasProfile ? state.stage : null, "homeStage")}
      </section>
    </div>`;
}

function renderStepper(activeStep) {
  const items = [
    { num: 1, label: t("稱呼與方式", "Name & Start") },
    { num: 2, label: quiz.mode === "direct" ? t("選擇類型", "Pick Type") : t("20 題探索", "20 Questions") },
    { num: 3, label: t("人生階段", "Life Stage") }
  ];
  return `
    <div class="stepper" aria-label="${t("探索步驟", "Reflection steps")}">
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
      <div class="eyebrow">${t("探索說明", "About This Guide")}</div>
      <h3>${t("四個偏好面向", "Four Preference Axes")}</h3>
      ${curDimensions().map((d) => `
        <div class="dimension">
          <span class="dim-letter">${d.badge}</span>
          <div class="dim-desc">
            <strong>${esc(d.title)}</strong>
            ${esc(d.summary)}
          </div>
        </div>`).join("")}
      <div class="callout">
        ${isEn()
          ? `No type is better or more spiritual. This is an informal self-reflection tool—<strong>not an official MBTI® assessment or medical diagnosis</strong>.`
          : `沒有比較屬靈或比較好的類型。此為非正式自我反思工具，<strong>非 MBTI® 官方心理測評或醫療診斷</strong>。`}
        <button type="button" class="inline-text-link" data-open-legal="disclaimer">${t("查看完整警語", "Read Full Disclaimer")}</button>
      </div>
    </aside>`;
}

function viewExplore() {
  const qs = curQuestions();
  const profiles = curProfiles();
  const stages = curStages();
  let content = "";

  if (quiz.mode === "intro") {
    content = `
      ${renderStepper(1)}
      <h2>${t("找到你的生命稱號", "Discover Your Life Title")}</h2>
      <p class="description">${t(
        "請選擇「平常比較自然的自己」，而不是理想中的自己。沒有標準答案，兩種選項都值得被尊重與理解。",
        "Choose what feels most natural day to day rather than an idealized version of yourself. There are no right or wrong answers."
      )}</p>
      <div class="intro-meta">
        <span>${t("約 3–5 分鐘", "3–5 min")}</span>
        <span>${t("20 題生活情境", "20 everyday prompts")}</span>
        <span>${t("4 面向各 5 題透明計分", "5 equal items per axis")}</span>
        <span>${t("四維偏好光譜", "4-axis spectrum")}</span>
        <span>${t("完全本機運算", "100% local & private")}</span>
      </div>
      <div style="margin:18px 0 24px">
        <label class="form-label" for="name">${t("你的稱呼（選填，僅用於本機顯示與分享圖卡）", "Your name or nickname (optional, local display & share cards only)")}</label>
        <input class="field" id="name" maxlength="30" placeholder="${t("例如：小恩", "e.g., Grace")}" value="${esc(state.name)}" autocomplete="nickname">
      </div>
      <div class="btns">
        ${btn(t("開始 20 題探索", "Start 20-Question Reflection"), "startQuiz")}
        ${btn(t("我已知道 MBTI 類型", "I Already Know My Type"), "directType", "secondary")}
      </div>
      ${getProfile() ? `
        <div class="callout saved-type-callout">
          ${typePortraitImg(state.type, "ribbon-portrait", { decorative: true })}
          <div>
            ${isEn()
              ? `Saved result: <strong>${esc(state.type)} · ${esc(getProfile()[0])}</strong>.`
              : `你目前已儲存 <strong>${esc(state.type)}・${esc(getProfile()[0])}</strong> 的結果。`}${linkBtn(t("查看上次導讀", "Open Saved Guide"), "result", "ghost small-btn")}
          </div>
        </div>` : ""}`;
  } else if (quiz.mode === "test") {
    const q = qs[quiz.idx];
    const answer = quiz.answers[quiz.idx];
    const answeredCount = quiz.answers.filter(Boolean).length;
    const pct = Math.round((answeredCount / qs.length) * 100);
    content = `
      ${renderStepper(2)}
      <div class="quiz-controls-row">
        <span style="font-size:.88rem;font-weight:700;color:var(--forest)">${t(
          `第 ${quiz.idx + 1} 題 / 共 ${qs.length} 題（已完成 ${answeredCount} 題）`,
          `Question ${quiz.idx + 1} of ${qs.length} (${answeredCount} answered)`
        )}</span>
        <label class="toggle-switch">
          <input type="checkbox" id="autoAdvanceToggle" ${state.prefs.autoAdvance ? "checked" : ""}>
          <span>${t("選答後自動下一題", "Auto-advance")}</span>
        </label>
      </div>
      <div class="progress-track" role="progressbar" aria-valuenow="${answeredCount}" aria-valuemax="${qs.length}" aria-valuemin="0" aria-label="${t(`測驗完成進度 ${pct}%`, `Quiz progress ${pct}%`)}">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
      <h2 class="question">${esc(q[1])}</h2>
      <div class="options" role="group" aria-label="${t("回答選項", "Answer choices")}">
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
        ${btn(quiz.idx === 0 ? t("回到介紹", "Back to Intro") : t("← 上一題", "← Previous"), "prevQuestion", "secondary")}
        ${btn(quiz.idx === qs.length - 1 ? t("完成並選階段 →", "Choose Life Stage →") : t("下一題 →", "Next →"), "nextQuestion", "", answer ? "" : "disabled")}
      </div>
      <p class="kbd-hint">${isEn()
        ? `Shortcuts: <kbd>A</kbd> / <kbd>1</kbd> for A, <kbd>B</kbd> / <kbd>2</kbd> for B, <kbd>←</kbd> back, <kbd>→</kbd> next`
        : `鍵盤捷徑：<kbd>A</kbd> / <kbd>1</kbd> 選 A，<kbd>B</kbd> / <kbd>2</kbd> 選 B，<kbd>←</kbd> 上一題，<kbd>→</kbd> 下一題`}</p>`;
  } else if (quiz.mode === "direct") {
    const selectedProfile = quiz.chosen ? profiles[quiz.chosen] : null;
    content = `
      ${renderStepper(2)}
      <h2>${t("選擇你的 MBTI 類型", "Choose Your Personality Type")}</h2>
      <p class="description">${t(
        "如果你已經知道自己的性格偏好類型，可以直接點選插畫圖卡，查看相應的生命稱號與聖經導讀。",
        "If you already know your MBTI preference type, tap your illustrated badge below to view your life title and Scripture guide."
      )}</p>
      <div class="type-grid">
        ${Object.entries(profiles).map(([type, p]) => `
          <button type="button" class="type-selector ${quiz.chosen === type ? "chosen" : ""}" data-action="pickType" data-type="${type}" aria-pressed="${quiz.chosen === type}">
            <span class="type-chosen-badge" aria-hidden="true">✓</span>
            ${typePortraitImg(type, "selector-portrait", { decorative: true })}
            <strong>${type}</strong>
            <span>${esc(p[0])}</span>
          </button>`).join("")}
      </div>
      ${selectedProfile ? `
        <div class="selected-type-preview" role="status" aria-live="polite">
          <strong>${t(`已選取 ${esc(quiz.chosen)} · ${esc(selectedProfile[0])}`, `Selected ${esc(quiz.chosen)} · ${esc(selectedProfile[0])}`)}</strong>
          <p>${esc(selectedProfile[1])}</p>
        </div>` : ""}
      <div class="quiz-actions">
        ${btn(t("← 返回", "← Back"), "backIntro", "secondary")}
        ${btn(t("選擇人生階段 →", "Choose Life Stage →"), "directNext", "", quiz.chosen ? "" : "disabled")}
      </div>`;
  } else if (quiz.mode === "stage") {
    const chosenProfile = profiles[quiz.chosen];
    content = `
      ${renderStepper(3)}
      <div class="stage-type-reveal">
        ${typePortraitImg(quiz.chosen, "stage-reveal-portrait", { eager: true })}
        <div>
          <div class="tag gold">${esc(quiz.chosen)} · ${esc(chosenProfile[0])}</div>
          <p>${esc(chosenProfile[1])}</p>
        </div>
      </div>
      <h2 style="margin-top:12px">${t("選擇你此刻的生命階段", "Select Your Current Life Stage")}</h2>
      <p class="description">${t(
        "這不是年齡限制，請選擇最貼近當下生活狀態的季節，完成後仍可隨時自由切換。",
        "This isn't an age limit—pick the season that best fits your life today. You can switch anytime later."
      )}</p>
      <div class="life-options">
        ${stages.map((s) => `
          <button type="button" class="stage-card ${state.stage === s.id ? "active" : ""}" data-action="quizStage" data-stage="${s.id}" aria-pressed="${state.stage === s.id}">
            <span class="stage-symbol" aria-hidden="true">${s.icon}</span>
            <strong>${esc(s.name)}</strong>
            <span class="stage-theme">${esc(s.theme)}</span>
            <span class="stage-desc">${esc(s.desc)}</span>
          </button>`).join("")}
      </div>
      <div class="quiz-actions">
        ${btn(t("← 重新探索", "← Start Over"), "backIntro", "secondary")}
        ${btn(t("查看我的專屬導讀 →", "View My Personal Guide →"), "finishQuiz")}
      </div>`;
  }

  return `
    <div class="container">
      ${pageHead(
        t("認識自己", "Know Yourself"),
        t("性格探索", "Personality Reflection"),
        t("以四個偏好面向作為自我反思的起點，在溫和、無標籤的氛圍中，看見可以持續操練的生命方向。", "Use four preference dimensions as a gentle, label-free starting point for self-awareness and spiritual growth.")
      )}
      <div class="explore-layout">
        <section class="card quiz-card">${content}</section>
        ${dimSidebarHtml()}
      </div>
    </div>`;
}

function resolveResultContext(query) {
  const profiles = curProfiles();
  const stages = curStages();
  const qType = (query.get("type") || "").toUpperCase();
  const qStage = query.get("stage") || "";
  const qName = (query.get("name") || "").trim().slice(0, 30);

  if (qType && profiles[qType]) {
    const isExactOwn =
      state.type === qType &&
      (!qStage || state.stage === qStage) &&
      (!qName || state.name === qName);
    return {
      isSharedPreview: !isExactOwn,
      type: qType,
      stageId: stages.some((s) => s.id === qStage) ? qStage : state.stage,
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
  const profiles = curProfiles();
  const stages = curStages();
  const devs = curDevotionals();
  const rawQueryType = (query.get("type") || "").trim();
  const invalidTypeWarning =
    rawQueryType && !profiles[rawQueryType.toUpperCase()]
      ? `<div class="callout-warn" style="margin:20px 0 0"><strong>${t("提醒：", "Note: ")}</strong>${t(
          `無法辨識連結中的性格類型代碼「${esc(rawQueryType)}」，以下改為顯示你本機已儲存的導讀或引導重新探索。`,
          `Unrecognized personality type code "${esc(rawQueryType)}" in the link. Showing your saved local guide or exploration prompt instead.`
        )}</div>`
      : "";
  const ctx = resolveResultContext(query);
  const p = getProfile(ctx.type);
  if (!p) {
    return `
      <div class="container">
        ${invalidTypeWarning}
        ${pageHead(
          t("我的導讀", "My Guide"),
          t("找到你的個人化導讀", "Find Your Personalized Guide"),
          t(
            "先完成 20 題自我探索，或直接選擇已知的性格類型，即可開啟你的生命稱號與個人化經文。",
            "Complete the 20-question self-reflection or pick a known personality type to unlock your life title and personalized Scripture guide."
          )
        )}
        <div class="empty" style="margin:10px 0 48px">
          <h2 style="font-size:1.55rem;margin-bottom:10px">${t("尚未建立你的性格結果", "No Personality Guide Yet")}</h2>
          <p class="muted" style="margin-bottom:22px">${t(
            "只需 3–5 分鐘，即可在這個季節收到一份貼近自己的聖經導讀。",
            "Take 3–5 minutes to receive a Scripture-centered guide tailored to your current season."
          )}</p>
          ${linkBtn(t("開始性格探索", "Start Personality Exploration"), "explore")}
        </div>
      </div>`;
  }

  const d = devs[p[4]];
  const s = getStage(ctx.stageId);
  const si = stages.indexOf(s);
  const tailored = p[7][si];
  const sd = devs[tailored[0]];
  const displayName = ctx.name ? (isEn() ? `${esc(ctx.name)}, ` : `${esc(ctx.name)}，`) : "";
  const breakdown = computeBreakdown(ctx.answers);
  const guide = getTypeGuide(ctx.type);
  const typeGuideHtml = guide
    ? `
      <section class="type-guide-section" aria-labelledby="typeGuideHeading">
        <div class="section-title type-guide-head">
          <div>
            <div class="eyebrow">${t("日常實踐指南", "Daily Practice Guide")} · ${esc(ctx.type)} ${esc(p[0])}</div>
            <h2 id="typeGuideHeading">${t("善用個性優勢與生活態度提醒", "Living Your Strengths & Attitude Reminders")}</h2>
            <p>${t(
              "把神所賜的性格特質化為祝福他人的行動，並在日常步調中守住恩典、界線與內心的安穩。",
              "Turn your God-given traits into actions that bless others while keeping grace, healthy boundaries, and inner peace in daily rhythms."
            )}</p>
          </div>
          ${btn(t("複製 5+5 實踐提醒", "Copy 5+5 Guide"), "copyTypeGuide", "secondary small-btn no-print")}
        </div>
        <div class="type-guide-grid">
          <article class="card guide-card guide-strengths">
            <div class="guide-card-head">
              <div class="tag">${t("善用個性優勢 · 5 個實踐方向", "Using Your Strengths · 5 Practical Ways")}</div>
              <h3>${t("把天賦活成祝福", "Turn Gifts Into Blessing")}</h3>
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
              <div class="tag gold">${t("生活態度的提醒 · 5 個溫柔守望", "Attitude Reminders · 5 Gentle Safeguards")}</div>
              <h3>${t("在恩典中保持平衡", "Stay Balanced in Grace")}</h3>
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

  const ownReturnBtn = ctx.isSharedPreview && state.type && profiles[state.type]
    ? linkBtn(t(`返回我的導讀 (${state.type})`, `Back to My Guide (${state.type})`), "result", "ghost small-btn")
    : "";

  const sharedBanner = ctx.isSharedPreview
    ? `
      <div class="shared-banner">
        <div>
          <strong>${t(
            `你正在檢視一份分享的導讀（${esc(ctx.type)} · ${esc(p[0])}）`,
            `You are viewing a shared guide (${esc(ctx.type)} · ${esc(p[0])})`
          )}</strong>
          <div style="font-size:.86rem">${t(
            "此為唯讀預覽，不會覆蓋你原本的本機紀錄；以下已自動隱藏個人資料清除與重新探索按鈕，避免誤觸。",
            "This read-only preview will not overwrite your local records. Personal reset and clear-data buttons are hidden here to prevent accidental changes."
          )}</div>
        </div>
        <div class="btns">
          ${btn(t("套用為我的導讀", "Save as My Guide"), "applyShared", "small-btn", `data-type="${esc(ctx.type)}" data-stage="${esc(s.id)}" data-name="${esc(ctx.name)}"`)}
          ${linkBtn(t("開始我自己的探索", "Start My Own Exploration"), "explore", "secondary small-btn")}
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
        <strong>${t(
          `有 ${nearTieAxes.length} 個面向非常接近平衡：`,
          `${nearTieAxes.length} ${nearTieAxes.length === 1 ? "axis is" : "axes are"} very close to balanced: `
        )}</strong>
        ${nearTieAxes.map((ax) => ax.isExactTie
          ? t(
              `${ax.title}（${ax.leftCount} 題 : ${ax.rightCount} 題，平手預設歸入 ${ax.left.code}）`,
              `${ax.title} (${ax.leftCount} vs ${ax.rightCount}, tie defaults to ${ax.left.code})`
            )
          : t(
              `${ax.title}（${ax.leftCount} 題 : ${ax.rightCount} 題，僅差 1 題）`,
              `${ax.title} (${ax.leftCount} vs ${ax.rightCount}, only 1 question apart)`
            )
        ).join(isEn() ? "; " : "、")}${t(
          "。這表示你常能視處境彈性切換，不必被單一代碼框住，也可以參考相近類型：",
          ". This means you often flex naturally by context—no single label defines you. You may also explore nearby types:"
        )}
        <div class="neighbor-chips">
          ${nearTieAxes.map((ax) => {
            const alt = flipNeighbor(ax.key, ax.oppositeCode);
            const altP = profiles[alt];
            return altP
              ? `<button type="button" class="neighbor-chip" data-action="previewType" data-type="${alt}">${t("看看", "Explore")} ${alt} · ${esc(altP[0])} →</button>`
              : "";
          }).join("")}
        </div>
      </div>`
    : "";

  const spectrumHtml = breakdown
    ? `
      <section class="card spectrum-card">
        <div class="eyebrow">${t("偏好分布與計分透明", "Preference Distribution & Transparency")}</div>
        <h2 style="font-size:1.45rem;margin:8px 0 4px">${t("你的四維偏好光譜", "Your Four-Axis Preference Spectrum")}</h2>
        <p class="muted" style="margin:0;font-size:.9rem">${t(
          "依本次 20 題作答計算（每個面向各 5 題、每題等權重）。比例靠近中間代表你具雙向彈性，並無優劣之分。",
          "Calculated from your 20 responses (5 equally weighted questions per axis). Percentages near the middle indicate flexibility—no side is better or worse."
        )}</p>
        <div class="spectrum-grid">
          ${breakdown.map((ax) => `
            <div class="axis-row">
              <div class="axis-labels">
                <span class="axis-pole ${ax.dominant === ax.left.code ? "dominant" : ""}">${ax.left.code} ${ax.left.label} <span class="axis-pct">${ax.leftPct}%</span></span>
                <span class="axis-pole ${ax.dominant === ax.right.code ? "dominant" : ""}"><span class="axis-pct">${ax.rightPct}%</span> ${ax.right.label} ${ax.right.code}</span>
              </div>
              <div class="axis-track" role="img" aria-label="${esc(t(
                `${ax.title}：${ax.left.label} ${ax.leftPct}%（${ax.leftCount} 題），${ax.right.label} ${ax.rightPct}%（${ax.rightCount} 題）${ax.isNearTie ? "，接近平衡" : ""}`,
                `${ax.title}: ${ax.left.label} ${ax.leftPct}% (${ax.leftCount}), ${ax.right.label} ${ax.rightPct}% (${ax.rightCount})${ax.isNearTie ? ", near tie" : ""}`
              ))}">
                <div class="axis-fill-left" style="width:${ax.leftPct}%"></div>
                <div class="axis-fill-right" style="width:${ax.rightPct}%"></div>
              </div>
              <div class="axis-meta-row">
                <span class="axis-note">${ax.title}: ${t(`${ax.leftCount} 題 : ${ax.rightCount} 題`, `${ax.leftCount} : ${ax.rightCount}`)}</span>
                ${ax.isExactTie
                  ? `<span class="axis-near-badge">${t(`平手 · 預設歸入 ${ax.left.code}`, `Tie · Defaults to ${ax.left.code}`)}</span>`
                  : ax.isNearTie
                    ? `<span class="axis-near-badge">${t("接近平衡 · 僅差 1 題", "Near Tie · 1 Question Apart")}</span>`
                    : ""}
              </div>
            </div>`).join("")}
        </div>
        <div class="scoring-transparency">
          <strong>${t("計分透明說明：", "Scoring transparency: ")}</strong>${t(
            "共 20 題、4 個面向各 5 題（每題等權重，完整作答不會出現 50:50 平手；若因特殊異常缺答同分，系統預設歸入前者 E／S／T／J）。",
            "20 questions total, 5 equally weighted questions per axis. A completed run never ties 50:50; if missing answers ever cause a tie, it defaults to E / S / T / J."
          )}
          ${nearTieNoteHtml}
        </div>
      </section>`
    : `
      <div class="callout" style="margin:0 0 22px">
        ${ctx.isSharedPreview
          ? t(
              `目前為分享預覽模式，未包含對方的 20 題作答光譜；點擊上方「<strong>開始我自己的探索</strong>」完成 20 題情境問答，即可建立屬於你的<strong>四維偏好百分比光譜</strong>。`,
              `This shared preview does not include the sender's 20-question spectrum. Select <strong>Start My Own Exploration</strong> above to generate your own <strong>four-axis percentage spectrum</strong>.`
            )
          : t(
              `目前為直接選擇的類型，若想查看專屬的<strong>四維偏好百分比光譜</strong>與接近平衡提示，隨時可以點擊上方「重新探索」完成 20 題情境問答。`,
              `This type was selected directly. Anytime you want your own <strong>four-axis percentage spectrum</strong> and near-tie prompts, choose <strong>Retake Exploration</strong> above to complete the 20 questions.`
            )}
      </div>`;

  return `
    <div class="container">
      ${invalidTypeWarning}
      ${sharedBanner}
      <section class="result-hero">
        <div>
          <div class="eyebrow">${ctx.isSharedPreview ? t("分享預覽", "Shared Preview") : t("你的生命稱號", "Your Life Title")}</div>
          <h1>${displayName}${esc(p[0])}</h1>
          <p>${esc(p[1])}</p>
          <div class="btns">
            ${btn(t("分享至 IG / FB", "Share to IG / FB"), "shareResult", "light")}
            ${btn(t("下載導讀圖卡 (.png)", "Download Card (.png)"), "exportCard", "on-dark")}
            ${btn(t("複製分享連結", "Copy Share Link"), "copyResultLink", "on-dark")}
          </div>
        </div>
        <div class="type-mark type-mark-illustrated">
          ${typePortraitImg(ctx.type, "result-portrait", { eager: true })}
          <span class="type-mark-meta"><strong>${esc(ctx.type)}</strong> · ${esc(s.name)}</span>
        </div>
      </section>

      <div class="result-toolbar">
        ${btn(t("列印／另存 PDF", "Print / Save PDF"), "printPage", "secondary small-btn")}
        ${ctx.isSharedPreview ? "" : btn(t("重新探索", "Retake Exploration"), "resetQuiz", "secondary small-btn")}
        ${btn(t("帶去一起討論", "Bring to Discuss"), "discussResult", "secondary small-btn")}
        <button type="button" class="btn ghost small-btn" data-open-legal="disclaimer">${t("ⓘ 非正式測驗警語", "ⓘ Informal Tool Notice")}</button>
        ${ctx.isSharedPreview ? "" : btn(t("清除所有本機資料", "Clear All Local Data"), "clearAllData", "danger-ghost small-btn")}
      </div>

      ${spectrumHtml}

      <div class="result-grid">
        <article class="card">
          <div class="eyebrow">${t("性格反思", "Personality Reflection")}</div>
          <h2 style="font-size:1.52rem;margin:8px 0 6px">${t("認識你的生命特質", "Understanding Your Traits")}</h2>
          <div class="list-item">
            <strong>${t("你可能的優勢", "Likely Strengths")}</strong>
            <p>${esc(p[2])}</p>
          </div>
          <div class="list-item">
            <strong>${t("成長的提醒", "Growth Reminders")}</strong>
            <p>${esc(p[3])}</p>
          </div>
          <div class="list-item">
            <strong>${t("信仰中的方向", "Direction in Faith")}</strong>
            <p>${esc(p[5])}</p>
          </div>
          <div class="callout">
            <strong>${t("提醒：", "Note: ")}</strong>${t(
              "生命稱號只是自我反思的比喻，不是聖經對 MBTI 的分類，也不代表神的呼召或屬靈成熟程度。",
              "Your life title is simply a reflective metaphor—not a biblical classification of MBTI, and not a measure of God's calling or spiritual maturity."
            )}
          </div>
        </article>

        <article class="card scripture-card">
          <div class="eyebrow">${t("核心導讀經文", "Core Guiding Scripture")}</div>
          <blockquote>${isEn() ? `“${esc(d.verse)}”` : `「${esc(d.verse)}」`}</blockquote>
          <p class="reference">${esc(d.ref)} · ${esc(d.title)}</p>
          <p class="muted">${esc(d.thought)}</p>
          ${verseLinkHtml(d)}
          <div class="list-item">
            <strong>${t("個人默想問題", "Personal Reflection Question")}</strong>
            <p>${esc(p[6])}</p>
          </div>
        </article>
      </div>

      ${typeGuideHtml}

      <section class="stage-guide">
        <div class="section-title">
          <div>
            <div class="eyebrow">${t("人生階段導讀", "Life-Stage Guide")}</div>
            <h2>${t("在每個季節活出信仰", "Living Faith in Every Season")}</h2>
            <p>${t(
              "切換不同人生階段，讀出貼近此刻處境的提醒、本週實踐與對應經文。",
              "Switch life stages to read tailored encouragement, a weekly practice, and matching Scripture for your current season."
            )}</p>
          </div>
        </div>
        ${stageCardsHtml(s.id, "resultStage")}
        <div class="stage-panel">
          <article class="card">
            <div class="tag">${esc(s.icon)} ${esc(s.name)} · ${esc(s.theme)}</div>
            <h2>${t("當下的生命態度", "Posture for This Season")}</h2>
            <p class="body">${esc(tailored[1])}</p>
            <div class="practice-box">
              <h3>${t("本週實踐", "This Week's Practice")}</h3>
              <p>${esc(s.practice)}</p>
            </div>
            <div class="list-item">
              <strong>${t("一起反思", "Reflect Together")}</strong>
              <p>${esc(s.question)}</p>
            </div>
            <div class="btns" style="margin-top:20px">
              ${btn(t("分享此階段（IG / FB）", "Share This Stage (IG / FB)"), "shareStage", "secondary")}
              ${btn(t("前往小組討論 →", "Go to Group Discussion →"), "discussResult")}
            </div>
          </article>

          <article class="card scripture-card">
            <div class="eyebrow">${t("這個季節的經文", "Scripture for This Season")}</div>
            <blockquote>${isEn() ? `“${esc(sd.verse)}”` : `「${esc(sd.verse)}」`}</blockquote>
            <p class="reference">${esc(sd.ref)} · ${esc(sd.title)}</p>
            <p class="muted">${esc(sd.thought)}</p>
            ${verseLinkHtml(sd)}
            <div class="list-item">
              <strong>${t("今日可以做", "Try Today")}</strong>
              <p>${esc(sd.act)}</p>
            </div>
          </article>
        </div>
      </section>

      <details class="drawer">
        <summary>${t("瀏覽全部 16 種生命稱號與性格類型", "Browse All 16 Life Titles & Personality Types")}</summary>
        <div class="drawer-body">
          <div class="drawer-type-grid">
            ${Object.entries(profiles).map(([code, item]) => `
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
  const devs = curDevotionals();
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
      <button type="button" class="rhythm-day ${done ? "done" : ""} ${isSelected ? "current" : ""}" data-action="jumpOffset" data-offset="${i}" aria-label="${esc(formatDate(dt))}${done ? t("（已完成）", " (completed)") : t("（未完成）", " (not completed)")}">
        <span>${i === 0 ? t("今", "Today") : formatShortWeekday(dt)}</span>
        <span class="dot">${done ? "✓" : dt.getDate()}</span>
      </button>`);
  }

  return `
    <div class="container">
      ${pageHead(
        t("每日靈修 · 年度 365 則循環", "Daily Devotional · 365-Day Annual Cycle"),
        t("今日與神同行", "Walk With God Today"),
        t(
          "每天一段經文，一個默想，一個可以實踐的小行動。完整收錄 12 大主題單元共 365 則靈修，每年自動依日期循環。",
          "One passage, one reflection, and one gentle action each day—365 devotionals across 12 thematic units, cycling automatically by calendar date."
        )
      )}
      <div class="daily-layout">
        <article class="card daily-verse">
          <div class="daily-datebar">
            <button type="button" class="date-button" data-action="dayPrev" aria-label="${t("前一天", "Previous day")}">‹</button>
            <div class="daily-date">
              ${formatDate(date)}${dailyOffset === 0 ? t(" · 今天", " · Today") : ""}
              ${isCustomTheme ? `<div style="margin-top:4px"><span class="tag gold">${t(`自選主題 #${index + 1}`, `Selected Theme #${index + 1}`)}</span></div>` : ""}
            </div>
            <button type="button" class="date-button" data-action="dayNext" aria-label="${t("後一天", "Next day")}" ${dailyOffset === 0 && !isCustomTheme ? "disabled" : ""}>›</button>
          </div>
          ${dailyOffset < 0 || isCustomTheme ? `<div style="margin-bottom:12px">${btn(t("返回今日經文", "Back to Today's Reading"), "dayToday", "ghost small-btn")}</div>` : ""}
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-bottom:4px">
            <div class="eyebrow">${t(
              `第 ${index + 1} / ${devs.length} 則（每年 ${devs.length} 則循環）`,
              `Day ${index + 1} / ${devs.length} (${devs.length}-day annual cycle)`
            )}</div>
            <span class="cycle-badge">${t("單元", "Unit")} ${d.unit} · ${esc(getUnit(d.unit).name)}</span>
            ${isLeapFeb29 ? `<span class="cycle-badge">${t("閏日 2/29 · 對應年度第 60 則", "Leap Day Feb 29 · Mapped to Day 60")}</span>` : ""}
            ${isLeapDay366 ? `<span class="cycle-badge">${t("閏年第 366 天 · 銜接第 1 則循環", "Leap Year Day 366 · Cycles to Day 1")}</span>` : ""}
          </div>
          <h2>${esc(d.title)}</h2>
          <blockquote>${isEn() ? `“${esc(d.verse)}”` : `「${esc(d.verse)}」`}</blockquote>
          <p class="reference">${esc(d.ref)} <small>${t("（中文和合本經文摘錄）", "(WEB-style English excerpt)")}</small></p>
          ${verseLinkHtml(d)}
          <div class="reflection">
            <h3>${t("導讀默想", "Reflection")}</h3>
            <p>${esc(d.thought)}</p>
          </div>
          <div class="list-item">
            <strong>${t("今日反思", "Today's Question")}</strong>
            <p>${esc(d.q)}</p>
          </div>
          <div class="list-item">
            <strong>${t("今日小行動", "Today's Small Step")}</strong>
            <p>${esc(d.act)}</p>
          </div>
          <div class="btns" style="margin-top:24px">
            ${btn(t("分享經文與反思（IG / FB）", "Share Reading (IG / FB)"), "shareDaily", "secondary")}
            ${btn(t("帶去一起討論 →", "Bring to Discuss →"), "discussDaily")}
          </div>
        </article>

        <aside class="daily-aside">
          <section class="card">
            <h3 style="margin-bottom:4px;font-family:var(--font-serif)">${t("我的讀經節奏", "My Reading Rhythm")}</h3>
            <div class="stats">
              <div class="stat">
                <strong>${st.streak}</strong>
                <span>${t("連續讀經天數", "Current Streak")}</span>
              </div>
              <div class="stat">
                <strong>${st.total}</strong>
                <span>${t("累計完成", "Days Completed")}</span>
              </div>
            </div>
            <div class="rhythm-strip" aria-label="${t("近七日讀經紀錄", "Last 7 days reading record")}">
              ${rhythmDays.join("")}
            </div>
            <div class="read-status ${isRead ? "" : "not"}">${isRead ? t("✓ 已完成這一天的讀經", "✓ Completed for this day") : t("尚未標記這一天完成", "Not marked complete yet")}</div>
            ${btn(isRead ? t("取消完成標記", "Mark Incomplete") : t("標記這一天已完成", "Mark Day Complete"), "toggleRead", isRead ? "secondary" : "", 'style="width:100%"')}
          </section>

          <section class="card">
            <h3 style="margin-bottom:6px;font-family:var(--font-serif)">${t("我的靈修筆記", "My Devotional Journal")}</h3>
            <p class="muted" style="font-size:.89rem;margin-bottom:10px">${t(
              "把領受、祈禱或感恩寫下來。筆記只保存在此瀏覽器，不會上傳。",
              "Write down reflections, prayers, or gratitude. Entries stay only in this browser and are never uploaded."
            )}</p>
            <label class="form-label" for="journal" style="margin-top:6px">${t(`今日領受（${key}）`, `Journal Entry (${key})`)}</label>
            <textarea id="journal" class="field" maxlength="3000" placeholder="${t("這段經文對今天的我說了什麼？", "What is this passage speaking to me today?")}">${esc(saved)}</textarea>
            <div class="char-counter-row">
              <span>${saved ? t("已儲存此日筆記", "Saved for this date") : t("尚未儲存筆記", "Not saved yet")}</span>
              <span id="journalCount">${saved.length} / 3000</span>
            </div>
            <div class="btns" style="margin-top:12px">
              ${btn(t("儲存筆記", "Save Entry"), "saveJournal")}
              ${btn(t("分享筆記", "Share Entry"), "shareJournal", "secondary")}
            </div>
            <div class="backup-tools">
              <div class="backup-tools-title">${t("跨裝置備份與還原", "Cross-Device Backup & Restore")}</div>
              <div class="backup-tools-grid">
                ${btn(t("匯出完整備份 (.json)", "Export Backup (.json)"), "exportBackupJson", "secondary small-btn")}
                ${btn(t("匯入備份還原 (.json)", "Import Backup (.json)"), "triggerImportJson", "secondary small-btn")}
              </div>
              <input type="file" id="importJsonInput" accept="application/json,.json" hidden>
              ${btn(t("匯出純文字日記 (.txt)", "Export Plain Text (.txt)"), "exportBackup", "ghost small-btn", 'style="width:100%"')}
              <p class="backup-note">${t(
                "換手機或更換瀏覽器時，可先匯出 <code>.json</code> 備份檔，再於新裝置匯入還原全部紀錄與偏好。",
                "When switching phones or browsers, export a <code>.json</code> backup first and import it on your new device to restore all entries and preferences."
              )}</p>
            </div>
          </section>
        </aside>
      </div>

      ${renderThemeBrowser(index, d.unit, isCustomTheme)}
    </div>`;
}

function getFilteredThemes(selectedUnitId, searchQuery) {
  const devs = curDevotionals();
  const q = (searchQuery || "").trim().toLowerCase();
  const list = [];
  for (let i = 0; i < devs.length; i++) {
    const item = devs[i];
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
    return `<div class="empty" style="grid-column:1/-1;padding:24px">${t(
      `找不到符合「${esc(searchQuery)}」的靈修主題，請嘗試其他關鍵字（例如：詩篇、平安、家庭）。`,
      `No devotionals match "${esc(searchQuery)}". Try another keyword (for example: Psalms, peace, family).`
    )}</div>`;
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
  const devs = curDevotionals();
  const units = curUnits();
  const selectedUnitId = activeUnit || currentUnitId || 1;
  const u = getUnit(selectedUnitId);
  const filtered = getFilteredThemes(selectedUnitId, themeSearch);
  const countText = themeSearch.trim()
    ? t(`搜尋到 ${filtered.length} 則`, `${filtered.length} match${filtered.length === 1 ? "" : "es"}`)
    : t(
        `單元 ${u.id} 共 ${filtered.length} 則（第 ${u.start + 1}–${u.end + 1} 則）`,
        `Unit ${u.id}: ${filtered.length} readings (Days ${u.start + 1}–${u.end + 1})`
      );
  return `
      <details class="drawer" id="themeDrawer" ${isOpen || themeSearch.trim() ? "open" : ""}>
        <summary>${t(
          `瀏覽全部 ${devs.length} 則年度靈修主題（12 主題單元與搜尋）`,
          `Browse All ${devs.length} Annual Devotionals (12 Units & Search)`
        )}</summary>
        <div class="drawer-body">
          <div class="theme-browser-controls">
            <div class="theme-search-row">
              <label class="sr-only" for="themeSearchInput">${t("搜尋靈修主題、經文或書卷", "Search devotionals, Scripture, or books")}</label>
              <input type="search" id="themeSearchInput" class="theme-search" value="${esc(themeSearch)}" placeholder="${t("搜尋主題、書卷或經文", "Search theme, book, or verse")}">
              <span class="theme-count" id="themeCount">${countText}</span>
            </div>
            <div class="unit-tabs" role="tablist" aria-label="${t("年度靈修 12 主題單元", "12 thematic annual devotional units")}">
              ${units.map((unit) => `
                <button type="button" role="tab" aria-selected="${!themeSearch.trim() && unit.id === selectedUnitId}" class="unit-tab ${!themeSearch.trim() && unit.id === selectedUnitId ? "active" : ""}" data-action="pickUnit" data-unit="${unit.id}">${unit.id}. ${esc(unit.name)}</button>`).join("")}
            </div>
            <p class="unit-desc" id="unitDesc">${themeSearch.trim()
              ? t("目前顯示跨單元搜尋結果，清空關鍵字即可回到所選單元。", "Showing search results across all units. Clear the search box to return to the selected unit.")
              : `${esc(u.name)}${isEn() ? ": " : "："}${esc(u.desc)}`}</p>
            <p class="cycle-leap-note"><strong>${t("循環與閏年對應說明：", "Annual cycle & leap year note: ")}</strong>${t(
              "365 則靈修依公曆當年第 1–365 天依序對應；逢閏年時，<strong>2/29 對應年度第 60 則</strong>，12/31（第 366 天）自動銜接回第 1 則開始新一輪循環。",
              "All 365 devotionals map to calendar days 1–365. In leap years, <strong>Feb 29 maps to Day 60</strong>, and Dec 31 (day 366) loops cleanly back to Day 1."
            )}</p>
          </div>
          <div class="theme-index-grid" id="themeIndexGrid">
            ${renderThemeGridInner(activeIndex, selectedUnitId, themeSearch)}
          </div>
        </div>
      </details>`;
}

function getTopic() {
  const devs = curDevotionals();
  const stages = curStages();
  const { d, key } = activeDevotional();
  if (discussionSource === "result" && getProfile()) {
    const p = getProfile();
    const s = getStage();
    const si = stages.indexOf(s);
    const sd = devs[p[7][si][0]];
    return {
      title: `${state.type} ${p[0]} · ${s.name}`,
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
    extra: t(
      "這段經文在你目前的人生階段有什麼具體應用？",
      "How does this passage apply specifically to your current season of life?"
    ),
    thought: d.thought,
    key
  };
}

function viewDiscuss() {
  const stages = curStages();
  if (discussionSource === "result" && !getProfile()) discussionSource = "daily";
  const topic = getTopic();
  const stageSwitcher = discussionSource === "result" && getProfile()
    ? `
      <div class="stage-pills" role="group" aria-label="${t("切換討論人生階段", "Switch life stage for discussion")}">
        ${stages.map((s) => `
          <button type="button" class="stage-pill ${state.stage === s.id ? "active" : ""}" data-action="discussStage" data-stage="${s.id}" aria-pressed="${state.stage === s.id}">${esc(s.icon)} ${esc(s.name)}</button>`).join("")}
      </div>`
    : "";

  const notesHtml = !state.notes.length
    ? `<div class="empty" style="padding:24px">${t("還沒有討論筆記，寫下你的第一個領受吧。", "No discussion notes yet. Write down your first reflection.")}</div>`
    : `
      <div class="note-list">
        ${state.notes.map((n) => {
          if (editingNoteId === n.id) {
            return `
              <article class="note-item">
                <small>${esc(n.date)} · ${esc(n.title)}${t("（編輯中）", " (editing)")}</small>
                <textarea class="field" id="editNoteField" maxlength="3000" style="margin:8px 0 10px">${esc(n.text)}</textarea>
                <div class="btns">
                  ${btn(t("取消", "Cancel"), "cancelEditNote", "secondary small-btn")}
                  ${btn(t("儲存修改", "Save Changes"), "saveEditNote", "small-btn", `data-id="${esc(n.id)}"`)}
                </div>
              </article>`;
          }
          return `
            <article class="note-item">
              <small>${esc(n.date)} · ${esc(n.title)}</small>
              <p>${esc(n.text)}</p>
              <div class="btns">
                ${btn(t("編輯", "Edit"), "editNote", "ghost small-btn", `data-id="${esc(n.id)}"`)}
                ${btn(t("分享", "Share"), "shareNote", "secondary small-btn", `data-id="${esc(n.id)}"`)}
                ${btn(t("刪除", "Delete"), "deleteNote", "danger-ghost small-btn", `data-id="${esc(n.id)}"`)}
              </div>
            </article>`;
        }).join("")}
      </div>`;

  return `
    <div class="container">
      ${pageHead(
        t("小組討論題本 · 本機筆記", "Group Discussion Guide · Local Notes"),
        t("一起討論與分享", "Discuss & Share Together"),
        t(
          "挑選經文討論題並複製分享給家庭、朋友或教會小組。此頁撰寫的討論筆記僅保存於您的本機瀏覽器，非公開留言板或雲端同步聊天室。",
          "Pick Scripture discussion prompts to share with family, friends, or your small group. Notes written here are stored locally in your browser—not a public forum or cloud chat."
        )
      )}
      <div class="discuss-layout">
        <section class="card">
          <h2 style="font-size:1.52rem;margin:0 0 6px">${t("今天的討論題", "Today's Discussion Topic")}</h2>
          <div class="topic-selector" role="group" aria-label="${t("選擇討論主題來源", "Choose discussion topic source")}">
            <button type="button" data-action="selectTopic" data-source="daily" aria-pressed="${discussionSource === "daily"}" class="${discussionSource === "daily" ? "active" : ""}">${t("每日經文", "Daily Scripture")}</button>
            <button type="button" data-action="selectTopic" data-source="result" aria-pressed="${discussionSource === "result"}" class="${discussionSource === "result" ? "active" : ""}">${t("性格與人生階段", "Personality & Stage")}</button>
          </div>
          ${stageSwitcher}
          <div class="topic-box">
            <div class="eyebrow">${esc(topic.title)} · ${esc(topic.ref)}</div>
            <h3>${isEn() ? `“${esc(topic.verse)}”` : `「${esc(topic.verse)}」`}</h3>
            <p>${esc(topic.thought)}</p>
          </div>
          <div class="list-item">
            <strong>${t("討論問題一", "Discussion Question 1")}</strong>
            <p>${esc(topic.question)}</p>
          </div>
          <div class="list-item">
            <strong>${t("討論問題二", "Discussion Question 2")}</strong>
            <p>${esc(topic.extra)}</p>
          </div>
          <div class="btns" style="margin:22px 0 8px">
            ${btn(t("分享討論題（IG / FB）", "Share Topic (IG / FB)"), "shareTopic")}
            ${btn(t("複製討論題文字", "Copy Topic Text"), "copyTopic", "secondary")}
          </div>
          <div class="list-item">
            <h3>${t("留下我的想法", "Write My Thoughts")}</h3>
            <p class="muted" style="font-size:.9rem;margin-bottom:6px">${t("記下討論中的領受、想問的問題或代禱事項。", "Capture takeaways, open questions, or prayer requests from your conversation.")}</p>
            <label class="form-label" for="discussionNote" style="margin-top:6px">${t("討論筆記", "Discussion Note")}</label>
            <textarea id="discussionNote" class="field" maxlength="3000" placeholder="${t("我從這段經文想到……", "What stood out to me in this passage...")}"></textarea>
            <div class="char-counter-row">
              <span>${t("保存於本機瀏覽器，支援後續編輯", "Saved locally in this browser; editable anytime")}</span>
              <span id="discussionCount">0 / 3000</span>
            </div>
            <div class="btns" style="margin-top:12px">
              ${btn(t("儲存討論筆記", "Save Discussion Note"), "saveDiscussion")}
            </div>
          </div>
        </section>

        <aside class="daily-aside">
          <section class="card">
            <h3 style="margin-bottom:6px;font-family:var(--font-serif)">${t(`我的討論紀錄（${state.notes.length}）`, `My Discussion Notes (${state.notes.length})`)}</h3>
            <p class="muted" style="font-size:.89rem;margin-bottom:0">${t(
              "紀錄僅存於本機瀏覽器，可主動分享至 Instagram、Facebook、LINE 或其他社群軟體。",
              "Saved strictly in your browser. You can share any note to Instagram, Facebook, or messaging apps whenever you choose."
            )}</p>
            ${notesHtml}
          </section>

          <section class="card card-tinted">
            <h3 style="margin-bottom:14px;font-family:var(--font-serif)">${t("健康的屬靈對話", "Healthy Faith Conversations")}</h3>
            <div class="steps">
              <div class="step">
                <div class="step-icon" aria-hidden="true">♡</div>
                <div>
                  <h3>${t("尊重差異與界線", "Respect Differences & Boundaries")}</h3>
                  <p>${t("不以性格標籤評斷他人，不強迫任何人分享私密內容。", "Never judge others by personality labels, and never pressure anyone to share private matters.")}</p>
                </div>
              </div>
              <div class="step">
                <div class="step-icon" aria-hidden="true">✧</div>
                <div>
                  <h3>${t("以完整聖經為中心", "Stay Centered on Whole Scripture")}</h3>
                  <p>${t("一起讀完整段落、理解上下文，帶著謙卑彼此聆聽。", "Read full passages in context and listen to one another with humility.")}</p>
                </div>
              </div>
              <div class="step">
                <div class="step-icon" aria-hidden="true">❋</div>
                <div>
                  <h3>${t("彼此代禱與同行", "Pray & Walk Together")}</h3>
                  <p>${t("讓每次交流以真誠的祝福、代禱與一個小行動結尾。", "Close each gathering with sincere blessing, prayer, and one small step.")}</p>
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
    profileNavLink.textContent = state.type
      ? `${t("我的導讀", "My Guide")} · ${state.type}`
      : t("我的導讀", "My Guide");
  }

  const titles = isEn()
    ? {
        home: "Journey in Light | Personality × Scripture × Life",
        explore: "Explore | Journey in Light",
        result: "My Guide | Journey in Light",
        daily: "Daily Devotional | Journey in Light",
        discuss: "Discuss | Journey in Light",
        notfound: "Page Not Found | Journey in Light"
      }
    : {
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
  const meta = curSiteMeta();
  if (isEn()) {
    return `[Journey in Light | ${d.title}]\n“${d.verse}”\n— ${d.ref} (WEB-style English excerpt)\n\nReflection: ${d.thought}\nQuestion: ${d.q}\nStep: ${d.act}\n\nWebsite: ${meta.canonicalUrl}en/\n© 2026 Journey in Light (光的旅程) · Tom Chen`;
  }
  return `【光的旅程｜${d.title}】\n「${d.verse}」\n— ${d.ref}（中文和合本經文摘錄）\n\n導讀：${d.thought}\n反思：${d.q}\n行動：${d.act}\n\n網站：${SITE_META.canonicalUrl}\n© 2026 光的旅程 JOURNEY IN LIGHT · Tom Chen`;
}

function formatGuideLines(guide) {
  if (!guide) return "";
  if (isEn()) {
    const strengthsLines = guide.strengths.map((item, i) => `${i + 1}. ${item.title}: ${item.desc}`).join("\n");
    const attitudeLines = guide.attitudes.map((item, i) => `${i + 1}. ${item.title}: ${item.desc}`).join("\n");
    return `[Using Your Strengths · 5 Practical Ways]\n${strengthsLines}\n\n[Attitude Reminders · 5 Gentle Safeguards]\n${attitudeLines}`;
  }
  const strengthsLines = guide.strengths.map((item, i) => `${i + 1}. ${item.title}：${item.desc}`).join("\n");
  const attitudeLines = guide.attitudes.map((item, i) => `${i + 1}. ${item.title}：${item.desc}`).join("\n");
  return `【善用個性優勢・5 個實踐方向】\n${strengthsLines}\n\n【生活態度的提醒・5 個溫柔守望】\n${attitudeLines}`;
}

function shareUrlForType(type, stageId = "", name = "") {
  const profiles = curProfiles();
  const stages = curStages();
  const slug = String(type || "").toLowerCase();
  const base = SITE_META.canonicalUrl.endsWith("/") ? SITE_META.canonicalUrl : `${SITE_META.canonicalUrl}/`;
  if (!slug || !profiles[type]) return isEn() ? `${base}en/` : base;
  const params = new URLSearchParams();
  if (isEn()) params.set("lang", "en");
  if (stageId && stages.some((s) => s.id === stageId)) params.set("stage", stageId);
  if (name) params.set("name", String(name).trim().slice(0, 30));
  const qs = params.toString();
  return `${base}share/${slug}.html${qs ? `?${qs}` : ""}`;
}

function typeGuideText(ctx = null) {
  const type = ctx?.type || state.type;
  const p = getProfile(type);
  const guide = getTypeGuide(type);
  if (!p || !guide) return "";
  if (isEn()) {
    return `[Journey in Light | ${type} ${p[0]} · 5+5 Daily Guide]\n\n${formatGuideLines(guide)}\n\nShare preview: ${shareUrlForType(type)}\n© 2026 Journey in Light (光的旅程) · Tom Chen`;
  }
  return `【光的旅程｜${type} ${p[0]}・5+5 日常實踐指南】\n\n${formatGuideLines(guide)}\n\n分享預覽頁：${shareUrlForType(type)}\n© 2026 光的旅程 JOURNEY IN LIGHT · Tom Chen`;
}

function resultText(withStage = false, ctx = null) {
  const stages = curStages();
  const devs = curDevotionals();
  const type = ctx?.type || state.type;
  const stageId = ctx?.stageId || state.stage;
  const p = getProfile(type);
  if (!p) return "";
  const s = getStage(stageId);
  const si = stages.indexOf(s);
  const d = devs[p[4]];
  const sD = devs[p[7][si][0]];
  const guide = getTypeGuide(type);
  const guideBlock = guide ? `\n\n${formatGuideLines(guide)}` : "";
  const shareUrl = shareUrlForType(type, withStage ? stageId : "", ctx?.name || "");
  if (isEn()) {
    const intro = `[Journey in Light | ${type} ${p[0]}]\n${p[1]}\n\nStrengths: ${p[2]}\nGrowth Reminders: ${p[3]}\nDirection in Faith: ${p[5]}\n“${d.verse}” — ${d.ref}\n\nReflection: ${p[6]}${guideBlock}`;
    const tail = `\n\n(Informal self-reflection tool—not a psychological test or medical diagnosis.)\n${type} guide link: ${shareUrl}\n© 2026 Journey in Light (光的旅程) · Tom Chen`;
    if (!withStage) return intro + tail;
    return `${intro}\n\n${s.name} · ${s.theme}\n${p[7][si][1]}\n“${sD.verse}” — ${sD.ref}\nDiscussion: ${s.question}\nThis Week's Practice: ${s.practice}${tail}`;
  }
  const intro = `【光的旅程｜${type} ${p[0]}】\n${p[1]}\n\n優勢：${p[2]}\n成長提醒：${p[3]}\n信仰方向：${p[5]}\n「${d.verse}」— ${d.ref}\n\n默想問題：${p[6]}${guideBlock}`;
  const tail = `\n\n（非正式自我反思工具，非心理測驗或醫療診斷）\n${type} 專屬導讀連結：${shareUrl}\n© 2026 光的旅程 JOURNEY IN LIGHT · Tom Chen`;
  if (!withStage) return intro + tail;
  return `${intro}\n\n${s.name}・${s.theme}\n${p[7][si][1]}\n「${sD.verse}」— ${sD.ref}\n討論：${s.question}\n本週實踐：${s.practice}${tail}`;
}

function topicText() {
  const topic = getTopic();
  if (isEn()) {
    return `[Journey in Light | Discuss Together]\n${topic.title} · ${topic.ref}\n“${topic.verse}”\n\nReflection: ${topic.thought}\n\n1. ${topic.question}\n2. ${topic.extra}\n\nLet's share reflections and pray for one another.\nWebsite: ${SITE_META.canonicalUrl}en/\n© 2026 Journey in Light (光的旅程) · Tom Chen`;
  }
  return `【光的旅程｜一起討論】\n${topic.title} · ${topic.ref}\n「${topic.verse}」\n\n導讀：${topic.thought}\n\n1. ${topic.question}\n2. ${topic.extra}\n\n一起分享領受與代禱。\n網站：${SITE_META.canonicalUrl}\n© 2026 光的旅程 JOURNEY IN LIGHT · Tom Chen`;
}

function buildShareLink(type, stageId, name) {
  const stages = curStages();
  const slug = String(type || "").toLowerCase();
  if (location.protocol === "file:") {
    const base = location.href.split("#")[0];
    const params = new URLSearchParams({ type, stage: stageId });
    if (isEn()) params.set("lang", "en");
    if (name) params.set("name", name);
    return `${base}#result?${params.toString()}`;
  }
  const cleanUrl = location.href.split("#")[0].split("?")[0];
  const dirBase = cleanUrl.endsWith("/") ? cleanUrl : cleanUrl.replace(/[^/]*$/, "");
  const params = new URLSearchParams();
  if (isEn()) params.set("lang", "en");
  if (stageId && stages.some((s) => s.id === stageId)) params.set("stage", stageId);
  if (name) params.set("name", String(name).trim().slice(0, 30));
  const qs = params.toString();
  return `${dirBase}share/${slug}.html${qs ? `?${qs}` : ""}`;
}

const feedbackTimers = new WeakMap();

function flashButtonFeedback(btnEl, label = null) {
  const displayLabel = label || t("✓ 已複製到剪貼簿", "✓ Copied to clipboard");
  if (!btnEl || typeof btnEl.textContent !== "string") return;
  if (!btnEl.dataset.origLabel) btnEl.dataset.origLabel = btnEl.textContent;
  btnEl.dataset.copied = "true";
  btnEl.textContent = displayLabel;
  const prev = feedbackTimers.get(btnEl);
  if (prev) clearTimeout(prev);
  const timer = setTimeout(() => {
    btnEl.textContent = btnEl.dataset.origLabel;
    delete btnEl.dataset.copied;
    feedbackTimers.delete(btnEl);
  }, 2200);
  feedbackTimers.set(btnEl, timer);
}

async function copyText(text, successMsg = null, triggerBtn = null) {
  const msg = successMsg || t("已複製到剪貼簿，可直接貼到 LINE 或社群軟體。", "Copied to clipboard. Ready to paste into any app.");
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
    if (triggerBtn) flashButtonFeedback(triggerBtn, t("✓ 已複製到剪貼簿", "✓ Copied to clipboard"));
    showToast(msg);
  } catch {
    showToast(t(`無法自動複製，請手動複製：${text.slice(0, 60)}`, `Could not copy automatically. Please copy manually: ${text.slice(0, 60)}`));
  }
}

async function shareText(text, title = null, triggerBtn = null, url = "") {
  const shareTitle = title || t("光的旅程", "Journey in Light");
  try {
    if (navigator.share) {
      const payload = { title: shareTitle, text };
      if (url && /^https?:\/\//i.test(url)) payload.url = url;
      await navigator.share(payload);
      if (triggerBtn) flashButtonFeedback(triggerBtn, t("✓ 已分享", "✓ Shared"));
      showToast(t("分享已完成。", "Shared successfully."));
      return;
    }
  } catch (err) {
    if (err && err.name === "AbortError") return;
  }
  await copyText(
    text,
    t("已複製分享文字到剪貼簿，可直接貼到 LINE 或社群軟體。", "Share text copied to clipboard. Ready to paste into any app."),
    triggerBtn
  );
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

function tokenizeWrapText(paragraph) {
  const tokens = [];
  const re = /[A-Za-z0-9'’‘“”".,;:!?()[\]{}&—–/-]+|\s+|./gu;
  let match;
  while ((match = re.exec(paragraph)) !== null) {
    tokens.push(match[0]);
  }
  return tokens;
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 10) {
  const paragraphs = String(text || "").split("\n");
  let lineCount = 0;

  const drawClipped = (lineText) => {
    let clipped = lineText.trimEnd();
    while (clipped.length > 1 && ctx.measureText(`${clipped}…`).width > maxWidth) {
      if (/\s/.test(clipped)) {
        const next = clipped.replace(/\s+\S*$/, "");
        clipped = next && next !== clipped ? next.trimEnd() : clipped.slice(0, -1);
      } else {
        clipped = clipped.slice(0, -1);
      }
    }
    ctx.fillText(`${clipped}…`, x, y);
    return y + lineHeight;
  };

  for (let pIdx = 0; pIdx < paragraphs.length; pIdx++) {
    const para = paragraphs[pIdx];
    if (!para.trim()) {
      y += lineHeight * 0.65;
      if (lineCount >= maxLines) return y;
      continue;
    }

    const tokens = tokenizeWrapText(para);
    let line = "";

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (/^\s+$/.test(tok)) {
        if (!line) continue;
        if (ctx.measureText(line + " ").width <= maxWidth) {
          line += " ";
        }
        continue;
      }

      const candidate = line + tok;
      if (ctx.measureText(candidate).width <= maxWidth) {
        line = candidate;
        continue;
      }

      if (line.trim()) {
        if (lineCount + 1 >= maxLines) {
          return drawClipped(line);
        }
        ctx.fillText(line.trimEnd(), x, y);
        y += lineHeight;
        lineCount++;
        line = "";
      }

      // If a single token is wider than maxWidth, split by characters
      if (ctx.measureText(tok).width > maxWidth) {
        const chars = Array.from(tok);
        for (let ci = 0; ci < chars.length; ci++) {
          const ch = chars[ci];
          if (ctx.measureText(line + ch).width > maxWidth && line) {
            if (lineCount + 1 >= maxLines) {
              return drawClipped(line);
            }
            ctx.fillText(line, x, y);
            y += lineHeight;
            lineCount++;
            line = ch;
          } else {
            line += ch;
          }
        }
      } else {
        line = tok;
      }
    }

    if (line.trim() && lineCount < maxLines) {
      const hasMoreContent = paragraphs.slice(pIdx + 1).some((p) => p.trim());
      if (hasMoreContent && lineCount + 1 >= maxLines) {
        return drawClipped(line);
      }
      ctx.fillText(line.trimEnd(), x, y);
      y += lineHeight;
      lineCount++;
    }
    if (lineCount >= maxLines) return y;
  }

  return y;
}

function fitFontSize(ctx, text, maxWidth, startSize, minSize, weight, family) {
  let size = startSize;
  while (size > minSize) {
    ctx.font = `${weight} ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) return size;
    size -= 2;
  }
  return minSize;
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
  ctx.font = `600 ${Math.round(size * 0.46)}px "Noto Serif TC", Georgia, serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(isEn() ? "✦" : "光", x + size / 2 - 2, y + size / 2);
}

function drawPillBadge(ctx, text, cx, y, bgColor, strokeColor, textColor, font = null, padX = 24, height = 40) {
  const pillFont = font || `700 20px ${isEn() ? 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' : '"PingFang TC", "Microsoft JhengHei", "Noto Sans CJK TC", system-ui, sans-serif'}`;
  ctx.font = pillFont;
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
  const en = isEn();
  const stages = curStages();
  const devs = curDevotionals();
  const p = getProfile(ctxInfo.type);
  if (!p) return null;
  const s = getStage(ctxInfo.stageId);
  const si = stages.indexOf(s);
  const d = withStage ? devs[p[7][si][0]] : devs[p[4]];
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

  const sansFont = en
    ? 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    : '"PingFang TC", "Microsoft JhengHei", "Noto Sans CJK TC", system-ui, sans-serif';
  const serifFont = en
    ? 'Georgia, "Times New Roman", "Palatino Linotype", serif'
    : '"Noto Serif TC", "Songti TC", serif';
  const baseUrl = SITE_META.canonicalUrl.endsWith("/") ? SITE_META.canonicalUrl : `${SITE_META.canonicalUrl}/`;
  const displayUrl = en ? `${baseUrl}en/` : baseUrl;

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
    ctx.font = `600 300px ${serifFont}`;
    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillText(en ? "✦" : "光", W - 46, 120);

    // Header brand row
    drawBrandEmblem(ctx, logoImg, 84, 148, 72);
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#f2dca2";
    ctx.font = '600 20px Georgia, "Times New Roman", serif';
    ctx.fillText(en ? "JOURNEY IN LIGHT" : "JOURNEY IN LIGHT · 光的旅程", 172, 160);
    ctx.fillStyle = "rgba(220, 232, 224, 0.88)";
    ctx.font = `500 18px ${sansFont}`;
    ctx.fillText(en ? "Personality × Scripture × Life" : "性格 × 聖經 × 人生", 172, 188);

    // Right gold badge
    drawPillBadge(
      ctx,
      withStage ? (en ? `${s.name} Guide` : `${s.name}導讀`) : (en ? "Life Title Guide" : "生命稱號導讀"),
      W - 196,
      164,
      "rgba(242, 220, 162, 0.14)",
      "rgba(242, 220, 162, 0.55)",
      "#faeac0",
      `700 ${en ? 17 : 19}px ${sansFont}`,
      20,
      38
    );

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
    drawPillBadge(ctx, `${ctxInfo.type} · ${s.name}`, W / 2, 514, "rgba(11, 43, 31, 0.72)", "rgba(242, 220, 162, 0.6)", "#faeac0", `700 ${en ? 18 : 20}px ${sansFont}`, 20, 36);

    // Centered greeting, title & summary
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#efd79f";
    ctx.font = `700 ${en ? 22 : 24}px ${sansFont}`;
    const greeting = ctxInfo.name
      ? (en ? `${ctxInfo.name}’s Life Title` : `${ctxInfo.name} 的生命稱號`)
      : (en ? "My Life Title" : "我的生命稱號");
    ctx.fillText(greeting, W / 2, 590);

    const titleSize = fitFontSize(ctx, p[0], W - 140, en ? 62 : 74, en ? 38 : 54, "600", serifFont);
    ctx.fillStyle = "#fffdf8";
    ctx.font = `600 ${titleSize}px ${serifFont}`;
    ctx.fillText(p[0], W / 2, 636 + Math.round(((en ? 62 : 74) - titleSize) / 2));

    ctx.fillStyle = "#c79d52";
    ctx.fillRect(W / 2 - 68, 722, 136, 4);

    ctx.fillStyle = "rgba(232, 242, 235, 0.94)";
    ctx.font = `500 ${en ? 22 : 25}px ${sansFont}`;
    wrapCanvasText(ctx, p[1], W / 2, 742, W - 170, en ? 32 : 36, 2);

    // Framed Scripture Card
    drawRoundedRect(ctx, 76, 868, W - 152, 344, 24);
    ctx.fillStyle = "#eef2e8";
    ctx.fill();
    ctx.strokeStyle = "rgba(23, 73, 60, 0.16)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#245c49";
    ctx.font = `700 ${en ? 20 : 22}px ${sansFont}`;
    ctx.fillText(withStage ? (en ? `${s.name} Scripture` : `${s.name}導讀經文`) : (en ? "Core Guiding Scripture" : "核心導讀經文"), 116, 902);

    ctx.fillStyle = "#0f3229";
    ctx.font = `600 ${en ? 31 : 38}px ${serifFont}`;
    const verseStr = en ? `“${d.verse}”` : `「${d.verse}」`;
    const vy = wrapCanvasText(ctx, verseStr, 116, 948, W - 232, en ? 45 : 58, en ? 4 : 3);

    ctx.fillStyle = "#245c49";
    ctx.font = `700 ${en ? 19 : 22}px ${sansFont}`;
    ctx.fillText(
      en ? `— ${d.ref} · ${d.title} (WEB)` : `— ${d.ref} · ${d.title}（中文和合本）`,
      116,
      Math.min(Math.max(vy + 14, 1140), 1168)
    );

    // Strengths & Growth Card
    drawRoundedRect(ctx, 76, 1236, W - 152, 206, 22);
    ctx.fillStyle = "#fffdf8";
    ctx.fill();
    ctx.strokeStyle = "rgba(23, 73, 60, 0.14)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#163028";
    ctx.font = `700 ${en ? 21 : 24}px ${sansFont}`;
    ctx.fillText(en ? "Strengths" : "優勢特質", 114, 1268);
    ctx.fillStyle = "#4c6057";
    ctx.font = `500 ${en ? 21 : 24}px ${sansFont}`;
    wrapCanvasText(ctx, p[2], en ? 256 : 244, 1268, W - (en ? 368 : 356), en ? 30 : 34, en ? 2 : 1);

    ctx.fillStyle = "#163028";
    ctx.font = `700 ${en ? 21 : 24}px ${sansFont}`;
    ctx.fillText(en ? "Growth" : "成長提醒", 114, en ? 1344 : 1338);
    ctx.fillStyle = "#4c6057";
    ctx.font = `500 ${en ? 21 : 24}px ${sansFont}`;
    wrapCanvasText(ctx, p[3], en ? 256 : 244, en ? 1344 : 1338, W - (en ? 368 : 356), en ? 30 : 35, 2);

    // Current Life Stage Box
    drawRoundedRect(ctx, 76, 1466, W - 152, 190, 22);
    ctx.fillStyle = "#fffdf8";
    ctx.fill();
    ctx.strokeStyle = "rgba(199, 157, 82, 0.58)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#755215";
    ctx.font = `700 ${en ? 21 : 23}px ${sansFont}`;
    ctx.fillText(`${s.icon} ${s.name} · ${s.theme}`, 114, 1496);
    ctx.fillStyle = "#2d453b";
    ctx.font = `500 ${en ? 22 : 25}px ${sansFont}`;
    wrapCanvasText(ctx, tailored[1], 114, 1536, W - 228, en ? 31 : 36, 3);

    // Bottom safe-zone footer (above IG bottom ~140px bar)
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#4c6057";
    ctx.font = `500 ${en ? 16 : 18}px ${sansFont}`;
    ctx.fillText(
      en
        ? "Informal reflection tool · © 2026 Journey in Light (光的旅程) · Tom Chen"
        : "非正式自我反思工具 · © 2026 光的旅程 JOURNEY IN LIGHT · Tom Chen",
      W / 2,
      1678
    );
    ctx.fillStyle = "#245c49";
    ctx.font = `600 17px ${sansFont}`;
    ctx.fillText(displayUrl, W / 2, 1706);

    drawPillBadge(
      ctx,
      en ? "✦ Add an IG Link Sticker to invite a friend" : "✦ 可加上 IG「連結貼紙」邀請好友探索",
      W / 2,
      1738,
      "#eef2e8",
      "rgba(199, 157, 82, 0.58)",
      "#17493c",
      `700 ${en ? 17 : 18}px ${sansFont}`,
      24,
      38
    );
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
  ctx.fillText(en ? "JOURNEY IN LIGHT" : "JOURNEY IN LIGHT · 光的旅程", 172, 86);
  ctx.fillStyle = "rgba(220, 232, 224, 0.88)";
  ctx.font = `500 18px ${sansFont}`;
  ctx.fillText(en ? "Personality × Scripture × Life" : "性格 × 聖經 × 人生", 172, 114);

  if (portraitImg) {
    drawRoundedRect(ctx, 718, 122, 286, 260, 28);
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    ctx.fill();
    ctx.strokeStyle = "rgba(242, 220, 162, 0.42)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.drawImage(portraitImg, 728, 146, 266, 213);
  }

  const textMaxW = portraitImg ? W - 462 : W - 168;
  ctx.fillStyle = "#efd79f";
  ctx.font = `700 ${en ? 21 : 24}px ${sansFont}`;
  const greeting = ctxInfo.name
    ? (en ? `${ctxInfo.name}’s Life Title` : `${ctxInfo.name} 的生命稱號`)
    : (en ? "My Life Title" : "我的生命稱號");
  ctx.fillText(`${greeting} · ${ctxInfo.type}`, 84, 188);

  if (en) {
    ctx.fillStyle = "#fffdf8";
    ctx.font = `600 46px ${serifFont}`;
    const afterTitleY = wrapCanvasText(ctx, p[0], 84, 228, textMaxW, 54, 2);
    ctx.fillStyle = "#c79d52";
    ctx.fillRect(84, afterTitleY + 6, 124, 4);
    ctx.fillStyle = "rgba(230, 240, 233, 0.92)";
    ctx.font = `500 22px ${sansFont}`;
    wrapCanvasText(ctx, p[1], 84, afterTitleY + 24, textMaxW, 30, 2);
  } else {
    ctx.fillStyle = "#fffdf8";
    ctx.font = `600 72px ${serifFont}`;
    ctx.fillText(p[0], 84, 240);

    ctx.fillStyle = "#c79d52";
    ctx.fillRect(84, 342, 130, 4);

    ctx.fillStyle = "rgba(230, 240, 233, 0.92)";
    ctx.font = `500 26px ${sansFont}`;
    wrapCanvasText(ctx, p[1], 84, 368, textMaxW, 38, 2);
  }

  // Scripture card
  drawRoundedRect(ctx, 76, 496, W - 152, 286, 22);
  ctx.fillStyle = "#eef2e8";
  ctx.fill();
  ctx.strokeStyle = "rgba(23, 73, 60, 0.16)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#245c49";
  ctx.font = `700 ${en ? 20 : 21}px ${sansFont}`;
  ctx.fillText(withStage ? (en ? `${s.name} Scripture` : `${s.name}導讀經文`) : (en ? "Core Guiding Scripture" : "核心導讀經文"), 116, 528);

  ctx.fillStyle = "#0f3229";
  ctx.font = `600 ${en ? 29 : 35}px ${serifFont}`;
  const vy = wrapCanvasText(ctx, en ? `“${d.verse}”` : `「${d.verse}」`, 116, 570, W - 232, en ? 41 : 52, en ? 4 : 3);

  ctx.fillStyle = "#245c49";
  ctx.font = `700 ${en ? 19 : 22}px ${sansFont}`;
  ctx.fillText(
    en ? `— ${d.ref} · ${d.title} (WEB)` : `— ${d.ref} · ${d.title}（中文和合本）`,
    116,
    Math.min(Math.max(vy + 10, 728), 740)
  );

  // Strengths & Growth
  ctx.fillStyle = "#163028";
  ctx.font = `700 ${en ? 21 : 24}px ${sansFont}`;
  ctx.fillText(en ? "Strengths" : "優勢特質", 84, 816);
  ctx.fillStyle = "#4c6057";
  ctx.font = `500 ${en ? 21 : 24}px ${sansFont}`;
  wrapCanvasText(ctx, p[2], en ? 228 : 216, 816, W - (en ? 312 : 300), en ? 30 : 34, en ? 2 : 1);

  ctx.fillStyle = "#163028";
  ctx.font = `700 ${en ? 21 : 24}px ${sansFont}`;
  ctx.fillText(en ? "Growth" : "成長提醒", 84, 892);
  ctx.fillStyle = "#4c6057";
  ctx.font = `500 ${en ? 21 : 24}px ${sansFont}`;
  wrapCanvasText(ctx, p[3], en ? 228 : 216, 892, W - (en ? 312 : 300), en ? 30 : 36, 2);

  // Current Life Stage Box
  drawRoundedRect(ctx, 76, 986, W - 152, 188, 20);
  ctx.fillStyle = "#fffdf8";
  ctx.fill();
  ctx.strokeStyle = "rgba(199, 157, 82, 0.55)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#755215";
  ctx.font = `700 ${en ? 21 : 22}px ${sansFont}`;
  ctx.fillText(`${s.icon} ${s.name} · ${s.theme}`, 114, 1020);
  ctx.fillStyle = "#2d453b";
  ctx.font = `500 ${en ? 22 : 24}px ${sansFont}`;
  wrapCanvasText(ctx, tailored[1], 114, 1060, W - 228, en ? 31 : 36, en ? 3 : 2);

  // Footer
  ctx.fillStyle = "#4c6057";
  ctx.font = `500 ${en ? 17 : 18}px ${sansFont}`;
  ctx.fillText(
    en
      ? "Informal self-reflection tool—not a clinical test or medical diagnosis."
      : "非正式自我反思工具，非臨床心理測驗或醫療診斷。",
    84,
    1210
  );
  ctx.fillStyle = "#163028";
  ctx.font = `700 ${en ? 18 : 19}px ${sansFont}`;
  ctx.fillText(
    en
      ? "© 2026 Journey in Light (光的旅程) · Tom Chen"
      : "© 2026 光的旅程 JOURNEY IN LIGHT · 版權所有 Tom Chen",
    84,
    1242
  );
  ctx.fillStyle = "#245c49";
  ctx.font = `600 17px ${sansFont}`;
  ctx.fillText(displayUrl, 84, 1272);

  return canvas;
}

async function renderVerseCardCanvas(cardData, format = "story") {
  const en = isEn();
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

  const sansFont = en
    ? 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
    : '"PingFang TC", "Microsoft JhengHei", "Noto Sans CJK TC", system-ui, sans-serif';
  const serifFont = en
    ? 'Georgia, "Times New Roman", "Palatino Linotype", serif'
    : '"Noto Serif TC", "Songti TC", serif';
  const baseUrl = SITE_META.canonicalUrl.endsWith("/") ? SITE_META.canonicalUrl : `${SITE_META.canonicalUrl}/`;
  const displayUrl = en ? `${baseUrl}en/` : baseUrl;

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
  ctx.font = `600 320px ${serifFont}`;
  ctx.textAlign = "right";
  ctx.textBaseline = "top";
  ctx.fillText(en ? "✦" : "光", W - 40, isStory ? 100 : 40);

  if (isStory) {
    // Header inside top safe zone (y >= 152)
    drawBrandEmblem(ctx, logoImg, 84, 152, 72);
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#f2dca2";
    ctx.font = '600 20px Georgia, "Times New Roman", serif';
    ctx.fillText(en ? "JOURNEY IN LIGHT" : "JOURNEY IN LIGHT · 光的旅程", 172, 162);
    ctx.fillStyle = "rgba(220, 232, 224, 0.88)";
    ctx.font = `500 18px ${sansFont}`;
    ctx.fillText(en ? "Personality × Scripture × Life" : "性格 × 聖經 × 人生", 172, 190);

    drawPillBadge(ctx, cardData.badge || t("每日靈修", "Daily Devotional"), W / 2, 252, "rgba(242, 220, 162, 0.14)", "rgba(242, 220, 162, 0.58)", "#faeac0", `700 ${en ? 18 : 20}px ${sansFont}`, 24, 40);

    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#fffdf8";
    ctx.font = `600 ${en ? 42 : 48}px ${serifFont}`;
    wrapCanvasText(ctx, cardData.title || t("今日經文", "Today's Scripture"), W / 2, 314, W - 180, en ? 54 : 62, 2);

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
    ctx.font = `600 ${en ? 35 : 40}px ${serifFont}`;
    const vy = wrapCanvasText(ctx, en ? `“${cardData.verse}”` : `「${cardData.verse}」`, 124, 542, W - 248, en ? 54 : 66, en ? 7 : 6);

    ctx.fillStyle = "#245c49";
    ctx.font = `700 ${en ? 21 : 24}px ${sansFont}`;
    ctx.fillText(
      en ? `— ${cardData.ref} (WEB)` : `— ${cardData.ref}（中文和合本）`,
      124,
      Math.min(Math.max(vy + 22, 990), 1018)
    );

    // Translucent smoky emerald reflection/note card
    drawRoundedRect(ctx, 76, 1108, W - 152, 476, 24);
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    ctx.fill();
    ctx.strokeStyle = "rgba(242, 220, 162, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#faeac0";
    ctx.font = `700 ${en ? 22 : 24}px ${sansFont}`;
    ctx.fillText(cardData.subLabel || t("導讀默想", "Reflection"), 120, 1144);

    ctx.fillStyle = "rgba(246, 249, 245, 0.96)";
    ctx.font = `500 ${en ? 24 : 27}px ${sansFont}`;
    wrapCanvasText(ctx, cardData.subText || "", 120, 1194, W - 240, en ? 36 : 44, en ? 9 : 7);

    // Bottom safe-zone footer
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = "rgba(220, 232, 224, 0.88)";
    ctx.font = `500 ${en ? 17 : 18}px ${sansFont}`;
    ctx.fillText(
      en ? "© 2026 Journey in Light (光的旅程) · Tom Chen" : "© 2026 光的旅程 JOURNEY IN LIGHT · 版權所有 Tom Chen",
      W / 2,
      1632
    );
    ctx.fillStyle = "#faeac0";
    ctx.font = `600 17px ${sansFont}`;
    ctx.fillText(displayUrl, W / 2, 1664);

    drawPillBadge(
      ctx,
      cardData.footerNote || t("✦ 可加上 IG「連結貼紙」或分享給好友", "✦ Add an IG Link Sticker or share with a friend"),
      W / 2,
      1712,
      "rgba(242, 220, 162, 0.14)",
      "rgba(242, 220, 162, 0.52)",
      "#faeac0",
      `700 ${en ? 17 : 18}px ${sansFont}`,
      24,
      40
    );
    return canvas;
  }

  // 4:5 Post Card (1080 × 1350)
  drawBrandEmblem(ctx, logoImg, 80, 68, 68);
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillStyle = "#f2dca2";
  ctx.font = '600 20px Georgia, "Times New Roman", serif';
  ctx.fillText(en ? "JOURNEY IN LIGHT" : "JOURNEY IN LIGHT · 光的旅程", 164, 78);
  ctx.fillStyle = "rgba(220, 232, 224, 0.88)";
  ctx.font = `500 18px ${sansFont}`;
  ctx.fillText(en ? "Personality × Scripture × Life" : "性格 × 聖經 × 人生", 164, 106);

  drawPillBadge(ctx, cardData.badge || t("每日靈修", "Daily Devotional"), W - 208, 82, "rgba(242, 220, 162, 0.14)", "rgba(242, 220, 162, 0.58)", "#faeac0", `700 ${en ? 17 : 18}px ${sansFont}`, 20, 38);

  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillStyle = "#fffdf8";
  const postTitleSize = fitFontSize(ctx, cardData.title || t("今日經文", "Today's Scripture"), W - 160, en ? 38 : 42, 26, "600", serifFont);
  ctx.font = `600 ${postTitleSize}px ${serifFont}`;
  ctx.fillText(cardData.title || t("今日經文", "Today's Scripture"), W / 2, 164);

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
  ctx.font = `600 ${en ? 32 : 37}px ${serifFont}`;
  const vy = wrapCanvasText(ctx, en ? `“${cardData.verse}”` : `「${cardData.verse}」`, 120, 324, W - 240, en ? 48 : 58, en ? 6 : 5);

  ctx.fillStyle = "#245c49";
  ctx.font = `700 ${en ? 20 : 22}px ${sansFont}`;
  ctx.fillText(
    en ? `— ${cardData.ref} (WEB)` : `— ${cardData.ref}（中文和合本）`,
    120,
    Math.min(Math.max(vy + 16, 682), 700)
  );

  // Translucent reflection/note box
  drawRoundedRect(ctx, 76, 788, W - 152, 366, 22);
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.fill();
  ctx.strokeStyle = "rgba(242, 220, 162, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#faeac0";
  ctx.font = `700 ${en ? 20 : 22}px ${sansFont}`;
  ctx.fillText(cardData.subLabel || t("導讀默想", "Reflection"), 116, 822);

  ctx.fillStyle = "rgba(246, 249, 245, 0.96)";
  ctx.font = `500 ${en ? 22 : 25}px ${sansFont}`;
  wrapCanvasText(ctx, cardData.subText || "", 116, 866, W - 232, en ? 33 : 40, en ? 7 : 6);

  // Footer
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillStyle = "rgba(220, 232, 224, 0.88)";
  ctx.font = `500 ${en ? 17 : 18}px ${sansFont}`;
  ctx.fillText(
    en ? "© 2026 Journey in Light (光的旅程) · Tom Chen" : "© 2026 光的旅程 JOURNEY IN LIGHT · 版權所有 Tom Chen",
    W / 2,
    1196
  );
  ctx.fillStyle = "#faeac0";
  ctx.font = `600 17px ${sansFont}`;
  ctx.fillText(displayUrl, W / 2, 1228);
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
    showToast(t("產生圖卡失敗，請改用「複製完整文字」或「列印／另存 PDF」。", "Could not generate card image. Try copying the full text or printing to PDF."));
    return;
  }
  const suffix = format === "story" ? t("IG限動", "story") : t("圖卡", "post");
  const baseName = isEn() ? `journey-in-light-${ctxInfo.type.toLowerCase()}-${suffix}.png` : `光的旅程-${ctxInfo.type}-${p[0]}-${suffix}.png`;
  downloadBlob(blob, baseName);
  showToast(t("已下載導讀圖卡 (.png)。", "Card image (.png) downloaded."));
}

function buildSharePayload(kind, opts = {}) {
  const en = isEn();
  const stages = curStages();
  const devs = curDevotionals();
  const base = SITE_META.canonicalUrl.endsWith("/") ? SITE_META.canonicalUrl : `${SITE_META.canonicalUrl}/`;
  const siteUrl = en ? `${base}en/` : base;

  if (kind === "result" || kind === "stage") {
    const withStage = kind === "stage";
    const ctx = opts.ctx || resolveResultContext(parseRoute().query);
    const p = getProfile(ctx.type);
    if (!p) return null;
    const s = getStage(ctx.stageId);
    const si = stages.indexOf(s);
    const d = withStage ? devs[p[7][si][0]] : devs[p[4]];
    const canonicalUrl = shareUrlForType(ctx.type, withStage ? ctx.stageId : "", ctx.name);
    const copyUrl = buildShareLink(ctx.type, withStage ? ctx.stageId : "", ctx.name);
    const titlePrefix = ctx.name ? `${ctx.name} | ` : "";
    const fbQuote = en
      ? `My Journey in Light title is "${ctx.type} · ${p[0]}"${withStage ? ` (${s.name})` : ""}: “${d.verse}” — ${d.ref}`
      : `我在《光的旅程》探索出的生命稱號是「${ctx.type}・${p[0]}」${withStage ? `（${s.name}）` : ""}：「${d.verse}」— ${d.ref}`;
    const socialCaption = en
      ? [
          `${titlePrefix}My Journey in Light title is [${ctx.type} · ${p[0]}]${withStage ? ` (${s.name} · ${s.theme})` : ""}`,
          `“${d.verse}” — ${d.ref}`,
          withStage ? `${s.name} reminder: ${p[7][si][1]}` : p[1],
          "",
          "(Informal self-reflection tool—not a clinical test or medical diagnosis.)",
          `Explore guide: ${canonicalUrl}`,
          `#JourneyInLight #PersonalityExploration #DailyDevotional #Scripture #${ctx.type}`
        ].join("\n")
      : [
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
      title: withStage
        ? t(`分享 ${ctx.type} ${s.name}導讀`, `Share ${ctx.type} ${s.name} Guide`)
        : t(`分享 ${ctx.type} 生命稱號導讀`, `Share ${ctx.type} Life Title Guide`),
      subtitle: `${ctx.type} · ${p[0]}${withStage ? ` · ${s.name}` : ""}${t("｜可一鍵製作 IG / FB 圖卡與連結", " | Create IG / FB cards & links in one click")}`,
      canonicalUrl,
      copyUrl,
      socialCaption,
      fbQuote,
      fullText: resultText(withStage, ctx),
      filenameBase: en
        ? `journey-in-light-${ctx.type.toLowerCase()}${withStage ? `-${s.id}` : ""}`
        : `光的旅程-${ctx.type}-${p[0]}${withStage ? `-${s.name}` : ""}`,
      defaultFormat: "story",
      cardKind: "result",
      ctxInfo: ctx,
      withStage,
      cardData: null,
      fbHint: t(
        `將開啟 Facebook 分享視窗顯示 ${ctx.type} 專屬封面預覽卡，並自動複製貼文文案方便直接貼上。`,
        `Opens Facebook's share window with the ${ctx.type} preview card and copies your caption so you can paste it right in.`
      )
    };
  }

  if (kind === "today" || kind === "daily") {
    const d = opts.d || activeDevotional().d;
    const isToday = kind === "today";
    const fbQuote = en
      ? `“${d.verse}” — ${d.ref} (${d.title})\n${d.thought}`
      : `「${d.verse}」— ${d.ref}（${d.title}）\n${d.thought}`;
    const socialCaption = en
      ? [
          `[Journey in Light | ${isToday ? "Today's Verse" : "Daily Devotional"}] ${d.title}`,
          `“${d.verse}” — ${d.ref}`,
          `Reflection: ${d.thought}`,
          `Small step today: ${d.act}`,
          "",
          siteUrl,
          "#JourneyInLight #DailyDevotional #VerseOfTheDay #Scripture #Faith"
        ].join("\n")
      : [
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
      title: isToday ? t("分享今日經文至 IG / FB", "Share Today's Verse to IG / FB") : t("分享每日靈修至 IG / FB", "Share Daily Devotional to IG / FB"),
      subtitle: `${d.title} · ${d.ref}`,
      canonicalUrl: siteUrl,
      copyUrl: siteUrl,
      socialCaption,
      fbQuote,
      fullText: readingText(d),
      filenameBase: en ? `journey-in-light-devotional` : `光的旅程-${d.title}`,
      defaultFormat: "story",
      cardKind: "verse",
      ctxInfo: null,
      withStage: false,
      cardData: {
        badge: isToday ? t("今日經文", "Today's Verse") : t(`每日靈修 · 單元 ${d.unit}`, `Daily Devotional · Unit ${d.unit}`),
        title: d.title,
        verse: d.verse,
        ref: d.ref,
        subLabel: t("導讀默想與今日小行動", "Reflection & Today's Small Step"),
        subText: en ? `${d.thought}\n\nSmall step today: ${d.act}` : `${d.thought}\n\n今日小行動：${d.act}`,
        footerNote: t("✦ 可加上 IG「連結貼紙」邀請親友一起讀經", "✦ Add an IG Link Sticker to invite friends to read")
      },
      fbHint: t(
        "將開啟 Facebook 分享視窗顯示網站封面預覽卡，並自動複製經文文案方便直接貼上。",
        "Opens Facebook's share window with the preview card and copies your Scripture caption ready to paste."
      )
    };
  }

  if (kind === "journal") {
    const d = opts.d || activeDevotional().d;
    const note = String(opts.journal || "").trim();
    const fbQuote = en
      ? `“${d.verse}” — ${d.ref}\nMy reflection: ${note}`
      : `「${d.verse}」— ${d.ref}\n我的靈修領受：${note}`;
    const socialCaption = en
      ? [
          `[Journey in Light | Journal Entry] ${d.title}`,
          `“${d.verse}” — ${d.ref}`,
          "",
          `My reflection: ${note}`,
          "",
          siteUrl,
          "#JourneyInLight #DevotionalJournal #DailyDevotional #Scripture"
        ].join("\n")
      : [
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
      title: t("分享靈修筆記至 IG / FB", "Share Journal Entry to IG / FB"),
      subtitle: `${d.title} · ${d.ref}${t("（筆記僅渲染於本機圖卡與複製文字）", " (rendered locally only)")}`,
      canonicalUrl: siteUrl,
      copyUrl: siteUrl,
      socialCaption,
      fbQuote,
      fullText: en ? `${readingText(d)}\n\nMy reflection:\n${note}` : `${readingText(d)}\n\n我的靈修領受：\n${note}`,
      filenameBase: en ? "journey-in-light-journal" : `光的旅程-靈修筆記-${d.title}`,
      defaultFormat: "story",
      cardKind: "verse",
      ctxInfo: null,
      withStage: false,
      cardData: {
        badge: t("每日靈修 · 我的筆記", "Daily Devotional · My Note"),
        title: d.title,
        verse: d.verse,
        ref: d.ref,
        subLabel: t("我的靈修領受", "My Reflection"),
        subText: note,
        footerNote: t("✦ 筆記僅於本機產生圖卡，不會上傳至網站伺服器", "✦ Generated locally on your device—never uploaded")
      },
      fbHint: t(
        "筆記不會放進網址；將開啟 Facebook 分享視窗並自動複製你的筆記文案方便貼上。",
        "Your note is never placed in the URL. Opens Facebook's share window and copies your note text ready to paste."
      )
    };
  }

  if (kind === "topic") {
    const topic = opts.topic || getTopic();
    const fbQuote = en
      ? `[Discuss Together] ${topic.title} (${topic.ref}): “${topic.verse}”\n${topic.question}`
      : `【一起討論】${topic.title}（${topic.ref}）：「${topic.verse}」\n${topic.question}`;
    const socialCaption = en
      ? [
          `[Journey in Light | Group Discussion] ${topic.title}`,
          `“${topic.verse}” — ${topic.ref}`,
          `1. ${topic.question}`,
          `2. ${topic.extra}`,
          "",
          siteUrl,
          "#JourneyInLight #SmallGroup #BibleStudy #Scripture"
        ].join("\n")
      : [
          `【光的旅程｜小組討論題】${topic.title}`,
          `「${topic.verse}」— ${topic.ref}`,
          `1. ${topic.question}`,
          `2. ${topic.extra}`,
          "",
          siteUrl,
          "#光的旅程 #小組討論 #讀經分享 #聖經經文"
        ].join("\n");
    return {
      kind,
      title: t("分享討論題至 IG / FB", "Share Discussion Topic to IG / FB"),
      subtitle: `${topic.title} · ${topic.ref}`,
      canonicalUrl: siteUrl,
      copyUrl: siteUrl,
      socialCaption,
      fbQuote,
      fullText: topicText(),
      filenameBase: en ? "journey-in-light-discussion" : `光的旅程-討論題-${topic.title}`,
      defaultFormat: "story",
      cardKind: "verse",
      ctxInfo: null,
      withStage: false,
      cardData: {
        badge: t("一起討論 · 小組題本", "Discuss · Group Guide"),
        title: topic.title,
        verse: topic.verse,
        ref: topic.ref,
        subLabel: t("邀請彼此一起反思", "Invite One Another to Reflect"),
        subText: `1. ${topic.question}\n\n2. ${topic.extra}`,
        footerNote: t("✦ 可傳給家人或教會小組開啟真誠對話", "✦ Share with family or your small group")
      },
      fbHint: t(
        "將開啟 Facebook 分享視窗並自動複製討論題文案，方便貼上到社團或動態消息。",
        "Opens Facebook's share window and copies the discussion prompts ready to paste."
      )
    };
  }

  if (kind === "note") {
    const n = opts.note;
    if (!n) return null;
    const fbQuote = en
      ? `[Discussion Note] ${n.title} (${n.ref}): ${n.text}`
      : `【討論筆記】${n.title}（${n.ref}）：${n.text}`;
    const socialCaption = en
      ? [
          `[Journey in Light | Discussion Note] ${n.title} · ${n.ref}`,
          n.text,
          "",
          siteUrl,
          "#JourneyInLight #SmallGroup #BibleStudy #Scripture"
        ].join("\n")
      : [
          `【光的旅程｜討論筆記】${n.title} · ${n.ref}`,
          n.text,
          "",
          siteUrl,
          "#光的旅程 #小組討論 #讀經分享 #聖經經文"
        ].join("\n");
    return {
      kind,
      title: t("分享討論筆記至 IG / FB", "Share Discussion Note to IG / FB"),
      subtitle: `${n.title} · ${n.ref}`,
      canonicalUrl: siteUrl,
      copyUrl: siteUrl,
      socialCaption,
      fbQuote,
      fullText: en
        ? `[Journey in Light | Discussion Note]\n${n.title} · ${n.ref}\n${n.text}\n\nWebsite: ${siteUrl}\n© 2026 Journey in Light (光的旅程)`
        : `【光的旅程｜討論筆記】\n${n.title} · ${n.ref}\n${n.text}\n\n網站：${siteUrl}\n© 2026 光的旅程`,
      filenameBase: en ? "journey-in-light-note" : `光的旅程-討論筆記-${n.title}`,
      defaultFormat: "story",
      cardKind: "verse",
      ctxInfo: null,
      withStage: false,
      cardData: {
        badge: t("一起討論 · 我的筆記", "Discuss · My Note"),
        title: n.title,
        verse: n.text.slice(0, 140),
        ref: `${n.ref} · ${n.date}`,
        subLabel: t("延伸對話紀錄", "Conversation Notes"),
        subText: n.text.length > 140
          ? n.text
          : t(
              "這段筆記保存於本機瀏覽器，歡迎分享給同伴彼此鼓勵與代禱。",
              "Saved locally in this browser. Share with friends to encourage and pray for one another."
            ),
        footerNote: t("✦ 筆記僅於本機產生圖卡，不會上傳至網站伺服器", "✦ Generated locally on your device—never uploaded")
      },
      fbHint: t(
        "將開啟 Facebook 分享視窗並自動複製你的討論筆記文案方便貼上。",
        "Opens Facebook's share window and copies your note text ready to paste."
      )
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
    shareIgPrimaryBtn.textContent = t("開啟手機分享（傳送圖卡到 IG）", "Open Share Sheet (Send Card to IG)");
    shareIgDownloadBtn.hidden = false;
    shareIgHint.textContent = t(
      "偵測到此裝置支援原生圖片分享；點擊後可直接選擇 Instagram 限時動態或貼文（並同步複製文案）。",
      "Your device supports native image sharing. Tap below to send this card directly to Instagram Stories or Feed (caption copied automatically)."
    );
  } else {
    shareIgPrimaryBtn.textContent = t("下載圖卡並複製 IG 文案", "Download Card & Copy IG Caption");
    shareIgDownloadBtn.hidden = true;
    shareIgHint.textContent = t(
      "IG 網頁不支援直接帶圖發文；點擊下方即可一次下載高畫質圖卡並複製推薦文案。",
      "Instagram web does not support direct image uploads. Click below to download the HD card and copy the suggested caption in one step."
    );
  }
}

function currentShareFilename() {
  const base = currentSharePayload?.filenameBase || t("光的旅程-分享圖卡", "journey-in-light-card");
  const tag = currentShareFormat === "story" ? t("IG限動-9x16", "story-9x16") : t("貼文-4x5", "post-4x5");
  return `${base}-${tag}.png`;
}

async function renderShareCardPreview(format) {
  const seq = ++shareRenderSeq;
  if (!currentSharePayload) return;

  if (sharePreviewLoading) {
    sharePreviewLoading.hidden = false;
    sharePreviewLoading.textContent = t("正在產生高畫質圖卡…", "Generating HD card preview...");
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
    if (sharePreviewLoading) sharePreviewLoading.textContent = t("圖卡產生失敗，仍可複製文案或分享連結至 FB。", "Could not render preview card. You can still copy the caption or share the link on Facebook.");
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
      ? t("1080 × 1920 · IG / FB 限時動態", "1080 × 1920 · IG / FB Story")
      : t("1080 × 1350 · IG / FB 貼文", "1080 × 1350 · IG / FB Post");
  }
  renderShareCardPreview(currentShareFormat);
}

function openShareModal(payload) {
  if (!payload || !shareDialog) return;
  currentSharePayload = payload;
  if (shareDialogTitle) shareDialogTitle.textContent = payload.title || t("分享至 IG / Facebook", "Share to IG / Facebook");
  if (shareDialogSubtitle) shareDialogSubtitle.textContent = payload.subtitle || "";
  if (shareCaptionPreview) shareCaptionPreview.value = payload.socialCaption || "";
  if (shareFbLink) shareFbLink.href = buildFacebookSharerUrl(payload.canonicalUrl, payload.fbQuote);
  if (shareFbHint) shareFbHint.textContent = payload.fbHint || t("將開啟 Facebook 分享視窗顯示專屬封面預覽卡，並自動複製貼文文案方便直接貼上。", "Opens Facebook's share window with the preview card and copies your caption ready to paste.");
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
  const meta = curSiteMeta();
  const profiles = curProfiles();
  const st = computeStats();
  const lines = isEn()
    ? [
        "Journey in Light | Personal Devotional & Discussion Backup",
        `Exported: ${keyDate()}`,
        `Personality Type: ${state.type ? `${state.type} (${profiles[state.type]?.[0] || ""})` : "Not set"}`,
        `Life Stage: ${getStage().name}`,
        `Name: ${state.name || "(not set)"}`,
        `Reading Stats: ${st.streak}-day streak / ${st.total} days completed`,
        "",
        "=== Daily Devotional Journal ==="
      ]
    : [
        "光的旅程｜個人靈修與討論紀錄備份",
        `匯出日期：${keyDate()}`,
        `目前類型：${state.type ? `${state.type}（${profiles[state.type]?.[0] || ""}）` : "尚未設定"}`,
        `目前階段：${getStage().name}`,
        `稱呼：${state.name || "（未填寫）"}`,
        `讀經統計：連續 ${st.streak} 天 / 累計完成 ${st.total} 天`,
        "",
        "=== 每日靈修筆記 ==="
      ];
  const jKeys = Object.keys(state.journal).sort().reverse();
  if (!jKeys.length) {
    lines.push(t("（尚無靈修筆記）", "(no devotional entries yet)"));
  } else {
    for (const k of jKeys) {
      lines.push(`\n[${k}]${state.read[k] ? t(" ✓已完成", " ✓ Completed") : ""}\n${state.journal[k]}`);
    }
  }
  lines.push(isEn() ? "\n\n=== Group Discussion Notes ===" : "\n\n=== 小組討論筆記 ===");
  if (!state.notes.length) {
    lines.push(t("（尚無討論筆記）", "(no discussion notes yet)"));
  } else {
    for (const n of state.notes) {
      lines.push(`\n[${n.date}] ${n.title} · ${n.ref}\n${n.text}`);
    }
  }
  lines.push("\n\n---");
  lines.push(meta.copyrightLine);
  lines.push(`${t("聯絡站長：", "Contact: ")}${meta.contactEmail}`);

  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = isEn() ? `journey-in-light-backup-${keyDate()}.txt` : `光的旅程-靈修紀錄備份-${keyDate()}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t("已匯出全部靈修與討論紀錄 (.txt)。", "Exported all journal and discussion notes (.txt)."));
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
  a.download = isEn() ? `journey-in-light-backup-${keyDate()}.json` : `光的旅程-完整備份-${keyDate()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t("已匯出完整 JSON 備份檔，可用於跨裝置還原。", "Exported full JSON backup for cross-device restore."));
}

function sanitizeImportedState(rawObj) {
  const profiles = curProfiles();
  if (!rawObj || typeof rawObj !== "object" || Array.isArray(rawObj)) {
    return { ok: false, error: t("檔案格式錯誤：內容不是有效的 JSON 物件。", "Invalid file format: content is not a valid JSON object.") };
  }
  const srcData = rawObj.app === "journey-in-light" && rawObj.data && typeof rawObj.data === "object"
    ? rawObj.data
    : rawObj;
  const looksValid = ["type", "stage", "read", "journal", "notes", "prefs", "answers"].some((k) => k in srcData);
  if (!looksValid) {
    return {
      ok: false,
      error: t(
        "找不到《光的旅程》備份欄位，請確認選取的是本站匯出的 .json 檔案。",
        "No Journey in Light backup fields found. Please select a .json file exported from this site."
      )
    };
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
        title: typeof n.title === "string" ? n.title.slice(0, 80) : t("討論紀錄", "Discussion Note"),
        ref: typeof n.ref === "string" ? n.ref.slice(0, 80) : "",
        text: n.text.slice(0, 3000)
      });
    }
  }
  const nextState = {
    ...clone(INITIAL_STATE),
    type: srcData.type && profiles[String(srcData.type).toUpperCase()] ? String(srcData.type).toUpperCase() : null,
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
      autoAdvance: srcData.prefs?.autoAdvance !== false,
      lang: VALID_LANGS[srcData.prefs?.lang] ? srcData.prefs.lang : "zh"
    }
  };
  return {
    ok: true,
    nextState,
    summary: {
      typeLabel: nextState.type ? `${nextState.type} · ${profiles[nextState.type][0]}` : t("未設定", "Not set"),
      readDays: Object.keys(cleanRead).length,
      journalCount: Object.keys(cleanJournal).length,
      noteCount: cleanNotes.length
    }
  };
}

function importBackupJsonFile(file) {
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    showToast(t("備份檔超過 2 MB 上限，請確認檔案是否正確。", "Backup file exceeds the 2 MB limit. Please check the file."));
    return;
  }
  const reader = new FileReader();
  reader.onerror = () => showToast(t("讀取檔案失敗，請再試一次。", "Failed to read the file. Please try again."));
  reader.onload = () => {
    let parsed;
    try {
      parsed = JSON.parse(String(reader.result || ""));
    } catch {
      showToast(t("無法解析 JSON 檔案，請確認檔案未損毀。", "Could not parse the JSON file. Please verify it is not corrupted."));
      return;
    }
    const res = sanitizeImportedState(parsed);
    if (!res.ok) {
      showToast(res.error);
      return;
    }
    const { nextState, summary } = res;
    openConfirm(
      t("確認匯入並還原備份資料？", "Import & Restore Backup Data?"),
      t(
        `這將以備份檔內容覆蓋目前瀏覽器紀錄：類型「${summary.typeLabel}」、讀經完成 ${summary.readDays} 天、靈修筆記 ${summary.journalCount} 篇、討論紀錄 ${summary.noteCount} 則。建議必要時先匯出目前備份。`,
        `This will replace your current browser data with: type "${summary.typeLabel}", ${summary.readDays} completed reading days, ${summary.journalCount} journal entries, and ${summary.noteCount} discussion notes. Export a current backup first if needed.`
      ),
      t("確定匯入還原", "Restore Backup"),
      () => {
        state = nextState;
        dailyOffset = 0;
        themeOverride = null;
        editingNoteId = null;
        applyLanguageChrome();
        applyDisplayPreferences();
        saveState();
        render();
        showToast(t(
          `已成功匯入備份：${summary.readDays} 天打卡、${summary.journalCount} 篇筆記、${summary.noteCount} 則討論紀錄。`,
          `Backup restored: ${summary.readDays} days, ${summary.journalCount} journal entries, ${summary.noteCount} notes.`
        ));
      }
    );
  };
  reader.readAsText(file, "utf-8");
}

/* ==========================================================================
   Accessible Legal / About / Contact & Confirm Dialogs
   ========================================================================== */
function renderLegalTab(tabKey) {
  const sections = curLegalSections();
  const meta = curSiteMeta();
  const validTab = sections[tabKey] ? tabKey : "about";
  const sec = sections[validTab];
  dialogTitle.textContent = sec.title;

  document.querySelectorAll("[data-legal-tab]").forEach((tabEl) => {
    const active = tabEl.dataset.legalTab === validTab;
    tabEl.classList.toggle("active", active);
    tabEl.setAttribute("aria-selected", String(active));
  });

  if (validTab === "about") {
    dialogBody.innerHTML =
      sec.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("") +
      `<div class="btns" style="margin-top:16px">
        <a class="btn secondary small-btn" href="${privacyHref()}">${t("閱讀完整《隱私權政策》→", "Read Full Privacy Policy →")}</a>
        <button type="button" class="btn small-btn" data-legal-tab="contact">${t("聯絡站長", "Contact")}</button>
      </div>`;
  } else if (validTab === "contact") {
    dialogBody.innerHTML = `
      <p>${esc(sec.intro)}</p>
      <div class="dialog-contact-box">
        <div>
          <strong>${t("站長／開發者：", "Creator / Maintainer: ")}${esc(meta.developer)}</strong><br>
          <span>${t("電子郵件：", "Email: ")}${esc(meta.contactEmail)}</span>
        </div>
        <div class="btns">
          <a class="mailto-link" href="${mailtoHref()}">${t("✉ 開啟郵件軟體寄信給站長", "✉ Open Email App")}</a>
          <button type="button" class="btn secondary small-btn" data-copy-email="${esc(meta.contactEmail)}">${t("複製站長信箱", "Copy Email")}</button>
        </div>
      </div>
      <div class="legal-block">
        <h3>${t("歡迎來信交流的事項", "What to Write About")}</h3>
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
  activeBibleRef = ref || t("這段經文", "this passage");
  bibleDialogRef.textContent = title ? `${activeBibleRef} · ${title}` : activeBibleRef;
  // Re-query because applyLanguageChrome() rebuilds #bibleTipBody innerHTML on language switch
  const inlineRef = document.getElementById("bibleDialogRefInline");
  if (inlineRef) inlineRef.textContent = activeBibleRef;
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

langToggleBtn?.addEventListener("click", () => {
  closeMobileNav();
  setLanguage(isEn() ? "zh" : "en");
});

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
      const label = themeDisplayLabel(state.prefs.theme);
      showToast(t(`已切換為${label}。`, `Switched to ${label}.`));
      return;
    }
    const fBtn = e.target.closest("[data-set-font]");
    if (fBtn && VALID_FONTS[fBtn.dataset.setFont]) {
      state.prefs.fontSize = fBtn.dataset.setFont;
      applyDisplayPreferences();
      saveState();
      const fLabel = fontDisplayLabel(state.prefs.fontSize);
      showToast(t(`已將文字大小調整為「${fLabel}」。`, `Text size set to "${fLabel}".`));
    }
  });
  displayResetBtn?.addEventListener("click", () => {
    state.prefs.theme = "light";
    state.prefs.fontSize = "normal";
    applyDisplayPreferences();
    saveState();
    showToast(t("已恢復預設顯示設定（明亮模式 · 標準 100%）。", "Display settings reset to default (Light Mode · Default 100%)."));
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
    applyLanguageChrome();
    applyDisplayPreferences();
    render();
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
  showToast(t(
    `願你在翻閱「${refLabel}」手邊聖經時，領受安靜與亮光。`,
    `May you find quietness and light as you read ${refLabel} in your own Bible.`
  ));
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
      showToast(t("圖卡仍在產生中，請稍候再試。", "Card image is still rendering. Please try again in a moment."));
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
          flashButtonFeedback(shareIgPrimaryBtn, t("✓ 已開啟分享", "✓ Share opened"));
          showToast(t("已傳送圖卡並複製推薦文案，可直接貼到 IG。", "Card shared and caption copied—ready for Instagram."));
        })
        .catch((err) => {
          if (err && err.name === "AbortError") return;
          downloadBlob(currentShareBlob, filename);
          copyText(
            currentSharePayload.socialCaption,
            t("已下載 IG 高畫質圖卡並複製推薦文案，可直接開啟 Instagram 發布！", "HD IG card downloaded and caption copied—ready to post on Instagram!"),
            shareIgPrimaryBtn
          );
        });
      return;
    }
    downloadBlob(currentShareBlob, filename);
    copyText(
      currentSharePayload.socialCaption,
      t("已下載 IG 高畫質圖卡並複製推薦文案，可直接開啟 Instagram 發布！", "HD IG card downloaded and caption copied—ready to post on Instagram!"),
      shareIgPrimaryBtn
    );
  });

  shareIgDownloadBtn?.addEventListener("click", () => {
    if (!currentShareBlob) {
      showToast(t("圖卡仍在產生中，請稍候再試。", "Card image is still rendering. Please try again in a moment."));
      return;
    }
    downloadBlob(currentShareBlob, currentShareFilename());
    flashButtonFeedback(shareIgDownloadBtn, t("✓ 已下載圖卡", "✓ Card downloaded"));
    showToast(t("已下載高畫質圖卡 (.png)。", "HD card image (.png) downloaded."));
  });

  shareDownloadPngBtn?.addEventListener("click", () => {
    if (!currentShareBlob) {
      showToast(t("圖卡仍在產生中，請稍候再試。", "Card image is still rendering. Please try again in a moment."));
      return;
    }
    downloadBlob(currentShareBlob, currentShareFilename());
    flashButtonFeedback(shareDownloadPngBtn, t("✓ 已下載圖卡", "✓ Card downloaded"));
    showToast(t("已下載高畫質圖卡 (.png)，可於 Facebook 新增圖片貼文。", "HD card (.png) downloaded—ready to attach to a Facebook post."));
  });

  shareFbLink?.addEventListener("click", () => {
    if (!currentSharePayload) return;
    copyText(
      currentSharePayload.socialCaption,
      t("已開啟 Facebook 分享視窗，並已複製推薦貼文文案，可直接貼上使用。", "Facebook share window opened and caption copied—ready to paste.")
    );
  });

  shareCopyLinkBtn?.addEventListener("click", () => {
    if (!currentSharePayload) return;
    const targetUrl = currentSharePayload.copyUrl || currentSharePayload.canonicalUrl;
    copyText(
      targetUrl,
      t("已複製分享網址，可貼到 IG 限時動態「連結貼紙」或個人簡介。", "Share URL copied—great for an IG Link Sticker or bio."),
      shareCopyLinkBtn
    );
  });

  shareCopyCaptionBtn?.addEventListener("click", () => {
    if (!currentSharePayload) return;
    copyText(
      currentSharePayload.socialCaption,
      t("已複製 IG / FB 推薦社群文案到剪貼簿。", "IG / FB caption copied to clipboard."),
      shareCopyCaptionBtn
    );
  });

  shareCopyFullTextBtn?.addEventListener("click", () => {
    if (!currentSharePayload) return;
    copyText(
      currentSharePayload.fullText,
      t("已複製完整導讀文字到剪貼簿，可直接貼到 LINE 或群組。", "Full guide text copied to clipboard."),
      shareCopyFullTextBtn
    );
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
  applyLanguageChrome();
  applyDisplayPreferences();
  navigate("home");
  showToast(t("已完整清除此瀏覽器中的所有本機紀錄與偏好設定。", "All local records and preferences in this browser have been cleared."));
}

function promptClearAllLocalData() {
  openConfirm(
    t("清除所有本機資料與偏好設定？", "Clear All Local Data & Preferences?"),
    t(
      "這將完整移除此瀏覽器中保存的性格探索結果、作答草稿、讀經打卡、靈修與討論筆記、字體大小與明暗模式偏好、自動跳題開關，以及外部聖經提醒的本次瀏覽設定，且無法復原。建議先至每日靈修頁匯出備份。",
      "This permanently removes your saved personality result, quiz draft, reading streaks, journal and discussion notes, font size, theme, language preference, auto-advance toggle, and session Bible reminder settings from this browser. Consider exporting a backup on the Daily page first."
    ),
    t("確定全部清除", "Clear Everything"),
    clearAllLocalData
  );
}

document.getElementById("clearLocalDataBtn").addEventListener("click", promptClearAllLocalData);

document.addEventListener("click", (e) => {
  const langBtn = e.target.closest("[data-set-lang]");
  if (langBtn && VALID_LANGS[langBtn.dataset.setLang]) {
    closeMobileNav();
    setLanguage(langBtn.dataset.setLang);
    return;
  }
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
    copyText(email, t(`已複製站長信箱：${email}`, `Copied email: ${email}`), copyEmailBtn);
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
        ? t(`搜尋到 ${list.length} 則`, `${list.length} match${list.length === 1 ? "" : "es"}`)
        : t(
            `單元 ${u.id} 共 ${list.length} 則（第 ${u.start + 1}–${u.end + 1} 則）`,
            `Unit ${u.id}: ${list.length} readings (Days ${u.start + 1}–${u.end + 1})`
          );
    }
    if (desc) {
      const u = getUnit(selUnit);
      desc.textContent = themeSearch.trim()
        ? t("目前顯示跨單元搜尋結果，清空關鍵字即可回到所選單元。", "Showing search results across all units. Clear the search box to return to the selected unit.")
        : `${u.name}${isEn() ? ": " : "："}${u.desc}`;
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
      const typeCode = b.dataset.type;
      const st = b.dataset.stage;
      if (P[typeCode]) {
        state.type = typeCode;
        if (STAGES.some((x) => x.id === st)) state.stage = st;
        if (b.dataset.name) state.name = b.dataset.name.slice(0, 30);
        state.answers = [];
        saveState();
        navigate("result", { replace: true });
        showToast(t(`已將 ${typeCode} 套用為你的本機導讀。`, `Saved ${typeCode} as your local guide.`));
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
      copyText(
        url,
        t(
          `已複製 ${ctx.type} 專屬分享連結（貼至社群可顯示此類型專屬預覽，且不會覆蓋對方紀錄）。`,
          `Copied ${ctx.type} share link (shows its preview card on social media and will not overwrite anyone's local data).`
        ),
        b
      );
      break;
    }

    case "copyTypeGuide": {
      const ctx = resolveResultContext(parseRoute().query);
      const text = typeGuideText(ctx);
      if (text) {
        copyText(
          text,
          t("已複製 5 點個性優勢與 5 點生活態度提醒到剪貼簿。", "Copied the 5 strengths & 5 attitude reminders to clipboard."),
          b
        );
      }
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
      activeUnit = curDevotionals()[themeOverride]?.unit || activeUnit;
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
      showToast(state.read[k] ? t("已標記讀經完成。", "Marked day complete.") : t("已取消完成標記。", "Marked day incomplete."));
      break;
    }

    case "saveJournal": {
      const j = document.getElementById("journal");
      const k = activeDevotional().key;
      if (j.value.trim()) state.journal[k] = j.value.trim();
      else delete state.journal[k];
      if (saveState()) showToast(t("已儲存靈修筆記。", "Journal entry saved."));
      render();
      break;
    }

    case "shareJournal": {
      const j = document.getElementById("journal").value.trim();
      if (!j) {
        showToast(t("請先寫下你的靈修筆記。", "Please write a journal reflection first."));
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
        showToast(t("請先完成性格探索或選擇已知類型。", "Complete the exploration or choose a type first."));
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
      copyText(topicText(), t("已複製討論題文字到剪貼簿。", "Discussion prompt copied to clipboard."), b);
      break;

    case "saveDiscussion": {
      const el = document.getElementById("discussionNote");
      const msg = el.value.trim();
      if (!msg) {
        showToast(t("請先寫下你的想法。", "Please write your thoughts first."));
        return;
      }
      const topic = getTopic();
      state.notes.unshift({
        id: noteId(),
        date: keyDate(),
        title: topic.title,
        ref: topic.ref,
        text: msg
      });
      if (saveState()) showToast(t("已儲存討論筆記。", "Discussion note saved."));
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
        showToast(t("筆記內容不可為空白。", "Note content cannot be empty."));
        return;
      }
      const note = state.notes.find((n) => n.id === b.dataset.id);
      if (note) {
        note.text = msg;
        saveState();
        showToast(t("已更新討論筆記。", "Discussion note updated."));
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
      openConfirm(
        t("刪除這則討論筆記？", "Delete This Discussion Note?"),
        t("刪除後將無法從本機紀錄中復原。", "Once deleted, this note cannot be recovered from local storage."),
        t("確定刪除", "Delete"),
        () => {
          state.notes = state.notes.filter((n) => n.id !== id);
          if (editingNoteId === id) editingNoteId = null;
          saveState();
          render();
          showToast(t("已刪除討論筆記。", "Discussion note deleted."));
        }
      );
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

applyLanguageChrome();
applyDisplayPreferences();
render();
