"""Offline checks for the public HTML tree. Run after publishing and before pushing."""
from collections import Counter
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit, unquote, parse_qs
from xml.etree import ElementTree
from sitemap import ROOT, BASE


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.title = ""
        self.in_title = False
        self.h1 = 0
        self.ids, self.links, self.languages, self.meta = set(), [], {}, {}
        self.analytics_events, self.scripts = {}, []
        self.feed(path.read_text())
        self.close()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.add(a["id"])
        if tag == "html":
            self.lang = a["lang"]
        if tag == "h1":
            self.h1 += 1
        if tag == "title":
            self.in_title = True
        if tag == "meta":
            self.meta[a.get("name") or a.get("property")] = a.get("content")
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical = a["href"]
        if tag == "link" and a.get("rel") == "alternate" and "hreflang" in a:
            self.languages[a["hreflang"]] = a["href"]
        if tag == "a" and "href" in a:
            self.links.append(a["href"])
        if tag == "a" and "data-analytics-event" in a:
            self.analytics_events.setdefault(a["data-analytics-event"], []).append(a["href"])
        if tag == "script" and "src" in a:
            self.scripts.append(a["src"])

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data


pages = {BASE + "/" + f.relative_to(ROOT).as_posix().removesuffix("index.html"): Page(f)
         for f in ROOT.rglob("*.html") if not any(x.startswith(".") for x in f.relative_to(ROOT).parts)}
assert set(pages) == {x.text for x in ElementTree.parse(ROOT / "sitemap.xml").iterfind(".//{*}loc")}
for counts in (Counter(p.title for p in pages.values()), Counter(p.meta.get("description") for p in pages.values())):
    assert all(k and v == 1 for k, v in counts.items()), [k for k, v in counts.items() if not k or v != 1]
for url, page in pages.items():
    assert page.h1 == 1 and page.canonical == url and page.meta["og:url"] == url, url
    assert page.meta["og:title"] and page.meta["og:description"] == page.meta["description"], url
    for lang, dest in page.languages.items():
        assert pages[dest].lang == lang and pages[dest].languages.get(page.lang) == url, (url, dest)
    for href in page.links:
        target = urlsplit(urljoin(url, href))
        if target.hostname == "sake303.github.io":
            dest = BASE + unquote(target.path)
            if dest.endswith(("/", ".html")):
                assert dest in pages, (url, href)
                if target.fragment:
                    assert unquote(target.fragment) in pages[dest].ids, (url, href)
    privacy = "/ko/privacy/" if page.lang == "ko" else "/privacy/"
    if url == BASE + privacy:
        assert "statistics-choice" in page.ids, url
    else:
        assert page.links.count(privacy) == 1, url
    if "/writing/" in url or ("/rtp-playbook/training-log/" in url and url != BASE + "/rtp-playbook/training-log/"):
        assert list(page.analytics_events) == ["coffee_chat_click", "consultation_click"], url
        assert page.analytics_events.get("coffee_chat_click") == ["https://coffeechat.me/seokhee"], url
        consultation, = page.analytics_events["consultation_click"]
        target = urlsplit(consultation)
        assert target.scheme == "mailto" and target.path == "seokhee@bd360.co", url
        assert parse_qs(target.query).get("subject"), url
    assert sum(script.split("?")[0] == "/analytics.js" for script in page.scripts) == 1, url


# Follow ordinary links from the homepage. Sitemap entries and hreflang metadata
# alone do not give readers a path to a page.
reachable = {BASE + "/"}
pending = list(reachable)
while pending:
    url = pending.pop()
    for href in pages[url].links:
        target = urlsplit(urljoin(url, href))
        dest = target._replace(query="", fragment="").geturl()
        if dest in pages and dest not in reachable:
            reachable.add(dest)
            pending.append(dest)
# These essays were removed from Writing, but their original public URLs stay live.
unlisted = {
    f"{BASE}/notes/{slug}-{lang}.html"
    for slug in ("small-team", "connected-ecosystem-business-rationale")
    for lang in ("ko", "en")
} | {
    f"{BASE}/writing/{slug}/{suffix}"
    for slug in ("market-entry", "partners", "working-with-ai", "ai-and-decisions", "ai-agent-engineering")
    for suffix in ("", "en/")
}
assert unlisted <= pages.keys(), ("Missing unlisted pages", sorted(unlisted - pages.keys()))
missing = pages.keys() - reachable - unlisted
assert not missing, ("Unreachable from homepage", sorted(missing))


# Check navigation from the profile and its reading and writing indexes in both languages.
def destinations(url):
    page = pages[url]
    result = []
    for href in page.links:
        link = urlsplit(urljoin(url, href))
        dest = link._replace(fragment="").geturl()
        if dest in page.languages.values() and not link.fragment:
            continue
        if dest in pages:
            other = pages[dest]
            assert other.lang == page.lang, (url, dest)
            dest = other.languages["ko"]
        result.append(dest)
    return result


for name in ("ko/", "notes/fundamentals-ko.html", "notes/how-i-work-ko.html",
             "notes/systems-ko.html", "notes/thoughts/ko.html"):
    ko = BASE + "/" + name
    en = pages[ko].languages["en"]
    assert destinations(ko) == destinations(en), (ko, en)

print(f"{len(pages)} pages checked")
