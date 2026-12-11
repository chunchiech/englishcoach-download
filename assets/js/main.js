(function () {
  "use strict";

  var TRANSLATIONS = {
    "zh-Hant": {
      pageTitle: "EnglishCoach — TOEIC 多益單字、聽力與閱讀學習 App | 官方下載",
      metaDescription: "下載 EnglishCoach 官方 App（iOS 與 Android）。收錄 3,600 個 TOEIC 核心單字與 SM-2 智慧複習、TOEIC 聽力 Part 1–4、TOEIC 閱讀 Part 5–7 免費零廣告練習及雙向語音即時翻譯。",
      skipToContent: "跳至主要內容",
      navDownload: "立即下載",
      heroBadge: "iOS & Android 雙平台上線｜TOEIC 多益學習",
      heroTitle: "準備 TOEIC 多益，<br>從單字、聽力到閱讀全面提升",
      heroSubtitle: "3,600 個 TOEIC 核心單字，搭配 SM-2 智慧複習、聽力與閱讀訓練，建立有系統的多益學習節奏。",
      iosLabel: "前往下載",
      androidLabel: "立即取得",
      heroHighlight: "TOEIC 閱讀 Part 5–7 免費練習，學習過程零廣告。",
      mascotCaption: "EnglishCoach 官方紫色貓頭鷹",
      featuresTitle: "專為 TOEIC 多益打造的四大核心功能",
      featuresSubtitle: "結合科學間隔重複與多益題型訓練，讓每天的英文學習都有明確進度",
      feat1Title: "3,600 TOEIC 核心單字＋SM-2 智慧複習",
      feat1Desc: "收錄 550+ 基礎、750+ 進階與 860+ 金證分級字庫，搭配 SM-2 記憶曲線演算法自動排程複習。",
      feat2Title: "TOEIC 閱讀 Part 5–7",
      feat2Desc: "涵蓋句子填空、段落填空與文章閱讀理解。TOEIC 閱讀免費練習，學習過程零廣告。",
      feat3Title: "TOEIC 聽力 Part 1–4",
      feat3Desc: "完整收錄照片描述、應答問題、簡短對話與簡短獨白四大題型，支援逐句對照反覆精聽。",
      feat4Title: "雙向語音即時翻譯",
      feat4Desc: "支援英文與繁體中文雙向語音辨識及即時翻譯，隨時查詢例句與商務英文表達。",
      screenshotsTitle: "實際 App 學習畫面一覽",
      screenshotsSubtitle: "真實介面截圖：從每日單字進度、多益聽力訓練到雙向語音翻譯",
      screen1Cap: "3,600 TOEIC 單字分級與每日練習儀表板",
      screen2Cap: "TOEIC 聽力 Part 1–4 專屬學習庫",
      screen3Cap: "英文 ⇄ 繁體中文雙向語音即時翻譯",
      ctaTitle: "立即下載，建立你的 TOEIC 多益學習節奏",
      ctaDesc: "支援 iOS 與 Android 裝置，開始練習 3,600 個核心單字與多益聽讀訓練。",
      faqTitle: "常見問題",
      faq1Q: "TOEIC 閱讀與其他功能是否免費？會有廣告嗎？",
      faq1A: "TOEIC 閱讀 Part 5–7 免費練習，學習過程零廣告。每日單字學習、TOEIC 聽力 Part 1–4 與雙向語音翻譯亦提供每日免費額度，您也可依需求升級 PRO 解鎖完整題庫與進階額度。",
      faq2Q: "3,600 個 TOEIC 單字如何搭配 SM-2 智慧複習？",
      faq2A: "單字庫依多益目標分數分為 550+ 基礎、750+ 進階與 860+ 金證三個等級；測驗錯題與待加強單字會自動進入 SM-2 智慧複習中心，依記憶曲線安排最佳複習時機。",
      faq3Q: "支援哪些裝置平台？",
      faq3A: "EnglishCoach 同時提供 iOS（App Store）與 Android（Google Play）官方版本，學習記錄儲存於本機裝置中。",
      footerCopy: "© 2026 EnglishCoach. All rights reserved.",
      hintIos: "偵測到 iOS 裝置，推薦使用 App Store 下載。",
      hintAndroid: "偵測到 Android 裝置，推薦使用 Google Play 下載。",
      hintDesktop: "支援 iPhone、iPad 與 Android 手機下載。"
    },
    "en": {
      pageTitle: "EnglishCoach — TOEIC Vocabulary, Listening & Reading App | Official Download",
      metaDescription: "Download EnglishCoach for iOS and Android. Build your TOEIC score with 3,600 core words + SM-2 spaced repetition, free ad-free TOEIC Reading Part 5–7, Listening Part 1–4, and two-way voice translation.",
      skipToContent: "Skip to main content",
      navDownload: "Download",
      heroBadge: "iOS & Android｜TOEIC Study App",
      heroTitle: "Master TOEIC:<br>Vocabulary, Listening & Reading",
      heroSubtitle: "3,600 core TOEIC words paired with SM-2 spaced repetition, listening Part 1–4, and reading Part 5–7 to build a structured study routine.",
      iosLabel: "Download on the",
      androidLabel: "GET IT ON",
      heroHighlight: "Free TOEIC Reading Part 5–7 practice with zero ads while studying.",
      mascotCaption: "Official EnglishCoach Purple Owl",
      featuresTitle: "Four Core Modules Built for TOEIC",
      featuresSubtitle: "Combine spaced repetition with official TOEIC question formats for measurable daily progress",
      feat1Title: "3,600 TOEIC Words + SM-2 Review",
      feat1Desc: "Organized into 550+, 750+, and 860+ score tiers with SM-2 spaced repetition scheduling for long-term retention.",
      feat2Title: "TOEIC Reading Part 5–7",
      feat2Desc: "Practice incomplete sentences, text completion, and reading comprehension—free and ad-free during study.",
      feat3Title: "TOEIC Listening Part 1–4",
      feat3Desc: "Covers Photographs, Question-Response, Conversations, and Talks with line-by-line transcript support.",
      feat4Title: "Two-Way Voice Translation",
      feat4Desc: "Real-time English and Traditional Chinese speech recognition and translation for practical business expressions.",
      screenshotsTitle: "Inside the EnglishCoach App",
      screenshotsSubtitle: "Real app screenshots: daily TOEIC dashboard, listening library, and two-way voice translation",
      screen1Cap: "3,600 TOEIC Words & Daily Progress Dashboard",
      screen2Cap: "TOEIC Listening Part 1–4 Library",
      screen3Cap: "English ⇄ Traditional Chinese Voice Translation",
      ctaTitle: "Download Now and Build Your TOEIC Routine",
      ctaDesc: "Available on iOS and Android—start practicing 3,600 core words, listening, and reading today.",
      faqTitle: "Frequently Asked Questions",
      faq1Q: "Is TOEIC Reading free and ad-free? What about other features?",
      faq1A: "TOEIC Reading Part 5–7 is free to practice with zero ads during study. Daily vocabulary, TOEIC Listening Part 1–4, and two-way voice translation include free daily quotas, with optional PRO upgrades for full access.",
      faq2Q: "How does SM-2 spaced repetition work with the 3,600 TOEIC words?",
      faq2A: "Words are grouped into 550+, 750+, and 860+ score levels. Missed quiz items are automatically queued in the SM-2 review center at optimal intervals.",
      faq3Q: "Which platforms are supported?",
      faq3A: "EnglishCoach is officially available on iOS (App Store) and Android (Google Play), with study progress stored locally on your device.",
      footerCopy: "© 2026 EnglishCoach. All rights reserved.",
      hintIos: "iOS device detected — App Store is highlighted for you.",
      hintAndroid: "Android device detected — Google Play is highlighted for you.",
      hintDesktop: "Available for iPhone, iPad, and Android devices."
    }
  };

  function detectPlatform() {
    var ua = navigator.userAgent || "";
    if (/iPad|iPhone|iPod/i.test(ua)) {
      return "ios";
    }
    if (/Android/i.test(ua)) {
      return "android";
    }
    return "desktop";
  }

  function getInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var urlLang = params.get("lang");
    if (urlLang === "en") {
      return "en";
    }
    if (urlLang === "zh" || urlLang === "zh-Hant") {
      return "zh-Hant";
    }
    try {
      var saved = window.localStorage.getItem("englishcoach_lang");
      if (saved === "en" || saved === "zh-Hant") {
        return saved;
      }
    } catch (e) {
      // Ignore storage access errors
    }
    return "zh-Hant";
  }

  function updatePlatformHint(lang, platform) {
    var hintEl = document.getElementById("device-hint");
    var dict = TRANSLATIONS[lang];
    if (!hintEl || !dict) {
      return;
    }

    if (platform === "ios") {
      hintEl.textContent = dict.hintIos;
    } else if (platform === "android") {
      hintEl.textContent = dict.hintAndroid;
    } else {
      hintEl.textContent = dict.hintDesktop;
    }

    var buttons = document.querySelectorAll(".store-btn[data-platform]");
    buttons.forEach(function (btn) {
      var isMatch = btn.getAttribute("data-platform") === platform;
      btn.classList.toggle("is-recommended", isMatch);
    });
  }

  function applyLanguage(lang, platform) {
    var dict = TRANSLATIONS[lang] || TRANSLATIONS["zh-Hant"];
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", dict.metaDescription);
    }

    var nodes = document.querySelectorAll("[data-i18n]");
    nodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] === undefined) {
        return;
      }
      if (key === "heroTitle") {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    var labels = document.querySelectorAll("[data-lang-label]");
    labels.forEach(function (el) {
      el.classList.toggle("is-active", el.getAttribute("data-lang-label") === lang);
    });

    updatePlatformHint(lang, platform);

    try {
      window.localStorage.setItem("englishcoach_lang", lang);
    } catch (e) {
      // Ignore storage access errors
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var currentLang = getInitialLang();
    var platform = detectPlatform();

    applyLanguage(currentLang, platform);

    var toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        currentLang = currentLang === "zh-Hant" ? "en" : "zh-Hant";
        applyLanguage(currentLang, platform);
      });
    }
  });
})();
