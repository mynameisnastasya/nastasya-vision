"""Update both home galleries from the shared rate card."""
from pathlib import Path
import re
from pricing import RATES

ROOT = Path(__file__).resolve().parent.parent


def price(slug, service, lang):
    if service == 'duo':
        return ' + '.join(price(slug, k, lang) for k in ('landing','bot'))
    if service == 'catalog':
        return ('Каталог · по задаче', 'Catalogue · custom quote')[lang]
    if service == 'dashboard':
        return ('Панель · по задаче','Dashboard · custom quote')[lang]
    rate=RATES[service]
    label=rate.title[lang]
    if slug=='liza':
        return ('Сайт ' if not lang else 'Website ') + rate.price(lang) + (' + оплата отдельно' if not lang else ' + payments quoted separately')
    if slug=='astroday':
        label=('Похожий продукт','Similar product')[lang]
    return label + ' ' + rate.price(lang)

def main():
    for lang, name in enumerate(('index.html', 'en.html')):
        file = ROOT / name
        page = file.read_text(encoding='utf-8')
        def label(match):
            return match[1] + price(match[3], match[4], lang) + match[2]
        page, count = re.subn(r'(<span class="cost-label">)[^<]*(</span><a href="[^"]*from=([\w-]+)#brief-(\w+)")', label, page)
        if not count or count != page.count('class="cost"'):
            raise ValueError(f'Unrecognised price markup in {name}')
        file.write_text(page, encoding='utf-8')
        print(name, count, 'prices')

if __name__ == '__main__':
    main()
