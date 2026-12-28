"""Render static, non-interactive gallery prices from the shared service list."""
from html import escape
from pathlib import Path
import re
from pricing import RATES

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
    rate = RATES[service]
    title = rate.title[en]
    if slug == 'liza':
        title = ('Сайт', 'Website')[en]
    elif slug == 'astroday':
        title = 'Mini App'
    return [(title, rate.price(en))]


def price(slug, service, en):
    lines = ''.join(
        f'<span class="cost-item"><span>{escape(label)}</span> <bdi>{escape(fee)}</bdi></span>'
        for label, fee in rows(slug, service, en)
    )
    note = {
        'liza': ('Подключение оплаты оцениваю отдельно.', 'Payment integration is quoted separately.'),
        'yulia': ('Оплату и выдачу доступа оцениваю отдельно.', 'Payments and channel access are quoted separately.'),
    }.get(slug)
    if note:
        lines += f'<small>{note[en]}</small>'
    return f'<span class="cost-label">{lines}</span>'


def main():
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
