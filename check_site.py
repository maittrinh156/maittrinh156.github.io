"""Check the deployable static site with Python's standard library."""
from html.parser import HTMLParser
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent


class SiteParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.references = []
        self.errors = []
        self.headings = 0
        self.main = 0
        self.stack = []

    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        if attrs.get('id'):
            if attrs['id'] in self.ids:
                self.errors.append(f"Duplicate ID: {attrs['id']}")
            self.ids.add(attrs['id'])
        for key in ('href', 'src', 'poster'):
            if attrs.get(key):
                self.references.append(attrs[key])
        for key in ('aria-labelledby', 'aria-describedby', 'data-copy-target'):
            for ref in attrs.get(key, '').split():
                self.references.append('#' + ref)
        if tag == 'img' and not attrs.get('alt'):
            self.errors.append('Image missing descriptive alt text')
        if tag == 'h1':
            self.headings += 1
        if tag == 'main':
            self.main += 1
        if tag not in {'area', 'base', 'br', 'col', 'embed', 'hr', 'img',
                       'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'}:
            self.stack.append(tag)

    def handle_endtag(self, tag):
        if not self.stack or self.stack[-1] != tag:
            self.errors.append(f'Mismatched closing tag: {tag}')
        else:
            self.stack.pop()


def main():
    pages = {}
    svg_ids = {}
    errors = []
    reference_count = 0
    for path in ROOT.glob('*.html'):
        parser = SiteParser()
        parser.feed(path.read_text())
        pages[path.resolve()] = parser
        errors.extend(f'{path.name}: {error}' for error in parser.errors)
        if parser.headings != 1 or parser.main != 1:
            errors.append(f'{path.name}: expected one h1 and one main landmark')
        if parser.stack:
            errors.append(f'{path.name}: unclosed elements: {parser.stack}')
    for asset in (ROOT / 'assets').rglob('*.svg'):
        svg = ET.parse(asset)
        svg_ids[asset.resolve()] = {element.get('id') for element in svg.iter() if element.get('id')}
    for path, parser in pages.items():
        reference_count += len(parser.references)
        for reference in parser.references:
            url = urlsplit(reference)
            if url.scheme or url.netloc:
                continue
            if url.path.startswith('/'):
                errors.append(f'{path.name}: absolute path breaks project Pages: {reference}')
            target = (path.parent / unquote(url.path)).resolve() if url.path else path
            if url.path and not target.is_file():
                errors.append(f'{path.name}: missing file: {reference}')
            if url.fragment and target in pages and url.fragment not in pages[target].ids:
                errors.append(f'{path.name}: missing anchor target: {reference}')
            if url.fragment and target in svg_ids and url.fragment not in svg_ids[target]:
                errors.append(f'{path.name}: missing SVG symbol: {reference}')
    css = (ROOT / 'style.css').read_text()
    if css.count('{') != css.count('}'):
        errors.append('Unbalanced stylesheet blocks')
    for asset in re.findall(r'url\([\"\x27]?([^\)\"\x27]+)', css):
        if not urlsplit(asset).scheme and not (ROOT / asset).is_file():
            errors.append(f'Missing CSS asset: {asset}')
    if errors:
        raise SystemExit('\n'.join(errors))
    print(f'PASS: {len(pages)} pages, {reference_count} references, semantic HTML, SVGs, and stylesheet checks.')


if __name__ == '__main__':
    main()
