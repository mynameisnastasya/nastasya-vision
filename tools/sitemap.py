"""Generate the canonical page and image sitemap using the standard library.

Run from the repository root. Preserve previously published dates on pages
that did not change. Use --date YYYY-MM-DD for a release in a different zone.
"""
import argparse
import datetime
from html.parser import HTMLParser
from pathlib import Path
import subprocess
from urllib.parse import unquote, urljoin, urlsplit
import xml.etree.ElementTree as XML

SITE = 'https://nastasya.space/'
NS = 'http://www.sitemaps.org/schemas/sitemap/0.9'
IMG = 'http://www.google.com/schemas/sitemap-image/1.1'
FIRST = ['index.html', 'en.html', 'services/', 'en/services/', 'guides/', 'cases/']
XML.register_namespace('', NS)
XML.register_namespace('image', IMG)

class Page(HTMLParser):
    def __init__(self, url):
        super().__init__()
        self.url = url
        self.noindex = False
        self.canonical = ''
        self.images = {}

    def handle_starttag(self, name, pairs):
        attrs = dict(pairs)
        if name == 'link' and attrs.get('rel') == 'canonical':
            self.canonical = attrs['href']
        if name == 'meta' and attrs.get('name') == 'robots':
            self.noindex |= 'noindex' in attrs.get('content', '').lower()
        # Pages share thumbnails. Include only the images in the article or
        # project itself, in presentation order, not the entire site gallery.
        if name in ('video', 'img') and self.url not in (SITE, SITE + 'en.html'):
            src = attrs.get('poster' if name == 'video' else 'src')
            if src and (name == 'video' or attrs.get('alt')):
                self.image(src)
        if name == 'img' and 'portrait' in attrs.get('class','').split():
            self.image(attrs.get('src',''))

    def image(self, src):
        url = urljoin(self.url, src)
        if not url.startswith(SITE) or not url.lower().endswith(('.webp','.jpg','.png','.jpeg')):
            return
        if not Path(unquote(urlsplit(url).path.lstrip('/'))).is_file():
            raise ValueError(f'Missing image {url} on {self.url}')
        self.images[url] = None

def order(path):
    return next((i for i, start in enumerate(FIRST) if path.startswith(start)), len(FIRST)), path

def main():
    arg = argparse.ArgumentParser()
    arg.add_argument('--date',type=datetime.date.fromisoformat,default=datetime.date.today())
    today = arg.parse_args().date.isoformat()
    file = Path('sitemap.xml')
    previous = {}
    if file.exists():
        previous = {node.findtext('{*}loc'):node.findtext('{*}lastmod') for node in XML.parse(file).getroot()}
    changed = set(subprocess.check_output(['git','diff','--name-only','HEAD'],text=True).splitlines())
    root = XML.Element(f'{{{NS}}}urlset')
    for path in sorted((p.as_posix() for p in Path('.').rglob('*.html')),key=order):
        url = SITE + (path[:-10] if Path(path).name == 'index.html' else path)
        page = Page(url)
        page.feed(Path(path).read_text(encoding='utf-8'))
        if page.noindex or page.canonical != url:
            continue
        item = XML.SubElement(root,f'{{{NS}}}url')
        XML.SubElement(item,f'{{{NS}}}loc').text = url
        XML.SubElement(item,f'{{{NS}}}lastmod').text = today if path in changed else previous.get(url) or today
        for src in list(page.images)[:6]:
            image = XML.SubElement(item,f'{{{IMG}}}image')
            XML.SubElement(image,f'{{{IMG}}}loc').text = src
    XML.indent(root)
    XML.ElementTree(root).write(file,encoding='utf-8',xml_declaration=True)
    print(len(root),'canonical URLs;',len(root.findall('.//{'+IMG+'}image')),'image entries')

if __name__ == '__main__':
    main()
