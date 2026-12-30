"""Build the three niche pages in both languages from the public rate card."""
from pathlib import Path
from html import escape
import json
from pricing import RATES, catalog, service_url

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://nastasya.space/'
DATA = {
    'experts': {
        'title': ('Сайт и запись на консультации для эксперта', 'Websites and booking for independent consultants'),
        'who': ('Экспертам', 'Consultants'),
        'hero': ('Запись на <em>консультации</em>', 'A website for <em>bookings</em>'),
        'intro': ('Вам пишут «Сколько стоит?» и «Что мне подойдёт?». Покажу на сайте, чем отличаются консультации, что входит в цену и как оставить заявку с телефона.',
                  'When people ask “Which service do I need?” or “How much?”, send them one link. I’ll put your offers, examples, prices and booking flow together.'),
        'primary':'sitebiz',
        'primary_en':'website',
        'cta':('Обсудить мой сайт','Plan my website'),
        'art':('liza','liza-alt'),
        'client':('Сайт Лизы','Liza’s website'),
        'case':'liza',
        'link':'stories',
        'linkText':('Смотреть путь клиента','See the booking journey'),
        'proof':('У астролога Лизы «Соляр» — и разбор, и учебный модуль. Я разделила эти предложения и сохранила выбранную услугу в заказе. Для связи достаточно одного контакта.',
                 'Liza offers both a personal solar return reading and a course on how to perform one. I separated the two choices and carried each selection into checkout, with just one contact field.'),
        'detail':('price-example','preview'),
        'detail_title':('Форма заказа на сайте Лизы','Liza’s checkout screen'),
        'detail_text':('Посмотрите, где клиент видит стоимость консультации и выбирает удобный способ связи.',
                       'See how a client checks the service and price and chooses how to be contacted.'),
        'journey':('От вопроса <em>до записи</em>', 'From a question <em>to a booking</em>'),
        'steps': [
          (('Чем отличаются форматы?', 'Which service fits?'),('На одной странице сравним, что входит, сколько времени занимает встреча и какой результат останется у клиента.',
             'Put the scope, session length and takeaways side by side. Your client can choose without waiting for a reply.')),
          (('Как забронировать время?', 'How do I book?'),('Если расписание меняется, оставим запрос на удобную дату. Если слоты известны, обсудим подключение календаря и оплату.',
             'Request a preferred date for a flexible schedule, or connect an existing calendar and checkout for fixed time slots.')),
          (('Что будет после заявки?', 'What happens next?'),('Клиент увидит, когда ждать ответа. Вам придёт выбранная услуга и контакт, чтобы сразу обсудить встречу.',
             'Clients know when to expect a reply. You receive the service they chose and a way to contact them.'))
        ],
        'guide':('Для одной услуги с готовыми материалами подойдёт START. Для записи через календарь или CRM посмотрите BUSINESS.',
                 'Start with a landing page for one service. Choose a multi-page website for a catalogue, or a bot for enquiries in Telegram.'),
        'rates_en':['landing','website','bot'],
        'rates':{
            'landing':'Для одной консультации. Соберу компактный лендинг из ваших текстов и фото, добавлю форму и адаптирую страницу под телефон.',
            'sitebiz':'Для записи на услуги. Спроектирую структуру и индивидуальный дизайн, адаптирую сайт под разные экраны. Подключу одну интеграцию и базовую аналитику.',
            'website':'Для нескольких направлений. У каждой услуги будет своя страница в каталоге. Добавлю расширенную анимацию и согласованные интеграции.',
        },
        'note':('В BUSINESS входит одна интеграция. Если нужны и календарь, и передача заявок в CRM, второе подключение оценю отдельно.',
                'A direct payment link suits a fixed fee. For custom work, collect payment after agreeing on scope. Payment integration is quoted separately.'),
        'close':('Какие услуги <em>вы предлагаете?</em>', 'What do <em>you offer?</em>'),
        'prompt':('Назовите одну услугу и самый частый вопрос клиента перед записью.',
                  'Tell me which service people book and what they ask before a session.'),
        'reply':('Предложу, как показать разницу между услугами и где лучше принимать заявки.',
                 'I’ll suggest how to explain the differences between services and where to take bookings.')
    },
    'schools': {
        'title':('Сайт и Telegram для онлайн-школы и запуска курса', 'Course websites and Telegram flows for online schools'),
        'who':('Онлайн-школам','Online schools'),
        'hero':('От оплаты <em>к уроку</em>', 'From checkout <em>to lesson one</em>'),
        'intro':('Покажу разницу между тарифами на странице курса. Проверю, как связать Telegram и вашу платформу, чтобы после оплаты ученик получил доступ к первому уроку.',
                 'Help students choose a plan, pay and find the first lesson. I’ll check how your course platform can work with your website and Telegram.'),
        'primary':'duo',
        'cta':('Обсудить запуск','Plan a launch'),
        'art':('yulia','yulia-alt'),
        'client':('Подбор программы для Юли','Yulia’s programme finder'),
        'case':'yulia',
        'link':('result-title','preview'),
        'linkText':('Смотреть работу бота','See the bot in action'),
        'proof':('В проекте тренера Юли нужно выбрать один из четырёх форматов. Я вынесла сравнение на сайт и сделала подбор в боте. Для школы так же можно разделить самостоятельный курс и обучение с куратором.',
                 'Yulia’s coaching site compares four training options. I built a three-question bot to help people decide. A school could use the same approach for self-paced and mentored courses.'),
        'detail':('selection','selection'),
        'detail_title':('Как Юля подбирает программу','How Yulia matches a programme'),
        'detail_text':('Посмотрите, какие три вопроса помогают подобрать тренировку и что тренер узнаёт из первого сообщения.',
                       'See how three questions narrow down the training options and what the coach learns from the first message.'),
        'journey':('Первый день <em>ученика</em>', 'A student’s <em>first day</em>'),
        'steps':[
          (('С куратором или без?', 'Self-paced or mentored?'),('Разложим тарифы по задачам. Покажем, что ученик делает сам, кто проверяет задания и сколько длится доступ.',
           'Show who reviews the work, how much support is included and how long lessons stay available.')),
          (('Оплачен ли курс?', 'Did payment go through?'),('Передадим выбранный тариф в заказ. Если платформа поддерживает автоматическую выдачу доступа, настрою её после подтверждения платежа. При отмене предложим повторить оплату.',
           'Carry the plan into checkout. If your platform supports it, payment confirmation triggers enrolment. Students can retry a cancelled payment.')),
          (('Где учиться?', 'Where is my first lesson?'),('В письме или боте останутся ссылка на урок, время старта и контакт для вопросов. Если ученик потерял ссылку, дадим способ получить её снова.',
           'Send the lesson link, start time and support contact by email or Telegram, with a way to recover the link later.'))
        ],
        'guide':('Для набора группы хватит страницы с заявкой. Если нужно открывать уроки после оплаты, сначала проверю возможности вашей платформы.',
                 'A landing page can collect applications. For access to lessons after payment, I’ll first check what your course platform supports.'),
        'rates':{
            'landing':'Для набора группы. Размещу готовую программу и фотографии на одной адаптивной странице с формой заявки.',
            'crm':'Для передачи заявок. Бот уточнит цель ученика и передаст ответы администратору в таблицу или CRM.',
            'business':'Для записи и оплаты в Telegram. Сделаю личный кабинет, серверную часть и подключу один платёжный сервис.',
        },
        'note':('Сайт и бот вместе оценю по задаче. Подключение учебной платформы, автоматическую выдачу уроков и лицензии посчитаю отдельно.',
                'I’ll quote for a website and bot together based on your brief. Connecting the course platform, automated enrolment and licences are separate.'),
        'close':('Когда <em>старт курса?</em>', 'When do <em>classes start?</em>'),
        'prompt':('Укажите примерную дату старта и название платформы. Если вы ещё выбираете, так и напишите.',
                  'Tell me when you hope to launch and where you’ll host the lessons. It’s fine if you’re still choosing a platform.'),
        'reply':('Предложу, как связать выбор тарифа и оплату с доступом к первому уроку.',
                 'I’ll suggest how to guide students from choosing a plan to lesson one and which services need to work together.')
    },
    'clubs': {
        'title':('Личный кабинет и подписка в Telegram для клуба','Telegram membership products for clubs and creators'),
        'who':('Клубам','Clubs'),
        'hero':('Клуб <em>по подписке</em>', 'Memberships <em>in Telegram</em>'),
        'intro':('Участник клуба откроет материалы и календарь в Telegram, увидит срок подписки и получит напоминание о продлении. Для оплаты можно подключить ваш сайт.',
                 'Give members a home for content, events and their access status. I’ll connect a Telegram Mini App with web payments and renewal reminders.'),
        'primary':'product',
        'cta':('Обсудить подписку','Plan my club'),
        'art':('a0','a1'),
        'client':('ASTRODAY','ASTRODAY'),
        'case':'astroday','link':'architecture',
        'linkText':('Как работает подписка','See how subscriptions work'),
        'proof':('В приложении Лизы читатель выбирает прогноз на день и смотрит личный календарь. Я связала оплату на сайте с профилем Telegram. После покупки подписка открывается в том же аккаунте, а бот напоминает о продлении.',
                 'Liza’s readers can choose a daily forecast and open their personal calendar. I linked website checkout with Telegram profiles. The subscription opens in the same account and the bot sends a renewal reminder.'),
        'detail':('architecture','architecture'),
        'detail_title':('ASTRODAY · Видео о подписке','ASTRODAY · Subscription video'),
        'detail_text':('На отметке 0:40 видно, когда откроется доступ, а на 0:50 — как бот напоминает о продлении.',
                       'Jump to 0:40 to see when access opens, or 0:50 for the renewal reminder in Telegram.'),
        'journey':('После первого <em>входа</em>', 'After the <em>first visit</em>'),
        'steps':[
          (('Что попробовать?', 'What can I try?'),('Определим, какую пользу человек получит при первом входе. Например, откроет ближайшую встречу или пробный урок.',
            'Choose a first useful action, like opening the next event or a sample lesson.')),
          (('Куда придёт доступ?', 'Where is my access?'),('До оплаты уточним профиль. Разберём, что показать, если участник открыл сайт из другого аккаунта или закрыл окно оплаты.',
            'Confirm the member’s identity before checkout. Plan for a wrong account or a closed payment page.')),
          (('Как продлить?', 'How do I renew?'),('Покажем срок подписки в кабинете и сделаем напоминание с прямой ссылкой на продление.',
            'Make the expiry date visible in the account and include a direct renewal link in the reminder.'))
        ],
        'guide':('Для разовой оплаты встречи подойдёт Mini App BUSINESS. Для подписки с продлением и личным календарём выбирайте PLATFORM.',
                 'For a one-off event payment, choose Mini App Business. For renewals and a personal calendar, look at the subscription product.'),
        'rates':{
            'app':'Одна функция на 1–3 экранах с входом через Telegram. Например, участник выбирает встречу и оставляет заявку.',
            'business':'Каталог или запись, личный кабинет, серверная часть и один платёжный сервис. Подойдёт для разовой оплаты встречи.',
            'product':'Для подписки, как в ASTRODAY. Настрою персонализацию, календарь и уведомления. Добавлю редактор для команды.',
        },
        'note':('Проверю, как платёжный сервис подтверждает оплату. Если нужен ещё и сайт, отдельно оценю страницы и связь с кабинетом.',
                'If you also need a website, I’ll quote for the pages and account integration separately. Hosting and external services are separate.'),
        'close':('Как работает <em>ваш клуб?</em>', 'How does <em>your club work?</em>'),
        'prompt':('Расскажите, что участник получает по подписке и как вы сейчас проверяете оплату.',
                  'Tell me what members get with a subscription and how you check payments today.'),
        'reply':('Предложу, как связать платёж с профилем в Telegram и напоминать участникам о продлении.',
                 'I’ll suggest how to match payments to Telegram accounts and remind members when it’s time to renew.')
    }
}

def build(slug, data, en):
    def tr(ru,eng):return eng if en else ru
    def phrase(key):return data[key][en]
    def price(key):return RATES[key].price(en)
    other=tr('en','ru')
    lang=tr('ru','en')
    base=tr('../','../../')
    home=base+tr('','en.html')
    slugs = {k:SITE+('en/' if k=='en' else '')+slug+'/' for k in ['ru','en']}
    url=slugs[lang]
    def to_brief(key):
        return f'{home}?goal={slug}#brief-{key}'
    title = phrase('title') + tr(' · Настасья',' · Nastasya')
    intro = phrase('intro')
    project=data['case']
    picture=SITE+'assets/og/'+slug+'-'+lang+'.jpg'
    chapter = phrase('link') if isinstance(data['link'], tuple) else data['link']
    proof_url=base+tr('cases/','en/')+project+'.html'
    primary_key=data['primary_en'] if en and 'primary_en' in data else data['primary']
    primary=to_brief(primary_key)
    preset=tr('Сайт и бот','Website and bot') if primary_key=='duo' else RATES[primary_key].title[en]
    steps='\n'.join(f'<div><dt><span>0{i}</span>{t[en]}</dt><dd>{b[en]}</dd></div>' for i,(t,b) in enumerate(data['steps'],1))
    rates=''
    keys = data['rates_en'] if en and 'rates_en' in data else data['rates']
    for id in keys:
        item=RATES[id]
        scope = item.goal[en] if en else data['rates'][id]
        rates+=f"""        <article>
          <div><h3>{item.title[en]}</h3><p>{scope}</p></div>
          <a class="nl-scope" href="{base}{service_url(id, en)}">{price(id)}<span>{tr("Что входит","Included scope")}</span></a>
          <a class="nl-brief" href="{to_brief(id)}" aria-label="{tr("Обсудить","Discuss")} · {item.title[en]}">{tr("Обсудить","Discuss")} <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M3 17 17 3M4 3h13v13"/></svg></a>
        </article>
"""
    links=''.join('<a href="../'+k+'/">'+DATA[k]['who'][en]+'</a>' for k in DATA if k!=slug)
    service={"@context":"https://schema.org","@type":"Service","name":phrase('title'),"url":url,"description":intro,
                 "image":picture,"provider":{"@type":"Person","@id":SITE+"#person","name":tr("Настасья Баклыкова","Nastasya Baklykova"),"url":SITE},
                 "audience":{"@type":"Audience","audienceType":tr({"experts":"Эксперты","schools":"Онлайн-школы","clubs":"Клубы"}[slug],phrase('who'))}}
    service['@id'] = url + '#service'
    offers = catalog(en)['itemListElement']
    service['offers'] = [row for row in offers if row['url'].split('#price-')[-1] in keys]
    terms = ''
    if not en:
        terms = ('\n          <p>До старта согласуем смету. Небольшие проекты обычно оплачивают 50/50, крупные — по этапам. '
                 'Бронь 5 000 ₽ по желанию, она входит в стоимость. Хостинг, платные сервисы и новые функции оплачиваются отдельно.</p>'
                 '\n          <a href="../terms.html#booking">Условия работы и брони</a>')
    crumbs = {"@type":"BreadcrumbList","itemListElement":[
        {"@type":"ListItem","position":1,"name":tr("Главная","Home"),"item":SITE + tr("", "en.html")},
        {"@type":"ListItem","position":2,"name":phrase('who'),"item":url}
    ]}
    graph = {"@context": service.pop("@context"), "@graph": [service, crumbs]}
    jsonld=json.dumps(graph,ensure_ascii=False,separators=(',',':'))
    package=''
    if slug=='clubs':
        package=f'<a class="nl-bundle" href="{to_brief("suite")}">{tr("Нужны сайт, бот и подписка","Combine website, bot and subscription")} <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M3 17 17 3M4 3h13v13"/></svg></a>'
    label=tr("Варианты запуска","Launch options")
    return f"""<!doctype html>
<html lang="{lang}">
<head>
  <meta charset="utf-8">
  <meta name="format-detection" content="telephone=no">
  <style>@media(prefers-reduced-motion:no-preference){{@view-transition{{navigation:auto}}}}</style>
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <title>{escape(title)}</title>
  <meta name="description" content="{escape(intro)}">
  <meta property="og:title" content="{escape(title)}">
  <meta property="og:site_name" content="stays space">
  <meta property="og:locale" content="{tr('ru_RU','en_US')}">
  <meta name="robots" content="max-image-preview:large">
  <meta property="og:type" content="website">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{picture}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="{escape(phrase('title'))}">
  <meta property="og:description" content="{escape(intro)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="{url}">
  <link rel="alternate" hreflang="ru" href="{slugs['ru']}">
  <link rel="alternate" hreflang="en" href="{slugs['en']}">
  <link rel="alternate" hreflang="x-default" href="{slugs['ru']}">
  <link rel="icon" href="{base}icon.svg?v=stays1">
  <link rel="stylesheet" href="{base}projects/fonts/onest.css">
  <link rel="stylesheet" href="{base}projects/fonts/cormorant-garamond.css">
  <link rel="stylesheet" href="{base}assets/audience.css?v=stays2">
  <script type="application/ld+json">{jsonld}</script>
  <script defer src="{base}source.js?v=requests1"></script>
</head>
<body class="nl-{slug}">
  <header>
    <a class="nl-logo" href="{home}" aria-label="{tr("stays space, на главную","stays space home")}"><img src="{base}assets/nastasya.svg?v=stays1" width="38" height="38" alt="">stays space</a>
    <nav aria-label="{tr("Меню","Menu")}">
      <a href="{home}#solutions">{tr('Решения','Solutions')}</a>
      <a href="#rates">{tr("Цены","Pricing")}</a>
      <a lang="{other}" hreflang="{other}" href="{slugs[other]}">{other.upper()}</a>
      <a class="nl-pill" href="{primary}">{tr("Обсудить проект","Get in touch")}</a>
    </nav>
  </header>
  <main>
    <section class="nl-hero">
      <div>
        <p class="nl-kicker">{phrase("who")}</p>
        <h1>{phrase("hero")}</h1>
        <p class="nl-lead">{intro}</p>
        <div class="nl-actions"><a class="nl-pill" href="{primary}">{phrase("cta")}</a><a href="#example">{tr("Смотреть пример","See an example")} <span aria-hidden="true">↓</span></a></div>
        <p class="nl-reply">{tr("Отвечу в течение рабочего дня.","I’ll reply within one working day.")} <span>{tr("Можно без созвона.","No call needed.")}</span></p>
      </div>
      <a class="nl-visual" href="{proof_url}#{chapter}" aria-label="{phrase("linkText")}">
        <svg viewBox="0 0 600 600" aria-hidden="true">{''.join(f'<ellipse cx="300" cy="300" rx="267" ry="150" transform="rotate({i*18} 300 300)"/>' for i in range(10))}</svg>
        <img src="{base}cases/phone/small/{data['art'][1]}.webp" width="480" height="1039" alt="">
        <img src="{base}cases/phone/small/{data['art'][0]}.webp" width="480" height="1039" fetchpriority="high" alt="">
      </a>
    </section>
    <section class="nl-steps">
      <h2>{phrase("journey")}</h2>
      <dl>{steps}</dl>
    </section>
    <section class="nl-example" id="example">
      <div>
        <p class="nl-kicker">{tr("Из клиентского проекта","Client project")}</p>
        <h2>{phrase("client")}</h2>
        <p>{phrase("proof")}</p>
        <div class="nl-actions">
          <a class="nl-pill" href="{proof_url}#{chapter}">{phrase("linkText")}</a>
          <a href="{proof_url}">{tr("Читать кейс","Read the case")} <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M3 17 17 3M4 3h13v13"/></svg></a>
        </div>
      </div>
      <video src="{base}projects/{project}.mp4" width="1280" height="720" muted playsinline controls preload="none" poster="{base}projects/{project}.webp" aria-label="{tr("Короткий обзор без звука","Silent preview in Russian")} · {phrase('client')}"></video>
    </section>
    <section class="nl-rates" id="rates">
      <h2>{label}</h2>
      <p>{phrase("guide")}</p>
{rates}
      <div class="nl-decision">
        <div>
          <p>{tr("Цены указаны за базовый объём.","Indicative rates in USD.")} {phrase('note')}</p>{terms}
{('          ' + package) if package else ''}
        </div>
        <div class="nl-detail">
          <a href="{proof_url}#{phrase('detail')}">{phrase('detail_title')} <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M3 17 17 3M4 3h13v13"/></svg></a>
          <p>{phrase('detail_text')}</p>
        </div>
      </div>
    </section>
    <section class="nl-final">
      <div>
        <h2>{phrase("close")}</h2>
        <p>{phrase("prompt")}</p>
      </div>
      <div>
        <p><strong>{tr("Отвечу в течение одного рабочего дня.","I’ll reply within one working day.")}</strong> {phrase("reply")}</p>
        <p class="nl-preset">{tr(f'В черновике — «{preset}». Услугу можно сменить. Отправьте текст в Telegram, WhatsApp или по почте.',f'Your draft starts with “{preset}”. You can change the service before sending via Telegram, WhatsApp or email.')}</p>
        <div class="nl-actions">
          <a href="{primary}" class="nl-pill">{tr("Открыть черновик","Open my draft")}</a>
          <a href="{to_brief('audit')}">{tr(RATES["audit"].title[0],"Start with an audit")} · {price('audit')}</a>
        </div>
      </div>
    </section>
  </main>
  <footer>
    <a href="{home}">{tr('Настасья Баклыкова','Nastasya Baklykova')}</a>
    {links}
    <a href="{base}{tr("guides/cost.html","en/cost.html")}">{tr("Калькулятор стоимости","Cost calculator")}</a>
    <a href="{base}{tr("offer.html","en/offer.html")}">{tr("Публичная оферта","Public offer")}</a>
    <a href="{home}#contact">{tr("Связаться","Contact")}</a>
  </footer>
</body>
</html>
"""

if __name__=='__main__':
    for en in (0,1):
        for slug,data in DATA.items():
            folder=ROOT/('en' if en else '')/slug
            folder.mkdir(parents=True,exist_ok=True)
            (folder/'index.html').write_text(build(slug,data,en),encoding='utf-8')
