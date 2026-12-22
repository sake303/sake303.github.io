"""Regenerate the public URL list after adding or removing HTML pages."""
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://sake303.github.io"


def generate():
    tree = ET.Element("urlset", xmlns="http://www.sitemaps.org/schemas/sitemap/0.9")
    for page in sorted(ROOT.rglob("*.html")):
        path = page.relative_to(ROOT)
        if any(part.startswith(".") for part in path.parts):
            continue
        url = BASE + "/" + path.as_posix().removesuffix("index.html")
        ET.SubElement(ET.SubElement(tree, "url"), "loc").text = url
    ET.indent(tree)
    ET.ElementTree(tree).write(ROOT / "sitemap.xml", encoding="utf-8", xml_declaration=True)


if __name__ == "__main__":
    generate()
