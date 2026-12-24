"""Rebuild sitemap.xml from the pages that ask to be indexed.

Run from the repository root: python3 tools/sitemap.py
A page is listed when its canonical link is its own address and it has no
noindex. The date is the last commit of the file, or today if it is changed.
"""
import datetime, pathlib, re, subprocess

SITE = 'https://nastasya.space/'
FIRST = ['index.html', 'en.html', 'services/', 'cases/', 'guides/']


def git(*args):
    return subprocess.run(['git', *args], capture_output=True, text=True, check=True).stdout.strip()


def order(path):
    return next((i for i, start in enumerate(FIRST) if path.startswith(start)), len(FIRST)), path


rows = []
for path in sorted((p.as_posix() for p in pathlib.Path('.').rglob('*.html')), key=order):
    page = pathlib.Path(path).read_text(encoding='utf-8')
    url = SITE + re.sub(r'(^|/)index\.html$', r'\1', path)
    canonical = re.search(r'rel="canonical" href="([^"]*)"', page)
    if not canonical or canonical[1] != url or re.search(r'name="robots" content="[^"]*noindex', page):
        continue
    changed = git('status', '--porcelain', '--', path)
    date = datetime.date.today().isoformat() if changed else git('log', '-1', '--format=%cs', '--', path)
    rows.append(f'  <url><loc>{url}</loc><lastmod>{date}</lastmod></url>')
    # The test switches its language by the address.
    if path == 'check.html':
        rows.append(f'  <url><loc>{url}?lang=en</loc><lastmod>{date}</lastmod></url>')

pathlib.Path('sitemap.xml').write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + '\n'.join(rows) + '\n</urlset>\n', encoding='utf-8')
print(len(rows), 'pages')
