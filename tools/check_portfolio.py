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
    for document in home:
        assert document.count('class="cost-label"') == len(projects)
    for slug, (kind, ru, en) in projects.items():
        assert ru and en and ru != en
        for lang, document in enumerate(home):
            path = re.search(r'class="project-link" href="((?:lab|cases|en)/'+re.escape(slug)+r'\.html)"',document)[1]
            assert path.startswith('en/') == bool(lang)
            detail = read(path)
            route = 'from='+slug+'#brief-'+kind
            assert route in document and detail.count(route) >= 2, path
            assert 'hreflang="ru"' in detail and 'hreflang="en"' in detail, path
            assert 'https://nastasya.space/'+path+'</loc>' in sitemap, path
    print(len(projects),'projects in both languages')

if __name__ == '__main__':
    main()
