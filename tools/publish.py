"""Run python3 tools/publish.py with authenticated GitHub CLI. Only listed public posts go to GitHub Markdown."""
import json
import re
import subprocess
from html import escape, unescape
from pathlib import Path
from urllib.parse import quote
from sitemap import BASE, ROOT, generate

# Public Markdown basename, URL slug and local-language search summaries.
POSTS = [
    ("david-and-goliath/2026-12-27-bootstrapping", "bootstrapping",
     "투자 유치에 쓸 시간에 스포츠 현장의 실무자를 한 명이라도 더 만나기로 했습니다. 부트스트래핑을 택한 이유와 한국과 미국에서 사업을 이어가는 방식을 썼습니다.",
     "Why I chose to spend more time with sports practitioners than pitching investors, and how I’m bootstrapping my business in Korea and the US."),
    ("ai/2026-12-07-agentic-engineering-context-verification-authority", "ai-agent-engineering",
     "AI 에이전트에게 개발을 어디까지 맡길 수 있을까요? DLY의 선수 복귀 API 예시로 코치의 메모가 빠졌을 때를 검증하고, 실제 기록을 쓰기 전에 확인할 권한을 짚어봅니다.",
     "How I approach agentic engineering at DLY, from defining an API task to testing a missing coach’s note and checking who can authorize access to athlete data."),
    ("ai/2026-11-26-working-with-ai", "working-with-ai",
     "AI로 반복 업무를 줄이면 아낀 시간은 누가 쓸 수 있을까? 건설, 영업, 운송 현장의 사례를 읽고 작은 팀에서 고객과 대화하는 시간을 어떻게 지킬지 생각했습니다.",
     "Who gets the time AI saves? Stories from construction, sales and trucking made me rethink how a small team spends time with customers."),
    ("ai/2026-11-24-ai-capability-and-decision-authority", "ai-and-decisions",
     "AI의 추론 능력이 좋아질 때 창업자는 어떤 결정을 맡길 수 있을까? 스포츠 현장에 보여줄 API 예제를 만들고 직접 검증하면서 세운 판단 기준을 정리했습니다.",
     "I separate claims about AI progress from the decisions I make as a founder, including how I check an API example before showing it to practitioners."),
    ("ai/2026-11-16-ai-and-human-role", "partners",
     "작은 팀이 사업을 이어가려면 어떤 파트너가 필요할까? 선수 복귀를 판단하는 실무자와 이미 쓰고 있는 도구를 연결하는 DLY의 역할을 생각해 봤습니다.",
     "Why partners matter to a small team building DLY, and how practitioners can bring measurements and field observations together for return-to-play decisions."),
    ("david-and-goliath/2026-11-30-david-goliath-and-market-entry", "market-entry",
     "기울어진 시장에서 작은 팀은 누구부터 만나야 할까? DLY가 현장 실무자와 복귀 사례를 검토할 때 마주할 데이터 접근, 도입 결정과 파트너의 문제를 짚었습니다.",
     "How a small team might enter a market with established vendors. I look at DLY’s first users, data permissions and who can approve a purchase."),
]


def url(slug, lang):
    return f"/writing/{slug}/" + ("en/" if lang == "en" else "")


def source(name, lang):
    return ROOT / "notes/thoughts" / (name + ("-en" if lang == "en" else "") + ".md")


links = {source(name, lang).name: url(slug, lang)
         for name, slug, *_ in POSTS for lang in ("ko", "en")}


def render(path):
    raw = subprocess.check_output(["gh", "api", "markdown", "-f", "text=" + path.read_text()], text=True)
    # Preserve GitHub section fragments, removing GitHub's own permalink widgets.
    raw = re.sub(r'<div class="markdown-heading"><h(\d)[^>]*>(.*?)</h\d><a id="user-content-([^"]+)".*?</a></div>',
                 r'<h\1 id="\3">\2</h\1>', raw)
    raw = re.sub(r'href="([^"/]+\.md)"', lambda m: f'href="{links[m[1]]}"', raw)
    if raw.count("<h1 ") != 1 or "markdown-heading" in raw:
        raise ValueError(f"Unexpected rendered headings in {path}")
    return raw


def connect(lang, title):
    choices = [
        ("커피챗 신청", "비슷한 경험이 있다면 어떤 이야기를 나누고 싶은지 알려주세요."),
        ("개별 상담 문의", "도움이 필요한 상황과 함께 검토하고 싶은 질문을 적어주세요."),
    ] if lang == "ko" else [
        ("Request a coffee chat", "What experience or idea would you like to compare notes on?"),
        ("Ask about a private consultation", "Tell me about your situation and the question you want to work through."),
    ]
    rows = []
    for event, (label, hint) in zip(("coffee_chat_click", "consultation_click"), choices):
        if event == "coffee_chat_click":
            href = "https://coffeechat.me/seokhee"
        else:
            subject = quote(f"[{label}] {unescape(title)}", safe="")
            href = f"mailto:seokhee@bd360.co?subject={subject}"
        rows.append(f'<p><a data-analytics-event="{event}" href="{href}">{label}</a><br>{hint}</p>')
    return '<footer class="connect">' + "".join(rows) + '<small>seokhee@bd360.co</small></footer>'


def publish(name, slug, lang, description):
    body = render(source(name, lang))
    title = re.search(r"<h1[^>]*>(.*?)</h1>", body)[1]
    canonical = BASE + url(slug, lang)
    home = "/ko/" if lang == "ko" else "/"
    other = "en" if lang == "ko" else "ko"
    metadata = ""
    if slug == "ai-agent-engineering":
        article = {
            "@context": "https://schema.org", "@type": "BlogPosting",
            "headline": unescape(title), "description": description,
            "mainEntityOfPage": canonical, "inLanguage": lang,
            "datePublished": "2026-12-07", "dateModified": "2026-12-22",
            "author": {"@type": "Person", "name": "Seokhee Lee", "url": BASE + home},
        }
        data = json.dumps(article, ensure_ascii=False).replace("<", r"\u003c")
        metadata = f'\n    <script type="application/ld+json">{data}</script>'
    description = escape(description)
    page = f'''<!doctype html>
<html lang="{lang}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="dark">
    <title>{title} | Seokhee Lee</title>
    <meta name="description" content="{description}">
    <link rel="canonical" href="{canonical}">
    <link rel="alternate" hreflang="{lang}" href="{canonical}">
    <link rel="alternate" hreflang="{other}" href="{BASE}{url(slug, other)}">
    <meta property="og:type" content="article">
    <meta property="og:title" content="{title}">
    <meta property="og:description" content="{description}">
    <meta property="og:url" content="{canonical}">{metadata}
    <link rel="stylesheet" href="/styles.css?v=20261222-privacy">
    <script src="/analytics.js?v=20261222-privacy" defer></script>
  </head>
  <body>
    <div class="site-shell">
      <header><a class="name" href="{home}">Seokhee Lee</a> <a href="/notes/thoughts/{lang}.html">Writing</a></header>
      <main class="essay profile-note">
        <article>
{body.rstrip()}
        </article>
        {connect(lang, title)}
      </main>
      <p class="privacy-link"><a lang="en" href="{home}privacy/">Privacy Policy</a></p>
    </div>
  </body>
</html>
'''
    dest = ROOT / url(slug, lang).strip("/") / "index.html"
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(page)


if __name__ == "__main__":
    for name, slug, ko, en in POSTS:
        publish(name, slug, "ko", ko)
        publish(name, slug, "en", en)
    generate()
