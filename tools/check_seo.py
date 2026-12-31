"""Verify the published URL set and language links. Run from the project root."""
from collections import defaultdict
import datetime
import json
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
import xml.etree.ElementTree as XML

from sitemap import Page, SITE, NS, IMG
from offer_pages import pages as generated_pages


class Metadata(Page):
    def __init__(self, url):
        super().__init__(url)
        self.tags = defaultdict(list)
        self.alternates = {}
        self.destinations = set()
        self.files = set()
        self.missing_hrefs = 0
        self.active = None

    def handle_starttag(self, name, pairs):
        super().handle_starttag(name, pairs)
        attrs = dict(pairs)
        if name == 'meta' and attrs.get('property','').startswith('og:'):
            self.tags[attrs['property']].append(attrs.get('content',''))
        if name == 'a':
            if not attrs.get('href'):
                self.missing_hrefs += 1
            else:
                link = urljoin(self.url, attrs['href']).split('#')[0].split('?')[0]
                if link.startswith(SITE):
                    self.destinations.add(link)
        if name in ('img', 'script', 'video', 'source', 'iframe') and attrs.get('src'):
            self.files.add(urljoin(self.url, attrs['src']))
        if name == 'link' and attrs.get('rel') in ('stylesheet', 'icon','preload'):
            self.files.add(urljoin(self.url, attrs['href']))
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
        if page.missing_hrefs:
            errors.append(f'{url} has {page.missing_hrefs} links without an href')
        for key, expected in [('og:title', page.tags['title']), ('og:description', page.tags['description']),
                              ('og:site_name', ['stais.space']), ('og:url', [url])]:
            if page.tags[key] != expected:
                errors.append(f'{url} inconsistent or repeated {key}')
        if len(page.tags['og:image']) != 1 or not page.tags['og:image'][0].startswith(SITE):
            errors.append(f'{url} missing local preview image')
        for src in page.destinations | page.files | set(page.tags['og:image']):
            if src.startswith(SITE):
                path = unquote(urlsplit(src).path).lstrip('/')
                if not path or path.endswith('/'):
                    path += 'index.html'
                if not Path(path).is_file():
                    errors.append(f'{url} points to missing {src}')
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
    for path, content in generated_pages():
        if SITE + path not in pages or Path(path).read_text(encoding='utf-8') != content:
            errors.append(f'{path} out of sync, run tools/offer_pages.py then tools/sitemap.py')
    visited = set()
    frontier = {SITE}
    while frontier:
        link = frontier.pop()
        if link in visited or link not in pages:
            continue
        visited.add(link)
        frontier.update(pages[link].destinations - visited)
    for missing in sorted(pages.keys() - visited):
        errors.append(f'{missing} has no link path from the homepage')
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
