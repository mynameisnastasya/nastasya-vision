"""The public rate card. One range per market, no exchange-rate conversion."""
from dataclasses import dataclass

@dataclass(frozen=True)
class Rate:
    group: str
    rub: tuple[int,int]
    usd: tuple[int,int]
    title: tuple[str,str]
    goal: tuple[str,str]
    scope: tuple[str,str]
    extra: tuple[str,str]
    more: bool = False
    monthly: bool = False

    def price(self, en=False):
        start, end = self.usd if en else self.rub
        suffix = '+' if self.more else ''
        amount = f"${start:,}–${end:,}" if en else f"{start:,}–{end:,}".replace(',', ' ')
        term = ('/mo' if en else '/мес.') if self.monthly else ''
        return amount + suffix + ('' if en else ' ₽') + term


RATES = {
    "audit": Rate("care", (5000,12000), (100,250),
        ("Карта продукта", "Product audit"),
        ("Понять, с чего начать и что отложить", "Decide what to build first"),
        ("Разберу текущий путь клиента или идею. Вы получите карту действий, список приоритетов и смету по этапам. Карту можно передать другой команде.",
         "I’ll review your customer journey or idea. You get a flow map, priorities and an estimate by phase that you can take to any developer."),
        ("Разработка оплачивается отдельно. Можем договориться о зачёте стоимости разбора в большой проект.",
         "Development is separate. We can agree to credit the audit towards a larger build.")),
    "landing": Rate("sites", (40000,75000), (400,900),
        ("Лендинг", "Landing page"),
        ("Записать на консультацию или курс", "Book a call or join a course"),
        ("Соберу одну страницу об услуге с примерами, ценой и формой. Спроектирую структуру, сделаю дизайн, адаптивную вёрстку и настрою базовые события аналитики.",
         "One page with your offer, examples, price and enquiry form. I handle the structure, design, responsive build and basic event tracking."),
        ("Текст с нуля, CRM и сложные сценарии оплаты оценю отдельно.",
         "Original copywriting, CRM setup and complex payment flows are quoted separately.")),
    "website": Rate("sites", (80000,150000), (900,1800),
        ("Сайт эксперта", "Multi-page website"),
        ("Помочь сравнить услуги и выбрать формат", "Compare services and send an enquiry"),
        ("На 5–10 страницах разделю консультации, курсы и другие предложения. Соберу каталог услуг, форму заявки или оформления заказа, мобильную версию и основу для поиска.",
         "A responsive 5–10 page site where people can compare services, courses and consultations. Includes a service catalogue, enquiry or order form and on-page SEO basics."),
        ("Редактура, юридические тексты и интеграции, в том числе оплата, в смету добавляются отдельно.",
         "Content editing, legal copy and integrations, including payments, are priced separately.")),
    "store": Rate("sites", (100000,220000), (1500,3500),
        ("Интернет-магазин", "Online shop"),
        ("Собрать корзину и оплатить заказ", "Add items to a basket and pay online"),
        ("Соберу каталог, корзину и оформление заказа. Подключу один платёжный сервис. Вместе определим, как управлять товарами и заказами.",
         "A catalogue, shopping basket and checkout with one payment provider. We’ll agree on the tools for managing inventory and orders."),
        ("Отдельно оценю наполнение большого каталога, доставку, склад, ERP и сложные правила скидок.",
         "Large imports, delivery, warehouse and ERP integrations and complex discounts cost extra."), True),
    "bot": Rate("telegram", (15000,30000), (200,700),
        ("Простой бот", "Simple Telegram bot"),
        ("Принять заявку прямо в чате", "Take enquiries in chat"),
        ("Сделаю меню и один диалог по кнопкам. Бот задаст вопросы, соберёт ответы в заявку и отправит вам уведомление.",
         "A menu and one guided conversation. The bot asks questions, collects answers in a form and notifies you when an enquiry is ready."),
        ("Нестандартная серверная логика, CRM и приём платежей оплачиваются отдельно.",
         "Custom server logic, CRM connections and payments are separate.")),
    "crm": Rate("telegram", (35000,80000), (650,1400),
        ("Бот с интеграциями", "Connected bot"),
        ("Передать ответы в таблицу или CRM", "Send responses to a spreadsheet or CRM"),
        ("Настрою от двух до четырёх сценариев, базу данных и группы клиентов. Подключу одну интеграцию, например передачу заявки менеджеру в CRM.",
         "Two to four conversation flows, a database, customer segments and one integration, such as sending a new enquiry to your sales team’s CRM."),
        ("Хостинг, платные тарифы сервисов и дополнительные интеграции в стоимость не входят.",
         "Hosting, third-party subscriptions and additional integrations are separate.")),
    "app": Rate("telegram", (50000,90000), (800,1500),
        ("Mini App Start", "Mini App Start"),
        ("Показать одну функцию в Telegram", "Launch a single feature in Telegram"),
        ("Сделаю от одного до трёх экранов, вход через Telegram, форму и базовую серверную часть для её работы.",
         "One to three screens inside Telegram with Telegram sign-in, a form and a basic backend for handling submissions."),
        ("Личный кабинет, сложная оплата, роли пользователей и подписка требуют отдельной оценки.",
         "Accounts, complex payments, role management and subscriptions require a separate estimate.")),
    "business": Rate("telegram", (100000,200000), (2000,4000),
        ("Mini App Business", "Mini App Business"),
        ("Записаться, оплатить и вернуться в кабинет", "Book, pay and revisit an account"),
        ("Соберу каталог или запись, личный кабинет и серверную часть. Подключу один способ приёма платежей и проверю путь от выбора до подтверждения.",
         "A catalogue or booking flow, customer account, backend and one payment integration. I’ll test the journey from selection to confirmation."),
        ("Сложные расчёты, редактор и несколько уровней доступа оценю отдельно.",
         "Complex calculations, a content editor and multi-level permissions are quoted separately.")),
    "product": Rate("apps", (180000,350000), (3000,7000),
        ("Продукт с подпиской", "Subscription product"),
        ("Дать каждому свой календарь и контент", "Deliver a personal calendar and content"),
        ("Как в ASTRODAY, у каждого пользователя свой календарь, данные и доступ по подписке. Сделаю редактор для команды, настрою уведомления и проверю сценарии продления.",
         "Like ASTRODAY, each member gets a calendar, personal data and subscription access. Includes a content editor for your team, notifications and testing of renewals."),
        ("Смета после технического аудита. Подготовка контента, сервер, сторонние API и обслуживание оплачиваются отдельно.",
         "A technical review comes first. Content production, hosting, third-party APIs and ongoing operations are separate."), True),
    "ios": Rate("apps", (60000,150000), (1000,3000),
        ("Версия для iOS", "iOS companion app"),
        ("Перенести действующий сервис на iPhone", "Bring an existing service to iPhone"),
        ("Если у продукта уже есть подходящий API, сделаю интерфейс и вход для iOS, соберу приложение и проверю его на устройствах.",
         "For an existing product with a reusable API, I’ll build the iOS interface, native sign-in and app build, then test it on devices."),
        ("StoreKit и перенос данных оценю после аудита. Аккаунт разработчика и прохождение проверки App Store обсуждаем отдельно.",
         "StoreKit and data migration need a review first. The developer account and App Store review are separate."), True),
    "mobile": Rate("apps", (250000,600000), (4000,12000),
        ("Приложение с нуля", "New mobile app"),
        ("Запустить новый продукт для iOS или Android", "Build a new iOS or Android product"),
        ("Спроектирую сценарии и интерфейс, разработаю приложение и серверную часть по согласованному заданию, проведу тестирование.",
         "Product flows, UI design, app development, the agreed backend and testing for the platform we choose."),
        ("Смета зависит от платформ, числа экранов, серверной логики, платежей и требований к безопасности.",
         "Platforms, screen count, backend complexity, payments and security requirements affect the quote."), True),
    "care": Rate("care", (10000,35000), (200,750),
        ("Сопровождение", "Maintenance"),
        ("Поддерживать проект после запуска", "Keep your product running"),
        ("Согласуем ежемесячный объём, время реакции и список проверок. В него можно включить обновления, мониторинг, резервные копии и небольшие правки.",
         "We’ll set a monthly limit, response times and a checklist. This can cover updates, monitoring, backups and small changes."),
        ("Крупные доработки и новые функции оценю отдельным проектом.",
         "Major changes and new features are scoped separately."), monthly=True),
}

GROUPS = {"sites": ("Сайты", "Websites"), "telegram": ("Telegram", "Telegram"),
          "apps": ("Продукты и iOS", "Products & apps"), "care": ("Разбор и поддержка", "Audit & support")}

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
    "ios": (("Проверить API","Собрать версию","Проверить на iPhone"),("Review API","Build iOS version","Test on iPhone")),
    "mobile": (("Прототип","Разработка","Тестирование"),("Prototype","Build","Test")),
    "audit": (("Разобрать задачу","Наметить шаги","Оценить бюджет"),("Review the brief","Map the flows","Set a budget")),
    "care": (("План на месяц","Проверки","Отчёт"),("Monthly plan","Checks","Report"))
}
PACKAGES = {
    "landing": (("Собрать заявки","Collect enquiries"), ("Описание услуги, примеры и форма. Подойдёт для запуска курса или записи на консультацию.",
                  "One offer, examples and a form to get your first course sign-ups or consultation requests.")),
    "business": (("Принимать оплату","Take payments"), ("Каталог или запись в Telegram. Клиент выбирает, платит и видит заказ в кабинете.",
                   "A catalogue or booking flow in Telegram. Customers choose, pay and find their orders in their account.")),
    "product": (("Продлевать подписку","Keep members engaged"), ("Личный календарь, уведомления и доступ по подписке. Как в ASTRODAY.",
                  "Personal calendars, reminders and subscription access, as in ASTRODAY."))
}

def render(en, crm):
    def tr(ru, eng):
        return eng if en else ru
    def action(key):
        return f'<a class="contact rates-ask" href="#brief-{key}" data-pick="{RATES[key].title[en]}">{tr("Обсудить задачу","Discuss this project")}</a>'

    def example(key):
        if key=="crm":
            return crm
        if key in STEPS:
            steps = ''.join(f'<li>{step}</li>' for step in STEPS[key][en])
            return f'<div class="rates-examples"><ol class="rate-steps">{steps}</ol></div>'
        slug,ru,title=SCREENS[key]
        label = tr("Фрагмент проекта", "From a client project") if slug in ('liza','astroday','yulia') else tr("Пример интерфейса","Interface concept")
        return (f'<div class="rates-examples"><a class="rates-shot" href="{tr("cases","en")}/{slug}.html">'
                f'<span class="rates-by">{label}<b>{tr(ru,title)} <i class="outbound" aria-hidden="true"></i></b></span>'
                f'<img src="cases/phone/small/{slug}.webp" alt="" loading="lazy" width="480" height="1039"></a></div>')

    def detail(key,rate):
        guide = {'landing':'landing', 'website':'website', 'app':'mini-app', 'product':'mini-app','business':'mini-app','bot':'telegram-bot','crm':'telegram-bot'}.get(key)
        href = ('en/' if en else '') + 'services/' + str(guide) + '.html' + ('#crm' if key=='crm' else '')
        more = f'<a class="text-link" href="{href}">{tr("Подробнее","Learn more")}</a>' if guide else ''
        return f"""          <details id="price-{key}" data-family="{rate.group}">
            <summary><span class="rates-name">{rate.title[en]}<small>{rate.goal[en]}</small></span><span class="rates-fee">{rate.price(en)}</span><span class="rates-toggle" aria-hidden="true"></span></summary>
            <div class="rates-scope"><div class="rates-card">
              <div class="rates-text">
                <p class="rates-price" aria-hidden="true">{rate.price(en)}</p>
                <h3>{tr("Что входит","What’s included")}</h3>
                <p class="rates-lead">{rate.scope[en]}</p>
                <h3>{tr("Что учесть","Before you start")}</h3>
                <p class="rates-more">{rate.extra[en]}</p>
                <div class="rates-go">{action(key)}<a class="text-link book" href="pay.html?service={key}">{tr("Внести предоплату 5 000 ₽","Book for RUB 5,000")}</a>{more}</div>
              </div>
              {example(key)}
            </div></div>
          </details>"""
    def pack(i,key,title,body):
        rate=RATES[key]
        arrow='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M5 5L19 19M5 19H19V5"/></svg>'
        return f"""          <a class="nv-package" href="#price-{key}">
            <span class="package-no">0{i} <i></i> {rate.title[en]}</span>
            <strong>{title[en]}</strong>
            <span>{body[en]}</span>
            <b>{rate.price(en)}{arrow}</b>
          </a>"""
    packs='\n'.join(pack(i,k,*v) for i,(k,v) in enumerate(PACKAGES.items(),1))
    # Worked example, not an extra rate or a quote for a published project.
    def amount(value):
        return f"${value:,}" if en else f"{value:,} ₽".replace(",", " ")
    site, app = ((rate.usd if en else rate.rub)[0] for rate in (RATES['website'],RATES['product']))
    budget=tr(f"Например, {amount(site)} за сайт эксперта и {amount(app)} за продукт с подпиской. По нижним границам прайса вместе получается {amount(site + app)}.",
              f"For example, {amount(site)} for a multi-page site and {amount(app)} for a subscription product. At the lower end of both ranges that adds up to {amount(site + app)}.")
    tabs='\n'.join(f'          <button type="button" data-family="{key}" aria-pressed="{str(key=="sites").lower()}">{label[en]}</button>' for key,label in GROUPS.items())
    details='\n'.join(detail(id,r) for id,r in RATES.items())
    return f"""        <div class="nv-packages">
{packs}
        </div>
        <div class="nv-combined">
          <h3>{tr("Сайт и подписка вместе","Website and membership")}</h3>
          <p>{budget} {tr("Сценарии бота и подключение оплаты оценю отдельно.","I’ll quote bot flows and checkout integration separately.")}</p>
          <a class="text-link" href="#brief-suite">{tr("Обсудить весь проект","Discuss the full project")}</a>
        </div>
        <div class="rate-top"><h3 id="rate-title">{tr("Все услуги","All services")}</h3>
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
        a,b=rate.usd if en else rate.rub
        price = {"@type":"UnitPriceSpecification", "minPrice":a, "priceCurrency":"USD" if en else "RUB"}
        if not rate.more:
            price["maxPrice"]=b
        if key=="care":
            price["unitCode"]="MON"
        return {"@type":"Offer","url":home+"#price-"+key,
                "itemOffered":{"@type":"Service","name":rate.title[en],"description":rate.scope[en]},
                "priceSpecification":price}
    return {"@type":"OfferCatalog", "name":"Services" if en else "Услуги",
            "itemListElement":[offer(k,v) for k,v in RATES.items()]}


def service_links():
    return "\n".join(
        f"- [{rate.title[0]}](https://nastasya.space/#price-{key}) — {rate.price().replace(chr(160), ' ')} / {rate.price(True)}"
        for key, rate in RATES.items()
    )


def main():
    import json, re
    from pathlib import Path
    root=Path(__file__).resolve().parents[1]
    for en,h in enumerate(("index.html","en.html")):
        file=root/h
        src=file.read_text()
        crm=next(line.strip() for line in src.splitlines() if 'class="rates-examples"' in line and 'data-example-crm' in line)
        start='        <div class="nv-packages">' if 'class="nv-packages"' in src else '        <div class="rates-list">'
        src=src[:src.index(start)]+render(en,crm)+'\n'+src[src.index('        <div class="rates-note">'):]
        raw=re.search(r'ld\+json">(.*?)</script>',src)[1]
        data=json.loads(raw)
        next(item for item in data["@graph"] if item["@type"]=="Person")["hasOfferCatalog"]=catalog(en)
        src=src.replace(raw, json.dumps(data, ensure_ascii=False, separators=(',',':')))
        file.write_text(src)
    links = root / "llms.txt"
    body = links.read_text()
    start = body.index("## Услуги") + len("## Услуги")
    end = body.index("## Работы для клиентов", start)
    links.write_text(body[:start] + "\n\n" + service_links() + "\n\n" + body[end:])

if __name__=='__main__':
    main()
