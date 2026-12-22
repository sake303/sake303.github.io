(() => {
  "use strict";
  if (location.hostname !== "sake303.github.io") return;

  const measurementId = "G-XSTFEQ9SZK";
  const consentKey = "analytics-consent";
  const language = document.documentElement.lang === "ko" ? "ko" : "en";
  const copy = language === "ko"
    ? {
        message: "글 조회와 커피챗·상담 클릭을 측정하는 데 Google Analytics 쿠키를 사용해도 될까요?",
        accept: "통계 허용", reject: "허용 안 함", settings: "방문 통계 설정"
      }
    : {
        message: "May I use Google Analytics cookies to measure page views and clicks on coffee chat and consultation links?",
        accept: "Allow analytics", reject: "No thanks", settings: "Analytics settings"
      };

  function enableAnalytics() {
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    // This stream sends one page view automatically. Strip URL parameters before it starts.
    gtag("set", {
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer ? new URL(document.referrer).origin : "",
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    // Preserve only a known source label, never arbitrary query values or chat URLs.
    if (new URLSearchParams(location.search).get("utm_source") === "chatgpt.com") {
      gtag("set", { campaign_source: "chatgpt.com", campaign_medium: "referral" });
    }
    gtag("js", new Date());
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.append(tag);
    document.querySelectorAll("a[data-analytics-event]").forEach(link => {
      link.addEventListener("click", () => {
        gtag("event", link.dataset.analyticsEvent, {
          article_path: location.pathname, article_language: language
        });
      });
    });
  }

  function clearCookies() {
    for (const name of ["_ga", "_ga_" + measurementId.slice(2)]) {
      const expiry = name + "=; Max-Age=0; Path=/; SameSite=Lax";
      document.cookie = expiry;
      document.cookie = expiry + "; Domain=" + location.hostname;
    }
  }

  function resetConsent() {
    window["ga-disable-" + measurementId] = true;
    localStorage.removeItem(consentKey);
    clearCookies();
    location.reload();
  }

  function showConsent() {
    const dialog = document.createElement("aside");
    dialog.className = "analytics-consent";
    dialog.setAttribute("aria-label", copy.settings);
    dialog.innerHTML = `<p>${copy.message}</p><button type="button" data-consent="accept">${copy.accept}</button><button type="button" data-consent="reject">${copy.reject}</button>`;
    dialog.addEventListener("click", event => {
      const choice = event.target.dataset.consent;
      if (!choice) return;
      localStorage.setItem(consentKey, choice);
      dialog.remove();
      if (choice === "accept") enableAnalytics();
      addSettingsLink();
    });
    document.body.append(dialog);
  }

  function addSettingsLink() {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "analytics-settings";
    button.textContent = copy.settings;
    button.addEventListener("click", resetConsent);
    (document.querySelector(".site-shell") || document.body).append(button);
  }

  let choice;
  try { choice = localStorage.getItem(consentKey); } catch { return; }
  if (choice === "accept") enableAnalytics();
  else clearCookies();
  if (choice) addSettingsLink();
  else showConsent();
  window.addEventListener("storage", event => {
    if (event.key === consentKey) location.reload();
  });
})();
