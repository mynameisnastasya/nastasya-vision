"""Render static gallery prices and case estimates from the service list."""
import argparse
from html import escape
from pathlib import Path
import re
from pricing import market

ROOT = Path(__file__).resolve().parent.parent
# Keep the price and the enquiry in different DOM subtrees. A phone detector
# can make a numeric string into a link, including inside an existing span.
CARD = re.compile(
    r'(<article class="project[^"]*" data-id="([\w-]+)"[^>]*>(?:(?!</article>).)*?<div class="cost">)'
    r'(.*?)'
    r'(</div>\s*<div class="project-actions">(?:(?!</article>).)*?'
    r'<a href="[^"]*from=([\w-]+)#brief-(\w+)" data-example="\2")',
    re.S,
)


def rows(slug, service, en):
    if service == 'duo':
        return rows(slug, 'landing', en) + rows(slug, 'bot', en)
    if service in ('catalog', 'dashboard'):
        label = {'catalog': ('Каталог', 'Catalogue'), 'dashboard': ('Панель', 'Dashboard')}
        return [(label[service][en], ('По задаче', 'Custom quote')[en])]
    rate = market(en)[service]
    title = rate.title[en]
    if en and slug == 'liza':
        title = 'Website'
    elif en and slug == 'astroday':
        title = 'Mini App'
    return [(title, rate.price(en))]


def price(slug, service, en):
    lines = ''.join(
        f'<span class="cost-item"><span>{escape(label)}</span> <bdi>{escape(fee)}</bdi></span>'
        for label, fee in rows(slug, service, en)
    )
    note = {
        'liza': ('Включены согласованные интеграции.', 'Payment integration is quoted separately.'),
        'yulia': ('Подключение оплаты и подписки согласуем отдельно.', 'Payments and channel access are quoted separately.'),
    }.get(slug)
    if note:
        lines += f'<small>{note[en]}</small>'
    return f'<span class="cost-label">{lines}</span>'


# Restrict edits to the order block. The apps and client stories contain unrelated
# prices. Three older cases are not in the gallery but still have a brief link.
ORDER = re.compile(r'(<p class="order-price">)<span>[^<]*</span><b>[^<]*</b>')
LAB = re.compile(r'(<h2 id="start">)[^<]*(?=</h2>)')
EN_ORDER = re.compile(r'(<section class="panel"><div><small>For your project</small><h2>)[^<]*(?=</h2>)')


def detail(path, page):
    keys = set(re.findall(r'href="[^"]*#brief-(\w+)"', page))
    if len(keys) != 1:
        raise ValueError(f'Expected one service in {path}')
    service = keys.pop()
    if service in ('catalog', 'dashboard'):
        return page  # These custom estimates have no numeric price.
    if 'name="format-detection" content="telephone=no"' not in page:
        raise ValueError(f'Missing phone-number detection guard in {path}')
    en = path.parent.name == 'en'
    offers = rows(path.stem, service, en)
    lab = 'lab/folio.js' in page
    pattern = LAB if lab else EN_ORDER if en else ORDER
    if len(pattern.findall(page)) != len(offers):
        raise ValueError(f'Unexpected number of price rows in {path}')
    entries = iter(offers)

    def replace(match):
        label, fee = map(escape, next(entries))
        row = f'{label} {fee}' if lab or en else f'<span>{label}</span><b>{fee}</b>'
        return match[1] + row

    # Avoid rewriting typographic non-breaking spaces in existing case titles.
    updated = pattern.sub(replace, page)
    return page if updated.replace('\u00a0', ' ') == page.replace('\u00a0', ' ') else updated


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--details-only', action='store_true', help='Leave both home pages untouched')
    args = parser.parse_args()
    for folder in ('cases', 'lab', 'en'):
        changed = 0
        for path in sorted((ROOT / folder).glob('*.html')):
            if folder == 'en' and not any((ROOT / name / path.name).exists() for name in ('lab', 'cases')):
                continue
            if folder == 'en' and path.stem in ('liza','yulia','astroday'):
                continue  # bespoke client presentations with independent copy
            page = path.read_text(encoding='utf-8')
            updated = detail(path, page)
            if updated != page:
                path.write_text(updated, encoding='utf-8')
                changed += 1
        print(folder, changed, 'updated estimates')
    if args.details_only:
        return
    for en, name in enumerate(('index.html', 'en.html')):
        file = ROOT / name
        page = file.read_text(encoding='utf-8')

        def label(match):
            if match[2] != match[5]:
                raise ValueError(f'Enquiry points to another case for {match[2]}')
            return match[1] + price(match[2], match[6], en) + match[4]

        page, count = CARD.subn(label, page)
        if not count or count != page.count('class="cost"'):
            raise ValueError(f'Unrecognised price markup in {name}')
        file.write_text(page, encoding='utf-8')
        print(name, count, 'prices')


if __name__ == '__main__':
    main()
