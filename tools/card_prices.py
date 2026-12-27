"""Sync gallery prices from Russian case pages without removing the enquiry links."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
TEXT = {
    'landing': ('Лендинг от {0}', 'Landing page from {0}'),
    'website': ('Сайт от {0}', 'Website from {0}'),
    'bot': ('Бот от {0}', 'Bot from {0}'),
    'app': ('Mini App от {0}', 'Mini App from {0}'),
    'duo': ('Лендинг от {0}, бот от {1}', 'Landing page from {0}, a bot from {1}'),
    'catalog': ('Сайт от {0} + каталог по запросу', 'Website from {0} + catalogue quoted separately'),
}
NO_PRICE = {
    'catalog': ('Каталог по запросу', 'Custom quote'),
    'dashboard': ('Панель по запросу', 'Custom quote'),
}

def price(slug, service, lang):
    path = next(ROOT / d / (slug + '.html') for d in ('lab', 'cases') if (ROOT / d / (slug + '.html')).exists())
    page = path.read_text(encoding='utf-8').replace('&nbsp;', ' ')
    if f'from={slug}#brief-{service}' not in page:
        raise ValueError(f'Inconsistent route in {path}')
    sums = list(dict.fromkeys(re.findall(r'от\s*(\d+)\s*000\s*₽', page)))
    if not sums or service == 'dashboard':
        return NO_PRICE[service][lang]
    shown = [f'{n}&nbsp;000&nbsp;₽' if not lang else f'{n},000&nbsp;₽' for n in sums]
    return TEXT[service][lang].format(*shown)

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
