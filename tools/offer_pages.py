"""Generate bilingual service pages and the price calculator using pricing.py."""
from html import escape
import json
from pathlib import Path

from offer_content import PAGES
from pricing import RATES, catalog, market, service_url

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://nastasya.space/'
COST = ('guides/cost.html', 'en/cost.html')


def page(en, paths, title, description, label, heading, picture, alt, body, action, related, schema):
    def tr(ru, eng):
        return eng if en else ru
    path = paths[en]
    base = '../' * path.count('/')
    home = tr('', 'en.html')
    lang = tr('ru', 'en')
    url = SITE + path
    crumbs = [((SITE + home), tr('Главная', 'Home')), (SITE + home + '#prices', tr('Услуги и цены','Pricing')), (url, label)]
    trail = ' / '.join(f'<a href="{base}{link[len(SITE):]}">{escape(text)}</a>' for link, text in crumbs[:2])
    nav = ''.join(f'<a href="{base}{target}">{escape(text)} →</a>' for target,text in related)
    breadcrumb = {'@type':'BreadcrumbList','itemListElement':[
        {'@type':'ListItem','position':i,'name':text,'item':link} for i,(link,text) in enumerate(crumbs,1)]}
    person = {'@type':'Person','@id':SITE+'#person','name':tr('Настасья Баклыкова','Nastasya Baklykova'),'url':SITE}
    entity = dict(schema, name=heading, url=url, image=SITE+picture, description=description)
    entity['provider' if schema['@type']=='Service' else 'author'] = person
    entity['@id'] = url + ('#service' if schema['@type']=='Service' else '#page')
    graph = {'@context':'https://schema.org','@graph':[entity,breadcrumb]}
    social_w, social_h = (950, 743) if picture == 'lab/art/murmi-cover.webp' else (1200, 630)
    calc = '<script defer src="../guides/cost.js?v=requests1"></script><noscript><style>.budget[inert]{display:none}</style></noscript>' if paths == COST else ''
    return f'''<!doctype html>
<html lang="{lang}">
<head>
  <meta charset="utf-8">
  <meta name="format-detection" content="telephone=no">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="theme-color" content="#f7f7f5">
  <meta name="robots" content="max-image-preview:large">
  <title>{escape(title)}</title>
  <meta name="description" content="{escape(description)}">
  <link rel="canonical" href="{url}">
  <link rel="alternate" hreflang="ru" href="{SITE}{paths[0]}">
  <link rel="alternate" hreflang="en" href="{SITE}{paths[1]}">
  <link rel="alternate" hreflang="x-default" href="{SITE}{paths[0]}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="stays space">
  <meta property="og:locale" content="{tr('ru_RU','en_US')}">
  <meta property="og:title" content="{escape(title)}">
  <meta property="og:description" content="{escape(description)}">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{SITE}{picture}">
  <meta property="og:image:alt" content="{escape(alt)}">
  <meta property="og:image:width" content="{social_w}"><meta property="og:image:height" content="{social_h}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="{base}icon.svg?v=stays1" type="image/svg+xml">
  <link rel="apple-touch-icon" href="{base}assets/touch-icon.png?v=stays1">
  <link rel="stylesheet" href="{base}projects/fonts/onest.css">
  <link rel="stylesheet" href="{base}projects/fonts/cormorant-garamond.css">
  <link rel="stylesheet" href="{base}guides/guide.css?v=stays1">
  <link rel="stylesheet" href="{base}services/service.css?v=scope2">
  <script type="application/ld+json">{json.dumps(graph,ensure_ascii=False,separators=(',',':'))}</script>
  <script defer src="{base}source.js?v=requests1"></script>{calc}
</head>
<body id="top">
<header class="bar">
  <a class="brand" href="{base}{home}" aria-label="{tr('stays space, на главную','stays space home')}"><span>stays space</span></a>
  <a class="language" lang="{tr('en','ru')}" hreflang="{tr('en','ru')}" href="{base}{paths[not en]}" aria-label="{tr('English','Русский')}">{tr("EN","RU")}</a>
  <a class="btn" href="{base}{home}#brief{action}">{tr('Обсудить проект','Get a quote')}</a>
</header>
<nav class="crumbs" aria-label="{tr('Навигация','Breadcrumbs')}">{trail} / {escape(label)}</nav>
<main>
  <article>
{body}
  </article>
  <nav class="more" aria-label="{tr('Смотрите также','Related pages')}">{nav}</nav>
</main>
<footer>{person['name']} · {tr('Цены ориентировочные и не являются публичной офертой','Prices are indicative and do not constitute a public offer')} · <a href="{base}{tr('offer.html','en/offer.html')}">{tr('Публичная оферта','Public offer')}</a> · <a href="{base}terms.html" hreflang="ru">{tr('Условия работы','Terms (RU)')}</a> · <a href="{base}privacy.html" hreflang="ru">{tr('Обработка данных','Privacy (RU)')}</a> · <a href="#top">{tr('Наверх','Top')} ↑</a></footer>
</body>
</html>
'''


def service(slug, data, en):
    def tr(ru, eng):
        return eng if en else ru
    def value(key):
        return data[key][en]
    paths = ('services/'+slug+'.html','en/services/'+slug+'.html')
    keys = data['keys']
    key = keys[0]
    base, home = tr('../','../../'), tr('../','../../en.html')
    price = ''.join(f'<div><dt><a href="{home}#price-{k}">{RATES[k].title[en]}</a></dt><dd>{RATES[k].price(en)}</dd></div>' for k in keys)
    target, img, alt, caption = data['photo']
    link = base + (('en/'+target.split('/')[1]) if en else target) + '.html'
    is_board = img == 'murmi'
    src = 'lab/art/murmi-cover.webp' if is_board else f'cases/phone/small/{img}.webp'
    pic = src if is_board else 'assets/og/'+img.split('-')[0]+'.jpg'
    dimensions = 'width="950" height="743"' if is_board else 'width="480" height="1039"'
    sections = '\n'.join(f'''    <section class="section" id="{anchor}">
      <h2>{name[en]}</h2>
      <div class="copy">{text[en]}</div>
    </section>''' for anchor,name,text in data['sections'])
    body = f'''    <header class="hero service">
      <div>
        <h1>{value('heading')}</h1>
        <p>{value('lead')}</p>
        <dl class="price">{price}</dl>
        <div class="actions"><a class="btn" href="{home}#brief-{key}">{value("cta")}</a><a href="#{data["sections"][0][0]}">{tr("Посмотреть пример","See an example")}</a></div>
      </div>
      <figure class="{'project-board' if is_board else 'shot'}"><a href="{link}"><img src="{base}{src}" alt="{escape(alt[en])}" {dimensions} fetchpriority="high"></a><figcaption>{caption[en]}</figcaption></figure>
    </header>
{sections}
    <section class="last">
      <h2>{tr("С чего <em>начнём</em>","Where <em>to begin</em>")}</h2>
      <p>{value("ask")}</p>
      <div class="actions"><a class="btn" href="{home}#brief-{key}">{value("cta")}</a><a href="https://t.me/April1Joke">{tr("Написать в Telegram","Message me on Telegram")}</a></div>
    </section>'''
    related = [(COST[en],tr('Калькулятор стоимости','Cost calculator')),
               (service_url('app',en),'Telegram Mini App'),
               (service_url('audit' if key != 'audit' else 'landing', en),tr('UX-аудит','Product audit') if key != 'audit' else tr('Лендинг','Landing page'))]
    offers = [row for row in catalog(en)['itemListElement'] if row['url'].split('#price-')[-1] in keys]
    return page(en,paths,value('title')+tr(' · Настасья',' · Nastasya'),value('description'),RATES[key].title[en],
                value('name'),pic,caption[en],body,'-'+key,related,
                {'@type':'Service','serviceType':value('name'),'offers':offers})


def calculator(en):
    def tr(ru, eng):
        return eng if en else ru
    home = '../' + tr('','en.html')
    title = tr('Сколько стоит сайт, Telegram-бот или Mini App — калькулятор', 'Website, Telegram bot and Mini App cost calculator')
    description = tr('Рассчитайте стоимость лендинга, сайта, Telegram-бота или мини-приложения по прайсу Настасьи Баклыковой. Сравните запуск и ежемесячную поддержку.',
                     'Estimate website, Telegram bot and Mini App costs in USD. Combine a site and a bot, see what each range includes and budget for monthly maintenance separately.')
    names = {
        'landing':tr('Лендинг START','Landing page'),
        'sitebiz':'Сайт BUSINESS с интеграцией',
        'website':tr('Многостраничный сайт SIGNATURE','Multi-page website'),
        'store':tr('Интернет-магазин','Online shop'),
        'bot':tr('Бот с одним диалогом','Simple bot'),
        'crm':tr('Бот с интеграцией','Connected bot'),
        'app':'Mini App START', 'business':'Mini App BUSINESS',
        'product':tr('Подписка PLATFORM','Subscription product'),
    }
    def select(name,label,keys,default):
        options = [f'<option value="">{tr("Не нужен","Skip this part")}</option>']
        for key in keys:
            if key not in market(en):
                continue
            rate = RATES[key]
            low, high = rate.usd if en else (rate.rub,None)
            options.append(f'<option value="{key}" data-min="{low or ""}" data-max="{high or ""}" data-plus="{int(rate.more)}"{" selected" if key==default else ""}>{names[key]}</option>')
        return f'<label>{label}<select name="{name}">{"".join(options)}</select></label>'
    def price(key):
        return RATES[key].price(en)
    rows = ''.join(f'''      <div><dt><a href="../{service_url(key,en)}">{names.get(key,r.title[en])}</a></dt><dd>{price(key)}</dd></div>
''' for key,r in market(en).items())
    def example(keys):
        lo = sum(RATES[k].usd[0] if en else RATES[k].rub for k in keys)
        if en:
            hi = sum(RATES[k].usd[1] for k in keys)
            return f'${lo:,}–${hi:,}' + ('+' if any(RATES[k].more for k in keys) else '')
        return 'от ' + f'{lo:,}'.replace(',',' ') + ' ₽'
    duo = example(('landing','bot'))
    club = example(('website','product'))
    body = f'''    <header class="estimate-head">
      <p class="kicker">{tr("Калькулятор проекта · ₽","Project calculator · USD")}</p>
      <h1>{tr("Сколько стоит сайт, <em>бот или Mini App?</em>","What will a website, bot or <em>Mini App cost?</em>")}</h1>
      <p>{tr("Выберите, что нужно для старта. Калькулятор сложит начальные цены за отдельные работы. Общие задачи, подключения и итоговый бюджет согласуем в смете.", "Choose the pieces you need for launch. The calculator adds their individual price ranges. I’ll review overlaps and the cost of connecting everything before quoting.")}</p>
    </header>
    <div class="budget" inert>
      <div class="budget-fields">
        {select('web',tr('Сайт','Website'),('landing','sitebiz','website','store'),'landing')}
        {select('chat','Telegram',('bot','crm','app','business','product'),'bot')}
        <button type="button" class="reset">{tr("Вернуть пример", "Reset example")}</button>
      </div>
      <div class="estimate-box">
        <div role="status" aria-live="polite" aria-atomic="true">
          <h2>{tr("Бюджет запуска","Launch budget")}</h2>
          <output>{duo}</output>
          <p data-note>{tr('Сумма двух позиций. Уточню, как связать сайт с Telegram и какие функции нужны только один раз.', 'This adds two items. I’ll check integration costs and overlapping features separately.')}</p>
        </div>
        <a class="btn" data-quote href="{home}#brief-duo">{tr("Обсудить расчёт","Discuss this estimate")}</a>
      </div>
    </div>
    <div class="jump"><a href="#prices">{tr("Все услуги и цены","All services and prices")} ↓</a></div>
    <section class="section">
      <h2>{tr("Два примера <em>расчёта</em>","Two <em>worked examples</em>")}</h2>
      <div class="copy">
        <h3>{tr("Лендинг и бот для записи","Landing page and booking bot")} · {duo}</h3>
        <p>{tr(f"На лендинге START ({price('landing')}) клиент видит форматы занятий. В боте ({price('bot')}) отвечает на вопросы и передаёт контакт тренеру. Посмотрите <a href='../cases/yulia.html'>пример подбора у Юли</a>. Приём оплаты и выдачу доступа оценю отдельно.", f"A landing page ({price('landing')}) explains the training options. A simple bot ({price('bot')}) collects the visitor’s answers and contact details. See <a href='yulia.html'>Yulia’s training selector</a>. Payment and access automation are separate.")}</p>
        <h3>{tr("Сайт и клуб по подписке","Website and membership product")} · {club}</h3>
        <p>{tr(f"Сайт с каталогом услуг ({price('website')}) помогает выбрать тариф. В продукте PLATFORM ({price('product')}) участник видит календарь и срок доступа. Посмотрите, <a href='../cases/astroday.html#architecture'>как устроена подписка ASTRODAY</a>. Подключение оплаты и отдельные сценарии бота потребуют оценки.", f"A multi-page site ({price('website')}) helps people compare plans. The subscription product ({price('product')}) shows a member calendar and expiry date. Watch the <a href='astroday.html#architecture'>ASTRODAY subscription walkthrough</a>. Bot flows and checkout integration need their own estimate.")}</p>
        <p>{tr("Это примеры расчёта по текущему прайсу. Стоимость клиентских договоров не раскрываю.", "These examples use current rates. Actual client contracts remain private.")}</p>
      </div>
    </section>
    <section class="section" id="prices">
      <h2>{tr("Что входит <em>в цену</em>","Compare <em>the rates</em>")}</h2>
      <div class="copy"><p>{tr("Откройте название услуги, чтобы посмотреть состав работ и примеры.", "Open a service to see what the estimate covers and view examples.")}</p>
        <dl class="price-list">
{rows}        </dl>
      </div>
    </section>
    <section class="section">
      <h2>{tr("Бюджет <em>после запуска</em>","Costs <em>after launch</em>")}</h2>
      <div class="copy"><p>{tr(f"Сопровождение стоит {price('care')} и в расчёт запуска не входит. Заранее определим объём мелких правок, график проверок и время ответа.", f"Maintenance ({price('care')}) is separate from your launch budget. We’ll agree on changes, checks and response times in advance.")}</p>
      <p>{tr("Домен, хостинг и сторонние сервисы оплачиваются отдельно. Если сайт уже работает, укажите, какие части хотите сохранить. Это поможет исключить повторную разработку из сметы.", "Budget separately for hosting, domain renewals and third-party services. If you already have a site, tell me what you’d like to reuse so I can account for it in your estimate.")}</p></div>
    </section>
    <section class="last">
      <h2>{tr("Нужна <em>точная смета?</em>", "Need <em>a firm quote?</em>")}</h2>
      <p>{tr("Укажите, что должен сделать клиент, как вы принимаете оплату и какие сервисы уже используете. Заявку можно отредактировать перед отправкой.", "Tell me what customers need to do, how you take payment and which tools you use. You can edit the message before sending it.")}</p>
      <a class="btn" href="{home}#brief">{tr("Описать задачу","Describe my project")}</a>
    </section>'''
    return page(en, COST, title, description, tr('Калькулятор','Calculator'), title,
                'assets/og/'+tr('index.jpg','index-en.jpg'), tr('Настасья Баклыкова','Nastasya Baklykova'),
                body,'', [(tr('guides/site-or-bot.html','en/site-or-bot.html'),tr("Как выбрать формат","Choose a format")),
                          (service_url('audit',en),tr('Аудит проекта','Product audit')),
                          (service_url('care',en),tr('Сопровождение','Maintenance'))],
                {'@type':'WebPage','inLanguage':tr('ru','en'),'isPartOf':{'@id':SITE+'#website'}})


def pages():
    for en in (False,True):
        for slug,data in PAGES.items():
            yield service_url(data['keys'][0],en), service(slug,data,en)
        yield COST[en], calculator(en)


if __name__ == '__main__':
    for path,content in pages():
        (ROOT/path).write_text(content,encoding='utf-8')
        print(path)
