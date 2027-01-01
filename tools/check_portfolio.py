"""Offline smoke test for the case → language → enquiry path."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
def read(name):
    return (ROOT / name).read_text(encoding='utf-8')

def main():
    data = read('brief.js').split('const projects=new Map(',1)[1].split(');',1)[0]
    projects = dict(json.loads(data))
    sitemap = read('sitemap.xml')
    home = read('index.html'), read('en.html')
    assert projects
    # Both translations of a case need the same attribution script as the home page.
    source = re.search(r'<script defer src="(source\.js\?v=[^"]+)"></script>', home[0])
    assert source, 'Missing source.js on the home page'
    # The short English URL must work without scripting, too.
    assert 'url=/en.html' in read('en/index.html')
    # The logo also supplies the vector outline for the laptop animation.
    mark = re.search(r'<g id="mark".*?</g>', read('assets/nastasya.svg'), re.S)[0]
    halves = re.findall(r'<path id="stays-[ab]"[^>]* d="([^"]+)"', mark)
    assert len(halves) == 2 and halves[0] == halves[1]
    assert 'transform="rotate(180 50 50)"' in mark
    assert '<title>stais.space</title>' in read('assets/stays-space.svg')
    for page in [*home, read('icon.svg'), *(f.read_text() for f in (ROOT / 'cases').glob('*.html'))]:
        assert page.count(mark) == 1, 'Inconsistent portfolio logo'
    for document in home:
        head = document.split('</head>', 1)[0]
        assert document.count('source.js') == 1 and source[0] in head
        # The first screen needs no outside services or synchronous scripts.
        assets = re.findall(r'<(?:script [^>]*src|link rel="(?:stylesheet|preload)" [^>]*href)="([^"]+)"', head)
        assert assets
        for src in assets:
            assert (ROOT / src.split('?', 1)[0]).is_file(), src
        for script in re.findall(r'<script [^>]*src="[^"]+"[^>]*>', head):
            assert re.search(r'\s(?:async|defer)\b', script), script
        initial = re.sub(r'<template\b.*?</template>', '', head, flags=re.S)
        assert not re.search(r'<link rel="stylesheet"[^>]+href="lab/', initial)
        cover = document.split('<div class="word"', 1)[1].split('<img src="assets/studio.webp"', 1)[0]
        assert ''.join(re.findall(r'<i>([a-z.])</i>', cover)) == 'stais.space'
        assert 'class="signature"' in cover
        assert document.count('class="cost-label"') == len(projects)
        # Both the compact picker and the wide bar use the same filter buttons.
        groups = [row.split() for row in re.findall(
            r'<article class="project[^"]*"[^>]* data-group="([^"]+)"', document
        )]
        counts = re.findall(r'data-filter="(\w+)" [^>]*>[^<]*<sup>(\d+)</sup>', document)
        assert len(groups) == len(projects)
        assert {key for key, _ in counts} == {'all'}.union(*groups) - {'ideas', 'clients'}
        for name, total in counts:
            assert int(total) == sum(name == 'all' or name in row for row in groups), name
        assert 'class="category-toggle"' in document and 'id="work-categories"' in document
        assert 'class="quick-ask"' not in document
    for slug, (kind, ru, en) in projects.items():
        assert ru and en and ru != en
        for lang, document in enumerate(home):
            path = re.search(r'class="project-link" href="((?:lab|cases|en)/'+re.escape(slug)+r'\.html)"',document)[1]
            assert path.startswith('en/') == bool(lang)
            detail = read(path)
            if slug not in ('yulia','liza','astroday'):
                assert detail.count('source.js') == 1 and f'<script defer src="../{source[1]}"></script>' in detail, path
            else:
                # Client stories keep their original script versions.
                assert detail.count('source.js') == int(not lang), path
            route = 'from='+slug+'#brief-'+kind
            assert route in document and detail.count(route) >= 2, path
            assert 'hreflang="ru"' in detail and 'hreflang="en"' in detail, path
            assert 'https://nastasya.space/'+path+'</loc>' in sitemap, path
    print(len(projects),'projects in both languages')

if __name__ == '__main__':
    main()
