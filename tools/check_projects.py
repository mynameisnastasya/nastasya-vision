"""Check both editions of the gallery, cases and self-contained projects offline."""
from functools import lru_cache
from html.parser import HTMLParser
from pathlib import Path
import re
from urllib.parse import unquote, urljoin, urlsplit
import xml.etree.ElementTree as XML

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://nastasya.space/'
CLIENTS = {'astroday', 'liza', 'yulia'}


def filename(url):
    path = unquote(urlsplit(url).path).lstrip('/')
    return path + 'index.html' if path.endswith('/') or not path else path


class Document(HTMLParser):
    def __init__(self, address):
        super().__init__()
        self.url = address
        self.cards = {}
        self.current = None
        self.directory = set()
        self.images = set()
        self.links = []
        self.labels = []
        self.scripts = []
        self.files = set()
        self.targets = set()
        self.actions = []
        self.canonical = None
        self.noindex = False
        self.skip = False
        self.feed((ROOT / filename(address)).read_text(encoding='utf-8'))
        self.close()

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        classes = (attrs.get('class') or '').split()
        href = urljoin(self.url, attrs.get('href') or '')
        if 'id' in attrs:
            self.targets.add(attrs['id'])
        if tag in ('style', 'script'):
            self.skip = True
        if tag == 'meta':
            if attrs.get('name') == 'robots':
                self.noindex = 'noindex' in attrs.get('content', '')
            if attrs.get('name') == 'description' or attrs.get('property') in ('og:title', 'og:description'):
                self.labels.append(attrs.get('content', ''))
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.canonical = href
        if tag == 'article' and 'data-group' in attrs:
            key = attrs['data-id']
            assert key not in self.cards, (self.url, 'duplicate', key)
            self.current = self.cards[key] = {'action': attrs.get('data-action')}
        if tag == 'a':
            self.links.append(href)
            if 'data-kind' in attrs:
                self.directory.add(href)
            if 'open-task' in classes or 'ex-use' in classes:
                self.actions.append(href)
            if self.current is not None:
                if 'project-link' in classes:
                    self.current['case'] = href
                if 'project-site' in classes:
                    self.current['site'] = href
                if 'data-example' in attrs:
                    self.current['brief'] = href
        if tag == 'img' and attrs.get('src'):
            self.images.add(urljoin(self.url, attrs['src']))
        if tag == 'script' and attrs.get('src'):
            self.scripts.append(filename(urljoin(self.url, attrs['src'])))
        for key in ('title', 'alt', 'aria-label', 'placeholder'):
            if attrs.get(key):
                self.labels.append(attrs[key])
        for key in ('src', 'poster', 'href'):
            value = attrs.get(key)
            if value and not value.startswith(('#', 'data:', 'blob:')):
                target = urljoin(self.url, value)
                if target.startswith(SITE):
                    self.files.add(filename(target))

    def handle_endtag(self, tag):
        if tag in ('style', 'script'):
            self.skip = False
        if tag == 'article':
            self.current = None

    def handle_data(self, text):
        if not self.skip:
            self.labels.append(text)


@lru_cache(None)
def document(url):
    page = Document(url)
    for path in sorted(page.files):
        assert (ROOT / path).is_file(), (url, 'missing file', path)
    text = ' '.join(page.labels)
    stale = re.search(r'\b(?:демо|demo)\b|демонстраци(?:онн|я проекта)', text, re.I)
    assert not stale, (url, 'retired label', text[stale.start()-20:stale.end()+40])
    return page


def main():
    public = {n.findtext('{*}loc') for n in XML.parse(ROOT / 'sitemap.xml').getroot()}
    editions = [document(SITE), document(SITE + 'en.html')]
    assert list(editions[0].cards) == list(editions[1].cards)
    assert len(editions[0].cards) == 74
    sites = set()
    studio = set()
    for en, page in enumerate(editions):
        assert page.directory == {c['case'] for c in page.cards.values()}, page.url
        assert {k for k, c in page.cards.items() if not c['action']} == CLIENTS
        for slug, card in page.cards.items():
            if slug in CLIENTS:
                continue
            address = card['case']
            site = card['site']
            assert editions[0].cards[slug]['site'] == site, slug
            assert address in public, address
            case = document(address)
            assert address == case.canonical, address
            assert 'case-sharing.css' in case.files, address
            assert site in case.links, (address, site)
            quotes = {u for u in case.links if '?from=' in u and '#brief-' in u}
            assert quotes == {card['brief']}, (address, quotes)
            assert len(case.actions) == 1, address
            path, marker, target = case.actions[0].partition('#')
            assert marker and target, case.actions
            if slug == 'lyub':
                assert path == address and target in case.targets
                assert site == 'https://mynameisnastasya.github.io/lyub-jwlr/'
                continue
            assert site == path and site.startswith(SITE + 'projects/'), (address, path)
            project = document(site)
            assert target in project.targets, (address, 'missing action', target)
            if slug in {'kadr', 'lepestok', 'valeria'}:
                assert site in public and project.canonical == site, site
            else:
                assert site not in public and project.noindex, site
            assert 'counts.js' not in project.scripts and 'source.js' not in project.scripts
            sites.add(site)
            if site.startswith(SITE + 'projects/studio/'):
                studio.add(slug)
                assert site == SITE + 'projects/studio/' + slug + '.html'
                assert target == 'use' and SITE + 'lab/' + slug + '.html' in project.links
                frames = {'lab/displays/' + slug + '.webp', 'lab/actions/' + slug + '.webp',
                          'assets/og/' + slug + '.jpg'}
                assert frames <= {filename(i) for i in case.images}, address
                assert 'lab/folio.js' in case.scripts
            if en:
                assert address == SITE + 'en/' + slug + '.html'
    assert len(sites) == 70 and len(studio) == 54
    print('74 bilingual cards, 71 concept pairs, 70 local projects, 54 three-frame galleries and L’YUB verified')


if __name__ == '__main__':
    main()
