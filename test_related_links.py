"""Regression contract for the Incident Comms Writer's localized SLA link."""
from html.parser import HTMLParser
from pathlib import Path
from unittest import TestCase, main

ROOT = Path(__file__).resolve().parent
SLA = "https://ziontechgroup.com/agent-sla-monitor/"


class RelatedToolLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_tools = False
        self.hrefs = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "nav" and "tools" in attrs.get("class", "").split():
            self.in_tools = True
        if tag == "a" and self.in_tools:
            self.hrefs.append(attrs.get("href", ""))

    def handle_endtag(self, tag):
        if tag == "nav":
            self.in_tools = False


class LocalizedSLALinks(TestCase):
    def test_related_sla_link_keeps_the_visitor_language(self):
        for locale in ("en", "pt", "es", "fr", "de"):
            with self.subTest(locale=locale):
                path = "index.html" if locale == "en" else f"{locale}/index.html"
                parser = RelatedToolLinks()
                parser.feed((ROOT / path).read_text(encoding="utf-8"))
                actual = [href for href in parser.hrefs if href.startswith(SLA)]
                expected = SLA if locale == "en" else f"{SLA}{locale}/"
                self.assertEqual(actual, [expected])


if __name__ == "__main__":
    main()
