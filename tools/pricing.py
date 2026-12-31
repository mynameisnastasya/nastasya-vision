"""The public rate card. Ruble test prices and independent USD ranges."""
from dataclasses import dataclass

@dataclass(frozen=True)
class Rate:
    group: str
    rub: int | None
    usd: tuple[int,int] | None
    title: tuple[str,str]
    goal: tuple[str,str]
    scope: tuple[str,str]
    extra: tuple[str,str]
    more: bool = False
    monthly: bool = False
    fixed: bool = False

    def price(self, en=False):
        if en:
            lo, hi = self.usd
            return f"${lo:,}–${hi:,}" + ("+" if self.more else "") + ("/mo" if self.monthly else "")
        if self.rub is None:
            return "По смете"
        amount = f"{self.rub:,}".replace(",", " ") + " ₽"
        return ("" if self.fixed else "от ") + amount + ("/мес." if self.monthly else "")


RATES = {
    "landing": Rate("sites", 29000, (400, 900),
        ('Сайт START',
         'Landing page'),
        ('Собрать первые заявки',
         'Book a call or join a course'),
        ('Из ваших текстов и фотографий соберу компактный лендинг. На одной странице клиент увидит предложение и оставит заявку. Проверю форму на телефоне и компьютере.',
         'One page with your offer, examples, price and enquiry form. I handle the structure, design, responsive build and basic event tracking.'),
        ('Подойдёт, если материалы уже готовы. Для индивидуальной структуры, аналитики и связи с CRM выбирайте BUSINESS.',
         'Original copywriting, CRM setup and complex payment flows are quoted separately.')),
    "sitebiz": Rate("sites", 49000, None,
        ('Сайт BUSINESS',
         ''),
        ('Связать сайт с продажами',
         ''),
        ('Спроектирую структуру и индивидуальный дизайн, адаптирую сайт для телефона и компьютера. Подключу одну интеграцию, например передачу заявок в CRM, и базовую аналитику.',
         ''),
        ('Перед стартом зафиксируем, какой сервис подключаем и какие действия отслеживаем. Дополнительные интеграции оценю отдельно.',
         '')),
    "website": Rate("sites", 85000, (900, 1800),
        ('Сайт SIGNATURE',
         'Multi-page website'),
        ('Помочь выбрать среди нескольких услуг',
         'Compare services and send an enquiry'),
        ('Соберу многостраничный сайт с каталогом услуг. Спроектирую путь от выбора до заявки, добавлю расширенную анимацию, адаптивную вёрстку и согласованные интеграции.',
         'A responsive 5–10 page site where people can compare services, courses and consultations. Includes a service catalogue, enquiry or order form and on-page SEO basics.'),
        ('Список страниц, анимаций и подключений закрепим в смете. Если нужны склад, доставка и учёт остатков, отдельно оценю интернет-магазин.',
         'Content editing, legal copy and integrations, including payments, are priced separately.')),
    "store": Rate("sites", None, (1500, 3500),
        ('Интернет-магазин',
         'Online shop'),
        ('Собрать корзину и оформить заказ',
         'Add items to a basket and pay online'),
        ('Опишем, как покупатель выбирает товар, оплачивает заказ и получает подтверждение. В смете выделю каталог, корзину, оплату и управление заказами.',
         'A catalogue, shopping basket and checkout with one payment provider. We’ll agree on the tools for managing inventory and orders.'),
        ('Итог зависит от объёма каталога, доставки, складского учёта и обмена с другими системами.',
         'Large imports, delivery, warehouse and ERP integrations and complex discounts cost extra.'), more=True),
    "bot": Rate("telegram", 15000, (200, 700),
        ('Простой бот',
         'Simple Telegram bot'),
        ('Получить заявку в Telegram',
         'Take enquiries in chat'),
        ('Настрою один диалог. Бот задаст несколько вопросов, соберёт контакт и передаст вам заявку в Telegram.',
         'A menu and one guided conversation. The bot asks questions, collects answers in a form and notifies you when an enquiry is ready.'),
        ('Для приёма оплаты, проверки подписки или записи в CRM нужен бот с интеграциями.',
         'Custom server logic, CRM connections and payments are separate.')),
    "crm": Rate("telegram", 35000, (650, 1400),
        ('Бот с интеграциями',
         'Connected bot'),
        ('Передать данные без ручного ввода',
         'Send responses to a spreadsheet or CRM'),
        ('Свяжу сценарий бота с внешней системой. Например, после выбора услуги контакт и ответы клиента попадут в CRM. Проверю повторную отправку заявки.',
         'Two to four conversation flows, a database, customer segments and one integration, such as sending a new enquiry to your sales team’s CRM.'),
        ('Заранее согласуем сценарии и доступ к сервисам. Итог зависит от числа подключений и возможностей API.',
         'Hosting, third-party subscriptions and additional integrations are separate.')),
    "app": Rate("telegram", 49000, (800, 1500),
        ('Mini App START',
         'Mini App Start'),
        ('Решить одну задачу в Telegram',
         'Launch a single feature in Telegram'),
        ('Соберу мини-приложение на 1–3 экрана с входом через Telegram. Клиент выполнит одно действие, например выберет дату и отправит заявку.',
         'One to three screens inside Telegram with Telegram sign-in, a form and a basic backend for handling submissions.'),
        ('Если нужно сохранить историю заказов, принять оплату и показать личный кабинет, подойдёт Mini App BUSINESS.',
         'Accounts, complex payments, role management and subscriptions require a separate estimate.')),
    "business": Rate("telegram", 99000, (2000, 4000),
        ('Mini App BUSINESS',
         'Mini App Business'),
        ('Принять запись и оплату',
         'Book, pay and revisit an account'),
        ('Сделаю каталог или запись, личный кабинет и серверную часть. Подключу один платёжный сервис. Клиент увидит оплаченный заказ, даже если закрыл страницу банка.',
         'A catalogue or booking flow, customer account, backend and one payment integration. I’ll test the journey from selection to confirmation.'),
        ('Проверю успешный и отменённый платёж. Хостинг, комиссии и дополнительные подключения обсудим до запуска.',
         'Complex calculations, a content editor and multi-level permissions are quoted separately.')),
    "product": Rate("apps", 179000, (3000, 7000),
        ('PLATFORM',
         'Subscription product'),
        ('Помочь участникам продлить подписку',
         'Deliver a personal calendar and content'),
        ('Как в ASTRODAY, у каждого участника будет свой контент, календарь и срок доступа. Настрою подписку, уведомления и редактор для команды.',
         'Like ASTRODAY, each member gets a calendar, personal data and subscription access. Includes a content editor for your team, notifications and testing of renewals.'),
        ('Проверю, что после продления доступ в Telegram сохраняется. Персональные расчёты и интеграции для вашего проекта согласуем по отдельному заданию.',
         'A technical review comes first. Content production, hosting, third-party APIs and ongoing operations are separate.'), more=True),
    "mobile": Rate("apps", 250000, (4000, 12000),
        ('Приложение с нуля',
         'New mobile app'),
        ('Запустить продукт для iOS или Android',
         'Build a new iOS or Android product'),
        ('Сначала оценю архитектуру. Согласуем платформы, ключевые действия пользователей и серверную часть. Подготовлю интерфейс, разработаю приложение и протестирую сборку.',
         'Product flows, UI design, app development, the agreed backend and testing for the platform we choose.'),
        ('Точная смета зависит от архитектуры. Решение о публикации и сроки модерации определяют App Store и Google Play.',
         'Platforms, screen count, backend complexity, payments and security requirements affect the quote.'), more=True),
    "ios": Rate("apps", None, (1000, 3000),
        ('Перенос сервиса',
         'iOS companion app'),
        ('Перенести продукт на iOS или Android',
         'Bring an existing service to iPhone'),
        ('Изучу действующий сервис и API. Определю, какие части можно сохранить и что нужно адаптировать для телефона. Подготовлю отдельную смету.',
         'For an existing product with a reusable API, I’ll build the iOS interface, native sign-in and app build, then test it on devices.'),
        ('Стоимость переноса зависит от текущей архитектуры и объёма доработок. Публикация зависит от модерации магазинов.',
         'StoreKit and data migration need a review first. The developer account and App Store review are separate.'), more=True),
    "audit": Rate("care", 9000, (100, 250),
        ('Аудит + прототип',
         'Product audit'),
        ('Проверить идею до разработки',
         'Decide what to build first'),
        ('Разберу путь клиента, покажу ключевой сценарий на прототипе и подготовлю смету по этапам. Вы сможете оценить решение до начала разработки.',
         'I’ll review your customer journey or idea. You get a flow map, priorities and an estimate by phase that you can take to any developer.'),
        ('Стоимость этапа фиксированная. По согласованию зачту 9 000 ₽ в разработку, если этот этап входит в смету.',
         'Development is separate. We can agree to credit the audit towards a larger build.'), fixed=True),
    "care": Rate("care", 10000, (200, 750),
        ('Сопровождение',
         'Maintenance'),
        ('Поддерживать проект после запуска',
         'Keep your product running'),
        ('Зафиксируем ежемесячный объём и время ответа. Согласуем, что проверять, как часто делать резервные копии и какие мелкие правки входят в поддержку.',
         'We’ll set a monthly limit, response times and a checklist. This can cover updates, monitoring, backups and small changes.'),
        ('Хостинг, внешние сервисы и новые функции оплачиваются отдельно.',
         'Major changes and new features are scoped separately.'), monthly=True),
}


USD_ORDER = ('audit','landing','website','store','bot','crm','app','business','product','ios','mobile','care')
# Booking uses a separate provider contract. Neither a new price nor a new
# language entry should automatically create a working deposit link.
BOOKABLE = ('audit','landing','website','store','bot','crm','app','business','product','ios','mobile','care')


def market(en):
    # The catalogue in dollars serves a different market. Never convert a RUB test price.
    if en:
        return {k: RATES[k] for k in USD_ORDER}
    return RATES


GROUPS = {"sites": ("Сайты", "Websites"), "telegram": ("Telegram", "Telegram"),
          "apps": ("iOS / Android", "Products & apps"), "care": ("Аудит и поддержка", "Audit & support")}

SCREENS = {
    "landing": ("valeria","Валерия","Valeria"),
    "website": ("liza","Сайт Лизы","Liza’s website"),
    "store": ("lyub","Украшения LYUB","LYUB jewellery"),
    "bot": ("yulia","Юля онлайн","Yulia Online"),
    "app": ("layer","Layer","Layer"),
    "business": ("lunka","Запись в Lunka","Lunka booking"),
    "product": ("astroday","ASTRODAY","ASTRODAY")
}
STEPS = {
    "crm": (("Собрать ответы","Передать в CRM","Назначить менеджера"),("Collect answers","Sync with CRM","Assign an owner")),
    "sitebiz": (("Спроектировать сайт","Подключить сервис","Настроить аналитику"), ()),
    "ios": (("Проверить API","Выбрать платформу","Оценить перенос"),("Review API","Build iOS version","Test on iPhone")),
    "mobile": (("Прототип","Разработка","Тестирование"),("Prototype","Build","Test")),
    "audit": (("Проверить путь","Собрать прототип","Подготовить смету"),("Review the brief","Map the flows","Set a budget")),
    "care": (("План на месяц","Проверки","Отчёт"),("Monthly plan","Checks","Report"))
}
SITE_PACKAGES = {
    "landing": ("START", "Собрать заявки", "Лендинг из готовых текстов и фото, адаптивная вёрстка и форма заявки."),
    "sitebiz": ("BUSINESS", "Связать с продажами", "Индивидуальный дизайн, адаптация для телефона, базовая аналитика и одна интеграция, например передача заявок в CRM."),
    "website": ("SIGNATURE", "Показать все услуги", "Многостраничный сайт, каталог услуг, расширенная анимация и согласованные интеграции."),
}

PACKAGES = {
    "landing": (("Собрать заявки","Collect enquiries"), ("Описание услуги, примеры и форма. Подойдёт для запуска курса или записи на консультацию.",
                  "One offer, examples and a form to get your first course sign-ups or consultation requests.")),
    "business": (("Принимать оплату","Take payments"), ("Каталог или запись в Telegram. Клиент выбирает, платит и видит заказ в кабинете.",
                   "A catalogue or booking flow in Telegram. Customers choose, pay and find their orders in their account.")),
    "product": (("Продлевать подписку","Keep members engaged"), ("Личный календарь, уведомления и доступ по подписке. Как в ASTRODAY.",
                  "Personal calendars, reminders and subscription access, as in ASTRODAY."))
}

DETAILS = {
    'landing': 'landing.html', 'sitebiz': 'landing.html#sitebiz',
    'website': 'website.html', 'store': 'online-store.html',
    'bot': 'telegram-bot.html', 'crm': 'telegram-bot.html#crm',
    'app': 'mini-app.html', 'business': 'mini-app.html#business', 'product': 'mini-app.html#product',
    'mobile': 'mobile-app.html', 'ios': 'mobile-app.html#migration',
    'audit': 'audit.html', 'care': 'support.html',
}


def service_url(key, en):
    return ('en/' if en else '') + 'services/' + DETAILS[key]


def render(en):
    def tr(ru, eng):
        return eng if en else ru
    def action(key):
        return f'<a class="contact rates-ask" href="#brief-{key}" data-pick="{RATES[key].title[en]}">{tr("Обсудить задачу","Discuss scope")}</a>'

    def example(key):
        if key in STEPS:
            steps = ''.join(f'<li>{step}</li>' for step in STEPS[key][en])
            return f'<div class="rates-examples"><ol class="rate-steps">{steps}</ol></div>'
        slug,ru,title=SCREENS[key]
        label = tr("Фрагмент проекта", "From a client project") if slug in ('liza','astroday','yulia') else tr("Пример интерфейса","Interface concept")
        return (f'<div class="rates-examples"><a class="rates-shot" href="{tr("cases","en")}/{slug}.html">'
                f'<span class="rates-by">{label}<b>{tr(ru,title)} <i class="outbound" aria-hidden="true"></i></b></span>'
                f'<img src="cases/phone/small/{slug}.webp" alt="" loading="lazy" width="480" height="1039"></a></div>')

    def detail(key,rate):
        href = service_url(key, en)
        label = tr("Подробнее", "Learn more")
        more = f'<a class="text-link" href="{href}" aria-label="{label} · {rate.title[en]}">{label}</a>'
        group = 'telegram' if key=='product' and not en else rate.group
        book = f'<a class="text-link book" href="pay.html?service={key}">{tr("Внести предоплату 5 000 ₽","Book for RUB 5,000")}</a>'
        # Existing booking server accepts only the original service codes.
        if key not in BOOKABLE or (not en and key in ('ios','store','audit')):
            book = ''
        # English enquiries are quoted before choosing a payment method; Russian booking unchanged.
        if en:
            book = '<small>Quote after brief</small>'
        low, high = rate.usd if en else (rate.rub, None)
        bounds = f'data-min="{low or ""}" data-max="{high or ""}" data-plus="{int(rate.more)}"'
        return f"""          <details id="price-{key}" data-family="{group}" {bounds}>
            <summary><span class="rates-name">{rate.title[en]}<small>{rate.goal[en]}</small></span><span class="rates-fee">{rate.price(en)}</span><span class="rates-toggle" aria-hidden="true"></span></summary>
            <div class="rates-scope"><div class="rates-card">
              <div class="rates-text">
                <p class="rates-price" aria-hidden="true">{rate.price(en)}</p>
                <h3>{tr("Что входит","What’s included")}</h3>
                <p class="rates-lead">{rate.scope[en]}</p>
                <h3>{tr("Что учесть","Before you start")}</h3>
                <p class="rates-more">{rate.extra[en]}</p>
                <div class="rates-go">{action(key)}{book}{more}</div>
              </div>
              {example(key)}
            </div></div>
          </details>"""
    def pack(i,key,title,body):
        rate=RATES[key]
        arrow='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M5 5L19 19M5 19H19V5"/></svg>'
        if not en:
            name,goal,desc = SITE_PACKAGES[key]
            return f"""          <a class="nv-package" href="#price-{key}">
            <span class="package-no">0{i} <i></i> {name}</span>
            <strong>{goal}</strong>
            <span>{desc}</span>
            <b>{rate.price()}{arrow}</b>
          </a>"""
        return f"""          <a class="nv-package" href="#price-{key}">
            <span class="package-no">0{i} <i></i> {rate.title[en]}</span>
            <strong>{title[en]}</strong>
            <span>{body[en]}</span>
            <b>{rate.price(en)}{arrow}</b>
          </a>"""
    if en:
        packs='\n'.join(pack(i,k,*v) for i,(k,v) in enumerate(PACKAGES.items(),1))
        site, app = (RATES[k].usd[0] for k in ('website','product'))
        combined=f"""          <h3>Website and membership</h3>
          <p>For example, ${site:,} for a multi-page site and ${app:,} for a subscription product. At the lower end of both ranges that adds up to ${site + app:,}. I’ll quote bot flows and checkout integration separately.</p>
          <a class="text-link" href="#brief-suite">Discuss the full project</a>"""
    else:
        packs='\n'.join(pack(i,k,None,None) for i,k in enumerate(SITE_PACKAGES,1))
        fee = RATES['audit'].price()
        combined=f"""          <h3>Аудит + прототип <em>{fee}</em></h3>
          <p>Если пока неясно, какой сайт нужен, начнём с пути клиента. Вы получите прототип ключевого сценария и смету по этапам. По согласованию зачту стоимость аудита в разработку, если этот этап входит в смету.</p>
          <a class="text-link" href="#brief-audit">Обсудить аудит</a>"""
    tabs='\n'.join(f'          <button type="button" data-family="{key}" aria-pressed="{str(key=="sites").lower()}">{label[en]}</button>' for key,label in GROUPS.items())
    details='\n'.join(detail(id,r) for id,r in market(en).items())
    return f"""        <div class="nv-packages">
{packs}
        </div>
        <div class="nv-combined">
{combined}
        </div>
        <div class="rate-top"{tr(' id="all-services" tabindex="-1"', '')}><h3 id="rate-title">{tr("Все услуги","All services")}</h3>
          <button class="choose" data-guide type="button">{tr("Помочь с выбором","Help me choose")}</button>
        </div>
        <div class="price-tabs" hidden role="group" aria-label="{tr("Группа услуг","Service group")}">
{tabs}
        </div>
        <div class="rates-list">
{details}
        </div>"""

def catalog(en):
    home = "https://nastasya.space/" + ("en.html" if en else "")
    def offer(key,rate):
        row = {"@type":"Offer","url":home+"#price-"+key,
               "itemOffered":{"@type":"Service","name":rate.title[en],"description":rate.scope[en],
                              "url":"https://nastasya.space/" + service_url(key, en),
                              "provider":{"@id":"https://nastasya.space/#person"}}}
        if not en and rate.rub is None:
            return row
        price = {"@type":"UnitPriceSpecification"}
        if en:
            price.update(minPrice=rate.usd[0], priceCurrency="USD")
            if not rate.more:
                price["maxPrice"] = rate.usd[1]
        else:
            price['priceCurrency'] = 'RUB'
            price['price' if rate.fixed else 'minPrice'] = rate.rub
        if rate.monthly:
            price['unitCode'] = 'MON'
        row["priceSpecification"] = price
        return row
    return {"@type":"OfferCatalog", "name":"Services" if en else "Услуги",
            "itemListElement":[offer(k,v) for k,v in market(en).items()]}


def service_links():
    return "\n".join(
        f"- [{rate.title[0]}](https://nastasya.space/{service_url(key, False)}) — {rate.price().replace(chr(160), ' ')}"
        + (f" / {rate.price(True)}" if rate.usd else "")
        for key, rate in RATES.items()
    )


def reservations():
    # Only the existing provider identifiers. A deposit never sets the final price.
    return {key: [RATES[key].title[0], RATES[key].price()] for key in BOOKABLE}


def main():
    import json, re
    from pathlib import Path
    root=Path(__file__).resolve().parents[1]
    for en,h in enumerate(("index.html","en.html")):
        file=root/h
        src=file.read_text()
        start='        <div class="nv-packages">' if 'class="nv-packages"' in src else '        <div class="rates-list">'
        src=src[:src.index(start)]+render(en)+'\n'+src[src.index('        <div class="rates-note">'):]
        raw=re.search(r'ld\+json">(.*?)</script>',src)[1]
        data=json.loads(raw)
        next(item for item in data["@graph"] if item["@type"]=="Person")["hasOfferCatalog"]=catalog(en)
        src=src.replace(raw, json.dumps(data, ensure_ascii=False, separators=(',',':')))
        file.write_text(src)
    checkout = root / 'pay.js'
    content = checkout.read_text()
    table = 'const rates = ' + json.dumps(reservations(), ensure_ascii=False) + ';'
    checkout.write_text(re.sub(r'^const rates = .*?;$', lambda _: table, content, count=1, flags=re.M))
    links = root / "llms.txt"
    body = links.read_text()
    start = body.index("## Услуги") + len("## Услуги")
    end = body.index("## Работы для клиентов", start)
    links.write_text(body[:start] + "\n\n" + service_links() + "\n\n" + body[end:])

if __name__=='__main__':
    main()
