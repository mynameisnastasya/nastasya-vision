# Настасья · Веб-дизайнер

[Открыть портфолио](https://mynameisnastasya.github.io/nastasya-vision/) · [Сразу к работам](https://mynameisnastasya.github.io/nastasya-vision/#work) · [Услуги и цены](https://mynameisnastasya.github.io/nastasya-vision/#prices)

Прокрутка приближает портрет и открывает галерею через зелёную радужку. Нажатие на глаз запускает пролёт автоматически. При системной настройке уменьшения движения сайт пропускает анимацию и оставляет запуск видео посетителю.

В галерее можно листать работы свайпом и стрелками, перейти к любому проекту через «Все кейсы» или открыть сайт прямо с обложки. Каждый кейс включает задачу, разбор решений, видео и мобильные экраны.

После галереи прокрутка отдаляет камеру от крышки ноутбука. Настасья закрывает его, и появляется кнопка [«Написать в Telegram»](https://t.me/April1Joke). [Смотреть финал](https://mynameisnastasya.github.io/nastasya-vision/#finale) · [Сразу к контактам](https://mynameisnastasya.github.io/nastasya-vision/#contact)

## Кейсы

- [Лиза, что делать?](https://mynameisnastasya.github.io/nastasya-vision/cases/liza.html) · [Сайт астролога и академии](https://liz-ty666-academy.floot.app/)
- [ASTRODAY](https://mynameisnastasya.github.io/nastasya-vision/cases/astroday.html) · [Telegram-бот и мини-приложение](https://t.me/Lizty666bot)
- [Валерия](https://mynameisnastasya.github.io/nastasya-vision/cases/valeria.html) · [Сайт карьерного коуча](https://mynameisnastasya.github.io/nastasya-vision/projects/valeria/)
- [Лепесток](https://mynameisnastasya.github.io/nastasya-vision/cases/lepestok.html) · [Подобрать букет в Telegram](https://t.me/LepestokSelectBot) · [Веб-версия](https://mynameisnastasya.github.io/nastasya-vision/projects/bots/lepestok/)
- [Кадр за кадром](https://mynameisnastasya.github.io/nastasya-vision/cases/kadr.html) · [Собрать сценарий в Telegram](https://t.me/KadrReelsBot) · [Веб-версия](https://mynameisnastasya.github.io/nastasya-vision/projects/bots/kadr/)
- [Свет и тень](https://mynameisnastasya.github.io/nastasya-vision/cases/05-photo.html) · [Портфолио фотографа](https://mynameisnastasya.github.io/nastasya-vision/projects/web/05-photo.html)
- [Форма](https://mynameisnastasya.github.io/nastasya-vision/cases/interior.html) · [Студия интерьера](https://mynameisnastasya.github.io/nastasya-vision/projects/web/interior.html)
- [Bonjour!](https://mynameisnastasya.github.io/nastasya-vision/cases/01-language.html) · [Школа французского](https://mynameisnastasya.github.io/nastasya-vision/projects/web/01-language.html)
- [Тёплая глина](https://mynameisnastasya.github.io/nastasya-vision/cases/04-ceramics.html) · [Гончарная мастерская](https://mynameisnastasya.github.io/nastasya-vision/projects/web/04-ceramics.html)
- [Спица](https://mynameisnastasya.github.io/nastasya-vision/cases/03-bicycle.html) · [Веломастерская](https://mynameisnastasya.github.io/nastasya-vision/projects/web/03-bicycle.html)
- [Лапки](https://mynameisnastasya.github.io/nastasya-vision/cases/02-grooming.html) · [Студия груминга](https://mynameisnastasya.github.io/nastasya-vision/projects/web/02-grooming.html)

## Локальный запуск

В корне проекта выполните

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Затем откройте [локальную версию](http://127.0.0.1:8000/). Внешние ссылки ведут на сайт Лизы, в Telegram и на Kwork. Скачивание кадра, расчёты и сохранение планов работают в браузере.

## Структура

- `index.html`, `style.css` и `site.js` отвечают за портфолио и галерею.
- `closing.js` управляет камерой, поворотом крышки и движением руки. В `closing.css` задаётся композиция финального кадра.
- `browse.css` отвечает за ленту обложек, список кейсов и панель для листания внутри кейсов.
- `rates.css` и `brief.css` оформляют прайс, заявку, шаги работы и вопросы. `brief.js` собирает текст заявки и открывает с ним Telegram. На сайте эти данные не сохраняются.
- `lens.js` совмещает портрет, макрокадр глаза и текстуру радужки.
- `cases/` содержит одиннадцать историй проектов и снимки интерфейсов.
  - `worlds.css` задаёт цвета и шрифты каждого проекта.
  - `stage.css` и `stage.js` отвечают за видео в форме глаза, лупу, живой сайт в рамке, палитру и переход к следующему кейсу.
- `projects/` содержит обложки, видеопревью, локальные шрифты с лицензиями и общие стили.
- `projects/small/` и `projects/medium/` содержат лёгкие копии обложек для миниатюр и телефонов.
- `assets/og/` содержит картинки 1200 × 630, которые видны при отправке ссылки.
- `404.html` открывается по несуществующим адресам, `sitemap.xml` помогает поисковикам найти кейсы.
- `projects/web/` содержит шесть интерактивных сайтов.
- `projects/valeria/` содержит сайт коуча на русском и английском.
- `projects/bots/` содержит веб-версии двух ботов и логику диалогов.

GitHub Pages публикует корень ветки `main`.
