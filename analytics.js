(() => {
  "use strict";
  if (location.hostname !== "sake303.github.io") return;

  const id = "G-XSTFEQ9SZK";
  const key = "analytics-consent";
  const params = new URLSearchParams(location.search);
  const language = document.documentElement.lang;
  // Expire cookies from the old opt-in implementation on both possible scopes.
  try {
    for (const cookie of document.cookie.split("; ")) {
      const name = cookie.split("=")[0];
      if (name !== "_ga" && name !== "_ga_" + id.slice(2)) continue;
      const expiry = name + "=; Max-Age=0; Path=/; SameSite=Lax";
      document.cookie = expiry;
      document.cookie = expiry + "; Domain=" + location.hostname;
    }
    const previous = localStorage.getItem(key);
    if (previous === "accept") localStorage.removeItem(key);
    const rejected = previous === "reject";
    const blocked = navigator.globalPrivacyControl || navigator.doNotTrack === "1";
    const button = document.querySelector("#statistics-choice");
    if (button) {
      if (!blocked) {
        button.hidden = false;
        button.textContent = language === "ko"
          ? (rejected ? "쿠키 없는 통계 다시 허용" : "이 브라우저에서 방문 통계 거부")
          : (rejected ? "Resume cookieless analytics" : "Opt out of analytics in this browser");
        button.onclick = () => {
          if (rejected) localStorage.removeItem(key);
          else localStorage.setItem(key, "reject");
          location.reload();
        };
      }
      return; // The policy itself is never measured.
    }
    // Keep production QA out of all Google events, including automatic page views.
    // A marked visit suppresses the rest of this tab without identifying the visitor.
    const testKey = "analytics-test";
    if (params.getAll("traffic_type").some(v => v === "test" || v === "internal")) {
      sessionStorage.setItem(testKey, "1");
      return;
    }
    if (rejected || blocked || navigator.webdriver || sessionStorage.getItem(testKey) === "1") return;
  } catch { return; }

  // Only translate known public link labels. Never forward arbitrary UTM values.
  const sources = new Map([
    ["chatgpt.com", ["chatgpt.com", "referral"]],
    ["naver_blog", ["blog.naver.com", "referral"]],
    ["blog.naver.com", ["blog.naver.com", "referral"]],
    ["linkedin", ["linkedin.com", "social"]],
    ["x", ["x.com", "social"]],
    ["kakao_chat", ["kakao.com", "social"]]
  ]);
  const ref = document.referrer ? new URL(document.referrer) : null;
  const internal = ref?.origin === location.origin;
  const host = ref && /^https?:$/.test(ref.protocol) ? ref.hostname : "";
  const labels = params.getAll("utm_source");
  const campaign = !internal && labels.length === 1 && sources.get(labels[0].toLowerCase());
  const source = internal ? "internal" : (campaign ? campaign[0] : host || "direct");
  // A campaign label alone cannot establish that the referring site sent a visit.
  let method = host ? "referrer" : "direct";
  if (internal) method = "internal";
  else if (campaign) method = host ? "utm_and_referrer" : "utm_only";
  const context = {
    article_path: location.pathname, article_language: language,
    entry_source: source, entry_method: method
  };
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag("consent", "default", {
    analytics_storage: "denied", ad_storage: "denied",
    ad_user_data: "denied", ad_personalization: "denied"
  });
  gtag("set", {
    ...context,
    page_location: location.origin + location.pathname,
    page_referrer: internal || !host ? "" : "https://" + host + "/",
    allow_google_signals: false, allow_ad_personalization_signals: false,
    ads_data_redaction: true, url_passthrough: false,
    ...(campaign ? { campaign_source: campaign[0], campaign_medium: campaign[1] } : {})
  });
  gtag("js", new Date());
  // The connected Google tag already sends one page_view on load.
  const navigation = performance.getEntriesByType("navigation")[0];
  if (!internal && (!navigation || navigation.type === "navigate")) {
    gtag("event", "site_entry", context);
  }
  for (const link of document.querySelectorAll("a[data-analytics-event]")) {
    link.addEventListener("click", () => gtag("event", link.dataset.analyticsEvent, context));
  }
  window.addEventListener("storage", event => {
    if (event.key === key && event.newValue === "reject") window["ga-disable-" + id] = true;
  });
  const tag = document.createElement("script");
  tag.async = true;
  tag.referrerPolicy = "no-referrer";
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.append(tag);
})();
