"""Put the price of a similar project on every work card.

The service and the price come from the case page itself, so the cards on
both home pages always repeat what the case says. Run after changing a price.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
# Service in the request form: Russian text, English text. {0} is the price.
TEXT = {
    'landing': ('Похожий лендинг от {0}', 'A similar landing page from {0}'),
    'website': ('Похожий сайт от {0}', 'A similar website from {0}'),
    'bot': ('Похожий бот от {0}', 'A similar bot from {0}'),
    'app': ('Похожее мини-приложение от {0}', 'A similar Mini App from {0}'),
    'duo': ('Похожий лендинг от {0}, бот от {1}', 'A similar landing page from {0}, a bot from {1}'),
    'catalog': ('Похожий сайт от {0}, каталог считаю отдельно', 'A similar website from {0}, the catalogue is priced separately'),
}
NO_PRICE = ('Цену каталога назову после знакомства с задачей', 'I price a catalogue once I understand the task')

BY_PRICE = {'15': 'bot', '30': 'landing', '65': 'website', '80': 'app'}


def case_facts(path):
    page = (ROOT / path).read_text(encoding='utf-8')
    link = re.search(r'#brief-(\w+)', page)
    sums = re.findall(r'от[\s\xa0]*(\d+)[\s\xa0]*000[\s\xa0]*₽', page.replace('&nbsp;', '\xa0'))
    sums = list(dict.fromkeys(sums))
    # A few pages link to the form without naming the service.
    return link[1] if link else BY_PRICE[sums[0]], sums


def line(card, lang):
    path = re.search(r'href="((?:cases|lab)/[\w-]+\.html)', card)[1]
    service, sums = case_facts(path)
    if sums:
        shown = [f'{n}&nbsp;000&nbsp;₽' if lang == 0 else f'{n},000&nbsp;₽' for n in sums]
        text = TEXT[service][lang].format(*shown)
    else:
        service, text = 'catalog', NO_PRICE[lang]
    return f'<p class="cost"><a href="#brief-{service}">{text}</a></p>'


def main():
    for lang, name in enumerate(('index.html', 'en.html')):
        file = ROOT / name
        page = file.read_text(encoding='utf-8')
        page = re.sub(r'\n *<p class="cost">.*?</p>', '', page)

        def add(match):
            card = match[0]
            cost = line(card, lang)
            return re.sub(r'(\n *)(<p class="fit">.*?</p>)', lambda m: m[1] + m[2] + m[1] + cost, card, count=1)

        page, count = re.subn(r'<article class="project.*?</article>', add, page, flags=re.S)
        file.write_text(page, encoding='utf-8')
        print(name, count, 'cards,', page.count('class="cost"'), 'prices')


if __name__ == '__main__':
    main()
