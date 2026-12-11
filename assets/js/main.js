(function () {
  "use strict";

  var TRANSLATIONS = {
    "zh-Hant": {
      pageTitle: "EnglishCoach — 你的隨身英語口說教練 | Official Download",
      metaDescription: "下載 EnglishCoach 官方 App（iOS 與 Android）。跟著紫色鸚鵡吉祥物每日練習自然英語口說、即時發音回饋與生活情境對話。",
      skipToContent: "跳至主要內容",
      navDownload: "立即下載",
      heroBadge: "iOS & Android 雙平台上線",
      heroTitle: "跟紫色鸚鵡教練一起，<br>自信開口說英語",
      heroSubtitle: "EnglishCoach 專為日常英語口說打造。透過真實情境對話、即時發音回饋與個人化練習節奏，每天 10 分鐘培養自然語感。",
      iosLabel: "前往下載",
      androidLabel: "立即取得",
      mascotCaption: "你的紫色鸚鵡英語教練",
      featuresTitle: "為什麼選擇 EnglishCoach？",
      featuresSubtitle: "把開口說英語變成每天期待的小習慣",
      feat1Title: "自然口說與發音練習",
      feat1Desc: "從日常問候到職場溝通，跟著清晰示範大聲朗讀與對話，逐步建立發音自信。",
      feat2Title: "真實生活情境主題",
      feat2Desc: "涵蓋旅遊、點餐、會議、面試等實用場景，學到的句子立刻派上用場。",
      feat3Title: "紫色鸚鵡陪練回饋",
      feat3Desc: "友善無壓力的互動節奏，不怕說錯，隨時隨地都能輕鬆練習。",
      feat4Title: "雙平台同步學習進度",
      feat4Desc: "支援 iOS 與 Android 裝置，通勤、睡前都能無縫接續你的英語訓練。",
      ctaTitle: "準備好開始說英語了嗎？",
      ctaDesc: "選擇你的裝置平台，立即免費下載 EnglishCoach。",
      faqTitle: "常見問題",
      faq1Q: "支援哪些手機與平板裝置？",
      faq1A: "EnglishCoach 同時提供 iOS（App Store）與 Android（Google Play）官方版本，支援手機與平板使用。",
      faq2Q: "適合什麼程度的英語學習者？",
      faq2A: "無論是想克服開口恐懼的初學者，或是希望維持日常語感的進階學習者，都能依照自己的步調練習。",
      faq3Q: "如何開始使用 EnglishCoach？",
      faq3A: "點擊上方 App Store 或 Google Play 按鈕下載安裝後，即可跟著紫色鸚鵡教練開始第一堂練習。",
      footerCopy: "© 2026 EnglishCoach. All rights reserved.",
      hintIos: "偵測到 iOS 裝置，推薦使用 App Store 下載。",
      hintAndroid: "偵測到 Android 裝置，推薦使用 Google Play 下載。",
      hintDesktop: "支援 iPhone、iPad 與 Android 手機下載。"
    },
    "en": {
      pageTitle: "EnglishCoach — Your Pocket English Speaking Coach | Official Download",
      metaDescription: "Download the official EnglishCoach app for iOS and Android. Practice natural English speaking every day with our friendly purple parrot mascot.",
      skipToContent: "Skip to main content",
      navDownload: "Download",
      heroBadge: "Available on iOS & Android",
      heroTitle: "Speak English with Confidence,<br>Guided by Your Purple Parrot",
      heroSubtitle: "EnglishCoach is built for real-world speaking practice. Enjoy natural conversation scenarios, instant pronunciation feedback, and a gentle 10-minute daily habit.",
      iosLabel: "Download on the",
      androidLabel: "GET IT ON",
      mascotCaption: "Your Purple Parrot Coach",
      featuresTitle: "Why EnglishCoach?",
      featuresSubtitle: "Turn English speaking practice into a daily habit you look forward to",
      feat1Title: "Natural Speaking & Pronunciation",
      feat1Desc: "Practice greetings to workplace conversations with clear audio models and build lasting speaking confidence.",
      feat2Title: "Real-Life Scenarios",
      feat2Desc: "Cover travel, dining, meetings, and interviews so every phrase you practice is ready for real life.",
      feat3Title: "Friendly Parrot Coaching",
      feat3Desc: "A supportive, pressure-free pace where mistakes are welcome and progress feels effortless.",
      feat4Title: "iOS & Android Ready",
      feat4Desc: "Practice seamlessly on your phone or tablet—during your commute or before bed.",
      ctaTitle: "Ready to Start Speaking?",
      ctaDesc: "Choose your platform and download EnglishCoach for free today.",
      faqTitle: "Frequently Asked Questions",
      faq1Q: "Which devices are supported?",
      faq1A: "EnglishCoach is officially available on both iOS (App Store) and Android (Google Play) for phones and tablets.",
      faq2Q: "Who is EnglishCoach designed for?",
      faq2A: "From beginners building courage to speak to intermediate learners keeping their fluency sharp, everyone can learn at their own pace.",
      faq3Q: "How do I get started?",
      faq3A: "Tap the App Store or Google Play button above to install the app and start your first session with our purple parrot coach.",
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
