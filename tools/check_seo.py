"""Verify the published URL set and language links. Run from the project root."""
from collections import defaultdict
import datetime
import json
from pathlib import Path
from urllib.parse import unquote
import xml.etree.ElementTree as XML

from sitemap import Page, SITE, NS, IMG


class Metadata(Page):
    def __init__(self, url):
        super().__init__(url)
        self.tags = defaultdict(list)
        self.alternates = {}
        self.active = None

    def handle_starttag(self, name, pairs):
        super().handle_starttag(name, pairs)
        attrs = dict(pairs)
        if name in ('html', 'h1'):
            self.tags[name].append(attrs.get('lang', ''))
        if name == 'title' or (name == 'script' and attrs.get('type') == 'application/ld+json'):
            self.active = name
            self.tags[name].append('')
        if name == 'meta' and attrs.get('name') == 'description':
            self.tags['description'].append(attrs.get('content', '').strip())
        if name == 'link' and attrs.get('rel') == 'canonical':
            self.tags['canonical'].append(attrs['href'])
        if name == 'link' and attrs.get('hreflang'):
            lang = attrs['hreflang']
            if lang in self.alternates:
                raise ValueError(f'{self.url} has repeated hreflang {lang}')
            self.alternates[lang] = attrs['href']

    def handle_data(self, data):
        if self.active:
            self.tags[self.active][-1] += data

    def handle_endtag(self, name):
        if name == self.active:
            self.active = None


def main():
    errors, pages, seen = [], {}, {}
    xml = XML.parse('sitemap.xml')
    for node in xml.findall(f'./{{{NS}}}url'):
        url = node.findtext(f'{{{NS}}}loc')
        if not url or not url.startswith(SITE) or '?' in url or '#' in url or url in pages:
            raise ValueError(f'Invalid or duplicate sitemap URL {url}')
        datetime.date.fromisoformat(node.findtext(f'{{{NS}}}lastmod'))
        file = unquote(url[len(SITE):]) + ('index.html' if url.endswith('/') else '')
        page = pages[url] = Metadata(url)
        page.feed(Path(file).read_text(encoding='utf-8'))
        page.close()
        if page.noindex or page.tags['canonical'] != [url]:
            errors.append(f'{url} is excluded or has a different canonical')
        if len(page.tags['h1']) != 1:
            errors.append(f'{url} needs one h1')
        for key in ('title', 'description'):
            values = page.tags[key]
            if len(values) != 1 or not values[0].strip():
                errors.append(f'{url} missing or repeated {key}')
                continue
            value = ' '.join(values[0].split()).casefold()
            previous = seen.setdefault((key, value), url)
            if previous != url:
                errors.append(f'{url} and {previous} share their {key}')
        for script in page.tags['script']:
            try:
                json.loads(script)
            except ValueError as exc:
                errors.append(f'{url} invalid JSON-LD: {exc}')
        images = [loc.text for loc in node.findall(f'./{{{IMG}}}image/{{{IMG}}}loc')]
        if images != list(page.images)[:6]:
            errors.append(f'{url} sitemap images are out of date')
    if not pages or SITE not in pages:
        errors.append('No homepage in sitemap')
    for url, page in pages.items():
        links = page.alternates
        if not links:
            continue
        if set(links) != {'en', 'ru', 'x-default'} or links.get(page.tags['html'][0]) != url:
            errors.append(f'{url} incomplete alternate links')
        for lang, target in links.items():
            if target not in pages or pages[target].alternates != links:
                errors.append(f'{url} missing reciprocal {lang} link at {target}')
    if errors:
        raise SystemExit('\n'.join(errors))
    print(len(pages), 'pages checked,', sum(bool(p.alternates) for p in pages.values()),
          'pages with reciprocal language links')


if __name__ == '__main__':
    main()
