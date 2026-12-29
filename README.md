# Настасья · Дизайн и разработка цифровых продуктов

[Открыть портфолио](https://nastasya.space/) · [Сразу к работам](https://nastasya.space/#work) · [Услуги и цены](https://nastasya.space/#prices)

Прокрутка приближает портрет и открывает галерею через зелёную радужку. Нажатие на глаз запускает пролёт автоматически. При системной настройке уменьшения движения сайт пропускает анимацию и оставляет запуск видео посетителю.

В галерее 74 работы. Сначала показаны три клиентских проекта — ASTRODAY, сайт Лизы и сайт с ботом Юли. Ещё 71 работа доступна по кнопке «Показать концепты» и через одноимённый фильтр. В 54 концептах интерактивный пример встроен в разбор. Для поиска по теме откройте сетку работ. Восемь фильтров переключают категории. Ссылки на старые страницы «После дождя», «Дом потише» и Bonjour! сохранены.

После разделов «Обо мне», цен, заявки и ответов на вопросы прокрутка отдаляет камеру от крышки ноутбука. Настасья закрывает его, и появляется кнопка [«Написать в Telegram»](https://t.me/April1Joke). [Смотреть финал](https://nastasya.space/#finale) · [Сразу к контактам](https://nastasya.space/#contact)

## Заявки из портфолио

В [русской](https://nastasya.space/?lang=ru#clients) и [английской](https://nastasya.space/en.html#clients) версиях три клиентские работы. Остальные 71 — демонстрационные и авторские проекты. Для каждой работы есть русская страница в `cases/` или `lab/`, английская в `en/` и два черновика в `brief.js`. Интерактивные демо сохраняют исходный русский интерфейс.

## Прайс и страницы для клиентов

В `tools/pricing.py` заданы 13 рублёвых позиций и независимые 12 диапазонов в долларах. Для рублёвых предложений используйте начальную цену, фиксированную цену аудита или индивидуальную смету. Только русская версия предлагает сайт BUSINESS (`sitebiz`). Прайс в форме берётся из HTML. Первый ряд `pay.js` генерируется по перечню услуг, которые поддерживает сервер бронирования. Бронь 5 000 ₽ не меняет договорную цену.

При изменении цен выполните из корня проекта

```sh
python3 -B tools/pricing.py
python3 -B tools/card_prices.py
python3 -B tools/audiences.py
python3 -B tools/offer_pages.py
```

Первая команда обновляет обе витрины, пример расчёта и JSON-LD, вторая обновляет карточки галереи, третья собирает шесть страниц для клиентов. Четвёртая обновляет страницы магазина, мобильных приложений, аудита, сопровождения и калькулятор на двух языках. Изменения состава работ и цен в авторских разборах, на страницах услуг и в статьях вносятся в HTML. Проверьте связанные с изменением страницы, затем выполните

```sh
python3 -B tools/check_rates.py
python3 -B tools/check_portfolio.py
python3 -B tools/sitemap.py
python3 -B tools/check_seo.py
```

`check_rates.py` сверяет цены в галерее, карточках услуг и кейсах с общим справочником. `check_portfolio.py` проверяет ссылки на заявки и переключение языков. `sitemap.py` поддерживает параметр `--date YYYY-MM-DD`.

[Эксперты](https://nastasya.space/experts/) · [Онлайн-школы](https://nastasya.space/schools/) · [Клубы](https://nastasya.space/clubs/) · [Английские страницы](https://nastasya.space/en.html#solutions)

В [демо ASTRODAY](https://nastasya.space/#demo) профиль вымышленный. Даты и тексты демонстрационные. Переключение аккаунта, оплата и отмена происходят в памяти страницы, без обращения к Telegram или платёжной системе. В [кейсе](https://nastasya.space/cases/astroday.html#architecture) есть минутный ролик с навигацией по пяти главам. Русский и английский ролики запускаются вручную.

## Новые демо

- [NOCTIL — ночной музей бабочек](https://nastasya.space/lab/noctil.html#demo)
- [RYTM 08 — карманная драм-машина](https://nastasya.space/lab/rytm.html#demo)
- [PONZU — раменная в Telegram](https://nastasya.space/lab/ponzu.html#demo)
- [SIRRA — бронирование риада](https://nastasya.space/lab/sirra.html#demo)
- [FLUX — билет на фестиваль](https://nastasya.space/lab/flux.html#demo)
- [Puff — таймер концентрации](https://nastasya.space/lab/puff.html#demo)
- [KROMA — конфигуратор кресла](https://nastasya.space/lab/kroma.html#demo)
- [TYPEPLAY — редактор кинетических плакатов](https://nastasya.space/lab/typeplay.html#demo)
- [HØYDE — профиль горного маршрута](https://nastasya.space/lab/hoyde.html#demo)
- [ORFÉ — примерка гравировки](https://nastasya.space/lab/orfe.html#demo)

Эти десять концепций работают на клиенте. Оформление заказа, брони и билетов показано в демонстрационном режиме. Изображения созданы с помощью ImageGen. В TYPEPLAY используется Canvas.

## Предыдущая серия

[Подбор размера SOKU 08](https://nastasya.space/lab/soku.html#demo) · [Аудиогид PELAGO](https://nastasya.space/lab/pelago.html#demo) · [Открытка на торте Miette](https://nastasya.space/lab/miette.html#demo)

Все три проекта созданы для портфолио. Данные демонстрационных корзин остаются на странице. Аудиогид включает три короткие записи с расшифровками. Предметные изображения созданы с помощью ImageGen.

## Быстрый просмотр

Кнопка «5 работ» в разделе проектов открывает [подборку на 30 секунд](https://nastasya.space/#show). В ней по два мобильных экрана ASTRODAY, Лизы, Юли, L’YUB и «Лепестка». Показ можно остановить. При включённом уменьшении движения экраны листаются вручную. Кнопка увеличения на обложке и «Мобильная версия» в плеере открывают просмотр внутри выбранного фильтра. Свайп и стрелки переключают экраны, нажатие на телефон увеличивает изображение, Esc возвращает назад.

Ссылка [«Клиентские»](https://nastasya.space/#clients) ведёт к проектам ASTRODAY, Лизы и Юли. Из каждого проекта можно перейти к заявке. Поля заполняются из выбранного примера, а собственные правки посетителя остаются в черновике. Финальную цену согласуют до предоплаты.

## От вопроса до заявки

- [Решения](https://nastasya.space/?lang=ru#solutions) ведут на страницы с примерами и ценами. Параметр `goal` добавляет в черновик одно из четырёх описаний задачи, заранее написанных для экспертов, школ, клубов и диагностики.
- [Семь проверок](https://nastasya.space/check.html) доступны без регистрации. Есть [версия на английском](https://nastasya.space/en/check.html) и [памятка PDF](https://nastasya.space/checklist.pdf). Ответы теста остаются на странице.
- [Подбор тренировки](https://nastasya.space/guides/trainer.html), [прайс консультаций](https://nastasya.space/guides/price.html) и [передача заявки в CRM](https://nastasya.space/guides/crm.html) ведут к соответствующей услуге. Видео запускаются вручную.
- [Один диалог в Telegram](https://nastasya.space/?lang=ru#brief-bot) и [сайт с ботом по примеру Юли](https://nastasya.space/?lang=ru&from=yulia#brief-duo) открывают разный объём работ. Срок ответа на сообщения — один рабочий день.

### Метки для публикаций

Например, [тест из профиля Instagram](https://nastasya.space/check.html?utm_source=instagram) и [разбор Юли из публикации в Telegram](https://nastasya.space/guides/trainer.html?utm_source=telegram&utm_content=w02a). Для отдельного ролика можно дать [свою ссылку](https://nastasya.space/?lang=ru&from=yulia&utm_source=instagram&utm_content=r03#brief-duo). Если ссылка одна на весь профиль, оставьте только источник.

Файл `source.js` принимает `utm_source` со значениями `instagram`, `ig`, `telegram`, `tg`, `vk`, `website`, `referral`, `search`, `check`, `other`. Код `utm_content` имеет форму R03, W02 или W02A. Регистр не важен. Параметр `from` зарезервирован для проекта.

В одной вкладке сохраняются только разрешённая метка и код публикации. Новая размеченная ссылка меняет источник. В заявке можно выбрать «Не указывать» или отредактировать текст. Счётчика посещений нет. Источник виден Настасье только в полученном сообщении, если отправитель оставил эту строку. После правки черновика вручную другие ответы подставляются по кнопке «Собрать заново из ответов».

Событие `nv:journey` доступно только на странице. Оно содержит тип действия, язык и при необходимости заранее определённую метку. Черновики сообщений и ответы теста в него не попадают. `open_draft` означает переход к приложению, `sent_by_visitor` — отметку пользователя. Фактическое получение проверяют в переписке.

## Прямые ссылки для Reels

- [Сайты](https://nastasya.space/#sites) и [Telegram](https://nastasya.space/#telegram) открывают галерею с нужным фильтром и ценами.
- [Заявка](https://nastasya.space/#brief) собирается локально. Текст можно изменить, скопировать или открыть в Telegram. Отправку подтверждает сам посетитель в чате.
- Для конкретной услуги используйте `#price-bot` для цены или `#brief-bot` для заявки. Допустимые ключи — `audit`, `landing`, `sitebiz` (RU), `website`, `store`, `bot`, `crm`, `app`, `business`, `product`, `ios`, `mobile`, `care`.
- В прайсе можно выбрать услугу по задаче и пройти демо передачи заявки в CRM. Цены берутся из раздела услуг.
- В конце кейса есть ссылка на заявку с примером, например [каталог L’YUB](https://nastasya.space/?from=lyub#brief-catalog). Для особых задач доступны `#brief-catalog`, `#brief-duo`, `#brief-suite` и `#brief-dashboard`.

## Кейсы

- [L’YUB](https://nastasya.space/cases/lyub.html) · [Каталог украшений](https://mynameisnastasya.github.io/lyub-jwlr/) · [Исходники](https://github.com/mynameisnastasya/lyub-jwlr)
- [Лиза, что делать?](https://nastasya.space/cases/liza.html) · [Сайт астролога и академии](https://lizty666.site/)
- [ASTRODAY](https://nastasya.space/cases/astroday.html) · [Telegram-бот и мини-приложение](https://t.me/Lizty666bot)
- [Юля онлайн](https://nastasya.space/cases/yulia.html) · [Сайт тренера](https://mynameisnastasya.github.io/yulia-training/peach/) · [Демо доступа](https://nastasya.space/cases/yulia.html#access) · [@YuliaPeachBot](https://t.me/YuliaPeachBot?start=site) · [Попробовать в браузере](https://nastasya.space/projects/bots/yulia/) · [Код бота](https://github.com/mynameisnastasya/yulia-training/tree/main/bot)
- [Валерия](https://nastasya.space/cases/valeria.html) · [Сайт карьерного коуча](https://nastasya.space/projects/valeria/)
- [Лепесток](https://nastasya.space/cases/lepestok.html) · [Подобрать букет в Telegram](https://t.me/LepestokSelectBot) · [Веб-версия](https://nastasya.space/projects/bots/lepestok/)
- [Кадр за кадром](https://nastasya.space/cases/kadr.html) · [Собрать сценарий в Telegram](https://t.me/KadrReelsBot) · [Веб-версия](https://nastasya.space/projects/bots/kadr/)
- [Свет и тень](https://nastasya.space/cases/05-photo.html) · [Портфолио фотографа](https://nastasya.space/projects/web/05-photo.html)
- [Форма](https://nastasya.space/cases/interior.html) · [Студия интерьера](https://nastasya.space/projects/web/interior.html)
- [Bonjour!](https://nastasya.space/cases/01-language.html) · [Школа французского](https://nastasya.space/projects/web/01-language.html)
- [Тёплая глина](https://nastasya.space/cases/04-ceramics.html) · [Гончарная мастерская](https://nastasya.space/projects/web/04-ceramics.html)
- [Спица](https://nastasya.space/cases/03-bicycle.html) · [Веломастерская](https://nastasya.space/projects/web/03-bicycle.html)
- [Лапки](https://nastasya.space/cases/02-grooming.html) · [Студия груминга](https://nastasya.space/projects/web/02-grooming.html)

Десять проектов с вымышленными брендами. Часть изображений сделана в 3D, фотографии сгенерированы нейросетью. Код лежит в `projects/lab/`. Оформление длинных кейсов задаёт `cases/boards.css`.

- [Второй крек](https://nastasya.space/cases/crack.html) · [Обжарочная кофе](https://nastasya.space/projects/lab/crack.html)
- [Слой за слоем](https://nastasya.space/cases/layer.html) · [Мини-приложение кондитера](https://nastasya.space/projects/lab/layer.html)
- [После дождя](https://nastasya.space/cases/rain.html) · [Сайт ароматов](https://nastasya.space/projects/lab/rain.html)
- [128](https://nastasya.space/cases/beat.html) · [Сайт ночи электроники](https://nastasya.space/projects/lab/beat.html)
- [Лунка](https://nastasya.space/cases/lunka.html) · [Студия маникюра](https://nastasya.space/projects/lab/lunka.html)
- [Дом потише](https://nastasya.space/cases/quiet.html) · [Домики в лесу](https://nastasya.space/projects/lab/quiet.html)
- [33 оборота](https://nastasya.space/cases/vinyl.html) · [Магазин пластинок](https://nastasya.space/projects/lab/vinyl.html)
- [По уровню](https://nastasya.space/cases/level.html) · [Стеллажи на заказ](https://nastasya.space/projects/lab/level.html)
- [Стол у окна](https://nastasya.space/cases/window.html) · [Мини-приложение ресторана](https://nastasya.space/projects/lab/window.html)
- [По пунктам](https://nastasya.space/cases/points.html) · [Бот для договоров](https://nastasya.space/projects/lab/points.html)

## Локальный запуск

В корне проекта выполните

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Затем откройте [локальную версию](http://127.0.0.1:8000/). Внешние ссылки ведут на сайты L’YUB, Лизы и Юли, в Telegram и на Kwork. Скачивание кадра, расчёты и сохранение планов работают в браузере.

## Структура

- `index.html`, `style.css`, `work.css`, `vision.css` и `site.js` отвечают за портфолио и галерею.
- `focus.css` и `product.css` оформляют главный экран, галерею, прайс и форму. Интерактивный пример ASTRODAY находится в `assets/trial.js` и `assets/trial.css`.
- `show.js` и `show.css` управляют подборкой из мобильных экранов и увеличением макетов. Последовательность задаёт список `featured`, тексты — объект `stories`.
- `motion.js` и `motion.css` отвечают за движение между обложкой и финалом. Обложки раскрываются как веки, портрет наводится на резкость, вопросы печатаются, строки цен и этапов прочерчиваются. Каждая сцена проигрывается один раз. При уменьшении движения всё видно сразу. Список элементов задают вызовы `prepare` в конце `motion.js`. Прятать элемент до появления можно только через `opacity`: обрезанный до нуля элемент браузер не считает видимым.
- `closing.js` управляет камерой, поворотом крышки и движением руки. В `closing.css` задаётся композиция финального кадра.
- `browse.css` оформляет быстрый выбор кейсов и навигацию между ними.
- Прайс собран из `details` в `#prices`. На экране шире 1100 px `layoutPrices` в `site.js` ставит открытую услугу карточкой справа от списка, уже этого услуги раскрываются по одной строке. Цена, срок и предоплата указаны в карточке и повторены в полях заявки (`data-fee`, `data-duration`). Меняйте их вместе.
- `rates.css` и `brief.css` оформляют прайс, заявку, шаги работы и вопросы. `brief.js` собирает текст заявки. Его можно поправить и отправить в Telegram. На сайте эти данные не сохраняются.
- `lens.js` совмещает портрет, макрокадр глаза и текстуру радужки.
- `cases/` содержит 23 истории проектов и снимки интерфейсов.
  - В начале каждой истории есть блок `.gist` с четырьмя строками: о проекте (для клиента или для портфолио), кому подойдёт, путь клиента и что внутри.
  - `phone/small/` содержит лёгкие копии снимков телефона.
  - `worlds.css` задаёт цвета и шрифты каждого проекта.
  - `stage.css` и `stage.js` отвечают за видео в форме глаза, лупу, живой сайт в рамке, палитру и переход к следующему кейсу.
- `projects/` содержит обложки, видеопревью, локальные шрифты с лицензиями и общие стили.
- `projects/small/` и `projects/medium/` содержат лёгкие копии обложек для миниатюр и телефонов.
- `assets/og/` содержит картинки 1200 × 630, которые видны при отправке ссылки.
- `404.html` открывается по несуществующим адресам.
- `privacy.html` и `terms.html` — политика обработки данных и условия работы. Если на сайте появятся счётчик, форма с отправкой или новый способ связи, сначала обновите политику и дату в ней.
- Рядом с упоминанием Instagram ставьте `*`: пояснение о компании Meta есть в подвале и в условиях.
- `services/` содержит страницы услуг для поиска. Цены на них повторяют прайс, поэтому меняйте их вместе с `#prices`, `brief.js`, разметкой в `index.html` и `llms.txt`.
- Подписи к стоимости в карточках работ формирует `python3 -B tools/card_prices.py` из общего прайса. Запускайте после изменения цен.
- `sitemap.xml` собирает `python3 tools/sitemap.py`. Запускайте его после добавления страниц. В `robots.txt` указан адрес карты.
- `python3 tools/indexnow.py` после публикации сообщает о страницах Яндексу и Bing. Файл с длинным именем из букв и цифр в корне — открытый ключ для этой отправки, его нельзя удалять.
- `googleb951ddba909a55c9.html` подтверждает права на сайт в Google Search Console. Его тоже нельзя удалять.
- `language.js` переключает язык по явной ссылке, оставляя канонические адреса каждой версии доступными.
- `projects/web/` содержит шесть интерактивных сайтов.
- `projects/valeria/` содержит сайт коуча на русском и английском.
- `projects/bots/` содержит веб-версии трёх ботов и логику диалогов.

GitHub Pages публикует корень ветки `main`.

### Доступность из разных сетей

Основной адрес — [nastasya.space](https://nastasya.space/). Записи A и AAAA корневого домена ведут на [адреса GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Для `www` используется CNAME на `mynameisnastasya.github.io`. При смене DNS проверяйте обе версии IP, сертификат для двух имён и переход с `www` с сохранением пути.

Короткий адрес [английской версии](https://nastasya.space/en/) ведёт на `/en.html`. При включённом JavaScript сохраняются параметры ссылки и выбранный раздел. На главной стили интерактивных примеров лежат в `#preview-styles`. Пока они загружаются, из карточки можно перейти к полному примеру.

После изменений проверьте `/#work`, `/en.html#prices` и `/#brief-bot` на узком экране. При блокировке `lens.js` и `closing.js` должны работать фильтры и заявка. Если заблокирован `brief.js`, на месте анкеты должна остаться ссылка на контакты.

## Поисковые страницы

[Калькулятор в рублях](https://nastasya.space/guides/cost.html) и [калькулятор в долларах](https://nastasya.space/en/cost.html) используют независимые цены из `tools/pricing.py`. Расчёты выполняются в браузере. Для комбинаций без готового пакета в форму передаются только два кода услуг, например `?plan=website.crm#brief`. Готовый текст посетитель редактирует сам.

Для новых страниц услуг меняйте тексты в `tools/offer_content.py` и общий шаблон в `tools/offer_pages.py`. Основная информация, цены и ссылки доступны без JavaScript. Проверка `tools/check_seo.py` сверяет сгенерированные файлы, метаданные, адреса изображений, локальные ссылки и доступность страниц из карты по ссылкам с главной.

Услуги на русском языке находятся в `services/`, на английском — в `en/services/`. У каждой страницы свой основной адрес, ссылки на переводы и примеры работ. При изменении предложения нужно сверить тексты, цены, форму и структурированные данные на обоих языках.

После правок выполните `python tools/sitemap.py` и `python tools/check_seo.py`. В карте указаны основные адреса и изображения со страниц. Параметры источника перехода и выбора кейса в карту не входят. Старый адрес теста с `?lang=en` переводит на `en/check.html` с сохранением меток.
