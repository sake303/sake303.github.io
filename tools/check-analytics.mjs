// Run with node tools/check-analytics.mjs. No browser, network or cookies required.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const code = readFileSync(new URL("../analytics.js", import.meta.url), "utf8");
const origin = "https://sake303.github.io";
function visit(search, { referrer = "", navigator = {}, choice, policy = false, type = "navigate" } = {}) {
  const window = { addEventListener() {} };
  let loaded = false;
  runInNewContext(code, {
    window, navigator, URL, URLSearchParams,
    location: new URL(origin + "/ko/" + search),
    performance: { getEntriesByType: () => [{ type }] },
    localStorage: { getItem: () => choice },
    document: {
      referrer, cookie: "", documentElement: { lang: "ko" },
      querySelector: () => policy ? {} : null, querySelectorAll: () => [],
      createElement: () => ({}), head: { append() { loaded = true; } }
    }
  });
  if (!loaded) {
    assert.equal(window.dataLayer, undefined);
    return null;
  }
  const [consent, settings, init, entry] = window.dataLayer;
  assert.equal(consent[0], "consent");
  for (const key of ["analytics_storage", "ad_storage", "ad_user_data", "ad_personalization"])
    assert.equal(consent[2][key], "denied");
  assert.equal(settings[1].page_location, origin + "/ko/");
  assert.equal(settings[1].allow_google_signals, false);
  assert.equal(settings[1].allow_ad_personalization_signals, false);
  assert.equal(init[0], "js");
  assert.ok(!JSON.stringify(window.dataLayer).includes("secret"));
  return { settings: settings[1], entry: entry?.[1] };
}

const query = "?utm_source=naver_blog&utm_medium=secret&utm_campaign=secret#secret";
for (const options of [{ choice: "reject" }, { navigator: { doNotTrack: "1" } },
  { navigator: { globalPrivacyControl: true } }, { policy: true }])
  assert.equal(visit(query, options), null);

for (const [label, host, medium] of [
  ["naver_blog", "blog.naver.com", "referral"], ["blog.naver.com", "blog.naver.com", "referral"],
  ["chatgpt.com", "chatgpt.com", "referral"], ["linkedin", "linkedin.com", "social"],
  ["x", "x.com", "social"], ["kakao_chat", "kakao.com", "social"]
]) {
  const { settings, entry } = visit(query.replace("naver_blog", label));
  assert.equal(entry, "site_entry");
  assert.equal(settings.entry_source, host);
  assert.equal(settings.campaign_source, host);
  assert.equal(settings.campaign_medium, medium);
  assert.equal(settings.page_referrer, "");
}
for (const label of ["secret", "x&utm_source=secret", "constructor"]) {
  const { settings } = visit("?utm_source=" + label, { referrer: "https://example.org/secret" });
  assert.equal(settings.campaign_source, undefined);
  assert.equal(settings.page_referrer, "https://example.org/");
  assert.equal(settings.entry_source, "example.org");
}
const internal = visit(query, { referrer: origin + "/secret" });
assert.equal(internal.entry, undefined);
assert.equal(internal.settings.campaign_source, undefined);
assert.equal(internal.settings.entry_source, "internal");
assert.equal(visit(query, { type: "reload" }).entry, undefined);
assert.equal(visit("").settings.entry_source, "direct");
console.log("Analytics privacy and attribution checks passed");
