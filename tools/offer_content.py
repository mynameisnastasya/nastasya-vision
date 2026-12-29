"""Original service copy. Each pair contains the Russian and English versions."""

STORE = {
    "keys": ("store",),
    "name": ("Разработка интернет-магазина", "Ecommerce website development"),
    "title": ("Разработка интернет-магазина с корзиной и оплатой", "Ecommerce website design and development"),
    "description": (
        "Закажите интернет-магазин с каталогом, корзиной и оплатой. Примеры подбора размера и оформления заказа, вопросы для оценки доставки и складского учёта.",
        "Plan a custom online shop with product filters, a basket and checkout. Try a size selector and see how shipping, inventory and imports affect your quote."),
    "heading": ("Интернет‑магазин <em>на заказ</em>", "An online shop <em>built to order</em>"),
    "lead": (
        "Покупатель нашёл кольцо нужного размера. Можно ли его забрать завтра? Спроектирую карточку товара и корзину так, чтобы до оплаты были понятны наличие, срок и полная стоимость заказа.",
        "A customer has found the right ring in the right size. Can they pick it up tomorrow? I design product pages and checkout around the questions shoppers ask before they pay."),
    "photo": ("cases/lyub", "lyub", ("Каталог украшений L’YUB на телефоне", "L’YUB jewellery catalogue on mobile"),
              ("L’YUB · концепт каталога с заказом в Telegram", "L’YUB · catalogue concept with Telegram ordering")),
    "cta": ("Оценить магазин", "Request a shop quote"),
    "sections": [
        ("catalogue", ("Когда хватит <em>каталога</em>", "When a <em>catalogue</em> is enough"),
         ("""<p>Если изделие делается на заказ, остаток и срок часто знает только мастер. В этом случае удобно выбрать модель и размер на сайте, а детали обсудить в чате. В <a href="../cases/lyub.html">концепте L’YUB</a> выбранные украшения собираются в одно сообщение.</p>
<p>Для продажи со склада нужен другой порядок. До оплаты магазин проверяет конкретный размер и цвет, считает доставку и показывает итог. После оплаты покупатель видит номер заказа, а продавец получает его состав.</p>""",
          """<p>For a made-to-order piece, the maker may be the only person who knows the lead time. In the <a href="../lyub.html">L’YUB catalogue concept</a>, shoppers pick pieces on the site and send their selections to the seller in one Telegram message.</p>
<p>For stocked items, I’d check availability for the exact size and colour, calculate shipping and show the total before payment. The buyer needs an order number and the seller needs the exact items to pack.</p>""")),
        ("checkout", ("Как проверить <em>корзину</em>", "Test the <em>basket</em>"),
         ("""<p>Попробуйте <a href="../lab/soku.html#demo">демо магазина кроссовок SOKU 08</a>. Подберите размер по длине стопы, добавьте пару и измените размер прямо в корзине. Это демонстрация без списаний.</p>
<p>Для своего магазина пройдите ещё три проверки.</p><ol><li>Один размер закончился. Можно ли выбрать другой, сохранив остальные товары?</li><li>Клиент сменил город. Обновились ли срок, доставка и итог?</li><li>Вкладка банка закрылась. Где покупатель увидит статус заказа, прежде чем платить повторно?</li></ol>""",
          """<p>Try the <a href="../soku.html">SOKU 08 shoe shop concept</a>. A shopper can choose a size by foot length and change it in the basket. The demo takes no real payments.</p>
<p>For your own shop I’d test three more situations.</p><ol><li>A size sells out. Can the buyer switch sizes without losing the rest of the order?</li><li>The destination changes. Do the delivery date, shipping fee and total update together?</li><li>The bank tab closes. Can the buyer check the order before attempting another payment?</li></ol>""")),
        ("estimate", ("Что влияет <em>на смету</em>", "What affects <em>the quote</em>"),
         ("""<p>Двадцать моделей в пяти цветах и четырёх размерах дают до 400 вариантов. Если у каждого свой остаток, для оценки нужен пример выгрузки со склада. Если ассортимент меняется раз в месяц, может хватить ручного обновления.</p>
<p>Отдельно оценю импорт, фильтры, скидки, интеграции с оплатой и доставкой. Если товары не нужны и клиент выбирает услугу, посмотрите <a href="website.html">многостраничный сайт с каталогом услуг</a>.</p>""",
          """<p>Twenty styles in five colours and four sizes can mean 400 variants. If stock is tracked per variant, a sample export tells me more than the size of the catalogue alone.</p>
<p>The base scope includes one payment provider. Large imports, shipping and warehouse connections, and custom discounts need separate estimates. For bookable services, see <a href="website.html">multi-page website design</a>.</p>"""))
    ],
    "ask": ("Пришлите три товара с вариантами, укажите, где храните остатки и как отправляете заказы. Обсудим, какие операции нужны уже при запуске.",
            "Send three sample products with variants, where you track stock and how you ship. I’ll separate launch essentials from features you can add later.")
}

MOBILE = {
    "keys": ("mobile","ios"),
    "name": ("Разработка мобильных приложений", "Mobile app development"),
    "title": ("Разработка приложений для iOS и Android на заказ", "Custom iOS and Android app development"),
    "description": ("Мобильное приложение с нуля или перенос готового сервиса. Как выбрать платформу, что можно использовать повторно и от чего зависит стоимость разработки.",
                    "Plan a new iOS or Android app or bring an existing service to iPhone. Compare scopes, see a mobile interaction demo and estimate design and development."),
    "heading": ("Приложение для <em>iOS или Android</em>", "An app for <em>iOS or Android</em>"),
    "lead": ("Что человек будет делать с телефона каждую неделю? С этого вопроса начнём первый выпуск. Спроектирую экраны, свяжу их с сервером и проверю сборку на согласованной платформе.",
             "What will people come back to do every week? We’ll shape the first release around that task. I’ll design the screens, connect the backend and test the build on the platform we choose."),
    "photo": ("lab/murmi", "murmi", ("Дневник MURMI с персонажами для отметок настроения", "MURMI mood journal with illustrated characters"),
              ("MURMI · интерактивный прототип в браузере", "MURMI · interactive browser prototype")),
    "cta": ("Обсудить приложение", "Plan my app"),
    "sections": [
        ("release", ("Первый <em>выпуск</em>", "The first <em>release</em>"),
         ("""<p>В <a href="../lab/murmi.html#demo">демо дневника MURMI</a> можно выбрать настроение, добавить заметку и открыть неделю. Календарь сразу показывает, зачем возвращаться завтра. Этот пример работает в браузере.</p>
<p>Для выпуска такого приложения согласуем, где хранятся записи, что происходит без сети и как восстановить историю на другом телефоне. Каждый ответ меняет объём разработки. Потом определим, какие экраны нужны для первой версии.</p>""",
          """<p>In the <a href="../murmi.html">MURMI journal prototype</a>, you can record a mood, add a note and see the week take shape. The calendar gives you a reason to open the app again tomorrow. This example runs in the browser.</p>
<p>For a production build we’d decide where entries live, how offline edits work and how someone restores their history on another phone. Those choices determine which screens and backend features belong in the first release.</p>""")),
        ("migration", ("Перенос <em>готового сервиса</em>", "Bring a service <em>to iPhone</em>"),
         ("""<p>Сначала изучу ваш сайт или Mini App и документацию API. Проверю, можно ли сохранить аккаунты, права доступа и историю заказов. Если сервер уже отдаёт нужные данные, отдельно оценю мобильный интерфейс и доработки сервера.</p>
<p>В <a href="../lab/bort.html">концепте «Борт»</a> курьер принимает заказ, а диспетчер видит, кому передана доставка. Список всех заказов нужен диспетчеру. Курьеру можно оставить только его маршрут.</p><p><a href="../#brief-ios">Оценить перенос сервиса</a></p>""",
          """<p>I’ll review your existing service and API documentation. Can we reuse sign-in, permissions and order history? With a suitable backend, I can quote the iOS interface and device testing separately from server changes.</p>
<p>In the <a href="../bort.html">Bort dispatch concept</a>, a courier needs the address and a way to update delivery status. The full list stays with the dispatcher. That distinction defines what has to move to mobile.</p><p><a href="../../en.html#brief-ios">Discuss an iOS companion app</a></p>""")),
        ("platform", ("Как выбрать <em>платформу</em>", "Choose <em>a platform</em>"),
         ("""<p>Если аудитория уже в Telegram и задача сводится к записи или просмотру личного календаря, попробуйте <a href="mini-app.html">Telegram Mini App</a>. Когда нужны работа без сети или тесная связь с функциями телефона, разберём отдельную сборку.</p>
<p>Уточним, какими устройствами пользуются клиенты. Вторую платформу, интеграции, публикацию и <a href="support.html">поддержку</a> обсудим отдельно. Решение о допуске и сроки проверки зависят от магазина приложений.</p>""",
          """<p>For bookings or a membership calendar in an existing Telegram community, consider a <a href="mini-app.html">Telegram Mini App</a>. If the core task needs offline access or deep device integration, we’ll evaluate a dedicated app.</p>
<p>We’ll use the devices your customers actually own to pick the first platform. I’ll scope a second platform, store submission, external services and <a href="support.html">maintenance</a> separately. Review timelines and approval are controlled by the stores.</p>"""))
    ],
    "ask": ("Опишите одно действие пользователя и нужную платформу. Если сервис уже работает, добавьте ссылку и укажите, есть ли документация API.",
            "Describe one recurring task and the platform you have in mind. If the service is live, include a link and tell me whether API documentation is available.")
}

AUDIT = {
    "keys": ("audit",),
    "name": ("UX-аудит сайта или Telegram-бота", "Website and Telegram bot UX audit"),
    "title": ("UX-аудит сайта и Telegram-бота с прототипом", "Website and Telegram bot UX audit"),
    "description": ("Разберу путь от первого экрана до заявки, покажу решение на прототипе и подготовлю смету по этапам. Пример разбора и бесплатный тест сайта.",
                    "Review the path from a landing page or Telegram bot to a completed enquiry. Get a customer flow map, priorities and a phased estimate before committing to a build."),
    "heading": ("UX-аудит <em>и прототип</em>", "A practical <em>UX audit</em>"),
    "lead": ("Клиент дошёл до цены, закрыл страницу и написал «А что мне выбрать?». На аудите разберём один такой момент, проверим, какой информации не хватило, и соберём новый вариант экрана.",
             "Your client reached the pricing page, closed it and sent a message asking which plan to pick. I’ll trace that decision, identify what’s missing and map out a clearer path to an enquiry."),
    "photo": ("cases/yulia", "yulia-alt", ("Сообщение с выбранным форматом тренировки в боте Юли", "Training enquiry prepared by Yulia’s Telegram bot"),
              ("Юля онлайн · клиентский проект", "Yulia Online · client project")),
    "cta": ("Обсудить аудит", "Request an audit"),
    "sections": [
        ("example", ("Что мешает <em>выбрать</em>", "The <em>decision point</em>"),
         ("""<p>Тренер предлагает три формата. Постоянному клиенту названия понятны, а новичку важнее, можно ли заниматься дома и нужна ли экипировка. Список цен не отвечает на эти вопросы.</p>
<p>В <a href="../cases/yulia.html#selection">проекте Юли</a> бот уточняет место, цель и формат занятия. В конце клиент видит рекомендацию и готовое сообщение тренеру. Откройте пример и проверьте, что будет, если изменить один ответ.</p>""",
          """<p>A trainer offers three programmes. Returning clients know the names, but a first-time visitor wants to know if they can train at home and whether they need equipment. A list of fees won’t tell them that.</p>
<p>In <a href="../yulia.html">Yulia’s project</a>, the bot asks about location, goals and training format. The visitor gets a recommendation and a message they can send to the trainer. The key decision comes before the contact form.</p>""")),
        ("result", ("Что вы <em>получите</em>", "What you <em>take away</em>"),
         ("""<ol><li><strong>Разбор одного пути.</strong> Откуда приходит человек, что видит на каждом шаге и в какой момент ему приходится писать вам за пояснением.</li><li><strong>Прототип.</strong> Покажу порядок блоков, формулировки и действие после нажатия кнопки. Можно обсудить логику до начала вёрстки.</li><li><strong>Смету.</strong> Отделю правки текста и навигации от задач, для которых нужны дизайн, разработка или подключение сервиса.</li></ol>""",
          """<ol><li><strong>A flow map.</strong> See how someone arrives, the choices they face and where they have to ask you for clarification.</li><li><strong>A short list of priorities.</strong> Separate changes to copy or navigation from steps that need new screens or an integration.</li><li><strong>A phased estimate.</strong> Use it to plan a build with me or another developer. We’ll agree on the scope of any prototype before starting.</li></ol>""")),
        ("start", ("Есть ли смысл <em>начинать сейчас</em>", "Where <em>to start</em>"),
         ("""<p>Если сайт уже открыт, начните с <a href="../check.html">семи бесплатных проверок</a>. Иногда хватает одной правки рядом с ценой. В <a href="../guides/price.html">разборе прайса консультаций</a> есть пример.</p>
<p>Если сайт пока в планах, пришлите описание услуги и пару частых вопросов без имён и контактов клиентов. По согласованию стоимость аудита можно зачесть в разработку, когда этот этап включён в смету.</p>""",
          """<p>Already have a live site? Try the <a href="../check.html">free seven-point mobile checklist</a>. If a change to the wording solves the problem, start there. For a new idea, read <a href="../site-or-bot.html">how to choose a website, bot or Mini App</a>.</p>
<p>Development is separate. We can agree to credit the audit towards a larger build. If you have no traffic data yet, I’ll distinguish what we can see on screen from assumptions to test with customers.</p>"""))
    ],
    "ask": ("Пришлите ссылку или описание идеи и назовите действие, которое хотите упростить. Для начала достаточно одного примера без персональных данных.",
            "Send a link or a short description of the idea and the action you want to make easier. An anonymised example is enough.")
}

SUPPORT = {
    "keys": ("care",),
    "name": ("Техническая поддержка сайтов и Telegram-ботов", "Website and Telegram bot maintenance"),
    "title": ("Техническая поддержка сайтов, Telegram-ботов и Mini Apps", "Website, Telegram bot and Mini App maintenance"),
    "description": ("Сопровождение сайта, бота или Mini App после запуска. Согласуем проверки заявок и доступа, резервные копии, мелкие правки и время ответа.",
                    "Set up a monthly maintenance plan for a website, Telegram bot or Mini App. Agree on booking checks, backups, minor updates and response times."),
    "heading": ("Поддержка сайта <em>и Telegram-бота</em>", "Website and bot <em>maintenance</em>"),
    "lead": ("После обновления курса важно проверить весь путь ученика. Видит ли он новый тариф? Открывается ли первый урок после оплаты? Вместе выберем, что проверять регулярно и куда сообщать о сбое.",
             "After a course update, can a student still choose the right plan and open lesson one after checkout? We’ll agree on the steps worth testing regularly and who should hear about a failure."),
    "photo": ("cases/astroday", "astroday", ("Выбор дня в календаре сервиса ASTRODAY", "Date selection in the ASTRODAY calendar"),
              ("ASTRODAY · пример сервиса с подпиской", "ASTRODAY · a client membership product")),
    "cta": ("Обсудить поддержку", "Plan maintenance"),
    "sections": [
        ("checks", ("Пример плана <em>на месяц</em>", "A sample <em>monthly plan</em>"),
         ("""<ul class="ticks"><li><strong>Сайт.</strong> Проверить форму с телефона, убедиться, что заявка пришла с выбранной услугой, обновить условия и ссылки.</li><li><strong>Бот.</strong> Пройти ветки диалога, проверить уведомления и передачу полей в CRM.</li><li><strong>Mini App.</strong> Проверить вход, оплаченный доступ и его окончание на тестовом профиле.</li><li><strong>Данные.</strong> Согласовать, что копировать, как часто и как проверить восстановление.</li></ul>
<p>Выберем пункты, от которых зависит именно ваш проект. Объём и частоту зафиксируем до начала месяца.</p>""",
          """<ul class="ticks"><li><strong>Website.</strong> Submit a test enquiry from a phone, check that it arrives with the selected service and review links after a price change.</li><li><strong>Bot.</strong> Follow each agreed conversation path and check notifications and CRM fields.</li><li><strong>Mini App.</strong> Verify sign-in, active access and expiry on a test account.</li><li><strong>Data.</strong> Agree on backup frequency and how to test restoration.</li></ul>
<p>We’ll select checks that matter for your product and set a monthly limit before work starts.</p>""")),
        ("access", ("Что проверить <em>после оплаты</em>", "After <em>checkout</em>"),
         ("""<p>Пользователь закрыл страницу банка и вернулся в бот. Узнал ли сервис его аккаунт? Сохранилась ли дата окончания подписки? При повторном входе должен отображаться тот же срок.</p>
<p>В <a href="../cases/astroday.html#demo">демо ASTRODAY</a> попробуйте сменить профиль и проверить доступ. Демо работает без реальных платежей. Для своего <a href="../clubs/">клуба</a> можно составить похожий список проверок.</p>""",
          """<p>A member closes the bank tab and returns to the bot. Does the service recognise their account? Has the expiry date been saved? Opening the app again should show the same renewal date.</p>
<p>Switch profiles and check the access status in the <a href="../astroday.html#demo">ASTRODAY demo</a>. It takes no payments. We can use a similar checklist for your <a href="../clubs/">membership product</a>.</p>""")),
        ("limits", ("Границы <em>поддержки</em>", "Agree on <em>the limits</em>"),
         ("""<p>Вместе определим часы связи, время реакции на срочные и обычные запросы, а также перечень небольших правок. Например, заменить текст тарифа и добавить новый способ оплаты — задачи разного объёма.</p>
<p>Хостинг, внешние сервисы и новые функции оплачиваются отдельно. Если нужно переделать весь путь клиента, сначала оценим его на <a href="audit.html">UX-аудите</a>.</p>""",
          """<p>We’ll set working hours, response times for urgent and routine requests, and a list of small changes. Updating a plan description and adding a payment provider require very different amounts of work.</p>
<p>Hosting, third-party fees and new features are separate. If the entire journey needs to change, start with a <a href="audit.html">product audit</a>.</p>"""))
    ],
    "ask": ("Пришлите адрес проекта, названия подключённых сервисов и две задачи, которые повторяются каждый месяц. Пароли и ключи не нужны.",
            "Send a public link, the names of connected services and two tasks that recur each month. Please leave out passwords and keys.")
}

PAGES = {"online-store": STORE, "mobile-app": MOBILE, "audit": AUDIT, "support": SUPPORT}
