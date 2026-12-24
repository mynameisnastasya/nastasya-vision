"""Tell Yandex, Bing and other IndexNow search engines about the site's pages.

Run from the repository root after publishing: python3 tools/indexnow.py
It sends every address from sitemap.xml. The key is the public file
<key>.txt in the root, which proves that the request comes from the site.
Google does not take part in IndexNow.
"""
import json, pathlib, re, urllib.request

HOST = 'nastasya.space'
key = next(p.stem for p in pathlib.Path('.').glob('*.txt') if re.fullmatch(r'[0-9a-f]{32}', p.stem))
urls = re.findall(r'<loc>([^<]*)', pathlib.Path('sitemap.xml').read_text(encoding='utf-8'))
body = json.dumps({'host': HOST, 'key': key, 'keyLocation': f'https://{HOST}/{key}.txt', 'urlList': urls})
request = urllib.request.Request('https://api.indexnow.org/indexnow', body.encode(),
                                 {'Content-Type': 'application/json; charset=utf-8'})
with urllib.request.urlopen(request, timeout=30) as answer:
    print(len(urls), 'addresses sent, answer', answer.status)
