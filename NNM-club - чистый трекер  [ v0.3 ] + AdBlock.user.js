// ==UserScript==
// @name         NNM-club - чистый трекер [v0.3] + AdBlock + Авто-тема
// @description  Более современный и лаконичный вид NNM-Club + скрытие рекламы + автоматическая тёмная/светлая тема по режиму Windows
// @version      20270102.138-dark
// @author       GoogleSBot (dark theme added)
// @license      MIT
// @match        *://nnmclub.to/*
// @match        *://*.nnmclub.to/*
// @match        *://nnm-club.me/*
// @match        *://*.nnm-club.me/*
// @match        *://nnm-club.name/*
// @match        *://*.nnm-club.name/*
// @match        *://nnm-club.tv/*
// @match        *://*.nnm-club.tv/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    function addStyle(css, id) {
        if (document.getElementById(id)) return;

        const style = document.createElement('style');
        style.id = id;
        style.textContent = css;
        const parent = document.head || document.documentElement;
        if (!parent) {
            /* Самое начало загрузки: <head> ещё нет. Применяем стиль сразу через adoptedStyleSheets
               (работает без DOM, до первой отрисовки), иначе — когда появится DOM */
            try {
                const sheet = new CSSStyleSheet();
                sheet.replaceSync(css);
                document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
                return;
            } catch (e) {
                document.addEventListener('DOMContentLoaded', function () { addStyle(css, id); }, { once: true });
                return;
            }
        }
        parent.appendChild(style);
    }

    /* Повышенная специфичность (html body ...): сайтовый CSS с тем же .header,
       подключённый позже нашего, иначе перебивает тёмную шапку в Firefox/Chromium */
    addStyle(`
@media (prefers-color-scheme: dark) {
    html body .header,
    html body table.header,
    html body table.header tbody tr td.row2,
    html body table.header td.row2 table,
    html body table.header td.row2 tr,
    html body table.header td.row2 td,
    html body .menutable,
    html body .menubot {
        background-color: #26282b !important;
        background-image: none !important;
        color: #c9ced5 !important;
    }
}
`, 'nnmclub-clean-dark-header-specificity');

    /* Полоса «Правила оформления / Поиск / Как искать…»: вся ячейка — ссылка и подсвечивается
       целиком, как плитки шапки. Текст-ссылка растягивается на ячейку через ::after */
    addStyle(`
@media (prefers-color-scheme: dark) {
    html body .menubot td {
        position: relative !important;
        transition: background-color 0.15s ease !important;
    }
    html body .menubot td:has(> a:not([href=""])):hover {
        background-color: #3a3e44 !important;
    }
    html body .menubot td > a::after {
        content: '' !important;
        position: absolute !important;
        top: 0 !important;
        right: 0 !important;
        bottom: 0 !important;
        left: 0 !important;
        z-index: 1 !important;
    }
    html body .menubot td > a:hover {
        background-color: transparent !important;
        color: #ffffff !important;
    }
}
`, 'nnmclub-clean-dark-menubot-tiles');

    /* Плитки верхней полосы (помечаются скриптом по подписям ссылок) и синие полупрозрачные спойлеры */
    addStyle(`
@media (prefers-color-scheme: dark) {
    html body td.nnm-nav-tile {
        position: relative !important;
    }
    html body td.nnm-nav-tile > a::after,
    html body td.nnm-nav-tile a::after {
        content: '' !important;
        position: absolute !important;
        top: 0 !important; right: 0 !important; bottom: 0 !important; left: 0 !important;
        z-index: 1 !important;
    }
    html body td.nnm-nav-tile:hover {
        background-color: #3a3e44 !important;
        background-image: none !important;
    }
    html body td.nnm-nav-tile:hover a {
        color: #ffffff !important;
    }
    html body .spoiler-wrap .spoiler-head,
    html body .spoiler-wrap.nnm-sp-open > .spoiler-head,
    html body .spoiler-wrap.nnm-sp-open .spoiler-head,
    html body td.nnm-cat-head,
    html body td.nnm-cat-head.nnm-cat-open {
        background-color: rgba(125, 166, 245, 0.38) !important;
        background-image: none !important;
        border: 1px solid #69c !important;
        border-radius: 3px !important;
        color: #ffffff !important;
        transition: none !important;
    }
    html body .spoiler-wrap .spoiler-head:hover,
    html body .catHead:has(img[src*="icon_sign_"]):hover,
    html body td.catHead:has(img[src*="icon_sign_"]):hover {
        background-color: rgba(125, 166, 245, 0.55) !important;
        border-color: #9cc8ff !important;
    }
    html body .spoiler-wrap .spoiler-head a,
    html body .spoiler-wrap .spoiler-head .sp-fold,
    html body td.nnm-cat-head a {
        color: #ffffff !important;
    }
}
`, 'nnmclub-clean-dark-nav-tiles-spoilers');

    addStyle(`
@media (prefers-color-scheme: dark) {
    html body tr.nnm-cat-row > td {
        background-color: rgba(125, 166, 245, 0.38) !important;
        background-image: none !important;
        border-color: #69c !important;
        color: #ffffff !important;
        transition: none !important;
    }
    html body tr.nnm-cat-row > td a {
        color: #ffffff !important;
    }
    html body tr.nnm-cat-row:hover > td {
        background-color: rgba(125, 166, 245, 0.55) !important;
    }
    html body td.catLeft,
    html body td.rowpic {
        background-color: rgba(125, 166, 245, 0.38) !important;
        background-image: none !important;
        border-color: #202123 !important;
        color: #ffffff !important;
        transition: none !important;
    }
    html body table.forumline th.thCornerL,
    html body table.forumline th.thCornerR,
    html body table.forumline th.thTop {
        background-color: rgba(125, 166, 245, 0.38) !important;
        background-image: none !important;
        border-color: #69c !important;
        color: #ffffff !important;
        transition: none !important;
    }
}
`, 'nnmclub-clean-dark-cat-rows');

    addStyle(`
@media (prefers-color-scheme: dark) {
    /* Таблица с полосами разделов: промежуток cellspacing=1 давал тонкую линию посередине полосы */
    html body table:has(> tbody > tr.nnm-cat-row),
    html body table:has(> tr.nnm-cat-row) {
        border-spacing: 0 !important;
    }
}
`, 'nnmclub-clean-dark-cat-spacing');


    /* Полоса меню (.menubot): каждый пункт — li. Вся плитка li подсвечивается и целиком кликабельна;
       ссылка занимает весь li (без ::after, чтобы не перекрывать выпадающие подменю) */
    addStyle(`
@media (prefers-color-scheme: dark) {
    html body .menubot ul.menu > li {
        position: relative !important;
        background-color: transparent !important;
    }
    html body .menubot ul.menu > li:hover {
        background-color: #3a3e44 !important;
    }
    html body .menubot td {
        vertical-align: middle !important;
    }
    html body .menubot ul.menu {
        display: flex !important;
        width: 100% !important;
        height: 100% !important;
        align-items: stretch !important;
    }
    html body .menubot ul.menu > li {
        display: flex !important;
        flex: 1 1 0 !important;
        align-items: stretch !important;
        min-width: 0 !important;
    }
    html body .menubot ul.menu > li:not(:has(> a:not([style*="display:none"]):not([style*="display: none"]))) {
        display: none !important;
    }
    html body .menubot ul.menu > li > a:not([style*="display:none"]):not([style*="display: none"]) {
        display: flex !important;
        flex: 1 1 auto !important;
        width: 100% !important;
        align-items: center !important;
        justify-content: center !important;
        box-sizing: border-box !important;
        padding: 4px 14px !important;
        text-align: center !important;
        white-space: nowrap !important;
        background: none !important;
        color: #c9ced5 !important;
        text-decoration: none !important;
        cursor: pointer !important;
    }
    html body .menubot ul.menu > li:hover > a {
        color: #ffffff !important;
    }
    html body .menubot ul.menu > li > a[style*="display:none"],
    html body .menubot ul.menu > li > a[style*="display: none"] {
        display: none !important;
    }
    html body .menubot ul.menu > li > a:hover {
        background: none !important;
    }
}
`, 'nnmclub-clean-dark-menu-li-tiles');

    addStyle(`
/* Глобальная замена синего #000080 сайта на #6b6bff */
font[color="#000080" i],
font[color="navy" i],
[style*="color:#000080" i],
[style*="color: #000080" i],
[style*="color:navy" i],
[style*="color: navy" i] {
    color: #a5a5fb !important;
}
`, 'nnmclub-color-000080');

    addStyle(`
font[color="#000000" i],
font[color="navy" i],
[style*="color:#000000" i],
[style*="color: #000000" i],
[style*="color:navy" i],
[style*="color: navy" i] {
    color: #FFFFFF !important;
}
`, 'nnmclub-color-000000');

    addStyle(`
font[color="#0040BF" i],
font[color="navy" i],
[style*="color:#0040BF" i],
[style*="color: #0040BF" i],
[style*="color:navy" i],
[style*="color: navy" i] {
    color: #95b8ff !important;
}
`, 'nnmclub-color-0040BF');

    addStyle(`
.audioplayer,
.total-users,
.skin-block,
td#adss.no-adb,
td#adss center,
.request,
div#x111,
div[id^="x"]:has(iframe),
iframe[src*="vectra-pro.net"],
iframe[src*="vectra-pro.net"] ~ *,
img[src*="/img/ads/"],
a:has(img[src*="/img/ads/"]),
center:has(img[src*="/img/ads/"]),
a[href*="amnezia"],
a[href*="storage.googleapis.com/amnezia"],
.leftnav center,
td#livi,
#brTop,
#twelveBranding,
.skin-block,
.tLogo,
table.header td.row2 table:not(.menubot),
body noindex:first-child {
    display: none !important;
}

td#adb {
    position: absolute;
    top: -5000px;
}

.wrap {
    top: 0px !important;
}

@-webkit-keyframes left {
    from {
        transform: translateY(100px);
        opacity: 0;
    }
    to {
        transform: translateY(0px);
        opacity: 100;
    }
}

@keyframes left {
    from {
        transform: translateY(100px);
        opacity: 0;
    }
    to {
        transform: translateY(0px);
        opacity: 100;
    }
}

@-webkit-keyframes right {
    from {
        transform: translateY(100px);
        opacity: 0;
    }
    to {
        transform: translateY(0px);
        opacity: 100;
    }
}

@keyframes right {
    from {
        transform: translateY(100px);
        opacity: 0;
    }
    to {
        transform: translateY(0px);
        opacity: 100;
    }
}

@-webkit-keyframes search {
    from {
        transform: translateY(-30px);
        opacity: 0;
    }
    to {
        transform: translateY(0px);
        opacity: 100;
    }
}

@keyframes search {
    from {
        transform: translateY(-30px);
        opacity: 0;
    }
    to {
        transform: translateY(0px);
        opacity: 100;
    }
}

body {
    background-color: #eeeeee !important;
    background-size: contain;
    background-image: none !important;
    background: fixed 100%;
    padding-top: 0px !important;
    color: #000;
}

.wrap {
    position: absolute;
    width: 1230px !important;
    top: 0;
    left: 50% !important;
    margin: 0 !important;
    transform: translateX(-50%);
}

a {
    text-decoration: none !important;
}

a:hover {
    color: #168AFF !important;
}

/*
a.mainmenu[href='/'] {
    position: relative;
    color: #75A8DA;
}

a.mainmenu[href='/']:hover {
    position: relative;
    color: #84B1DE !important;
    text-shadow: none !important;
}

a.mainmenu[href='/']::after {
    position:absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    content: "Главная";
    color: #FFF;
    transition: All 2s cubic-bezier(.11, 0, .02, 1);
}

a.mainmenu[href='/']:hover::after {
    position:absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    content: "Главная";
    color: #FFF;
    text-shadow: 1px 1px 0px rgba(0, 0, 6, 0.3), 0px 0px 25px rgba(255, 255, 255, 1), 0px 0px 25px rgba(255, 255, 255, 1);
    transition: All 0.2s cubic-bezier(.11, 0, .02, 1);
}

[height='75'] [href='index.php']:after {
    content: "Форум";
    color: #fff;
    position: absolute;
    top: 59px;
    left: 496px;
    transition: All 2s cubic-bezier(.11, 0, .02, 1);
}

[height='75'] [href='index.php']:hover:after {
    text-shadow: 1px 1px 0px rgba(0, 0, 6, 0.3), 0px 0px 25px rgba(255, 255, 255, 1), 0px 0px 25px rgba(255, 255, 255, 1);
    transition: All 0.2s cubic-bezier(.11, 0, .02, 1);
    color: #fff !important;
}

a[href='viewtopic.php?t=867'] {
    display:none !important;
}
*/

td[width='20%'] form[action='tracker.php'] {
    margin: 6px 0 5px 0;
}

input.mbutton {
    font-weight: normal !important;
    color: #FFF !important;
    border: solid 0px !important;
    background-color: #75a8da !important;
    border-radius: 2px !important;
    padding: 2px 15px 3px 14px !important;
    font-size: 13px !important;
    transition: all 0.2s ease;
}

input.mbutton:hover {
    border: solid 0px;
    background: #84B1DE !important;
    transition: all 0.2s ease;
}

input.hint {
    color: #bae0ec;
    background-color: #5482b1;
}

input.hint:hover {
    color: #ffffff;
}

input[value='Поиск по трекеру'] {
    width: 380px !important;
    font-size: 11px !important;
    border: 0px solid !important;
    padding: 4px 8px 4px 8px;
}

input[value='Поиск по трекеру']:hover {
    border: 0px solid !important;
}

.menu ul {
    z-index: 9999;
}

.wrap {
    border-radius: 0px;
}

.header {
    color: #FFF !important;
    font-size: 9pt;
    background-color: #69c !important;
}

.menubot {
    border: 0px;
}

a.mainmenu {
    transition: All 2s cubic-bezier(.11, 0, .02, 1);
    display: inline-block;
}

a.mainmenu:hover {
    text-decoration: none;
    text-shadow: 1px 1px 0px rgba(0, 0, 6, 0.3), 0px 0px 25px rgba(255, 255, 255, 1), 0px 0px 25px rgba(255, 255, 255, 1);
    transition: All 0.2s cubic-bezier(.11, 0, .02, 1);
    color: #fff !important;
}

input.mainoption {
    width: 145px !important;
    height: 32px !important;
    padding: 0 !important;
    margin: 5px 10px 5px 10px !important;

    background-color: #6699CC !important;
    color: #fff !important;

    border: none !important;
    border-radius: 3px !important;

    font-weight: normal !important;
    text-align: center !important;

    box-sizing: border-box !important;
    box-shadow: 0 1px 1px rgba(50, 50, 50, 0.3);
    outline: none !important;
}

input.mainoption:hover {
    background-color: #7BACDC !important;
    box-shadow: 0 2px 6px rgba(50, 50, 50, 0.4);
}

input.mainoption[name="confirm"] {
    width: 106px !important;
    height: 32px !important;
    padding: 0 !important;

    background-color: #d97b47 !important;
    color: #fff !important;

    border: none !important;
    border-radius: 3px !important;

    font-weight: normal !important;
    text-align: center !important;

    box-sizing: border-box !important;
    box-shadow: 0 1px 1px rgba(50, 50, 50, 0.3);
    outline: none !important;
}

input.mainoption[name="confirm"]:hover {
    background-color: #E48652 !important;
    box-shadow: 0 2px 6px rgba(50, 50, 50, 0.4);
}

input.mainoption[name="save"], input.liteoption[name="save"] {
    width: 180px !important;
}

input.liteoption[name="delete"] {
    background-color: #d97b47 !important;
}

input.liteoption[name="delete"]:hover {
    background-color: #E48652 !important;
    box-shadow: 0 2px 6px rgba(50, 50, 50, 0.4);
}

input.liteoption[name="deleteall"] {
    background-color: #D95F47 !important;
    color:#fff !important;
}

input.liteoption[name="deleteall"]:hover {
    background-color: #EE745C !important;
    box-shadow: 0 2px 6px rgba(50, 50, 50, 0.4);
}

input.liteoption {
    background-color: #6699CC;
    font-weight: normal;
    border-radius: 3px;
    border: 1px solid transparent !important;
    padding: 5px 10px;
    margin: 16px 2px 8px;
    box-shadow: 0 1px 1px rgba(50, 50, 50, 0.3);
    transition: background-color 0.2s ease;
    outline: none;
    color: #fff;
}

input.liteoption:hover {
    background-color: #7BACDC !important;
    box-shadow: 0 2px 6px rgba(50, 50, 50, 0.4);
}

a[href*="privmsg.php?mode=quote"] {
    display: inline-block;
    padding: 7px 18px;
    background-color: #6699CC;
    color: #fff !important;
    border-radius: 3px;
    text-decoration: none !important;
    box-shadow: 0 1px 1px rgba(50, 50, 50, 0.3);
    transition: background-color 0.2s ease;
    font-size: 13px;
    line-height: 18px;
}

a[href*="privmsg.php?mode=quote"]:hover {
    background-color: #7BACDC;
    color: #fff !important;
}

a[href*="privmsg.php?mode=quote"] img {
    display: none;
}

a[href*="privmsg.php?mode=quote"]::after {
    content: "Ответить";
}

table.menutable tbody tr td table tbody tr td form input {
    width: 500px !important;
    padding: 5px 10px;
}

table.menutable table[width="690"] {
    width: 100% !important;
    table-layout: fixed !important;
    border-collapse: collapse !important;
}

table.menutable table[width="690"] td[width="115"] {
    width: 16.666666% !important;
    height: 45px !important;
    padding: 0 !important;
    vertical-align: top !important;
}

table.menutable table[width="690"] td[width="115"] > a.mainmenu {
    display: flex !important;
    width: 100% !important;
    height: 45px !important;
    padding: 0 4px !important;
    margin: 0 !important;
    align-items: center !important;
    justify-content: center !important;
    box-sizing: border-box !important;
    text-align: center !important;
}

/* штатный <br> больше не нужен — высоту строк задаём сами */
table.menutable table[width="690"] td[width="115"] > br {
    display: none !important;
}

/* скрываем "RSS новые темы" независимо от формы href */
table.menutable table[width="690"] td[width="115"] > a.mainmenu[href$="rss-topic.xml"] {
    display: none !important;
}

form[style='position:relative;margin-bottom:0;'] {
    position: inherit !important;
}

table.menutable tbody tr td table tbody tr td {
    background: hsla(210, 54%, 63%, 1);
    border-radius: 2px;
    transition: all 0.2s ease;
}

table.menutable tbody tr td table tbody tr td:hover {
    background: #84B1DE;
    transition: all 0.2s ease;
}

a[href='tracker.php'] {
    font-size: inherit !important;
}

table.menutable tbody tr td table tbody tr td input {
    border: 1px solid transparent !important;
    background: #C9E4FF;
    transition: All 0.3s cubic-bezier(.11, 0, .02, 1);
    position: absolute;
    left: 5px;
    top: 91px;
    font-size: 11px !important;
}

table.menutable tbody tr td table tbody tr td input:focus {
    background: #FFF;
    box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.2);
    transition: All 0.3s cubic-bezier(.11, 0, .02, 1);
}

table.menutable tbody tr td table tbody tr td input:hover {
    background: #FFF;
    transition: All 0.3s cubic-bezier(.11, 0, .02, 1);
}

[cellspacing='2'] td[align='center'] {
    text-align: right;
    padding: 2px 2px 8px;
}

table[cellspacing='2'][cellpadding='0'] {
    border-collapse: collapse;
}

.menutable {
    background-image: none !important;
    width: 100% !important;
}

table.menutable tbody tr td table {
    width: 100% !important;
}

.tg {
    padding: 0px;
    background-color: inherit;
}

table.header tbody tr td.row2 a {
    color: #C0E0F3;
}

table.header tbody tr td.row2 a:hover {
    color: #FFF !important;
}

table.header tbody tr td.row2 {
    background-color: #6699CC;
    color: #A1C2E2;
    padding: 0;
}

table.header {
    border-radius: 0px 0px 3px 3px;
    box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.2);
    padding-bottom: 6px;
}

.pline {
    border: 0px;
    border-radius: 2px;
    background-color: #fff;
    box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.2);
    padding: 0 15px 7px;
}

td[width='80%'] table.pline {
    padding: 0 15px 7px;
}

td[width='80%'] {
    width: 70% !important;
}

td.pdl {
    padding: 10px 0 0 0;
}

.pcatHead {
    background-color: #FFF;
    background-image: none !important;
    border-radius: 2px;
    height: inherit;
    background-repeat: repeat-x;
    padding: 16px 0px 6px 0;
    position: relative;
}

.picon {
    background-color: #6699CC;
    padding: 8px 10px;
    position: absolute;
    top: -2px;
    right: -25px;
    border-radius: 0px 2px 0px 15px;
}

.pcatHead h2 {
    padding-left: 0 !important;
    font-size: 16px;
    line-height: 20px;
}

.pgenmed {
    font-size: 12pt;
    text-shadow: none;
    color: #000000;
}

a.pgenmed {
    color: #000000;
}

a.pgenmed:hover {
    color: #2b4157;
}

table.pline tbody tr td.row1 {
    background-color: #FFFFFF;
}

input.post,
textarea.post {
    background-color: #fff;
    border: 1px solid #ccc;
    border-radius: 2px;
    padding: 3px 5px;
    outline: none;
}

input.post:focus,
textarea.post:focus {
    border: 1px solid #B5C9DD;
    box-shadow: 0px 0px 10px 0px rgba(50, 50, 50, 0.2);
    transition: All 0.3s cubic-bezier(.11, 0, .02, 1);
}

input[type='text']:not(.hint):not(.post),
input[type='search']:not(.hint),
textarea:not(.post),
select {
    background-color: #fff;
    border: 1px solid #ccc;
    padding: 2px 5px;
    border-radius: 2px;
    outline: none;
}

input[type='text']:not(.hint):not(.post):hover,
input[type='search']:not(.hint):hover,
textarea:not(.post):hover,
select:hover {
    border: 1px solid #B5C9DD;
    transition: All 0.3s cubic-bezier(.11, 0, .02, 1);
}

form[name='search_block'] {
    margin-bottom: 10px;
}

span.gen select,
span.gen input {
    padding: 6px 5px;
    border: 0px solid #B5C9DD;
    box-shadow: 0px 1px 1px 0px rgba(50, 50, 50, 0.3);
    transition: All 0.3s cubic-bezier(.11, 0, .02, 1);
}

span.gen select:focus,
span.gen input:focus {
    padding: 6px 5px;
    border: 0px solid #B5C9DD;
    box-shadow: 0px 2px 6px 0px rgba(50, 50, 50, 0.4);
    transition: All 0.3s cubic-bezier(.11, 0, .02, 1);
}

span.gen input.liteoption {
    padding: 7px 40px 8px;
}

div#CGCandy377 {
    display: none;
}

.copyright,
.copyright a {
    color: #D0D0D0 !important;
}

.seed,
.seedmed,
.seedsmall {
    color: #81a30c;
}

.leech,
.leechmed,
.leechsmall {
    color: #c7661a;
}
.seed_bonus, .bonusmed, .bonussmall {
    color: #3c9df9;
}
.forumline {
    background-color: #EEEEEE !important;
    border-collapse: collapse;
}

hr {
    border: solid #EEEEEE;
    border-top-width: 1px;
    border-bottom-width: 0;
}

td[width='40%'][align='center']:first-of-type {
    text-align: left;
    width: 20%;
}

td[width='40%'][align='center']:nth-last-of-type(1) {
    text-align: right;
    width: 20%;
}

table.header td[width='20%'] {
    width: 60%;
}

    /* Цвет сложенного спойлера (.sp-fold) — чуть приглушённый зелёный на светлом фоне */
    .sp-fold,
    .spoiler-head .sp-fold,
    .spoiler-wrap .sp-fold,
    .spoiler-head a.sp-fold,
    .spoiler-wrap a.sp-fold {
        color: #7da829 !important;
    }

    /* Фокус полей ввода: ободок с мягким голубым свечением (по мотиву Safari for Windows) */
    input:not([type='image']):not([type='checkbox']):not([type='radio']):not([type='button']):not([type='submit']):focus,
    textarea:focus,
    select:focus,
    input.post:focus,
    textarea.post:focus,
    select.post:focus,
    span.gen input:focus,
    span.gen select:focus,
    form[action='search.php?mode=results'] > input:focus {
        border: 1px solid #6aa8e8 !important;
        outline: none !important;
        box-shadow:
            0 0 0 2px rgba(90, 160, 235, 0.32),
            0 0 8px 2px rgba(90, 160, 235, 0.22),
            inset 0 0 5px rgba(90, 160, 235, 0.12) !important;
        transition: border-color 0.18s ease, box-shadow 0.18s ease !important;
    }

/* Глобальная замена тёмно-зелёного текста (модераторы, подсказки .acr,
   font color="green", inline color:green/#006600) через одну переменную:
   в светлой теме остаётся насыщенный зелёный, в тёмной автоматически #9ecd35 */
:root {
    --nnm-darkgreen: #006600;
}

.acr,
font[color="green" i],
font[color="darkgreen" i],
font[color="#006600" i],
font[color="#008000" i],
[style*="color:green" i],
[style*="color: green" i],
[style*="color:darkgreen" i],
[style*="color: darkgreen" i],
[style*="color:#006600" i],
[style*="color: #006600" i],
[style*="color:#008000" i],
[style*="color: #008000" i] {
    color: var(--nnm-darkgreen) !important;
}
`, 'nnmclub-clean-common');

    if (
        location.pathname === '/tracker.php' ||
        location.pathname === '/forum/tracker.php'
    ) {
        addStyle(`
a.topictitle:link {
    text-decoration: none !important;
    color: #2b4157;
}

a.topictitle:visited {
    color: #9DB7D2 !important;
}

a:hover {
    text-decoration: none !important;
    color: #3D68C5 !important;
}

hr {
    height: 0;
    border: 1px dotted #D5E0EC;
    border-top-width: 1px;
    border-bottom-width: 0;
}

.prow2 {
    background-color: #FFFFFF !important;
}

.prow1 {
    background-color: #FAFDFF !important;
}

.forumline td {
    padding: 0px 5px;
}

.forumline.tablesorter tr:hover {
    background-color: #EAEFFF !important;
    color: #3D68C5 !important;
}

fieldset {
    display: block;
    -webkit-margin-start: 2px;
    -webkit-margin-end: 2px;
    -webkit-padding-before: 0.35em;
    -webkit-padding-start: 0.75em;
    -webkit-padding-end: 0.75em;
    -webkit-padding-after: 0.625em;
    border: 1px solid #EEEEEE;
    border-image-source: initial;
    border-image-slice: initial;
    border-image-width: initial;
    border-image-outset: initial;
    border-image-repeat: initial;
    min-width: -webkit-min-content;
}

legend {
    color: #7A7A94;
}

.pcatHead {
    background-color: #6699CC !important;
    background-image: none !important;
    border-radius: 2px;
    height: 36px;
    padding: 3px 0px 2px 10px;
}

form#search_form table:nth-last-child(1) {
    padding: 15px 0px;
}

.pgenmed {
    font-size: 14px;
    text-shadow: 1px 1px 0.5px rgba(0, 0, 0, 0.32);
    font-family: Arial;
    color: #FFFFFF;
}

a.pgenmed:hover {
    color: #FFFFFF !important;
    text-shadow: 0px 0px 25px rgba(255, 255, 255, 1),
                 0px 0px 25px rgba(255, 255, 255, 1),
                 1px 1px 0px rgba(0, 0, 0, 0.47) !important;
    transition: All 0.2s cubic-bezier(.11, 0, .02, 1);
    text-decoration: none;
}

a.pgenmed {
    transition: All 2s cubic-bezier(.11, 0, .02, 1);
}

td.genmed {
    max-width: 650px;
    position: relative;
}

td.genmed img {
    position: absolute;
    right: 0;
    top: 10px;
}

.genmed a b {
    padding: 10px 0;
    width: 97%;
    display: block;
    float: left;
}

.opened {
    font-size: 10px;
    margin-top: -10px;
    display: inline-block;
}

.substr {
    padding-top: 2px;
}

th,
.top {
    color: #FFF;
    font-size: 9pt;
    font-weight: bold;
    background-image: none !important;
    background-color: #69c !important;
}

div#CGCandy377 {
    display: none;
}

td.copyright br {
    display: none;
}

table.forumline td.tablesorter td.genmed {
    min-width: 520px;
}

table.forumline tbody tr td.row1 {
    background-color: #FFFFFF;
    border-radius: 3px !important;
    box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.2);
    z-index: 999;
    position: relative;
    padding-top: 10px;
}

td.cat,
td.catHead,
td.catSides,
td.catLeft,
td.catRight,
td.catBottom {
    background-color: #eeeeee;
}

td.catBottom[colspan="3"] {
    position: relative;
}

td.catBottom[colspan="3"] > a[href*="privmsg.php?mode=quote"] {
    position: absolute !important;
    left: 4px;
    top: 50%;
    transform: translateY(-50%);
    float: none !important;
    margin: 0 !important;
}

td.row1 table tbody tr td.row1 {
    border-radius: 0px !important;
    box-shadow: none;
    z-index: 999;
    position: relative;
}

table.forumline.tablesorter {
    border-radius: 3px;
    box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.2);
    margin-bottom: 10px;
    overflow: hidden;
}

table.forumline.tablesorter tfoot {
    display: none;
}

td.catHead {
    display: none;
}

.copyright table {
    display: none;
}

.nav a[HREF *="index.php"] {
    margin: 0 !important;
    padding: 0 !important;
    background-color: inherit;
}

.nav {
    font-weight: bold;
    font-size: 9pt;
    color: #fff;
    text-decoration: none;
}

.nav b {
    background-color: #6699CC;
    padding: 8px 16px;
    margin: 0px 5px;
    border-radius: 3px;
    color: #FFF;
}

span.nav > b {
    color: #fff !important;
}

span.nav:nth-last-of-type(1) b:only-of-type {
    margin-left: -12px;
    margin-right: 10px;
}

[nowrap='nowrap'] span.nav {
    color: #EEE;
}

span.nav {
    color: #BDBDBD;
}

span.nav a {
    color: #6699CC;
    padding: 8px 16px;
    background-color: #FFF;
    border-radius: 3px;
    transition: all 0.3s ease;
    text-decoration: none;
    margin-left: -12px;
    margin-right: 10px;
}

span.nav a:last-child {
    margin-right: 0px;
}

span.nav a:hover {
    color: #fff !important;
    background-color: #7BACDC;
    transition: all 0.2s ease;
}
`, 'nnmclub-clean-tracker');
    }

    if (location.pathname === '/forum/viewtopic.php') {
        addStyle(`
table[width='100%'][cellspacing='2'][cellpadding='2']:first-of-type {
    background-color: #fff;
    vertical-align: middle;
    padding: 10px 15px 14px;
    margin: 18px 0px 0px;
    border-radius: 3px 3px 0px 0px;
    box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.2);
}

table[width='100%'][cellspacing='2'][cellpadding='2']:first-of-type br {
    display: none;
}

table[width='100%'][cellspacing='2'][cellpadding='2']:nth-of-type(2) {
    background-color: #FFFFFF;
    overflow: hidden;
    padding: 0px 14px;
    box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.2);
}

table.forumline[cellpadding='6'] {
    background-color: #FFFFFF;
    border-radius: 0px 0px 3px 3px;
    overflow: hidden;
    box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.2);
    margin-bottom: 0;
}

table.forumline[cellpadding='6'] tr,
table.forumline[cellpadding='6'] td {
    background-color: #FFFFFF;
    border: 0px;
}

.row1 {
    background-color: #FFF;
}

.row2 {
    background-color: #FFF;
}

table[style='background-color:#aec9e4;'] {
    background-color: #EEEEEE !important;
    margin: 6px 0px 10px;
}

form[action='search.php?mode=results'] > input[type='text']:not(.hint),
form[action='search.php?mode=results'] textarea,
form[action='search.php?mode=results'] select {
    background-color: #fff;
    border: 0;
    border-radius: 2px;
    padding: 6px 5px;
    box-shadow: 0px 1px 1px 0px rgba(50, 50, 50, 0.3);
    transition: All 0.3s cubic-bezier(.11, 0, .02, 1);
    outline: none;
}

form[action='search.php?mode=results'] > input:focus {
    box-shadow: 0px 2px 6px 0px rgba(50, 50, 50, 0.4);
    transition: border-color 0.18s ease, box-shadow 0.18s ease;
}

/* «Поиск в теме»: тот же размер до клика и в фокусе, кнопка » не сдвигается.
   Класс hint снимается по клику, и поле иначе получает другие padding/border. */
html body form[action='search.php?mode=results'] input[name='search_keywords'],
html body form[action='search.php?mode=results'] input[name='search_keywords']:hover,
html body form[action='search.php?mode=results'] input[name='search_keywords']:focus {
    box-sizing: content-box !important;
    width: 240px !important;
    height: 18px !important;
    min-height: 18px !important;
    padding: 6px 8px !important;
    margin: 0 !important;
    border-width: 1px !important;
    border-style: solid !important;
    line-height: 18px !important;
    vertical-align: middle !important;
}
html body form[action='search.php?mode=results'] input[name='search_submit'],
html body form[action='search.php?mode=results'] input[name='search_submit']:hover {
    box-sizing: border-box !important;
    width: auto !important;
    height: 32px !important;
    min-width: 40px !important;
    margin: 0 0 0 6px !important;
    padding: 0 14px !important;
    border-width: 1px !important;
    border-style: solid !important;
    border-color: #5c636c !important;
    border-radius: 3px !important;
    background-color: #33363a !important;
    color: #e8edf2 !important;
    box-shadow: none !important;
    line-height: 30px !important;
    font-size: 16px !important;
    font-weight: 600 !important;
    text-align: center !important;
    vertical-align: middle !important;
    cursor: pointer !important;
}
html body form[action='search.php?mode=results'] input[name='search_submit']:hover {
    background-color: #3e444b !important;
    border-color: #8b939c !important;
    color: #ffffff !important;
}

input[type='submit'][name='search_submit'][value='»'] {
    font-weight: bold;
    font-size: smaller;
    color: #f4f8fb;
    background-color: #69c;
    padding: 5px 20px 7px;
}

input[type='submit'][name='search_submit'][value='»']:hover {
    background-color: #7BACDC !important;
    color: #fff;
    border: 1px solid transparent !important;
    box-shadow: 0px 2px 6px 0px rgba(50, 50, 50, 0.4);
    transition: All 0.3s cubic-bezier(.11, 0, .02, 1);
    cursor: pointer;
}

th,
.top {
    color: #FFF !important;
    font-size: 9pt;
    background-color: #69c !important;
    background-image: none;
}

td.row1 {
    background-color: #FFFFFF;
    padding: 16px;
}

td.row2 {
    background-color: #FFFFFF;
    padding: 16px;
}

td.spaceRow {
    display: none;
}

.postbody {
    font-size: 13px;
    font-family: tahoma, Arial, Helvetica, sans-serif;
    line-height: 18px;
}

tr.row1 {
    border-bottom: 1px solid #EEE;
}

tr.row2 {
    border-bottom: 1px solid #EEE;
}

b a[rel='nofollow'] {
    background-color: #9ACD32;
    color: #000;
    padding: 9px 0px;
    border-radius: 3px;
    display: block;
    width: 90%;
    text-decoration: none;
    box-shadow: 0px 1px 1px 0px rgba(50, 50, 50, 0.3);
    transition: All 0.5s cubic-bezier(.11, 0, .02, 1);
}

b a[rel='nofollow']:hover {
    color: #000 !important;
    background-color: #B5E84D;
    text-decoration: none;
    box-shadow: 0px 2px 6px 0px rgba(50, 50, 50, 0.4);
    transition: All 0.2s cubic-bezier(.11, 0, .02, 1);
}

.btTbl {
    width: 100%;
    background-color: #EEE;
    border-radius: 3px;
    overflow: hidden;
}

.row3 {
    background-color: #EEEEEE;
}

img[src='images/icon_arrow.gif'],
img[alt='Free Leech'] {
    display: none;
}

.rowgold {
    background-image: none;
    background-color: #FFFABA;
}

.forumline {
    border-radius: 3px;
    box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.2);
    margin-bottom: 10px;
    overflow: hidden;
}
`, 'nnmclub-clean-viewtopic');
    }

    /* ================================================================
       ТЁМНАЯ ТЕМА (графит/тёмно-серый + цветные акценты из светлой темы)
       Включается автоматически при prefers-color-scheme: dark в Windows.
       Светлый режим Windows оставляет оригинальную светлую тему.
       Переключение режима применяется сразу, без перезагрузки.
       ================================================================ */

    /* ---------- Общие правила для всех страниц ---------- */
    addStyle(`
@media (prefers-color-scheme: dark) {
    /* Нативные элементы Windows/Chromium (выпадающие списки, чекбоксы, скроллбары) */
    :root {
        color-scheme: dark !important;
        --nnm-darkgreen: #9ecd35 !important;
    }

    /* «Внимание! Оформление не проверено модератором!» — приятный красный вместо ярко-синего */
    font[color="#0080FF" i],
    [style*="color: #0080FF" i],
    [style*="color:#0080FF" i] {
        color: #e58c8c !important;
    }

    body {
        background-color: #151617 !important;
        background-image: none !important;
        color: #d8dce0 !important;
    }

    /* Базовый тёмный фон таблиц, строк и ячеек на любых страницах форума */
    table,
    tr,
    td,
    th {
        background-color: #202123 !important;
        background-image: none !important;
        border-color: #3a3e44 !important;
        color: #d8dce0 !important;
    }

    .thHead,
    .thTop,
    .catLeft,
    .catRight,
    .catHead,
    .catSides,
    .catBottom {
        background-color: #2b2d30 !important;
        background-image: none !important;
        color: #e6e9ed !important;
        border-color: #3f434a !important;
    }

    ::selection {
        background: #4d525a !important;
        color: #ffffff !important;
    }

    a:link,
    a:visited,
    a {
        color: #8AB4F8 !important;
        text-decoration: none !important;
    }

    a:hover {
        color: #A8C7FA !important;
    }

    /* Ссылки внутри текста: тот же цвет ободка фокуса */
    .postbody a,
    .quote a,
    .q a,
    .qt a,
    a.postLink,
    .portbody a,
    .signature a,
    a.p-link,
    td.row1 a,
    td.row2 a,
    form a,
    .copyright a {
        color: #8AB4F8 !important;
        text-decoration: none !important;
    }

    .postbody a:hover,
    .quote a:hover,
    .q a:hover,
    a.postLink:hover,
    td.row1 a:hover,
    td.row2 a:hover,
    form a:hover {
        color: #A8C7FA !important;
    }

    /* Зелёная кнопка «Скачать» остаётся с чёрным текстом без подчёркивания */
    b a[rel='nofollow'],
    b a[rel='nofollow']:hover {
        color: #000000 !important;
        text-decoration: none !important;
    }

    /* Шапка, верхнее меню и полоса «Правила оформления / Поиск» */
    .header,
    table.header tbody tr td.row2,
    .menutable,
    .menubot,
    table.header td.row2 table,
    table.header td.row2 tr,
    table.header td.row2 td {
        background-color: #26282b !important;
        background-image: none !important;
        color: #c9ced5 !important;
        border-color: #3a3e44 !important;
    }

    table.header {
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.55) !important;
    }

    table.header td.row2 td,
    .menubot td {
        border: 1px solid #454a52 !important;
    }

    table.header td.row2 a,
    table.header td.row2 a:link,
    table.header td.row2 a:visited,
    .menubot a,
    .menubot a:link,
    .menubot a:visited,
    a.mainmenu,
    a.mainmenu:link,
    a.mainmenu:visited {
        color: #c9ced5 !important;
        background-image: none !important;
        text-shadow: none !important;
        text-decoration: none !important;
    }

    table.header td.row2 a:hover,
    .menubot a:hover,
    a.mainmenu:hover {
        color: #ffffff !important;
        background-color: #3a3e44 !important;
        text-decoration: none !important;
    }

    .menubot ul.menu ul {
        background-color: #26282b !important;
        border: 1px solid #4d525a !important;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.6) !important;
    }

    .menubot ul.menu ul a {
        color: #c9ced5 !important;
        text-decoration: none !important;
    }

    .menubot ul.menu ul a:hover {
        background-color: #3a3e44 !important;
        color: #ffffff !important;
    }

    table.menutable tbody tr td table tbody tr td {
        background: #2b2d30 !important;
    }

    table.menutable tbody tr td table tbody tr td:hover {
        background: #3a3e44 !important;
    }

    table.menutable tbody tr td table tbody tr td input {
        background: #131416 !important;
        color: #e6e9ed !important;
        border: 1px solid #585e67 !important;
    }

    table.header tbody tr td.row2 a {
        color: #aeb5bf !important;
    }

    table.header tbody tr td.row2 a:hover {
        color: #ffffff !important;
        text-decoration: none !important;
    }

    /* Логотип: убираем только синий фон, оставляем рисунок */
    table.header img[src*="2018zima.png"] {
        filter: grayscale(1) brightness(0.85) contrast(1.05) !important;
    }

    /* Рамка вокруг баннера цветом основного фона контента (чистый CSS, без JS) */
    table.header > tbody > tr > td > table > tbody > tr > td:first-child > a[href="/"] {
        box-shadow: 0 0 0 4px #151617 !important;
        border-radius: 2px !important;
    }

    /* Плавный переход правого края баннера в фон шапки (правая ~1/5) */
    .nnm-banner-wrap {
        position: relative !important;
        display: inline-block !important;
        line-height: 0 !important;
        vertical-align: top !important;
        box-shadow: 0 0 0 4px #151617 !important;
        border-radius: 2px !important;
    }

    .nnm-banner-fade {
        position: absolute !important;
        top: 0 !important;
        right: 0 !important;
        bottom: 0 !important;
        width: 22% !important;
        background: linear-gradient(to left,
            #26282b 0%,
            rgba(38, 40, 43, 0.94) 22%,
            rgba(38, 40, 43, 0.5) 60%,
            rgba(38, 40, 43, 0) 100%) !important;
        pointer-events: none !important;
        z-index: 1 !important;
    }

    /* Поля ввода: заметно темнее панели + чёткая рамка */
    input:not([type='checkbox']):not([type='radio']):not([type='submit']):not([type='button']):not([type='image']),
    textarea,
    select,
    input.post,
    textarea.post {
        background-color: #131416 !important;
        color: #e6e9ed !important;
        border: 1px solid #585e67 !important;
        box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.45) !important;
    }

    input:hover,
    textarea:hover,
    select:hover,
    input:focus,
    textarea:focus,
    select:focus {
        border-color: #808792 !important;
        box-shadow: 0 0 0 2px rgba(180, 186, 194, 0.16) !important;
    }

    ::placeholder {
        color: #808792 !important;
    }

    /* Списки (в т.ч. multiple) и их пункты */
    select,
    select[multiple],
    select.post,
    select option,
    select optgroup {
        color-scheme: dark !important;
        accent-color: #4d525a !important;
        background-color: #131416 !important;
        color: #e6e9ed !important;
        border: 1px solid #585e67 !important;
    }

    select option,
    select optgroup {
        border: 0 !important;
    }

    select[multiple] {
        appearance: none !important;
        -webkit-appearance: none !important;
        padding: 4px !important;
        line-height: 1.45 !important;
        box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.5) !important;
    }

    select option:checked,
    select option:hover,
    select option:focus,
    select option[selected] {
        background-color: #3a3e44 !important;
        color: #ffffff !important;
    }

    input[type='checkbox'],
    input[type='radio'] {
        accent-color: #7d8794 !important;
        background-color: #131416 !important;
        border: 1px solid #585e67 !important;
    }

    span.gen select,
    span.gen input {
        background: #131416 !important;
        color: #e6e9ed !important;
        border: 1px solid #585e67 !important;
        box-shadow: none !important;
    }

    /* Кнопки в стиле шапки */
    input.mbutton,
    input.mainoption,
    input.liteoption,
    input.button,
    input[type='button'] {
        background-color: #33363a !important;
        color: #e6e9ed !important;
        border: 1px solid #4d525a !important;
        box-shadow: none !important;
    }

    input.mbutton:hover,
    input.mainoption:hover,
    input.liteoption:hover,
    input.button:hover,
    input[type='button']:hover {
        background-color: #42464b !important;
        border-color: #6b717b !important;
        color: #ffffff !important;
    }

    input.hint {
        background-color: #131416 !important;
        color: #9aa0a8 !important;
        border: 1px solid #585e67 !important;
    }

    input.hint:hover {
        color: #e6e9ed !important;
    }

    input.mainoption[name="confirm"],
    input.liteoption[name="delete"],
    input.liteoption[name="deleteall"] {
        background-color: #4a3535 !important;
        border-color: #6a4a4a !important;
    }

    input.mainoption[name="confirm"]:hover,
    input.liteoption[name="delete"]:hover,
    input.liteoption[name="deleteall"]:hover {
        background-color: #614545 !important;
    }

    /* Карточки и служебные панели */
    .pline,
    td[width='80%'] table.pline,
    table.pline tbody tr td.row1,
    .pcatHead,
    td.cat,
    td.catHead,
    td.catSides,
    td.catLeft,
    td.catRight,
    td.catBottom {
        background-color: #202123 !important;
        background-image: none !important;
        color: #d8dce0 !important;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.45) !important;
    }

    .picon {
        background-color: #33363a !important;
    }

    .pcatHead h2,
    .pgenmed,
    a.pgenmed {
        color: #e6e9ed !important;
        text-decoration: none !important;
    }

    .forumline {
        background-color: #151617 !important;
    }

    .forumline td,
    .forumline th {
        color: #d8dce0 !important;
    }

    hr {
        border-color: #3a3e44 !important;
    }

    .copyright,
    .copyright a {
        color: #6d737b !important;
    }

    /* Спойлеры: заметно светлее фона + граница */
    .spoiler-wrap,
    .spoiler-body,
    [class*="spoiler"],
    [id*="spoiler"] {
        background-color: #2c2e32 !important;
        background-image: none !important;
        border-color: #585e67 !important;
        color: #d8dce0 !important;
    }

    [class*="spoiler"] a,
    [id*="spoiler"] a {
        color: #c9ced5 !important;
    }

    /* Плашки «Открыть все спойлеры / О запуске …», вставляемые скриптом */
    .postbody div[style*="cursor:pointer"] {
        background-color: #2c2e32 !important;
        background-image: none !important;
        border: 1px solid #585e67 !important;
        color: #e6e9ed !important;
    }

    [bgcolor="#ffffff"], [bgcolor="#FFFFFF"],
    [bgcolor="#eeeeee"], [bgcolor="#EEEEEE"],
    [bgcolor="#e5e5e5"], [bgcolor="#E5E5E5"],
    [bgcolor="#d5dde5"], [bgcolor="#D5DDE5"],
    [bgcolor="#aec9e4"], [bgcolor="#D0DFEF"], [bgcolor="#F4F8FB"] {
        background-color: #2c2e32 !important;
        color: #d8dce0 !important;
    }

    /* Служебный текст форума: читаемый светло-серый вместо тёмно-синего */
    .gen,
    .genmed,
    .genmedsmall,
    .gensmall,
    .small,
    .tiny,
    .postdetails,
    legend,
    fieldset {
        color: #b9c0c9 !important;
    }

    fieldset {
        border-color: #3f434a !important;
        background-color: #202123 !important;
    }

    legend {
        color: #c9ced5 !important;
    }

    /* Бейджи лайков и графические кнопки-картинки */
    input[type='image'],
    .lb-like-icon,
    .lb-count {
        background-color: #2b2d30 !important;
        background-image: none !important;
        border: 1px solid #4d525a !important;
        border-radius: 3px !important;
        box-shadow: none !important;
        color: #d8dce0 !important;
        padding: 2px 5px !important;
        vertical-align: middle;
    }

    .lb-like-icon:hover {
        background-color: #3a3e44 !important;
        border-color: #6b717b !important;
    }

    /* Плашка «Загрузить изображения», вставляемая сторонним скриптом */
    .nnm-upload-btn {
        display: inline-flex !important;
        align-items: center !important;
        gap: 5px !important;
        box-sizing: border-box !important;
        height: 20px !important;
        line-height: 18px !important;
        margin: 5px 0 2px !important;
        padding: 0 7px !important;
        font: 11px/18px Verdana, Tahoma, Arial, sans-serif !important;
        background-color: #2b2d30 !important;
        background-image: none !important;
        color: #d8dce0 !important;
        border: 1px solid #4d525a !important;
        border-radius: 3px !important;
        box-shadow: none !important;
        vertical-align: middle !important;
        cursor: pointer !important;
    }

    .nnm-upload-btn * {
        background-color: transparent !important;
        color: #d8dce0 !important;
        border: 0 !important;
        box-shadow: none !important;
        vertical-align: middle !important;
    }

    .nnm-upload-btn svg,
    .nnm-upload-btn [class$="-icon"] {
        display: inline-block !important;
        width: 12px !important;
        height: 12px !important;
        flex: none !important;
    }

    .nnm-upload-btn:hover {
        background-color: #3a3e44 !important;
        border-color: #6b717b !important;
        color: #ffffff !important;
    }

    /* Цветные акценты из светлой темы: сиды / пиры / бонус */
    .seed,
    .seedmed,
    .seedsmall {
        color: #9ecd35 !important;
    }

    .leech,
    .leechmed,
    .leechsmall {
        color: #e0833c !important;
    }

    .seed_bonus,
    .bonusmed,
    .bonussmall {
        color: #5ab0ff !important;
    }

    /* Цитаты и код */
    blockquote,
    .quote,
    .q,
    code,
    pre,
    table.qt,
    table.qt td {
        background-color: #1b1d1f !important;
        color: #d8dce0 !important;
        border-color: #3a3e44 !important;
    }

    .quotetitle,
    .codetitle {
        color: #989ea6 !important;
    }

    /* Приглушаем только синие служебные иконки; флаги, магнит, смайлы и рейтинг оставляем цветными */
    img[src*="icon_profile.gif"],
    img[src*="icon_pm.gif"],
    img[src*="icon_rel.png"],
    img[src*="icon_www.gif"],
    img[src*="4star.gif"] {
        filter: grayscale(1) brightness(0.75) contrast(1.1) !important;
    }

    /* Статус Online / Offline: аккуратная тёмная плашка с точкой */
    span.nnm-status-badge,
    a.nnm-status-badge,
    a.nnm-status-badge:hover {
        display: inline-flex !important;
        align-items: center !important;
        gap: 6px !important;
        box-sizing: border-box !important;
        height: 21px !important;
        padding: 0 9px !important;
        border-radius: 3px !important;
        margin: 4px 0 !important;
        font: 600 11px/19px Verdana, Tahoma, Arial, sans-serif !important;
        letter-spacing: 0.2px !important;
        text-decoration: none !important;
        white-space: nowrap !important;
        vertical-align: middle !important;
        box-shadow: none !important;
    }

    span.nnm-status-badge::before,
    a.nnm-status-badge::before {
        content: "" !important;
        display: inline-block !important;
        width: 6px !important;
        height: 6px !important;
        flex: none !important;
        border-radius: 50% !important;
        background: currentColor !important;
        box-shadow: 0 0 6px currentColor !important;
    }

    .nnm-status-online,
    a.nnm-status-online,
    a.nnm-status-online:hover {
        background-color: #263529 !important;
        border: 1px solid #3f6b45 !important;
        color: #9ecd35 !important;
    }

    .nnm-status-offline,
    a.nnm-status-offline,
    a.nnm-status-offline:hover {
        background-color: #2b2d30 !important;
        border: 1px solid #4d525a !important;
        color: #a0a7b1 !important;
    }

    .nnm-status-offline::before {
        box-shadow: none !important;
    }

    /* GIF-кнопки «Новая тема / Ответить / профиль / ЛС / релизы»
       заменяем на такие же тёмно-серые кнопки с рамкой, как в шапке */
    a[href*="posting.php?mode=newtopic"] img,
    a[href*="posting.php?mode=reply"] img,
    a:has(img[src$="reply.gif"]:not([src$="icon_latest_reply.gif"])) > img,
    a:has(img[src*="newtopic.gif"]) > img {
        display: none !important;
    }

    a[href*="posting.php?mode=newtopic"]::after,
    a:has(img[src*="newtopic.gif"])::after {
        content: "Новая тема";
    }

    a[href*="posting.php?mode=reply"]::after,
    a:has(img[src$="reply.gif"]:not([src$="icon_latest_reply.gif"]))::after {
        content: "Ответить";
    }

    a:has(img[src*="icon_profile.gif"]) > img,
    a:has(img[src*="icon_pm.gif"]) > img,
    a:has(img[src*="icon_rel.png"]) > img,
    a:has(img[src*="icon_www.gif"]) > img {
        display: none !important;
    }

    a:has(img[src*="icon_profile.gif"])::after {
        content: "профиль";
    }

    a:has(img[src*="icon_pm.gif"])::after {
        content: "ЛС";
    }

    a:has(img[src*="icon_rel.png"])::after {
        content: "релизы";
    }

    a:has(img[src*="icon_www.gif"])::after {
        content: "www";
    }

    a[href*="posting.php?mode=newtopic"],
    a[href*="posting.php?mode=reply"],
    a:has(img[src$="reply.gif"]:not([src$="icon_latest_reply.gif"])),
    a:has(img[src*="newtopic.gif"]),
    a:has(img[src*="icon_profile.gif"]),
    a:has(img[src*="icon_pm.gif"]),
    a:has(img[src*="icon_rel.png"]),
    a:has(img[src*="icon_www.gif"]) {
        display: inline-block;
        background-color: #2b2d30 !important;
        background-image: none !important;
        border: 1px solid #4d525a !important;
        border-radius: 3px !important;
        color: #d8dce0 !important;
        padding: 4px 11px !important;
        font: 12px/16px Arial, sans-serif !important;
        text-shadow: none !important;
        box-shadow: none !important;
        vertical-align: middle;
    }

    a[href*="posting.php?mode=newtopic"]:hover,
    a[href*="posting.php?mode=reply"]:hover,
    a:has(img[src$="reply.gif"]:not([src$="icon_latest_reply.gif"])):hover,
    a:has(img[src*="newtopic.gif"]):hover,
    a:has(img[src*="icon_profile.gif"]):hover,
    a:has(img[src*="icon_pm.gif"]):hover,
    a:has(img[src*="icon_rel.png"]):hover,
    a:has(img[src*="icon_www.gif"]):hover {
        background-color: #3a3e44 !important;
        border-color: #6b717b !important;
        color: #ffffff !important;
    }

    /* Цвет сложенного спойлера (.sp-fold) — яркий зелёный на тёмном фоне */
    .sp-fold,
    .spoiler-head .sp-fold,
    .spoiler-wrap .sp-fold,
    .spoiler-head a.sp-fold,
    .spoiler-wrap a.sp-fold {
        color: #9ecd35 !important;
        text-decoration: none !important;
    }

    /* Фокус полей ввода: яркий ободок со свечением на тёмном фоне */
    input:not([type='image']):not([type='checkbox']):not([type='radio']):not([type='button']):not([type='submit']):focus,
    textarea:focus,
    select:focus,
    input.post:focus,
    textarea.post:focus,
    select.post:focus,
    select[multiple]:focus,
    span.gen input:focus,
    span.gen select:focus,
    form[action='search.php?mode=results'] > input:focus {
        border-color: #7abaff !important;
        outline: none !important;
        box-shadow:
            0 0 0 2px rgba(110, 185, 255, 0.48),
            0 0 12px 3px rgba(90, 176, 255, 0.36),
            inset 0 0 8px rgba(110, 185, 255, 0.16) !important;
        transition: border-color 0.18s ease, box-shadow 0.18s ease !important;
    }


    /* Хлебные крошки и «Страница X из Y» на всех страницах */
    .nav,
    span.nav,
    [nowrap='nowrap'] span.nav {
        color: #aeb5bf !important;
    }

    .nav b,
    span.nav > b,
    span.nav b {
        color: #e6e9ed !important;
    }

    .nav a,
    .nav a:link,
    .nav a:visited,
    span.nav a {
        color: #8AB4F8 !important;
        text-decoration: none !important;
    }

    .nav a:hover,
    span.nav a:hover {
        color: #A8C7FA !important;
    }

    /* Пагинация: вместо светло-голубых плашек тёмные, ссылки в цвете темы */
    .paginport span b,
    .pagination span b {
        background-color: #2b2d30 !important;
        border: 1px solid #4d525a !important;
        color: #e6e9ed !important;
        border-radius: 4px !important;
        padding: 2px 6px !important;
    }

    .paginport span a,
    .paginport span a:link,
    .paginport span a:visited,
    .pagination span a,
    .pagination span a:link,
    .pagination span a:visited {
        background-color: #202123 !important;
        border: 1px solid #3a3e44 !important;
        color: #8AB4F8 !important;
        border-radius: 4px !important;
        padding: 2px 6px !important;
        text-decoration: none !important;
    }

    .paginport span a:hover,
    .pagination span a:hover {
        background-color: #2b2d30 !important;
        border-color: #687d8c !important;
        color: #A8C7FA !important;
    }


    /* Выделенная строка checkbox-ом (tr_bd.js: .sel { background-color:#66FFFF }) */
    .sel,
    tr.sel td {
        background-color: #2e3a44 !important;
        border-color: #4d6478 !important;
        color: #eef2f7 !important;
    }



    /* Бело-голубая кнопка Telegram → тёмно-серая, с синим акцентом самолётика */
    a:has(img[src*="telegram" i]),
    a:has(img[src*="t.me" i]),
    a:has(img[alt*="telegram" i]),
    a:has(img[title*="telegram" i]) {
        display: inline-block;
        white-space: nowrap !important;
        background-color: #2b2d30 !important;
        background-image: none !important;
        border: 1px solid #4d525a !important;
        border-radius: 3px !important;
        padding: 3px 9px !important;
        font: 11px/18px Verdana, Arial, sans-serif !important;
        text-decoration: none !important;
        box-shadow: none !important;
        vertical-align: middle;
    }

    a:has(img[src*="telegram" i]) > img,
    a:has(img[src*="t.me" i]) > img,
    a:has(img[alt*="telegram" i]) > img,
    a:has(img[title*="telegram" i]) > img {
        display: none !important;
    }

    a:has(img[src*="telegram" i])::before,
    a:has(img[src*="t.me" i])::before,
    a:has(img[alt*="telegram" i])::before,
    a:has(img[title*="telegram" i])::before {
        content: "✈";
        color: #5ab0ff !important;
        margin-right: 5px;
    }

    a:has(img[src*="telegram" i])::after,
    a:has(img[src*="t.me" i])::after,
    a:has(img[alt*="telegram" i])::after,
    a:has(img[title*="telegram" i])::after {
        content: "Telegram";
        color: #d8dce0 !important;
    }

    a:has(img[src*="telegram" i]):hover,
    a:has(img[src*="t.me" i]):hover,
    a:has(img[alt*="telegram" i]):hover,
    a:has(img[title*="telegram" i]):hover {
        background-color: #3a3e44 !important;
        border-color: #6b717b !important;
    }

    .nnm-tg-btn {
        display: inline-block;
        white-space: nowrap;
        background-color: #2b2d30 !important;
        border: 1px solid #4d525a !important;
        border-radius: 3px !important;
        color: #d8dce0 !important;
        padding: 3px 9px !important;
        font: 11px/18px Verdana, Arial, sans-serif !important;
        text-decoration: none !important;
        vertical-align: middle;
    }

    .nnm-tg-btn .nnm-tg-plane {
        color: #5ab0ff !important;
        margin-right: 5px;
    }

    .nnm-tg-btn:hover {
        background-color: #3a3e44 !important;
        border-color: #6b717b !important;
        color: #ffffff !important;
    }

    /* ГИФ-кнопка «Написать новое сообщение» в личных сообщениях */
    a[href="privmsg.php?mode=post"] > img[src*="msg_newpost.gif"] {
        display: none !important;
    }

    a[href="privmsg.php?mode=post"]:has(img[src*="msg_newpost.gif"]) {
        display: inline-block;
        white-space: nowrap !important;
        min-width: 132px;
        text-align: center;
        background-color: #2b2d30 !important;
        background-image: none !important;
        border: 1px solid #4d525a !important;
        border-radius: 3px;
        color: #d8dce0 !important;
        font: 11px/20px Verdana, Arial, sans-serif !important;
        padding: 3px 10px !important;
        box-shadow: none !important;
        vertical-align: middle;
    }

    a[href="privmsg.php?mode=post"]:has(img[src*="msg_newpost.gif"])::after {
        content: "Новое сообщение";
        color: #d8dce0 !important;
    }

    a[href="privmsg.php?mode=post"]:has(img[src*="msg_newpost.gif"]):hover {
        background-color: #3a3e44 !important;
        border-color: #6b717b !important;
        color: #ffffff !important;
    }

    /* Подписи в сообщениях: тёмно-синий #45688b / #2b4157 нечитаем на графите */
    .signature,
    .signature span,
    .signature font,
    .signature div,
    .signature p,
    .signature b,
    .signature td {
        color: #c2c8d0 !important;
    }

    .signature a:link,
    .signature a:visited {
        color: #c9ced5 !important;
    }

    [style*="color:#2b4157" i],
    [style*="color: #2b4157" i],
    font[color="#2b4157" i] {
        color: #c2c8d0 !important;
    }

    /* Глобальная замена #45688b на #a1d0ff в тёмной теме */
    [style*="#45688b" i],
    font[color="#45688b" i],
    .cattitle,
    a.cattitle,
    .code {
        color: #a1d0ff !important;
    }

    /* Глобальная замена тёмных инлайновых цветов в тёмной теме */
    [style*="darkblue" i],
    font[color="darkblue" i] {
        color: #babafd !important;
    }

    [style*="#800000" i],
    font[color="#800000" i] {
        color: #df6f6f !important;
    }

    [style*="darkred" i],
    font[color="darkred" i] {
        color: #ff6f6f !important;
    }

    [style*="color:blue" i],
    [style*="color: blue" i],
    font[color="blue" i] {
        color: #87ccff !important;
    }

    [style*="#0000bf" i],
    font[color="#0000bf" i] {
        color: #87ccff !important;
    }

    /* Справа на полосах категорий («Набор модераторов», «Требуются модераторы»):
       родной #004000 был нечитаем на тёмно-синей полосе, #FA0000 приглушаем */
    font[color^="#004000" i] {
        color: #8fbf7a !important;
    }
    font[color^="#fa0000" i] {
        color: #ff4d4d !important;
    }

    /* Форма добавления релиза: мягкий красный вместо ядовитого #FF0000,
       читаемые «Внимание!» (#8B0000), подсказки и зелёный (?)-визард */
    form#releaseForm font[color="#FF0000" i],
    form#releaseForm [style*="#FF0000" i] {
        color: #e08a8a !important;
    }
    form#releaseForm font[color="8B0000" i],
    form#releaseForm font[color="#8B0000" i] {
        color: #e58c8c !important;
    }
    form#releaseForm font[color="#00AA00" i] {
        color: #9ecd35 !important;
    }
    form#releaseForm small,
    form#releaseForm font[color="gray" i],
    form#releaseForm font[color="grey" i] {
        color: #c2c8d0 !important;
    }
    form#releaseForm font[color="gray" i] b,
    form#releaseForm font[color="grey" i] b {
        color: #d8dce0 !important;
    }

    /* Больше воздуха между полями формы релиза */
    form#releaseForm table.forumline {
        border-spacing: 1px 7px !important;
    }
    form#releaseForm table.forumline td.row1,
    form#releaseForm table.forumline td.row2 {
        padding-top: 9px !important;
        padding-bottom: 9px !important;
    }
    form#releaseForm input[type='text'],
    form#releaseForm textarea,
    form#releaseForm select {
        margin: 2px 0 !important;
    }

    /* Блок «Внимание! Ограничения на скачивание» на странице раздачи
       (в светлой теме: table.error — #ffc, красная рамка, жёлтая колонка с белым «!»).
       В тёмной — тёплая приглушённая плашка с янтарной колонкой, чтобы блок был виден,
       но не резал глаза */
    table.error,
    table.error > tbody > tr > td,
    #tor_blocked td {
        background-color: #302a1e !important;
        border-color: #a95a4c !important;
        color: #d8dce0 !important;
    }
    table.error {
        border: 1px solid #a95a4c !important;
        margin: 18px auto 20px !important;
    }
    table.error > tbody > tr > td,
    #tor_blocked td {
        padding: 8px 12px !important;
    }
    table.error td:has(.exclamation) {
        background-color: #c58d24 !important;
        vertical-align: middle !important;
        text-align: center !important;
        padding: 8px 12px !important;
    }
    table.error .exclamation {
        color: #ffffff !important;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35) !important;
    }
    table.error font[color="red" i],
    table.error [style*="color: red" i],
    table.error [style*="color:red" i] {
        color: #e58c8c !important;
    }
    table.error a {
        color: #8ab4f8 !important;
    }
    table.error a:hover {
        color: #a8c7fa !important;
    }

    /* Плашка даты у.scroll-to-post (site CSS: .scrolled-to-post .postdata{background:#EFF6FC}) */
    .scrolled-to-post .postdata {
        background: #2b2d30 !important;
        border: 1px solid #4d525a !important;
        border-radius: 2px !important;
        padding: 1px 4px !important;
    }

    a.p-link,
    .scrolled-to-post a.p-link {
        color: #c9ced5 !important;
    }

    /* Highslide-просмотрщик картинок: белая оболочка/капшн/панель → графит */
    .highslide-wrapper,
    .highslide-outline {
        background: #1b1d1f !important;
        border: 1px solid #43474e !important;
    }

    .highslide-image {
        border: 2px solid #3a3e44 !important;
        background: #131416 !important;
    }

    .highslide-caption,
    .highslide-heading,
    .highslide-number {
        color: #c2c8d0 !important;
        background: #1b1d1f !important;
    }

    .highslide-controls,
    .highslide-controls ul,
    .highslide-controls a {
        background-image: url(https://nnmstatic.win/forum/highslide/graphics/controlbar-black-border.gif) !important;
    }

    .highslide-loading {
        color: #e6e9ed !important;
        background-color: #2b2d30 !important;
        border-color: #4d525a !important;
    }

    /* Затемнение фона при открытии увеличенного изображения в Highslide */
    .highslide-dimming,
    .highslide-viewport .highslide-dimming {
        background-color: #000000 !important;
        background-image: none !important;
        opacity: 0.9 !important;
        filter: alpha(opacity=90) !important;
    }

    /* Всплывающие подсказки qTip2 (.tit, .tit-b, .acr) */
    .ui-tooltip-content,
    .ui-tooltip-blue .ui-tooltip-content,
    .ui-tooltip-light .ui-tooltip-content,
    .ui-tooltip-default .ui-tooltip-content {
        background: #2b2d30 !important;
        color: #e6e9ed !important;
        border: 1px solid #4d525a !important;
    }

    .ui-tooltip-titlebar,
    .ui-tooltip-blue .ui-tooltip-titlebar,
    .ui-tooltip-light .ui-tooltip-titlebar,
    .ui-tooltip-default .ui-tooltip-titlebar {
        background: #26282b !important;
        color: #ffffff !important;
        border: 1px solid #4d525a !important;
    }

    /* Собственный тёмный список выбора: нативная подсветка Windows остаётся серой */
    .nnm-dark-select-list {
        position: fixed;
        z-index: 2147483647;
        background: #131416 !important;
        border: 1px solid #585e67 !important;
        border-radius: 3px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.75);
        color: #e6e9ed !important;
        font: 11px/1.5 Verdana, Arial, sans-serif;
        max-height: 360px;
        overflow-y: auto;
        padding: 3px 0;
    }

    .nnm-dark-select-opt {
        padding: 4px 10px;
        color: #d8dce0 !important;
        background: transparent !important;
        cursor: pointer;
        white-space: nowrap;
    }

    .nnm-dark-select-opt:hover,
    .nnm-dark-select-opt.nnm-active {
        background: #3a3e44 !important;
        color: #ffffff !important;
    }

    .nnm-dark-select-opt.nnm-disabled {
        opacity: 0.45;
        cursor: default;
    }

    .nnm-dark-select-group {
        padding: 4px 10px;
        color: #808792 !important;
        background: #1b1d1f !important;
        font-weight: bold;
        border-top: 1px solid #2b2d30;
    }


    .nnm-folder {
        display: inline-block;
        vertical-align: middle;
        flex: none;
    }

    /* Активная папка ЛС: низкая ровная плашка без лишнего свечения */
    table[height='40'] {
        height: 24px !important;
        border-spacing: 0 !important;
        border-collapse: separate !important;
    }

    table[height='40'] > tbody > tr > td {
        vertical-align: middle !important;
        padding: 1px 5px !important;
        height: 24px !important;
    }

    td.nnm-folder-active-icon,
    td.nnm-folder-active-label {
        background-color: #363c44 !important;
        border-top: 1px solid #687d8c !important;
        border-bottom: 1px solid #687d8c !important;
        height: 22px !important;
        line-height: 20px !important;
        box-shadow: 0 0 4px rgba(90, 176, 255, 0.08) !important;
    }

    td.nnm-folder-active-icon {
        border-left: 1px solid #687d8c !important;
        border-right: 0 !important;
        border-radius: 4px 0 0 4px !important;
        padding: 1px 2px 1px 7px !important;
        text-align: center !important;
    }

    td.nnm-folder-active-label {
        border-right: 1px solid #687d8c !important;
        border-left: 0 !important;
        border-radius: 0 4px 4px 0 !important;
        padding: 1px 10px 1px 3px !important;
    }

    td.nnm-folder-active-label .cattitle,
    td.nnm-folder-active-label .gen {
        color: #ffffff !important;
        font-weight: bold !important;
        line-height: 18px !important;
        text-shadow: none !important;
    }

    svg.nnm-folder-active {
        filter: none !important;
    }

    /* Прочитанные письма чуть приглушены, новые — ярче с лёгким свечением */
    form[name='privmsg_list'] svg.nnm-folder:not(.nnm-folder-new) {
        opacity: 0.68 !important;
        filter: none !important;
    }
    form[name='privmsg_list'] svg.nnm-folder-new {
        filter: drop-shadow(0 0 3px rgba(158, 203, 53, 0.35)) !important;
    }

    /* Список личных сообщений: сплошной фон без клеток вокруг иконок */
    form[name='privmsg_list'] table.forumline,
    form[name='privmsg_list'] table.forumline tr,
    form[name='privmsg_list'] table.forumline td,
    form[name='privmsg_list'] table.forumline th {
        background-color: #202123 !important;
        border: 0 !important;
        box-shadow: none !important;
    }

    form[name='privmsg_list'] table.forumline {
        border-spacing: 0 !important;
    }

    form[name='privmsg_list'] table.forumline tbody tr {
        border-bottom: 1px solid #2b2e33 !important;
    }

    /* Активный раздел лички: плотнее по высоте */
    form[name='privmsg_list'] td:has(> img[src*='msg_inbox.gif']),
    form[name='privmsg_list'] td:has(> img[src*='msg_sentbox.gif']),
    form[name='privmsg_list'] td:has(> img[src*='msg_outbox.gif']),
    form[name='privmsg_list'] td:has(> img[src*='msg_savebox.gif']) {
        padding-top: 2px !important;
        padding-bottom: 2px !important;
        height: 24px !important;
        vertical-align: middle !important;
    }

    /* Портал: тёмный аккуратный календарь (jQuery UI datepicker) */
    #datepicker.ui-datepicker,
    #datepicker .ui-datepicker,
    #ui-datepicker-div.ui-datepicker {
        width: 240px;
        max-width: 100%;
        margin: 0 auto;
        padding: 8px !important;
        background: #1b1d1f !important;
        background-image: none !important;
        border: 1px solid #3a3e44 !important;
        border-radius: 8px !important;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6) !important;
        color: #e6e9ed !important;
        font: 12px/1.4 Verdana, Arial, sans-serif !important;
    }

    #ui-datepicker-div.ui-datepicker {
        position: absolute;
        z-index: 9999 !important;
    }

    #datepicker.ui-datepicker .ui-datepicker-header,
    #datepicker .ui-datepicker-header,
    #ui-datepicker-div .ui-datepicker-header {
        background: #2b2d30 !important;
        background-image: none !important;
        border: 0 !important;
        border-radius: 6px !important;
        color: #e6e9ed !important;
        padding: 6px 0 !important;
    }

    .ui-datepicker .ui-datepicker-title {
        color: #e6e9ed !important;
        font-size: 13px !important;
        font-weight: bold !important;
        line-height: 26px !important;
        margin: 0 30px !important;
        text-align: center !important;
    }

    .ui-datepicker .ui-datepicker-prev,
    .ui-datepicker .ui-datepicker-next {
        top: 3px !important;
        width: 26px !important;
        height: 26px !important;
        border: 0 !important;
        background: transparent !important;
        border-radius: 4px !important;
        cursor: pointer;
    }

    .ui-datepicker .ui-datepicker-prev { left: 4px !important; }
    .ui-datepicker .ui-datepicker-next { right: 4px !important; }

    .ui-datepicker .ui-datepicker-prev:hover,
    .ui-datepicker .ui-datepicker-next:hover,
    .ui-datepicker .ui-datepicker-prev-hover,
    .ui-datepicker .ui-datepicker-next-hover {
        top: 3px !important;
        border: 0 !important;
        background: #3a3e44 !important;
        opacity: 0.85 !important;
    }

    .ui-datepicker .ui-datepicker-prev .ui-icon,
    .ui-datepicker .ui-datepicker-next .ui-icon {
        background: none !important;
        text-indent: 0 !important;
        overflow: visible !important;
        font-size: 0 !important;
        width: auto !important;
        height: 26px !important;
        line-height: 26px !important;
        position: static !important;
        margin: 0 !important;
        text-align: center !important;
    }

    .ui-datepicker .ui-datepicker-prev .ui-icon::after {
        content: '‹';
        font-size: 22px;
        font-weight: bold;
        color: #8AB4F8;
    }

    .ui-datepicker .ui-datepicker-next .ui-icon::after {
        content: '›';
        font-size: 22px;
        font-weight: bold;
        color: #8AB4F8;
    }

    .ui-datepicker table,
    .ui-datepicker table tbody,
    .ui-datepicker table tr,
    .ui-datepicker table td,
    .ui-datepicker table th {
        background: transparent !important;
        background-image: none !important;
        border: 0 !important;
        box-shadow: none !important;
    }

    .ui-datepicker th {
        color: #808792 !important;
        font-size: 11px !important;
        font-weight: 600 !important;
        padding: 7px 0 5px !important;
        text-align: center !important;
    }

    .ui-datepicker th.ui-datepicker-week-end {
        color: #6d747d !important;
    }

    .ui-datepicker td {
        padding: 2px !important;
        text-align: center !important;
    }

    .ui-datepicker td a.ui-state-default,
    .ui-datepicker td span.ui-state-default {
        display: block;
        background: #26282b !important;
        background-image: none !important;
        border: 1px solid #34383e !important;
        border-radius: 4px !important;
        color: #c9ced5 !important;
        font-size: 12px !important;
        font-weight: normal !important;
        text-align: center !important;
        padding: 5px 0 !important;
        line-height: 1.2 !important;
        text-decoration: none !important;
    }

    .ui-datepicker td a.ui-state-default:hover,
    .ui-datepicker td a.ui-state-hover {
        background: #3a3e44 !important;
        border-color: #687d8c !important;
        color: #ffffff !important;
    }

    .ui-datepicker td a.ui-state-highlight {
        background: #2e3a44 !important;
        border-color: #4d6478 !important;
        color: #c9ced5 !important;
        font-weight: bold !important;
    }

    .ui-datepicker td a.ui-state-active {
        background: #4c5a65 !important;
        border-color: #687d8c !important;
        color: #ffffff !important;
    }

    .ui-datepicker td.ui-datepicker-other-month span.ui-state-default,
    .ui-datepicker td.ui-state-disabled span.ui-state-default {
        background: transparent !important;
        border: 0 !important;
        color: #555b63 !important;
    }

    /* Портал: строка статуса раздачи — ровная и без тусклых надписей */
    td.pdl {
        padding: 6px 8px !important;
        height: auto !important;
        vertical-align: middle !important;
        white-space: nowrap;
    }

    td.pdl span,
    td.pdl b,
    td.pdl img,
    td.pdl input,
    td.pdl div {
        vertical-align: middle !important;
    }

    td.pdl .pcomm,
    td.pdl .vsub,
    td.pdl .vbot {
        font-size: 12px !important;
        line-height: 20px !important;
    }

    td.pdl .vbot {
        color: #808792 !important;
        margin: 0 5px !important;
        font-size: 12px !important;
    }

    td.pdl .seedmed.vsub {
        color: #b2e55c !important;
        font-size: 12px !important;
    }

    td.pdl .leechmed.vsub {
        color: #f4a163 !important;
        font-size: 12px !important;
    }

    td.pdl a,
    td.pdl a:link,
    td.pdl a:visited {
        vertical-align: middle !important;
    }

    /* Портал: тёмные кнопки «СКАЧАТЬ torrent» и «СКАЧАТЬ magnet» вместо голубых GIF */
    a .nnm-portal-dl {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 26px;
        padding: 3px 9px;
        box-sizing: border-box;
        border-radius: 3px;
        border: 1px solid #6a826c !important;
        background: #465449 !important;
        color: #ffffff !important;
        font: bold 11px/1.1 Verdana, Arial, sans-serif !important;
        letter-spacing: 0.4px;
        text-decoration: none !important;
        white-space: nowrap;
        vertical-align: middle;
        box-shadow: none !important;
    }

    a .nnm-portal-magnet {
        background: #4c5a65 !important;
        border-color: #687d8c !important;
    }

    a:hover .nnm-portal-dl,
    a:hover .nnm-portal-magnet {
        opacity: 0.82 !important;
    }

    .nnm-portal-dl svg {
        width: 14px;
        height: 14px;
        flex: none;
        color: #e6e9ed;
    }

    .nnm-portal-dl-label {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        line-height: 1.15;
    }

    .nnm-portal-dl small {
        font-size: 9px;
        font-weight: normal;
        letter-spacing: 0;
        opacity: 0.85;
    }
    /* Заголовки-ссылки в <th>: белые, а не цвет обычной ссылки */
    th a,
    th a:link,
    th a:visited {
        color: #e6e9ed !important;
    }

    table.forumline:has(td.catLeft) {
        border-color: #3a3e44 !important;
    }
    table.forumline:has(td.catLeft) th.thCornerL,
    table.forumline:has(td.catLeft) th.thCornerR,
    table.forumline:has(td.catLeft) th.thTop {
        background-color: rgba(125, 166, 245, 0.38) !important;
        background-image: none !important;
        border-color: #69c !important;
        color: #ffffff !important;
        box-shadow: none !important;
        transition: none !important;
    }
    table.forumline:has(td.catLeft) td.catLeft,
    table.forumline:has(td.catLeft) td.rowpic {
        background-color: rgba(125, 166, 245, 0.38) !important;
        background-image: none !important;
        border-top: 4px solid #151617 !important;
        border-bottom: 1px solid #202123 !important;
        box-shadow: none !important;
        transition: none !important;
        color: #ffffff !important;
    }
    table.forumline:has(td.catLeft) td.catLeft a.cattitle,
    table.forumline:has(td.catLeft) td.catLeft h2.cattitle,
    table.forumline:has(td.catLeft) th a {
        color: #ffffff !important;
    }
    table.forumline:has(td.catLeft) td.row1,
    table.forumline:has(td.catLeft) td.row2 {
        background-color: #202123 !important;
        box-shadow: none !important;
    }
    table.forumline:has(td.catLeft) tr[id^="forum_"] > td {
        border-bottom: 1px solid #2c2f34 !important;
    }

    /* Верхние анонсы и блок «Объявления форума»: приглушённые разные акценты
       вместо единого ярко-голубого, без изменения остальных цветов сайта */
    .nnm-announce a[style*="color:green" i],
    .nnm-announce a[style*="color: green" i],
    .nnm-announce a[style*="color:darkgreen" i],
    .nnm-announce a[style*="color: darkgreen" i] {
        color: #8fbf7a !important;
    }
    .nnm-announce a[style*="color:red" i],
    .nnm-announce a[style*="color: red" i],
    .nnm-announce a[style*="color:darkred" i],
    .nnm-announce a[style*="color: darkred" i] {
        color: #d98a8a !important;
    }
    .nnm-announce a[style*="color:blue" i],
    .nnm-announce a[style*="color: blue" i] {
        color: #8ab4e0 !important;
    }
    .nnm-announce a[style*="color:darkblue" i],
    .nnm-announce a[style*="color: darkblue" i],
    .nnm-announce a[style*="color:darkslateblue" i] {
        color: #a6b8de !important;
    }
    .nnm-announce a[style*="color:orange" i],
    .nnm-announce a[style*="color: orange" i] {
        color: #dfab6a !important;
    }
}
`, 'nnmclub-clean-dark-common');

    /* ---------- Страница трекера ---------- */
    if (
        location.pathname === '/tracker.php' ||
        location.pathname === '/forum/tracker.php'
    ) {
        addStyle(`
@media (prefers-color-scheme: dark) {
    a.topictitle:link {
        color: #c9ced5 !important;
        text-decoration: none !important;
    }

    a.topictitle:visited {
        color: #9aa0a8 !important;
        text-decoration: none !important;
    }

    a:hover {
        color: #ffffff !important;
    }

    hr {
        border-color: #3a3e44 !important;
    }

    .prow2 {
        background-color: #202123 !important;
    }

    .prow1 {
        background-color: #1c1d1f !important;
    }

    .forumline.tablesorter tr:hover {
        background-color: #2b2d30 !important;
        color: #ffffff !important;
    }

    fieldset {
        border-color: #3a3e44 !important;
        background-color: #202123 !important;
    }

    legend {
        color: #989ea6 !important;
    }

    .pcatHead {
        background-color: #2b2d30 !important;
    }

    .pgenmed,
    a.pgenmed,
    a.pgenmed:hover {
        color: #e6e9ed !important;
        text-shadow: none !important;
        text-decoration: none !important;
    }

    th,
    .top {
        color: #e6e9ed !important;
        background-color: #2b2d30 !important;
    }

    table.forumline tbody tr td.row1 {
        background-color: #202123 !important;
        box-shadow: none !important;
        border-bottom: 1px solid #33363a !important;
    }

    table.forumline.tablesorter,
    table.forumline {
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.5) !important;
    }

    .nav,
    span.nav,
    [nowrap='nowrap'] span.nav {
        color: #989ea6 !important;
    }

    .nav b,
    span.nav > b {
        background-color: #2b2d30 !important;
        color: #e6e9ed !important;
    }

    span.nav a {
        background-color: #2a2c2f !important;
        color: #c9ced5 !important;
        border: 1px solid #454a52 !important;
    }

    span.nav a:hover {
        background-color: #3a3e44 !important;
        color: #ffffff !important;
    }

    input[value*="Похожие"],
    input[value*="Буду качать"],
    input[value*="Отмена"],
    input[value*="удалил"],
    input[value*="Скачать"] {
        background-image: none !important;
        background-color: #33363a !important;
        color: #e6e9ed !important;
        border: 1px solid #4d525a !important;
        box-shadow: none !important;
    }

    input[value*="Похожие"]:hover,
    input[value*="Буду качать"]:hover,
    input[value*="Отмена"]:hover,
    input[value*="удалил"]:hover {
        background-color: #42464b !important;
        color: #ffffff !important;
    }

    /* Страница поиска: аккуратные панели, списки и строки */
    form#search_form table.forumline,
    form#search_form td.row1,
    form#search_form td.catBottom {
        background-color: #202123 !important;
        border-color: #3f434a !important;
    }

    form#search_form td.catHead,
    table.forumline th {
        background-color: #2b2d30 !important;
        border: 0 !important;
    }

    form#search_form fieldset,
    form#search_form fieldset table,
    form#search_form fieldset tr,
    form#search_form fieldset td,
    form#search_form fieldset div {
        border-color: #5a606a !important;
        background-color: #2e3136 !important;
    }

    form#search_form fieldset {
        border: 1px solid #5a606a !important;
        margin: 2px !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04) !important;
    }

    form#search_form legend {
        color: #e6e9ed !important;
        background-color: #2e3136 !important;
        padding: 0 4px !important;
        font-weight: bold !important;
    }

    form#search_form fieldset label,
    form#search_form fieldset .gen,
    form#search_form fieldset .genmed {
        color: #e6e9ed !important;
    }

    form#search_form fieldset input[type='checkbox'] {
        accent-color: #8AB4F8 !important;
        border-color: #808792 !important;
    }

    form#search_form select,
    form#search_form select[multiple],
    form#search_form input.post {
        background-color: #131416 !important;
        color: #e6e9ed !important;
        border: 1px solid #585e67 !important;
    }

    #fs-nav-list,
    #fs-nav-list div,
    #fs-nav-list ul {
        background-color: #24262a !important;
        border: 1px solid #4d525a !important;
        color: #d8dce0 !important;
    }

    table.tablesorter tr.prow1,
    table.tablesorter tr.prow2 {
        border-bottom: 1px solid #2b2e33 !important;
    }

    table.tablesorter tr.prow1:hover,
    table.tablesorter tr.prow2:hover {
        background-color: #2b2d30 !important;
    }

    table.tablesorter td.seedmed,
    table.tablesorter td.leechmed {
        border-left: 0 !important;
        border-right: 0 !important;
    }
}
`, 'nnmclub-clean-dark-tracker');
    }

    /* ---------- Страница темы (viewtopic) ---------- */
    if (location.pathname === '/forum/viewtopic.php') {
        addStyle(`
@media (prefers-color-scheme: dark) {
    /* Базовый тёмный фон: убираем белые таблицы и ячейки сайта */
    table,
    td,
    th {
        background-color: #202123 !important;
        color: #d8dce0 !important;
    }

    /* Описание под названием темы (.gensmall.opened, в светлой #789):
       отличается от просмотренной ссылки #9aa0a8 и по тону, и по яркости */
    .gensmall.opened {
        color: #7e93a8 !important;
    }

    .row1,
    .row2 {
        background-color: #202123 !important;
    }

    /* Заголовок и краткое описание под ним */
    .maintitle,
    .maintitle a,
    .maintitle a:link,
    .maintitle a:visited,
    h1,
    h1 a,
    h1 a:link,
    h1 a:visited,
    th a,
    th a:link,
    th a:visited,
    .catHead a,
    .pcatHead a {
        color: #e6e9ed !important;
        text-decoration: none !important;
    }

    .signature {
        color: #c2c8d0 !important;
    }

    /* Иконки действий над сообщением */
    img.pims {
        filter: grayscale(1) brightness(0.6) contrast(1.3) !important;
        background-color: #2b2d30 !important;
        border: 1px solid #4d525a !important;
        border-radius: 3px !important;
        padding: 2px !important;
    }

    /* Разделение сообщений разных пользователей */
    table.forumline[cellpadding='3'],
    table.forumline[cellpadding='6'] {
        background-color: #151617 !important;
        border-color: #3f434a !important;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.5) !important;
    }

    table.forumline[cellpadding='3'] tr.row1 > td,
    table.forumline[cellpadding='3'] tr.row2 > td {
        border-top: 1px solid #43474e !important;
        border-bottom: 2px solid #131416 !important;
    }

    table.forumline[cellpadding='3'] tr.row1 > td.row1 {
        background-color: #222427 !important;
    }

    table.forumline[cellpadding='3'] tr.row2 > td.row2 {
        background-color: #1b1d1f !important;
    }

    /* Разрыв между постами (в светлой теме эта строка скрыта) */
    td.spaceRow {
        display: table-cell !important;
        height: 10px !important;
        background-color: #131416 !important;
        border: 0 !important;
        padding: 0 !important;
    }

    th,
    .top,
    th.thTop,
    th.thHead {
        color: #e6e9ed !important;
        background-color: #2b2d30 !important;
        background-image: none !important;
        border: 1px solid #43474e !important;
    }

    .postbody {
        color: #d8dce0 !important;
    }

    /* Ссылки в сообщениях */
    .postbody a,
    a.postLink,
    .postbody a.postLink {
        color: #8AB4F8 !important;
        text-decoration: none !important;
    }

    .postbody a:hover,
    a.postLink:hover {
        color: #A8C7FA !important;
    }

    a.username,
    a.username-coloured {
        color: #c9ced5 !important;
        text-decoration: none !important;
    }

    /* Кнопка «Скачать» остаётся зелёной с чёрным текстом */
    b a[rel='nofollow'] {
        color: #000000 !important;
        text-decoration: none !important;
    }

    /* Крупный заголовок внутри сообщения (инлайн #006699) */
    [style*="color: #006699"],
    [style*="color:#006699"] {
        color: #eef2f7 !important;
    }

    /* Кнопки действий над постом (создаются JS из GIF-иконок) */
    .nnm-pims-btn {
        display: inline-block;
        background-color: #2b2d30 !important;
        border: 1px solid #4d525a !important;
        border-radius: 3px !important;
        color: #d8dce0 !important;
        padding: 3px 9px !important;
        font: 11px/14px Arial, sans-serif !important;
        text-decoration: none !important;
        cursor: pointer;
        vertical-align: middle;
    }

    .nnm-pims-btn:hover {
        background-color: #3a3e44 !important;
        border-color: #6b717b !important;
        color: #ffffff !important;
    }

    /* Кнопки лайк / дизлайк и счётчик: убираем белый фон */
    input[type='image'],
    .lb-like-icon,
    .lb-count,
    span[id^="VTT"] {
        background-color: #2b2d30 !important;
        background-image: none !important;
        border: 1px solid #4d525a !important;
        border-radius: 3px !important;
        box-shadow: none !important;
        color: #d8dce0 !important;
        padding: 2px 5px !important;
        vertical-align: middle;
    }

    span[id^="VTT"] {
        background: none !important;
        border: 0 !important;
        padding: 0 !important;
    }

    .lb-like-icon:hover {
        background-color: #3a3e44 !important;
        border-color: #6b717b !important;
    }

    /* Блок DL-List: убираем тонкие вертикальные полоски по бокам */
    table.forumline[cellpadding='6'],
    table.forumline[cellpadding='6'] tr,
    table.forumline[cellpadding='6'] td {
        background-color: #202123 !important;
        border: 0 !important;
        box-shadow: none !important;
    }

    table.forumline[cellpadding='6'] td.catHead {
        border-bottom: 1px solid #3a3e44 !important;
    }

    tr.row1,
    tr.row2 {
        border-bottom: 1px solid #33363a !important;
    }

    .gen,
    .genmed,
    .genmedsmall,
    .small,
    .tiny,
    .postdetails,
    .gensmall {
        color: #aeb5bf !important;
    }

    /* Панели «Нравится!», «Похожие темы», кнопки раздачи */
    table.forumline table.forumline,
    table.forumline table.forumline td,
    .btTbl,
    .btTbl tr,
    .btTbl td,
    .row3,
    table[style='background-color:#aec9e4;'],
    table[style='background-color:#aec9e4;'] td {
        background-color: #26282b !important;
        border-color: #3f434a !important;
    }

    /* Синяя ссылка «Похожие темы» → общий заменённый синий */
    td.row3 a[style*="color:blue"],
    div.gen a[style*="color:blue"] {
        color: #87ccff !important;
    }

    div.gen[style*="border"] {
        border-color: #585e67 !important;
    }

    input[type='submit'][name='search_submit'][value='»'] {
        background-color: #33363a !important;
        color: #e6e9ed !important;
        border: 1px solid #4d525a !important;
        box-shadow: none !important;
    }

    input[type='submit'][name='search_submit'][value='»']:hover {
        background-color: #42464b !important;
        color: #ffffff !important;
    }

    .rowgold {
        background-image: none !important;
        background-color: #2b2820 !important;
    }

    /* Своя кнопка Free Leech и магнит под «Скачать» в одну ширину с «Скачать» */
    img[alt='Free Leech'][data-nnm-dark-badge='freeleech-btn'] {
        display: inline !important;
        border: 0 !important;
        vertical-align: middle !important;
        box-shadow: none !important;
    }
    img[data-nnm-dark-badge='freeleech-btn'],
    img[data-nnm-dark-badge='magnet-btn'] {
        display: inline-block !important;
        width: 128px !important;
        height: 28px !important;
        border-radius: 7px !important;
        vertical-align: middle !important;
        border: 0 !important;
        box-shadow: none !important;
    }
    img[data-nnm-dark-badge='freeleech-btn'] {
        margin-bottom: 4px !important;
    }
    img[data-nnm-dark-badge='magnet-btn'] {
        margin-top: 8px !important;
        cursor: pointer !important;
        transition: filter .16s ease, box-shadow .16s ease, transform .16s ease;
    }
    a[href^="magnet:"]:hover img[data-nnm-dark-badge='magnet-btn'] {
        filter: brightness(1.25) saturate(1.15) drop-shadow(0 2px 5px rgba(0, 0, 0, .5));
        box-shadow: none !important;
        transform: translateY(-1px);
    }

    /* Бабочка «Наверх»: тёмная плашка вместо светлого GIF up1.gif.
       brightness компенсирует jQuery opacity:0.5 у #topcontrol */
    #topcontrol {
        filter: brightness(1.6) !important;
    }
    #topcontrol img[data-nnm-dark-badge='butterfly'] {
        display: block !important;
        border: 0 !important;
        border-radius: 7px !important;
        box-shadow: none !important;
        transition: transform .16s ease, filter .16s ease;
    }
    #topcontrol:hover img[data-nnm-dark-badge='butterfly'] {
        transform: translateY(-2px);
        filter: brightness(1.18);
    }

    /* Кнопки быстрого ответа; «Отправить» — мягкий зелёный акцент */
    input.button {
        background-color: #2b2d30 !important;
        border: 1px solid #4d525a !important;
        color: #e6e9ed !important;
    }

    input.mainoption[name="post"] {
        background-color: #3d6b34 !important;
        border-color: #598a4b !important;
        color: #ffffff !important;
    }

    input.mainoption[name="post"]:hover {
        background-color: #4b803f !important;
        border-color: #6ba05b !important;
    }

    /* Зелёная кнопка «Скачать», магнит, сиды/пиры, флаги и рейтинг
       намеренно НЕ обесцвечиваются — остаются как в светлой теме */
}
`, 'nnmclub-clean-dark-viewtopic');
    }

    // Заменяем GIF-кнопки «Ответить / Цитата / Правка / жалоба» на кнопки в стиле шапки
    function restylePostButtons() {
        if (!window.matchMedia('(prefers-color-scheme: dark)').matches) return;
        if (location.pathname !== '/forum/viewtopic.php') return;

        document.querySelectorAll('img.pims').forEach(function (img) {
            var src = img.getAttribute('src') || '';
            var label = '';
            if (src.indexOf('icon_reply.png') !== -1) label = 'Ответить';
            else if (src.indexOf('icon_quote.png') !== -1) label = 'Цитата';
            else if (src.indexOf('icon_edit.gif') !== -1) label = 'Правка';
            else if (src.indexOf('icon_report1.gif') !== -1) label = 'Жалоба';
            if (!label) return;

            var btn = document.createElement('span');
            btn.className = 'nnm-pims-btn ' + (label === 'Жалоба' ? 'nnm-pims-danger' : 'nnm-pims-info');
            btn.textContent = label;
            if (img.onclick) btn.onclick = img.onclick;
            if (img.hasAttribute('title')) btn.setAttribute('title', img.getAttribute('title'));
            img.replaceWith(btn);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', restylePostButtons, { once: true });
    } else {
        restylePostButtons();
    }

    /* ---------- Страница профиля ---------- */
    if (location.pathname === '/forum/profile.php') {
        addStyle(`
@media (prefers-color-scheme: dark) {
    table.forumline,
    table.forumline tr,
    table.forumline td,
    table.forumline th {
        background-color: #202123 !important;
        border: 0 !important;
        box-shadow: none !important;
    }

    table.forumline tr {
        border-bottom: 1px solid #2c2f33 !important;
    }

    table.forumline th.thHead {
        background-color: #2b2d30 !important;
        border-bottom: 1px solid #3f434a !important;
        color: #e6e9ed !important;
    }

    table.forumline td.catLeft,
    table.forumline td.catRight {
        background-color: #26282b !important;
        border-bottom: 1px solid #3f434a !important;
        color: #e6e9ed !important;
    }

    table.forumline td.row3 {
        background-color: #26282b !important;
        border-bottom: 1px solid #3f434a !important;
    }

    .rank_progress_bar {
        background-color: #131416 !important;
        border: 1px solid #585e67 !important;
        color: #b9c0c9 !important;
    }

    .rank_progress_bar .bar {
        background-color: #7ba63a !important;
    }

    img[src*="noavatar4.png"] {
        filter: grayscale(1) brightness(0.75) !important;
    }

    /* Цветные акценты статуса раздачи */
    .dlComplete {
        color: #9ecd35 !important;
    }

    .dlDown {
        color: #e0833c !important;
    }
}
`, 'nnmclub-clean-dark-profile');

    }

    /* ---------- Активные кнопки: цвет в покое, при наведении чуть ниже opacity ---------- */
    addStyle(`
@media (prefers-color-scheme: dark) {
    /* Сине-серый (поиск, предпросмотр, ответить, цитата, правка, перейти) */
    input.mbutton,
    input.button,
    input[type='button'],
    input.mainoption,
    input.liteoption,
    input[name="preview"],
    input[value="Предв. просмотр"],
    input[value="Поиск"],
    input[value="Искать"],
    input[name="search_submit"],
    input[value="Перейти"],
    input[value="Справка"],
    a[href*="privmsg.php?mode=quote"],
    a[href*="posting.php?mode=newtopic"],
    a[href*="posting.php?mode=reply"],
    a:has(img[src$="reply.gif"]:not([src$="icon_latest_reply.gif"])),
    a:has(img[src*="newtopic.gif"]),
    a:has(img[src*="icon_profile.gif"]),
    a:has(img[src*="icon_pm.gif"]),
    a:has(img[src*="icon_rel.png"]),
    a:has(img[src*="icon_www.gif"]),
    a[href="privmsg.php?mode=post"]:has(img[src*="msg_newpost.gif"]),
    a:has(img[src*="telegram" i]),
    a:has(img[src*="t.me" i]),
    a:has(img[alt*="telegram" i]),
    a:has(img[title*="telegram" i]),
    .nnm-tg-btn {
        background-color: #7da6f58f !important;
        border-color: #69c !important;
        color: #ffffff !important;
        opacity: 1 !important;
        text-decoration: none !important;
    }

    /* наведение: тот же цвет, меньше прозрачности — слегка ярче */
    input.mbutton:hover,
    input.button:hover,
    input[type='button']:hover,
    input.mainoption:hover,
    input.liteoption:hover,
    input[name="preview"]:hover,
    input[value="Предв. просмотр"]:hover,
    input[value="Поиск"]:hover,
    input[value="Искать"]:hover,
    input[name="search_submit"]:hover,
    input[value="Перейти"]:hover,
    input[value="Справка"]:hover,
    a[href*="privmsg.php?mode=quote"]:hover,
    a[href*="posting.php?mode=newtopic"]:hover,
    a[href*="posting.php?mode=reply"]:hover,
    a:has(img[src$="reply.gif"]:not([src$="icon_latest_reply.gif"])):hover,
    a:has(img[src*="newtopic.gif"]):hover,
    a:has(img[src*="icon_profile.gif"]):hover,
    a:has(img[src*="icon_pm.gif"]):hover,
    a:has(img[src*="icon_rel.png"]):hover,
    a:has(img[src*="icon_www.gif"]):hover,
    a[href="privmsg.php?mode=post"]:has(img[src*="msg_newpost.gif"]):hover,
    a:has(img[src*="telegram" i]):hover,
    a:has(img[src*="t.me" i]):hover,
    a:has(img[alt*="telegram" i]):hover,
    a:has(img[title*="telegram" i]):hover,
    .nnm-tg-btn:hover {
        background-color: #7da6f5a6 !important;
        border-color: #69c !important;
        color: #ffffff !important;
        opacity: 1 !important;
        text-decoration: none !important;
    }

    /* Кнопки-ссылки в span.nav / .nav: текст белый, как у остальных кнопок,
       а не цвет ссылки (#8AB4F8) */
    span.nav a[href*="posting.php?mode=newtopic"],
    span.nav a[href*="posting.php?mode=reply"],
    span.nav a:has(img[src$="reply.gif"]:not([src$="icon_latest_reply.gif"])),
    span.nav a:has(img[src*="newtopic.gif"]),
    span.nav a:has(img[src*="post.gif"]),
    span.nav a:has(img[src*="icon_profile.gif"]),
    span.nav a:has(img[src*="icon_pm.gif"]),
    span.nav a:has(img[src*="icon_rel.png"]),
    span.nav a:has(img[src*="icon_www.gif"]),
    span.nav a:has(img[src*="telegram" i]),
    span.nav a:has(img[src*="t.me" i]),
    span.nav a:has(img[alt*="telegram" i]),
    span.nav a:has(img[title*="telegram" i]),
    .nav a[href*="posting.php?mode=newtopic"],
    .nav a[href*="posting.php?mode=reply"],
    .nav a:has(img[src$="reply.gif"]:not([src$="icon_latest_reply.gif"])),
    .nav a:has(img[src*="newtopic.gif"]),
    .nav a:has(img[src*="post.gif"]),
    span.nav a[href*="posting.php?mode=newtopic"]:hover,
    span.nav a[href*="posting.php?mode=reply"]:hover,
    span.nav a:has(img[src$="reply.gif"]:not([src$="icon_latest_reply.gif"])):hover,
    span.nav a:has(img[src*="newtopic.gif"]):hover,
    span.nav a:has(img[src*="post.gif"]):hover,
    span.nav a:has(img[src*="icon_profile.gif"]):hover,
    span.nav a:has(img[src*="icon_pm.gif"]):hover,
    span.nav a:has(img[src*="icon_rel.png"]):hover,
    span.nav a:has(img[src*="icon_www.gif"]):hover,
    .nav a[href*="posting.php?mode=newtopic"]:hover,
    .nav a[href*="posting.php?mode=reply"]:hover,
    .nav a:has(img[src$="reply.gif"]:not([src$="icon_latest_reply.gif"])):hover,
    .nav a:has(img[src*="newtopic.gif"]):hover,
    .nav a:has(img[src*="post.gif"]):hover {
        color: #ffffff !important;
    }

    /* Шрифт «Telegram», «Новое сообщение» и связанных кнопок — как у «профиля»:
       белый #ffffff в покое и при наведении */
    a[href="privmsg.php?mode=post"]:has(img[src*="msg_newpost.gif"]),
    a[href="privmsg.php?mode=post"]:has(img[src*="msg_newpost.gif"])::after,
    a:has(img[src*="telegram" i]),
    a:has(img[src*="telegram" i])::after,
    a:has(img[src*="t.me" i]),
    a:has(img[src*="t.me" i])::after,
    a:has(img[alt*="telegram" i]),
    a:has(img[alt*="telegram" i])::after,
    a:has(img[title*="telegram" i]),
    a:has(img[title*="telegram" i])::after,
    span.nav a:has(img[src*="telegram" i]),
    span.nav a:has(img[src*="t.me" i]),
    span.nav a:has(img[alt*="telegram" i]),
    span.nav a:has(img[title*="telegram" i]),
    .nav a:has(img[src*="telegram" i]),
    .nav a:has(img[src*="t.me" i]),
    .nav a:has(img[alt*="telegram" i]),
    .nav a:has(img[title*="telegram" i]),
    .nnm-tg-btn {
        color: #ffffff !important;
    }
    a[href="privmsg.php?mode=post"]:has(img[src*="msg_newpost.gif"]):hover,
    a:has(img[src*="telegram" i]):hover,
    a:has(img[src*="t.me" i]):hover,
    a:has(img[alt*="telegram" i]):hover,
    a:has(img[title*="telegram" i]):hover,
    span.nav a:has(img[src*="telegram" i]):hover,
    span.nav a:has(img[src*="t.me" i]):hover,
    span.nav a:has(img[alt*="telegram" i]):hover,
    span.nav a:has(img[title*="telegram" i]):hover,
    .nnm-tg-btn:hover {
        color: #ffffff !important;
    }

    /* Зелёно-серый (отправить, сохранить, буду качать) */
    input.mainoption[name="post"],
    input[name="save"],
    input[value="Сохранить отмеченное"],
    input[value="Сохранить"],
    input.mainoption[value="Буду качать"],
    input.liteoption[value="Буду качать"] {
        background-color: #b0ed2778 !important;
        border-color: #b5ff0078 !important;
        color: #ffffff !important;
        opacity: 1 !important;
    }

    /* наведение: тот же цвет, меньше прозрачности — слегка ярче */
    input.mainoption[name="post"]:hover,
    input[name="save"]:hover,
    input[value="Сохранить отмеченное"]:hover,
    input[value="Сохранить"]:hover,
    input.mainoption[value="Буду качать"]:hover,
    input.liteoption[value="Буду качать"]:hover {
        background-color: #b0ed2796 !important;
        border-color: #b5ff0096 !important;
        color: #ffffff !important;
        opacity: 1 !important;
    }

    /* Красно-коричневый (жалоба, удалить, отмена, сброс) */
    .nnm-pims-danger,
    a[href*="report.php"],
    input.mainoption[name="confirm"],
    input.liteoption[name="delete"],
    input.liteoption[name="deleteall"],
    input.mainoption[name="deleteall"],
    input.mainoption[value*="Удалить"],
    input.liteoption[value*="Удалить"],
    input[value*="Удалить"],
    input.liteoption[value="Отмена"],
    input.mainoption[value="Отмена"],
    input[value="Отмена"],
    input.liteoption[value="Уже удалил"],
    input.mainoption[value="Уже удалил"],
    input.liteoption[value*="Сброс"],
    input.mainoption[value*="Сброс"],
    input[value="Сбросить настройки поиска"],
    input[value*="Сброс"],
    input.liteoption[value*="Очистить"],
    input.liteoption[style*="color:red"],
    input[type="reset"] {
        background-color: #524646 !important;
        border-color: #7a5c5c !important;
        color: #ffffff !important;
        opacity: 1 !important;
    }

    /* наведение: немного ярче, красноватая рамка без затемнения */
    .nnm-pims-danger:hover,
    a[href*="report.php"]:hover,
    input.mainoption[name="confirm"]:hover,
    input.liteoption[name="delete"]:hover,
    input.liteoption[name="deleteall"]:hover,
    input.mainoption[name="deleteall"]:hover,
    input.mainoption[value*="Удалить"]:hover,
    input.liteoption[value*="Удалить"]:hover,
    input[value*="Удалить"]:hover,
    input.liteoption[value="Отмена"]:hover,
    input.mainoption[value="Отмена"]:hover,
    input[value="Отмена"]:hover,
    input.liteoption[value="Уже удалил"]:hover,
    input.mainoption[value="Уже удалил"]:hover,
    input.liteoption[value*="Сброс"]:hover,
    input.mainoption[value*="Сброс"]:hover,
    input[value="Сбросить настройки поиска"]:hover,
    input[value*="Сброс"]:hover,
    input.liteoption[value*="Очистить"]:hover,
    input.liteoption[style*="color:red"]:hover,
    input[type="reset"]:hover {
        background-color: #6b4c4c !important;
        border-color: #9e4a4a !important;
        color: #ffffff !important;
        opacity: 1 !important;
    }

}
`, 'nnmclub-clean-dark-buttons');

    /* ---------- Цитаты: отграничить от текста сообщения ---------- */
    addStyle(`
@media (prefers-color-scheme: dark) {
    html body table.qt,
    html body .postbody table.qt {
        background: #26282b !important;
        border: 1px solid rgba(125, 166, 245, 0.55) !important;
        border-left: 3px solid rgba(125, 166, 245, 0.7) !important;
        border-radius: 4px !important;
        margin: 8px 0 10px !important;
        box-shadow: none !important;
    }
    html body table.qt tr:first-child td,
    html body table.qt td:first-child {
        background: rgba(125, 166, 245, 0.38) !important;
        color: #ffffff !important;
        padding: 5px 10px !important;
        border-bottom: 1px solid rgba(125, 166, 245, 0.55) !important;
    }
    html body table.qt td.quote,
    html body table.qt td.quote div.q,
    html body .quote,
    html body .q,
    html body blockquote {
        background: #26282b !important;
        background-color: #26282b !important;
        border-left: 3px solid #7da6f58f !important;
        color: #d8dce0 !important;
        padding: 8px 12px !important;
    }
    html body table.qt td.quote {
        border-left: 0 !important;
        padding: 8px 10px !important;
    }
    html body .quotetitle,
    html body table.qt .genmed b {
        color: #e6e9ed !important;
    }
    /* Плашка «Внимание! В этом форуме включено автоматическое удаление тем» (.prune) */
    html body .prune {
        background: rgba(120, 40, 40, 0.35) !important;
        background-color: rgba(120, 40, 40, 0.35) !important;
        background-image: none !important;
        border: 1px solid rgba(229, 140, 140, 0.45) !important;
        border-radius: 4px !important;
        color: #ffd7d7 !important;
        padding: 6px 10px !important;
        margin: 6px auto !important;
        text-align: center !important;
    }
}
`, 'nnmclub-clean-dark-quotes');

    /* ---------- Контактные кнопки (профиль, ЛС, Skype, Telegram, релизы): тонкие, как в светлой теме ---------- */
    addStyle(`
@media (prefers-color-scheme: dark) {
    html body a:has(img[src*="icon_profile.gif"]),
    html body a:has(img[src*="icon_pm.gif"]),
    html body a:has(img[src*="icon_skype.gif"]),
    html body a:has(img[src*="icon_rel.png"]),
    html body a:has(img[src*="icon_www.gif"]),
    html body a:has(img[src*="telegram" i]),
    html body a:has(img[src*="t.me" i]),
    html body a:has(img[alt*="telegram" i]),
    html body a:has(img[title*="telegram" i]),
    html body .nnm-tg-btn {
        display: inline-block !important;
        box-sizing: border-box !important;
        height: 17px !important;
        min-height: 17px !important;
        padding: 0 6px !important;
        line-height: 15px !important;
        font: 10px/15px Arial, sans-serif !important;
        border-radius: 2px !important;
        vertical-align: middle !important;
    }
    html body a:has(img[src*="icon_skype.gif"]) > img {
        display: none !important;
    }
    html body a:has(img[src*="icon_skype.gif"])::after {
        content: "Skype";
        color: #ffffff !important;
    }
    html body a:has(img[src*="icon_skype.gif"])::before {
        content: "S";
        color: #5ab0ff !important;
        margin-right: 4px;
        font-weight: bold;
    }
    html body a:has(img[src*="icon_skype.gif"]),
    html body a:has(img[src*="icon_skype.gif"]):hover {
        background: #7da6f58f !important;
        background-image: none !important;
        border: 1px solid #69c !important;
        border-radius: 2px !important;
        text-decoration: none !important;
    }
    html body a:has(img[src*="icon_skype.gif"]):hover {
        background: #7da6f5a6 !important;
    }
    html body a:has(img[src*="icon_profile.gif"]),
    html body a:has(img[src*="icon_pm.gif"]),
    html body a:has(img[src*="icon_skype.gif"]),
    html body a:has(img[src*="icon_rel.png"]),
    html body a:has(img[src*="icon_www.gif"]),
    html body a:has(img[src*="telegram" i]),
    html body a:has(img[alt*="telegram" i]),
    html body a:has(img[title*="telegram" i]) {
        color: #ffffff !important;
    }
    html body a:has(img[src*="icon_profile.gif"])::after,
    html body a:has(img[src*="icon_pm.gif"])::after,
    html body a:has(img[src*="icon_rel.png"])::after,
    html body a:has(img[src*="icon_www.gif"])::after,
    html body a:has(img[src*="icon_skype.gif"])::after {
        color: #ffffff !important;
    }
}
`, 'nnmclub-clean-dark-contacts');

    /* ---------- Светлая тема: вернуть читаемость полей и кнопок поиска ---------- */
    addStyle(`
@media (prefers-color-scheme: light) {
    html body input.hint {
        background-color: #5482b1 !important;
        color: #eaf4ff !important;
        border: 0 !important;
    }
    html body input.button,
    html body input.mbutton,
    html body input[type='submit'][value='Перейти'],
    html body input[value='Поиск'],
    html body input[type='submit'][value*='Сбросить'],
    html body input[value*='Сбросить настройки поиска'],
    html body form[action='search.php?mode=results'] input[type='submit'] {
        background-color: #6699CC !important;
        color: #ffffff !important;
        border: 0 !important;
        border-radius: 2px !important;
    }
    html body input.button:hover,
    html body input.mbutton:hover,
    html body input[type='submit'][value='Перейти']:hover,
    html body input[value='Поиск']:hover,
    html body input[type='submit'][value*='Сбросить']:hover,
    html body input[value*='Сбросить настройки поиска']:hover,
    html body form[action='search.php?mode=results'] input[type='submit']:hover {
        background-color: #7BACDC !important;
        color: #ffffff !important;
    }
}
`, 'nnmclub-clean-dark-light-fix');

    /* ---------- Страница входа: поля логина и пароля одной ширины и высоты ---------- */
    addStyle(`
@media (prefers-color-scheme: dark) {
    html body input[name='username'],
    html body input[name='password'],
    html body input[type='password'] {
        box-sizing: border-box !important;
        border: 1px solid #585e67 !important;
        border-radius: 2px !important;
        width: 190px !important;
        min-width: 190px !important;
        max-width: 190px !important;
        height: 24px !important;
        min-height: 24px !important;
        max-height: 24px !important;
        padding: 2px 5px !important;
        margin: 0 !important;
        box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.45) !important;
    }
    html body input[name='username']:focus,
    html body input[name='password']:focus {
        box-shadow: inset 0 0 0 1px #7abaff !important;
        outline: none !important;
    }
}
`, 'nnmclub-clean-dark-login');

    /* ---------- «Обзор темы»: читаемые имена авторов, тёмная рамка вместо белой, спокойная рамка цитаты ---------- */
    addStyle(`
@media (prefers-color-scheme: dark) {
    html body span.name a,
    html body span.name a b,
    html body span.name b,
    html body .name a {
        color: #c9ced5 !important;
        text-decoration: none !important;
    }
    html body table.forumline,
    html body table.forumline td {
        border-color: #3a3e44 !important;
    }
    html body table.qt {
        border: 1px solid #3f5673 !important;
    }
}
`, 'nnmclub-clean-dark-review-fix');

    /* ---------- Верхний баннер, синие полосы, кнопки «Буду качать», рамки блоков ---------- */
    addStyle(`
@media (prefers-color-scheme: dark) {
    /* Верхний баннер (Скидка 20%…): светлая плашка → тёмная, ссылка читаемая */
    html body table.pline,
    html body .pline {
        background-color: #202123 !important;
        box-shadow: none !important;
        border: 1px solid #3a3e44 !important;
    }
    html body table.pline td,
    html body table.pline tbody tr td.row1,
    html body .pcatHead,
    html body .pcatHead td {
        background-color: #202123 !important;
        background-image: none !important;
        color: #d8dce0 !important;
    }
    html body table.pline a[style*="green"],
    html body table.pline a {
        color: #8AB4F8 !important;
    }
    html body table.pline a:hover {
        color: #A8C7FA !important;
    }

    /* Все синие полосы (#6699CC / #D0DFEF / #aec9e4 в inline-стилях) → тёмные */
    html body [style*="6699CC"], html body [style*="6699cc"],
    html body [style*="D0DFEF"], html body [style*="d0dfef"],
    html body [style*="aec9e4"], html body [style*="AEC9E4"],
    html body [bgcolor="#6699CC"], html body [bgcolor="#6699cc"] {
        background-color: #26282b !important;
        background-image: none !important;
        color: #d8dce0 !important;
    }
    html body [style*="6699CC"] a, html body [style*="6699cc"] a,
    html body [style*="D0DFEF"] a, html body [style*="aec9e4"] a {
        color: #8AB4F8 !important;
    }
    html body [style*="border"][style*="6699CC"], html body [style*="border"][style*="6699cc"],
    html body [style*="border"][style*="98AAB1"], html body [style*="border"][style*="98aab1"] {
        border-color: #3a3e44 !important;
    }

    /* Спойлеры: один контур, без двойной рамки */
    html body .spoiler-wrap {
        background-color: #26282b !important;
        border: 1px solid #3a3e44 !important;
        border-radius: 3px !important;
    }
    html body .spoiler-head {
        background-color: #2c2e32 !important;
        color: #c9ced5 !important;
        border: 0 !important;
    }
    html body .spoiler-body {
        background-color: #202123 !important;
        border: 0 !important;
        border-top: 1px solid #3a3e44 !important;
        color: #d8dce0 !important;
    }

    /* Блок «Буду качать / Отмена / Уже удалил» */
    html body form[action^="dl_list.php"] input[type="submit"],
    html body form[action^="dl_list.php"] input.liteoption,
    html body form[action^="dl_list.php"] input.mainoption {
        background-color: #2c2e32 !important;
        background-image: none !important;
        border: 1px solid #585e67 !important;
        border-radius: 3px !important;
        box-shadow: none !important;
        color: #e6e9ed !important;
        opacity: 1 !important;
        padding: 4px 10px !important;
        cursor: pointer !important;
    }
    html body form[action^="dl_list.php"] input[value="Буду качать"] {
        background-color: #3f4a32 !important;
        border-color: #5b6b48 !important;
    }
    html body form[action^="dl_list.php"] input[value="Отмена"],
    html body form[action^="dl_list.php"] input[value="Уже удалил"] {
        background-color: #524646 !important;
        border-color: #7a5c5c !important;
    }
    html body form[action^="dl_list.php"] input:hover {
        background-color: #34373c !important;
    }

    /* Таблица торрента и рамки вокруг неё */
    html body .btTbl, html body .btTbl td, html body .btTbl tr,
    html body .row3, html body td.row3 {
        background-color: #202123 !important;
        color: #d8dce0 !important;
        border-color: #3a3e44 !important;
    }
    html body .btTbl {
        border: 1px solid #3a3e44 !important;
    }
    html body .btTbl tr.rowlightgreen td {
        background-color: #2c3a2c !important;
    }
    html body table.forumline td.row3,
    html body table.forumline td.row3 div[style*="border"] {
        border-color: #3a3e44 !important;
    }
}
`, 'nnmclub-clean-dark-torrent-ui');

    /* ---------- Светлая тема: кнопки «Буду качать / Отмена / Уже удалил» читаемые ---------- */
    addStyle(`
@media (prefers-color-scheme: light) {
    html body form[action^="dl_list.php"] input[type="submit"],
    html body form[action^="dl_list.php"] input.liteoption,
    html body form[action^="dl_list.php"] input.mainoption {
        background-color: #6699CC !important;
        background-image: none !important;
        border: 0 !important;
        border-radius: 2px !important;
        color: #ffffff !important;
        opacity: 1 !important;
        text-shadow: none !important;
    }
    html body form[action^="dl_list.php"] input[type="submit"]:hover {
        background-color: #7BACDC !important;
        color: #ffffff !important;
    }
}
`, 'nnmclub-clean-light-dl-buttons');

    /* ---------- Пустой рекламный блок вверху (баннер Amnezia, t=1799676) — скрыть целиком ---------- */
    addStyle(`
html body table.pline:has(a[href*="t=1799676"]),
html body table.pline:has(.pcatHead b:empty),
html body table.pline:has(thead td.pcatHead:empty) {
    display: none !important;
}
`, 'nnmclub-clean-ad-banner-hide');

    /* ---------- Рамка iframe «Обзор темы» и цвет названия темы (#006699) в тёмной теме ---------- */
    addStyle(`
@media (prefers-color-scheme: dark) {
    html body iframe {
        border: 1px solid #3a3e44 !important;
        background-color: #202123 !important;
    }
    html body span[style*="006699"] {
        color: #8AB4F8 !important;
    }
}
`, 'nnmclub-clean-dark-iframe-title');

    // Убираем белый фон у плашки «Загрузить изображения» только в тёмной теме
    function fixInjectedWhiteBars() {
        if (!window.matchMedia('(prefers-color-scheme: dark)').matches) return;
        document.querySelectorAll('a, button, div, span, label').forEach(function (el) {
            if (el.children.length > 3) return;
            var text = (el.textContent || '').trim();
            if (text.indexOf('Загрузить изображения') === -1 || text.length > 60) return;

            el.classList.add('nnm-upload-btn');

            var parent = el.parentElement;
            for (var i = 0; parent && i < 3; i++, parent = parent.parentElement) {
                if (parent.querySelector('textarea')) break;
                var bg = getComputedStyle(parent).backgroundColor || '';
                var rgb = bg.match(/\d+/g);
                if (rgb && rgb.length >= 3 && (+rgb[0] + +rgb[1] + +rgb[2]) / 3 > 170) {
                    parent.style.setProperty('background', '#2b2d30', 'important');
                    parent.style.setProperty('color', '#d8dce0', 'important');
                }
            }
        });
    }

    fixInjectedWhiteBars();
    setTimeout(fixInjectedWhiteBars, 400);
    setTimeout(fixInjectedWhiteBars, 1500);

    // Заменяем бело-голубую кнопку Telegram, если она не обёрнута в <a> или появилась позже
    function fixTelegramBadges() {
        if (!window.matchMedia('(prefers-color-scheme: dark)').matches) return;
        document.querySelectorAll('img').forEach(function (img) {
            var src = (img.getAttribute('src') || '').toLowerCase();
            var alt = (img.getAttribute('alt') || '').toLowerCase();
            var title = (img.getAttribute('title') || '').toLowerCase();
            if (src.indexOf('telegram') === -1 && src.indexOf('t.me') === -1 &&
                alt.indexOf('telegram') === -1 && title.indexOf('telegram') === -1) return;

            if (img.parentElement && img.parentElement.tagName === 'A') {
                img.style.setProperty('display', 'none', 'important');
                return;
            }

            var btn = document.createElement('span');
            btn.className = 'nnm-tg-btn';
            var plane = document.createElement('span');
            plane.className = 'nnm-tg-plane';
            plane.textContent = '✈';
            btn.appendChild(plane);
            btn.appendChild(document.createTextNode('Telegram'));
            img.replaceWith(btn);
        });
    }

    fixTelegramBadges();
    setTimeout(fixTelegramBadges, 400);
    setTimeout(fixTelegramBadges, 1500);

    // Свой тёмный выпадающий список вместо нативного меню Windows (сервая подсветка)
    var nnmSelectPopup = null;
    var nnmSelectPopupTarget = null;

    function closeNnmSelectPopup() {
        if (nnmSelectPopup) {
            nnmSelectPopup.remove();
            nnmSelectPopup = null;
            nnmSelectPopupTarget = null;
        }
    }

    function openNnmSelectPopup(select) {
        closeNnmSelectPopup();

        var rect = select.getBoundingClientRect();
        var list = document.createElement('div');
        list.className = 'nnm-dark-select-list';
        list.style.left = Math.max(4, Math.min(rect.left, window.innerWidth - 220)) + 'px';
        list.style.top = Math.min(rect.bottom + 2, window.innerHeight - 120) + 'px';
        list.style.minWidth = Math.max(rect.width, 160) + 'px';
        list.style.maxWidth = Math.max(rect.width, 320) + 'px';

        var selectedIndex = select.selectedIndex;
        var idx = -1;

        function addOpt(opt, optionIndex) {
            var item = document.createElement('div');
            item.className = 'nnm-dark-select-opt' +
                (optionIndex === selectedIndex ? ' nnm-active' : '') +
                (opt.disabled ? ' nnm-disabled' : '');
            item.textContent = opt.text || opt.textContent || '';
            item.addEventListener('mousedown', function (ev) { ev.preventDefault(); });
            item.addEventListener('click', function (ev) {
                ev.preventDefault();
                ev.stopPropagation();
                if (opt.disabled) return;
                select.selectedIndex = optionIndex;
                select.dispatchEvent(new Event('change', { bubbles: true }));
                closeNnmSelectPopup();
            });
            list.appendChild(item);
        }

        Array.prototype.forEach.call(select.children, function (child) {
            if (child.tagName === 'OPTGROUP') {
                var group = document.createElement('div');
                group.className = 'nnm-dark-select-group';
                group.textContent = child.label || '';
                list.appendChild(group);
                Array.prototype.forEach.call(child.children, function (opt) {
                    idx++;
                    addOpt(opt, idx);
                });
            } else if (child.tagName === 'OPTION') {
                idx++;
                addOpt(child, idx);
            }
        });

        document.body.appendChild(list);
        nnmSelectPopup = list;
        nnmSelectPopupTarget = select;
    }

    document.addEventListener('mousedown', function (e) {
        if (nnmSelectPopup && !nnmSelectPopup.contains(e.target)) closeNnmSelectPopup();

        var sel = e.target && e.target.closest ? e.target.closest('select') : null;
        if (!sel || sel.multiple || sel.options.length < 2) return;
        if (!window.matchMedia('(prefers-color-scheme: dark)').matches) return;

        e.preventDefault();
        e.stopPropagation();
        if (nnmSelectPopupTarget === sel) closeNnmSelectPopup();
        else openNnmSelectPopup(sel);
    }, true);

    document.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('select')) e.preventDefault();
    }, true);

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeNnmSelectPopup();
    }, true);

    window.addEventListener('resize', closeNnmSelectPopup);
    window.addEventListener('scroll', closeNnmSelectPopup, true);

    // Заменяем белые GIF-папки личных сообщений на свои векторные иконки
    function replaceFolderIcons() {
        if (!window.matchMedia('(prefers-color-scheme: dark)').matches) return;

        /* Папки: тёмно-синий аналог родных 35×35 folder_big.gif / folder_new_big.gif */
        var folderBlue = { back: '#26384a', front: '#344d66', stroke: '#78a4d0', line: '#8ab4e0' };
        var folderPink = { back: '#422a40', front: '#633d5e', stroke: '#cf8fc7', line: '#e4b0dc' };
        var styles = {
            'folder.gif':      { type: 'folder', dt: folderBlue, dot: null },
            'folder_new.gif':  { type: 'folder', dt: folderPink, dot: null },
            'folder_big.gif':  { type: 'folder', dt: folderBlue, dot: null },
            'folder_new_big.gif':  { type: 'folder', dt: folderPink, dot: null },
            'folder_locked_big.gif': { type: 'folder', dt: folderBlue, dot: '#e0833c' },
            'msg_inbox.gif':   { type: 'bar', fill: '#3d5630', stroke: '#9ecd35', line: '#9ecd35', dot: '#9ecd35' },
            'msg_sentbox.gif': { type: 'bar', fill: '#2f3f4d', stroke: '#5ab0ff', line: '#5ab0ff', dot: null },
            'msg_outbox.gif':  { type: 'bar', fill: '#4a3a2e', stroke: '#e0833c', line: '#e0833c', dot: null },
            'msg_savebox.gif': { type: 'bar', fill: '#353f4a', stroke: '#9ecbff', line: '#9ecbff', dot: null },
            'whosonline.gif': { type: 'online' }
        };

        function buildOnlineSvg() {
            var NS = 'http://www.w3.org/2000/svg';
            var svg = document.createElementNS(NS, 'svg');
            svg.setAttribute('class', 'nnm-online');
            svg.setAttribute('width', '56');
            svg.setAttribute('height', '56');
            svg.setAttribute('viewBox', '0 0 56 56');
            svg.setAttribute('aria-hidden', 'true');
            function add(tag, attrs) {
                var el = document.createElementNS(NS, tag);
                Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
                svg.appendChild(el);
            }
            /* боковые фигуры */
            add('circle', { cx: '14', cy: '24', r: '6', fill: '#5f86c4', opacity: '0.8' });
            add('path', { d: 'M2 50 C2 41 7 37 14 37 C18 37 20 38 21 39 L21 50 Z', fill: '#3a5f96', opacity: '0.85' });
            add('circle', { cx: '42', cy: '24', r: '6', fill: '#5f86c4', opacity: '0.8' });
            add('path', { d: 'M54 50 C54 41 49 37 42 37 C38 37 36 38 35 39 L35 50 Z', fill: '#3a5f96', opacity: '0.85' });
            /* центральная фигура */
            add('circle', { cx: '28', cy: '20', r: '8', fill: '#8ab4f8', stroke: '#c6dcff', 'stroke-width': '1' });
            add('path', { d: 'M12 50 C12 36 20 31 28 31 C36 31 44 36 44 50 Z', fill: '#4f7cc0', stroke: '#8ab4f8', 'stroke-width': '1', 'stroke-linejoin': 'round' });
            return svg;
        }

        document.querySelectorAll('img').forEach(function (img) {
            var src = (img.getAttribute('src') || '');
            var key = null;
            Object.keys(styles).forEach(function (k) {
                if (src.indexOf(k) !== -1) key = k;
            });
            var isPm = location.pathname.indexOf('privmsg.php') !== -1;
            /* В списке писем родные GIF могут называться по-другому —
               ловим любой folder* внутри лички */
            if (!key && isPm && /folder/i.test(src)) {
                key = /new/i.test(src) ? 'folder_new.gif' : 'folder.gif';
            }
            if (!key) return;

            var st = styles[key];
            /* В личке иконки писем берут цвет текущего раздела (входящие —
               зелёный, отправленные — синий, исходящие — оранжевый,
               сохранённые — голубой), как у плашки соответствующей папки;
               непрочитанные отличаются точкой */
            if (isPm && st.type === 'folder') {
                var pmMap = {
                    inbox:   { fill: '#36492e', fillNew: '#456638', stroke: '#9ecd35', line: '#9ecd35', dot: '#9ecd35' },
                    sentbox: { fill: '#2f3f4d', fillNew: '#3a5470', stroke: '#5ab0ff', line: '#5ab0ff', dot: '#5ab0ff' },
                    outbox:  { fill: '#4a3a2e', fillNew: '#63472f', stroke: '#e0833c', line: '#e0833c', dot: '#e0833c' },
                    savebox: { fill: '#353f4a', fillNew: '#435970', stroke: '#9ecbff', line: '#9ecbff', dot: '#9ecbff' }
                };
                var pmSel = /[?&]folder=(inbox|sentbox|outbox|savebox)/.exec(location.search);
                var pmStyle = pmMap[pmSel ? pmSel[1] : 'inbox'];
                var isNew = key.indexOf('new') !== -1;
                st = {
                    type: 'bar',
                    fill: isNew ? pmStyle.fillNew : pmStyle.fill,
                    stroke: pmStyle.stroke,
                    line: pmStyle.line,
                    dot: isNew ? pmStyle.dot : null
                };
            }
            if (st.type === 'online') { img.replaceWith(buildOnlineSvg()); return; }
            var isFolder = st.type === 'folder';
            var w = isFolder ? 35 : 22;
            var h = isFolder ? 35 : 19;
            var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('class', 'nnm-folder');
            if (isPm && st.dot) svg.classList.add('nnm-folder-new');
            svg.setAttribute('width', w);
            svg.setAttribute('height', h);
            svg.setAttribute('viewBox', isFolder ? '0 0 35 35' : '0 0 24 20');
            svg.setAttribute('aria-hidden', 'true');
            if (img.getAttribute('title')) svg.setAttribute('title', img.getAttribute('title'));

            if (isFolder) {
                /* Та же скошенная форма, что у родной папки 35×35, в тёмно-синей палитре */
                var back = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                back.setAttribute('d', 'M2.5 7 L10 4.5 L13.5 10.5 L30 10.5 L30 28.5 L2.5 28.5 Z');
                back.setAttribute('fill', st.dt.back);
                back.setAttribute('stroke', st.dt.stroke);
                back.setAttribute('stroke-width', '1.3');
                back.setAttribute('stroke-linejoin', 'round');
                svg.appendChild(back);

                var hl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                hl.setAttribute('d', 'M4.5 7.2 L10 6 L12.5 10');
                hl.setAttribute('fill', 'none');
                hl.setAttribute('stroke', st.dt.line);
                hl.setAttribute('stroke-width', '1.1');
                hl.setAttribute('opacity', '0.55');
                svg.appendChild(hl);

                var front = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                front.setAttribute('d', 'M2.5 32 L11 11 L14.5 11 L17.5 16 L33.5 13.5 L28 30.5 Z');
                front.setAttribute('fill', st.dt.front);
                front.setAttribute('stroke', st.dt.stroke);
                front.setAttribute('stroke-width', '1.4');
                front.setAttribute('stroke-linejoin', 'round');
                svg.appendChild(front);

                if (st.dot) {
                    var fdot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                    fdot.setAttribute('cx', '26.5');
                    fdot.setAttribute('cy', '17.5');
                    fdot.setAttribute('r', '2.1');
                    fdot.setAttribute('fill', st.dot);
                    svg.appendChild(fdot);
                }
            } else {
                var body = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                body.setAttribute('d', 'M2 4.6C2 3.7 2.7 3 3.6 3h5.8l2.1 2.5h8.9c.9 0 1.6.7 1.6 1.6v8.7c0 .9-.7 1.6-1.6 1.6H3.6c-.9 0-1.6-.7-1.6-1.6V4.6z');
                body.setAttribute('fill', st.fill);
                body.setAttribute('stroke', st.stroke);
                body.setAttribute('stroke-width', '1.4');
                body.setAttribute('stroke-linejoin', 'round');
                svg.appendChild(body);

                var fold = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                fold.setAttribute('d', 'M3.2 8.4h17.6');
                fold.setAttribute('stroke', st.line);
                fold.setAttribute('stroke-width', '1.2');
                fold.setAttribute('opacity', '0.6');
                svg.appendChild(fold);

                if (st.dot) {
                    var dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                    dot.setAttribute('cx', '18.8');
                    dot.setAttribute('cy', '5.4');
                    dot.setAttribute('r', '2.2');
                    dot.setAttribute('fill', st.dot);
                    svg.appendChild(dot);
                }
            }

            // Активная папка — иконка НЕ обёрнута в <a>; подсвечиваем её и соседнюю подпись
            if (!isFolder && img.parentElement && img.parentElement.tagName !== 'A') {
                svg.classList.add('nnm-folder-active');
                var iconTd = img.parentElement;
                if (iconTd && iconTd.tagName === 'TD') {
                    iconTd.classList.add('nnm-folder-active-icon');
                }
                var label = iconTd ? iconTd.nextElementSibling : null;
                while (label && !label.querySelector('span.cattitle')) {
                    label = label.nextElementSibling;
                }
                if (label) label.classList.add('nnm-folder-active-label');
            }

            img.replaceWith(svg);
        });
    }

    /* Плитки верхней полосы: ячейка с одной из этих ссылок получает класс nnm-nav-tile,
       и вся ячейка подсвечивается и кликабельна (ссылка растянута через ::after) */
    var NNM_NAV_LABELS = ['Правила оформления', 'Обход блокировок', 'Популярное',
        'Как искать', 'Как скачивать', 'Как раздавать', 'Спасибо!'];
    function markNavTiles() {
        if (!window.matchMedia('(prefers-color-scheme: dark)').matches) return;
        document.querySelectorAll('a').forEach(function (a) {
            var t = (a.textContent || '').replace(/\s+/g, ' ').trim();
            if (NNM_NAV_LABELS.indexOf(t) === -1) return;
            var td = a.closest('td');
            if (!td || td.classList.contains('nnm-nav-tile')) return;
            if (td.querySelectorAll('a').length !== 1) return;
            td.classList.add('nnm-nav-tile');
        });
    }

    /* Полосы разделов с «+/-»: внутренняя ячейка с иконкой icon_sign_* получает класс nnm-cat-head
       (без вложенных таблиц, чтобы не задеть внешние контейнеры); открыт — icon_sign_minus */
    /* Окраска строки раздела инлайн с !important — сильнее любых стилей сайта.
       Наведение обрабатываем событиями мыши; разделитель между ячейками убираем */
    var NNM_CAT_BG = { closed: 'rgba(125, 166, 245, 0.38)', hover: 'rgba(125, 166, 245, 0.55)', open: 'rgba(125, 166, 245, 0.38)' };
    function catRowState(tr) {
        if (tr.matches(':hover')) return tr.classList.contains('nnm-cat-open') ? 'open' : 'hover';
        return tr.classList.contains('nnm-cat-open') ? 'open' : 'closed';
    }
    function paintCatRow(tr, open, hovering) {
        var cells = Array.prototype.filter.call(tr.children, function (c) { return c.tagName === 'TD' || c.tagName === 'TH'; });
        if (!tr.dataset.nnmPainted) {
            tr.dataset.nnmPainted = '1';
            tr.addEventListener('mouseenter', function () { paintCatRow(tr, tr.classList.contains('nnm-cat-open'), true); });
            tr.addEventListener('mouseleave', function () { paintCatRow(tr, tr.classList.contains('nnm-cat-open'), false); });
        }
        /* Открытая и закрытая полоса одного цвета и той же рамки: без скачка. */
        var key = hovering ? 'hover' : 'closed';
        cells.forEach(function (c, i) {
            c.style.setProperty('background-color', NNM_CAT_BG[key], 'important');
            c.style.setProperty('background-image', 'none', 'important');
            c.style.setProperty('border-color', '#202123', 'important');
            c.style.setProperty('color', '#ffffff', 'important');
            c.style.setProperty('transition', 'none', 'important');
            if (i < cells.length - 1) c.style.setProperty('border-right-width', '0', 'important');
        });
    }

    function markCatHeads() {
        document.querySelectorAll('img[src*="icon_sign_"]').forEach(function (img) {
            var td = img.closest('td, th');
            var tr = img.closest('tr');
            if (!td || td.querySelector('table')) return;
            td.classList.add('nnm-cat-head');
            var open = /icon_sign_minus/.test(img.getAttribute('src') || '');
            td.classList.toggle('nnm-cat-open', open);
            /* Вся строка полосы: ячейки справа (Темы/Сообщения) окрашиваются так же, без разделителя посередине */
            if (tr && !tr.querySelector('table')) {
                tr.classList.add('nnm-cat-row');
                tr.classList.toggle('nnm-cat-open', open);
                paintCatRow(tr, open, tr.matches(':hover'));
            }
        });
    }

    /* Состояние открыт/закрыт для спойлеров: класс nnm-sp-open у .spoiler-wrap,
       если тело спойлера видно */
    function markSpoilerState() {
        document.querySelectorAll('.spoiler-wrap').forEach(function (w) {
            var body = w.querySelector('.spoiler-body');
            var open = !!body && getComputedStyle(body).display !== 'none';
            w.classList.toggle('nnm-sp-open', open);
        });
    }
    document.addEventListener('click', function () { setTimeout(function () { markSpoilerState(); markCatHeads(); }, 30); }, true);


    replaceFolderIcons();
    document.addEventListener('DOMContentLoaded', replaceFolderIcons);
    markNavTiles();
    markSpoilerState();
    markCatHeads();
    document.addEventListener('DOMContentLoaded', function () { markNavTiles(); });
    window.addEventListener('load', function () { markNavTiles(); });
    window.addEventListener('load', replaceFolderIcons);
    setTimeout(replaceFolderIcons, 400);
    setTimeout(replaceFolderIcons, 1500);
    new MutationObserver(function () { replaceFolderIcons(); markNavTiles(); markSpoilerState(); markCatHeads(); }).observe(document.documentElement || document, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });

    /* Современные кастомные значки статусов: тёмные чипы 12×12 с
       уровнем-полосками (обычные / бронза / серебро / золото) и
       зелёная плашка FREE с молнией 24×12 для платиновых.
       Подставляются в src исходного <img> — позиция не меняется */
    var NNM_DARK_USUAL_SVG = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMiIgaGVpZ2h0PSIxMiIgdmlld0JveD0iMCAwIDEyIDEyIj4KPHJlY3QgeD0iMC43IiB5PSIwLjciIHdpZHRoPSIxMC42IiBoZWlnaHQ9IjEwLjYiIHJ4PSIyLjYiIGZpbGw9IiMyNjI5MmUiIHN0cm9rZT0iIzRhNTE1YiIgc3Ryb2tlLXdpZHRoPSIwLjkiLz4KPHBhdGggZD0iTTMuNiA2aDQuOCIgc3Ryb2tlPSIjYTVhZWI4IiBzdHJva2Utd2lkdGg9IjEuNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+Cjwvc3ZnPg==';
    var NNM_DARK_BRONZE_SVG = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMiIgaGVpZ2h0PSIxMiIgdmlld0JveD0iMCAwIDEyIDEyIj4KPHJlY3QgeD0iMC43IiB5PSIwLjciIHdpZHRoPSIxMC42IiBoZWlnaHQ9IjEwLjYiIHJ4PSIyLjYiIGZpbGw9IiMzNTI1MWYiIHN0cm9rZT0iI2IwN2E2MCIgc3Ryb2tlLXdpZHRoPSIwLjkiLz4KPHJlY3QgeD0iMi41IiB5PSI1LjYiIHdpZHRoPSIxLjciIGhlaWdodD0iMy44IiByeD0iMC42IiBmaWxsPSIjZTBhMTdmIi8+PHJlY3QgeD0iNS4xNSIgeT0iNS42IiB3aWR0aD0iMS43IiBoZWlnaHQ9IjMuOCIgcng9IjAuNiIgZmlsbD0iIzVjNDEzNyIvPjxyZWN0IHg9IjcuOCIgeT0iNS42IiB3aWR0aD0iMS43IiBoZWlnaHQ9IjMuOCIgcng9IjAuNiIgZmlsbD0iIzVjNDEzNyIvPgo8L3N2Zz4=';
    var NNM_DARK_SILVER_SVG = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMiIgaGVpZ2h0PSIxMiIgdmlld0JveD0iMCAwIDEyIDEyIj48cmVjdCB4PSIuNiIgeT0iLjYiIHdpZHRoPSIxMC44IiBoZWlnaHQ9IjEwLjgiIHJ4PSIyLjgiIGZpbGw9IiM0NjUxNWIiIHN0cm9rZT0iI2NmZDhlMCIgc3Ryb2tlLXdpZHRoPSIxIi8+PHBhdGggZD0iTTEuNiAyLjJoOC44TDEuNiA5LjR6IiBmaWxsPSIjZmZmZmZmIiBmaWxsLW9wYWNpdHk9Ii4xMyIvPjxyZWN0IHg9IjIuNCIgeT0iNS40IiB3aWR0aD0iMS43IiBoZWlnaHQ9IjMuOSIgcng9Ii42IiBmaWxsPSIjZjJmNmZhIi8+PHJlY3QgeD0iNS4xNSIgeT0iNS40IiB3aWR0aD0iMS43IiBoZWlnaHQ9IjMuOSIgcng9Ii42IiBmaWxsPSIjZDRkZGU1Ii8+PHJlY3QgeD0iNy45IiB5PSI1LjQiIHdpZHRoPSIxLjciIGhlaWdodD0iMy45IiByeD0iLjYiIGZpbGw9IiNhZWJhYzUiLz48L3N2Zz4K';
    var NNM_DARK_GOLD_SVG = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMiIgaGVpZ2h0PSIxMiIgdmlld0JveD0iMCAwIDEyIDEyIj4KPHJlY3QgeD0iMC43IiB5PSIwLjciIHdpZHRoPSIxMC42IiBoZWlnaHQ9IjEwLjYiIHJ4PSIyLjYiIGZpbGw9IiMzNTJlMTkiIHN0cm9rZT0iI2Q5Yjk0YyIgc3Ryb2tlLXdpZHRoPSIwLjkiLz4KPHJlY3QgeD0iMi41IiB5PSI1LjYiIHdpZHRoPSIxLjciIGhlaWdodD0iMy44IiByeD0iMC42IiBmaWxsPSIjZjNkNTZhIi8+PHJlY3QgeD0iNS4xNSIgeT0iNS42IiB3aWR0aD0iMS43IiBoZWlnaHQ9IjMuOCIgcng9IjAuNiIgZmlsbD0iI2YzZDU2YSIvPjxyZWN0IHg9IjcuOCIgeT0iNS42IiB3aWR0aD0iMS43IiBoZWlnaHQ9IjMuOCIgcng9IjAuNiIgZmlsbD0iI2YzZDU2YSIvPgo8L3N2Zz4=';
    var NNM_DARK_FREE_SVG = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzNiIgaGVpZ2h0PSIxMiIgdmlld0JveD0iMCAwIDM2IDEyIj48cmVjdCB4PSIuNSIgeT0iLjUiIHdpZHRoPSIzNSIgaGVpZ2h0PSIxMSIgcng9IjMiIGZpbGw9IiMxNDJiMWEiIHN0cm9rZT0iIzVjYmY1OSIgc3Ryb2tlLXdpZHRoPSIxIi8+PHJlY3QgeD0iMiIgeT0iMS4xIiB3aWR0aD0iMzIiIGhlaWdodD0iMSIgcng9Ii41IiBmaWxsPSIjZmZmZmZmIiBmaWxsLW9wYWNpdHk9Ii4wOCIvPjxwYXRoIGQ9Ik02IDEuOEwzLjQgNi4zaDEuOWwtLjUgMy43IDMtNC43SDYuMnoiIGZpbGw9IiM5ZWNkMzUiLz48dGV4dCB4PSIyMi41IiB5PSI4LjkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJBcmlhbCxzYW5zLXNlcmlmIiBmb250LXNpemU9IjguMyIgZm9udC13ZWlnaHQ9IjcwMCIgbGV0dGVyLXNwYWNpbmc9Ii40NSIgZmlsbD0iI2E4ZTg4YSI+RlJFRTwvdGV4dD48L3N2Zz4K';
    /* FL-чип 24×12 для всех раздач при активном Free Leech и кнопка
       «FREE LEECH» 88×48 под «Скачать» в самой раздаче */
    var NNM_DARK_FL_SVG = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIxMiIgdmlld0JveD0iMCAwIDI0IDEyIj48cmVjdCB4PSIuNSIgeT0iLjUiIHdpZHRoPSIyMyIgaGVpZ2h0PSIxMSIgcng9IjMiIGZpbGw9IiMxOTM0MjAiIHN0cm9rZT0iIzVjYmY1OSIgc3Ryb2tlLXdpZHRoPSIxIi8+PHJlY3QgeD0iMiIgeT0iMS4xIiB3aWR0aD0iMjAiIGhlaWdodD0iMSIgcng9Ii41IiBmaWxsPSIjZmZmZmZmIiBmaWxsLW9wYWNpdHk9Ii4wOSIvPjxwYXRoIGQ9Ik01LjQgMS43TDIuNiA2LjVoMi4xbC0uNiAzLjkgMy4zLTUuMUg1LjV6IiBmaWxsPSIjYThlODhhIi8+PHRleHQgeD0iMTUuOCIgeT0iOC43IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwsc2Fucy1zZXJpZiIgZm9udC1zaXplPSI4LjIiIGZvbnQtd2VpZ2h0PSI3MDAiIGxldHRlci1zcGFjaW5nPSIuNSIgZmlsbD0iI2QyZjVjMCI+Rkw8L3RleHQ+PC9zdmc+Cg==';
    var NNM_DARK_FREELEECH_BTN_SVG = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjgiIGhlaWdodD0iMjgiIHZpZXdCb3g9IjAgMCAxMjggMjgiPjxyZWN0IHg9Ii41IiB5PSIuNSIgd2lkdGg9IjEyNyIgaGVpZ2h0PSIyNyIgcng9IjciIGZpbGw9IiMxYjNhMjQiIHN0cm9rZT0iIzRmYWU0ZSIgc3Ryb2tlLXdpZHRoPSIxIi8+PHJlY3QgeD0iMiIgeT0iMS41IiB3aWR0aD0iMTI0IiBoZWlnaHQ9IjIiIHJ4PSIxIiBmaWxsPSIjZmZmZmZmIiBmaWxsLW9wYWNpdHk9Ii4wNyIvPjxwYXRoIGQ9Ik0yNC42IDUuNUwxOSAxNC4yaDQuMWwtMSA3LjMgNi40LTkuN2gtNC4yeiIgZmlsbD0iI2E4ZTg4YSIvPjx0ZXh0IHg9Ijc3IiB5PSIxOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsLHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTAuNiIgZm9udC13ZWlnaHQ9IjcwMCIgbGV0dGVyLXNwYWNpbmc9Ii40NSIgZmlsbD0iI2Q2ZjVjNCI+RlJFRSBMRUVDSDwvdGV4dD48L3N2Zz4K';
    /* Магнит в той же ширине и высоте, что и кнопка Free Leech */
    var NNM_DARK_MAGNET_BTN_SVG = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjgiIGhlaWdodD0iMjgiIHZpZXdCb3g9IjAgMCAxMjggMjgiPjxyZWN0IHg9Ii41IiB5PSIuNSIgd2lkdGg9IjEyNyIgaGVpZ2h0PSIyNyIgcng9IjciIGZpbGw9IiMyMjI3MmUiIHN0cm9rZT0iIzRiNTU2MyIgc3Ryb2tlLXdpZHRoPSIxIi8+PHJlY3QgeD0iMiIgeT0iMS41IiB3aWR0aD0iMTI0IiBoZWlnaHQ9IjIiIHJ4PSIxIiBmaWxsPSIjZmZmZmZmIiBmaWxsLW9wYWNpdHk9Ii4wNiIvPjxwYXRoIGQ9Ik01OSA5LjVhNy41IDcuNSAwIDAgMSAxNSAwdjloLTMuOHYtOWEzLjcgMy43IDAgMCAwLTcuNCAwdjlINTl6IiBmaWxsPSIjYzlkMWRhIi8+PHJlY3QgeD0iNTkiIHk9IjE3LjUiIHdpZHRoPSIzLjgiIGhlaWdodD0iMy44IiByeD0iLjUiIGZpbGw9IiNkOTdiN2IiLz48cmVjdCB4PSI3MC4yIiB5PSIxNy41IiB3aWR0aD0iMy44IiBoZWlnaHQ9IjMuOCIgcng9Ii41IiBmaWxsPSIjN2ZiM2UwIi8+PC9zdmc+Cg==';
    /* Бабочка «Наверх страницы» 32×48 в тёмной плашке */
    var NNM_DARK_BUTTERFLY_SVG = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSI0OCIgdmlld0JveD0iMCAwIDMyIDQ4Ij48cmVjdCB4PSIuNSIgeT0iLjUiIHdpZHRoPSIzMSIgaGVpZ2h0PSI0NyIgcng9IjciIGZpbGw9IiMyMDI1MmIiIHN0cm9rZT0iIzVjN2Y5ZSIgc3Ryb2tlLXdpZHRoPSIxIi8+PHJlY3QgeD0iMiIgeT0iMS41IiB3aWR0aD0iMjgiIGhlaWdodD0iMiIgcng9IjEiIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iLjA4Ii8+PHBhdGggZD0iTTE1IDIyQzEwIDEwIDMgOSAzIDE2YzAgNSA2IDcgMTIgNnoiIGZpbGw9IiM1YWE5ZTYiLz48cGF0aCBkPSJNMTcgMjJjNS0xMiAxMi0xMyAxMi02IDAgNS02IDctMTIgNnoiIGZpbGw9IiM3YWM0ZjUiLz48cGF0aCBkPSJNMTUgMjNjLTUgMC0xMCAzLTkgOCAxIDQgNiAyIDktNXoiIGZpbGw9IiM0YTg5YzQiLz48cGF0aCBkPSJNMTcgMjNjNSAwIDEwIDMgOSA4LTEgNC02IDItOS01eiIgZmlsbD0iIzYzYTZkYiIvPjxjaXJjbGUgY3g9IjgiIGN5PSIxNiIgcj0iMS41IiBmaWxsPSIjZDZmMGZmIi8+PGNpcmNsZSBjeD0iMjQiIGN5PSIxNiIgcj0iMS41IiBmaWxsPSIjZDZmMGZmIi8+PGNpcmNsZSBjeD0iOS41IiBjeT0iMjgiIHI9IjEiIGZpbGw9IiNiY2UzZmYiLz48Y2lyY2xlIGN4PSIyMi41IiBjeT0iMjgiIHI9IjEiIGZpbGw9IiNiY2UzZmYiLz48cmVjdCB4PSIxNS4zIiB5PSIxNS41IiB3aWR0aD0iMS40IiBoZWlnaHQ9IjE2IiByeD0iLjciIGZpbGw9IiNkY2VhZjciLz48cGF0aCBkPSJNMTUuNSAxNkwxMi4yIDEzLjRMMTEuNSAxNC4yTDE0LjggMTYuOFoiIGZpbGw9IiNkY2VhZjciLz48cGF0aCBkPSJNMTYuNSAxNkwxOS44IDEzLjRMMjAuNSAxNC4yTDE3LjIgMTYuOFoiIGZpbGw9IiNkY2VhZjciLz48cGF0aCBkPSJNMTIgMzkuNUwxNiAzNS41TDIwIDM5LjVMMTguNyA0MC44TDE2IDM4LjFMMTMuMyA0MC44WiIgZmlsbD0iIzhhYjRlMCIvPjwvc3ZnPgo=';

    /* Главная: 18×9 стрелка «последнее сообщение» вместо чёрного GIF и
       приглушённые акценты в верхних анонсах / «Объявлениях форума» */
    function fixIndexBlocks() {
        if (!window.matchMedia('(prefers-color-scheme: dark)').matches) return;

        var arrowPath = 'M10 0h5v1h-5z M5 1h1v1h-1z M10 1h1v1h-1z M14 1h2v1h-2z ' +
            'M5 2h2v1h-2z M10 2h1v1h-1z M14 2h3v1h-3z M1 3h7v1h-7z M10 3h1v1h-1z M16 3h1v1h-1z ' +
            'M1 4h8v1h-8z M10 4h1v1h-1z M16 4h1v1h-1z M1 5h7v1h-7z M10 5h1v1h-1z M16 5h1v1h-1z ' +
            'M5 6h2v1h-2z M10 6h1v1h-1z M16 6h1v1h-1z M5 7h1v1h-1z M10 7h1v1h-1z M16 7h1v1h-1z ' +
            'M10 8h7v1h-7z';

        document.querySelectorAll('img[src*="icon_latest_reply.gif"]').forEach(function (img) {
            if (!img.parentElement) return;
            var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('class', 'nnm-latest-reply');
            svg.setAttribute('width', '18');
            svg.setAttribute('height', '9');
            svg.setAttribute('viewBox', '0 0 18 9');
            svg.setAttribute('shape-rendering', 'crispEdges');
            svg.setAttribute('aria-hidden', 'true');
            if (img.getAttribute('title')) svg.setAttribute('title', img.getAttribute('title'));

            var boxTop = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            boxTop.setAttribute('x', '11'); boxTop.setAttribute('y', '1');
            boxTop.setAttribute('width', '5'); boxTop.setAttribute('height', '3');
            boxTop.setAttribute('fill', '#3a4654');
            svg.appendChild(boxTop);

            var boxBot = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            boxBot.setAttribute('x', '11'); boxBot.setAttribute('y', '4');
            boxBot.setAttribute('width', '5'); boxBot.setAttribute('height', '4');
            boxBot.setAttribute('fill', '#252c35');
            svg.appendChild(boxBot);

            var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            path.setAttribute('d', arrowPath);
            path.setAttribute('fill', '#8ab4e0');
            svg.appendChild(path);

            img.replaceWith(svg);
        });

        /* Чёрные иконки «микрофон / наушники / ПК / кинокатушка» (lineav.gif)
           на тёмной полосе не видны → светлый векторный аналог */
        document.querySelectorAll('img[src*="lineav.gif"]').forEach(function (img) {
            if (!img.parentElement) return;
            var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('class', 'nnm-lineav');
            svg.setAttribute('width', '123');
            svg.setAttribute('height', '26');
            svg.setAttribute('viewBox', '0 0 123 26');
            svg.setAttribute('aria-hidden', 'true');
            if (img.getAttribute('title')) svg.setAttribute('title', img.getAttribute('title'));
            svg.innerHTML =
                '<g fill="none" stroke="#cfe2f5" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
                '<rect x="10" y="1" width="8" height="11" rx="4" fill="#cfe2f5" stroke="none"/>' +
                '<path d="M12 4h4 M12 7h4" stroke="#2e435a" stroke-width="1"/>' +
                '<path d="M7 9a7 7 0 0 0 14 0 M14 16v6 M9 23h10 M14 22v2"/>' +
                '<path d="M32 16v-3a8 8 0 0 1 16 0v3"/>' +
                '<rect x="29" y="13" width="4" height="10" rx="1.5" fill="#cfe2f5" stroke="none"/>' +
                '<rect x="47" y="13" width="4" height="10" rx="1.5" fill="#cfe2f5" stroke="none"/>' +
                '<rect x="61" y="2" width="8" height="21" rx="1"/>' +
                '<path d="M63 5h4 M63 8h4 M63 12h4 M63 15h4 M63 19h4"/>' +
                '<rect x="71" y="2" width="16" height="13" rx="1"/>' +
                '<path d="M79 15v6 M75 22h8"/>' +
                '<circle cx="108" cy="12" r="10"/>' +
                '<circle cx="108" cy="6.5" r="2.1" fill="#cfe2f5" stroke="none"/>' +
                '<circle cx="113" cy="10.5" r="2.1" fill="#cfe2f5" stroke="none"/>' +
                '<circle cx="111" cy="16.5" r="2.1" fill="#cfe2f5" stroke="none"/>' +
                '<circle cx="105" cy="16.5" r="2.1" fill="#cfe2f5" stroke="none"/>' +
                '<circle cx="103" cy="10.5" r="2.1" fill="#cfe2f5" stroke="none"/>' +
                '<circle cx="108" cy="12" r="1.6" fill="#cfe2f5" stroke="none"/>' +
                '</g>';
            img.replaceWith(svg);
        });

        applyDarkBadges();

        document.querySelectorAll('table.forumline').forEach(function (tbl) {
            if (tbl.textContent.indexOf('Объявления форума') !== -1) {
                tbl.classList.add('nnm-announce');
            }
        });
        document.querySelectorAll('tr').forEach(function (tr) {
            if (tr.querySelector('a[style*="font-size: 14px" i][style*="color:" i]')) {
                tr.classList.add('nnm-announce');
            }
        });
    }

    fixIndexBlocks();
    setTimeout(fixIndexBlocks, 400);
    setTimeout(fixIndexBlocks, 1500);

    /* Free Leech: при каждой загрузке страницы проверяем любой релиз.
       Если фрилич активен, все статусные иконки на странице становятся
       аккуратным FL-чипом; в карточке самой раздачи остаётся её
       настоящий статус, а под «Скачать» появляется своя кнопка FREE LEECH.
       Подмена только через src исходного <img> — без сдвигов и переносов. */
    var NNM_DARK_FL = false;
    var NNM_DARK_FL_CHECKED = false;

    function nnmDarkIsOwnReleaseStatus(img) {
        var node = img.parentElement;
        var table = null;
        var inSimilar = false;
        while (node) {
            if (!table && node.tagName === 'TABLE' && node.classList.contains('btTbl')) table = node;
            if (node.classList && (node.classList.contains('sim') || node.classList.contains('spoiler-body'))) inSimilar = true;
            node = node.parentElement;
        }
        if (!table || inSimilar) return false;
        var row = img.parentElement;
        while (row && row.tagName !== 'TR') row = row.parentElement;
        return !!row && /Торрент\s*:/i.test(row.textContent);
    }

    function applyDarkBadges() {
        if (!window.matchMedia('(prefers-color-scheme: dark)').matches) return;

        var darkBadges = {
            usual: NNM_DARK_USUAL_SVG,
            bronze: NNM_DARK_BRONZE_SVG,
            silver: NNM_DARK_SILVER_SVG,
            gold: NNM_DARK_GOLD_SVG,
            platinum: NNM_DARK_FREE_SVG
        };
        document.querySelectorAll('img').forEach(function (img) {
            var src = (img.getAttribute('src') || '');
            var lower = src.toLowerCase();
            var alt = (img.getAttribute('alt') || '').toLowerCase();

            /* Кнопка Free Leech под «Скачать» в карточке раздачи */
            if (lower.indexOf('freeleech.gif') !== -1 || alt === 'free leech' ||
                img.getAttribute('data-nnm-dark-badge') === 'freeleech-btn') {
                if (src !== NNM_DARK_FREELEECH_BTN_SVG) {
                    img.setAttribute('src', NNM_DARK_FREELEECH_BTN_SVG);
                    img.setAttribute('data-nnm-dark-badge', 'freeleech-btn');
                }
                return;
            }

            /* Магнит 42×48 рядом/под кнопкой Free Leech */
            if (lower.indexOf('magnet48.png') !== -1 ||
                img.getAttribute('data-nnm-dark-badge') === 'magnet-btn') {
                if (src !== NNM_DARK_MAGNET_BTN_SVG) {
                    img.setAttribute('src', NNM_DARK_MAGNET_BTN_SVG);
                    img.setAttribute('data-nnm-dark-badge', 'magnet-btn');
                }
                return;
            }

            var badge = img.getAttribute('data-nnm-dark-badge');
            if (badge && lower.indexOf('data:image/svg+xml') !== -1) {
                /* FL мог подгрузиться асинхронно уже после первой отрисовки;
                   трогаем только статусные чипы, не кнопки и не бабочку */
                if (NNM_DARK_FL && /^(usual|bronze|silver|gold|platinum)$/.test(badge) &&
                    !nnmDarkIsOwnReleaseStatus(img)) {
                    img.setAttribute('src', NNM_DARK_FL_SVG);
                    img.setAttribute('data-nnm-dark-badge', 'fl');
                }
                return;
            }

            /* Статус берём и из имени GIF, и из title обёртки (когда сайт отдаёт
               общий gold.gif для бронзы/серебра/золота) */
            var kind = null;
            if (lower.indexOf('platinum.gif') !== -1) kind = 'platinum';
            else if (lower.indexOf('bronze.gif') !== -1) kind = 'bronze';
            else if (lower.indexOf('silver.gif') !== -1) kind = 'silver';
            else if (lower.indexOf('gold.gif') !== -1) kind = 'gold';
            else return;

            if (kind === 'gold') {
                var hint = (img.getAttribute('title') || '') + ' ' + (img.getAttribute('alt') || '');
                var node = img.parentElement;
                for (var i = 0; node && i < 3; i++) {
                    hint += ' ' + (node.getAttribute('title') || '');
                    node = node.parentElement;
                }
                if (/бронз/i.test(hint)) kind = 'bronze';
                else if (/серебр/i.test(hint)) kind = 'silver';
                else if (/платин/i.test(hint)) kind = 'platinum';
                else {
                    /* сайт часто отдаёт один gold.gif на все статусы —
                       уточняем по выбранному фильтру «Статус раздачи» */
                    var sds = document.querySelector('select[name="sds"]');
                    var v = sds ? sds.value : '';
                    if (v === '0') kind = 'usual';
                    else if (v === '2') kind = 'silver';
                    else if (v === '3') kind = 'bronze';
                }
            }

            var target = darkBadges[kind];
            if (NNM_DARK_FL && !nnmDarkIsOwnReleaseStatus(img)) {
                target = NNM_DARK_FL_SVG;
                kind = 'fl';
            }
            if (src !== target) {
                img.setAttribute('src', target);
                img.setAttribute('data-nnm-dark-badge', kind);
            }
        });

        /* Лишний &nbsp; перед magnet-ссылкой сдвигал кнопку вправо:
           убираем его, чтобы все три кнопки стояли строго по центру */
        document.querySelectorAll('a[href^="magnet:"]').forEach(function (a) {
            var prev = a.previousSibling;
            if (prev && prev.nodeType === 3 && /^[\s\u00a0]+$/.test(prev.nodeValue)) {
                prev.nodeValue = '';
            }
        });
    }

    function nnmDarkFetchFreeLeech(url) {
        return fetch(url, { credentials: 'same-origin' })
            .then(function (r) { return r.ok ? r.text() : ''; })
            .then(function (html) {
                return /freeleech\.gif/i.test(html) || /во время Free Leech/i.test(html);
            })
            .catch(function () { return false; });
    }

    function checkDarkFreeLeech() {
        if (NNM_DARK_FL_CHECKED) return;
        if (!window.matchMedia('(prefers-color-scheme: dark)').matches) return;
        NNM_DARK_FL_CHECKED = true;

        var localFl = document.querySelector('img[src*="freeleech.gif"], img[alt="Free Leech"]');
        if (localFl || /во время Free Leech/i.test(document.body ? document.body.textContent : '')) {
            NNM_DARK_FL = true;
            applyDarkBadges();
            return;
        }

        /* Своей раздачи с FL на странице нет — проверяем любой релиз
           с этой страницы на том же домене (с учётом сессии пользователя) */
        var candidates = [];
        function addLinks(selector, limit) {
            document.querySelectorAll(selector).forEach(function (a) {
                if (candidates.length >= limit) return;
                var h = a.getAttribute('href') || '';
                if (/viewtopic\.php\?t=\d+/.test(h) && candidates.indexOf(h) === -1) candidates.push(h);
            });
        }
        addLinks('.sim a[href*="viewtopic.php?t="], a.dupz[href*="viewtopic.php?t="]', 2);
        addLinks('tr.prow1 a[href*="viewtopic.php?t="], tr.prow2 a[href*="viewtopic.php?t="], a.topictitle[href*="viewtopic.php?t="]', 2);
        addLinks('a[href*="viewtopic.php?t="]', 2);
        if (!candidates.length) return;

        var idx = 0;
        function next() {
            if (idx >= candidates.length) return;
            var url = new URL(candidates[idx++], location.href).href;
            nnmDarkFetchFreeLeech(url).then(function (found) {
                if (found) {
                    NNM_DARK_FL = true;
                    applyDarkBadges();
                } else {
                    next();
                }
            });
        }
        next();
    }

    applyDarkBadges();
    setTimeout(applyDarkBadges, 400);
    setTimeout(applyDarkBadges, 1500);
    checkDarkFreeLeech();
    setTimeout(checkDarkFreeLeech, 400);

    /* Бабочка «Наверх» (#topcontrol, up1.gif) — тёмная векторная плашка */
    function fixBackToTopButterfly() {
        if (!window.matchMedia('(prefers-color-scheme: dark)').matches) return;
        document.querySelectorAll('#topcontrol img[src*="up1.gif"]').forEach(function (img) {
            if (img.getAttribute('src') === NNM_DARK_BUTTERFLY_SVG) return;
            img.setAttribute('src', NNM_DARK_BUTTERFLY_SVG);
            img.setAttribute('data-nnm-dark-badge', 'butterfly');
        });
    }

    fixBackToTopButterfly();
    setTimeout(fixBackToTopButterfly, 400);
    setTimeout(fixBackToTopButterfly, 1500);


    // Заменяем голубые GIF «Скачать torrent / magnet» на странице портала тёмными кнопками
    function stylePortalDownloadButtons() {
        if (!window.matchMedia('(prefers-color-scheme: dark)').matches) return;
        document.querySelectorAll('a img.tit-top').forEach(function (img) {
            var src = (img.getAttribute('src') || '').toLowerCase();
            var isMag = src.indexOf('pdlmag.gif') !== -1;
            var isTor = src.indexOf('pdltor.gif') !== -1;
            if (!isMag && !isTor) return;
            var a = img.parentElement;
            if (!a || a.querySelector('.nnm-portal-dl')) return;

            var btn = document.createElement('span');
            btn.className = 'nnm-portal-dl ' + (isMag ? 'nnm-portal-magnet' : 'nnm-portal-torrent');
            btn.innerHTML = isMag
                ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2v6a5 5 0 0 0 10 0V2h-3v6a2 2 0 0 1-4 0V2H3z" fill="currentColor"/></svg><span class="nnm-portal-dl-label"><span>СКАЧАТЬ</span><small>magnet</small></span>'
                : '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1v9m0 0l-3-3m3 3l3-3M2 12.5v2h12v-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="nnm-portal-dl-label"><span>СКАЧАТЬ</span><small>torrent</small></span>';
            img.replaceWith(btn);
        });
    }

    stylePortalDownloadButtons();
    setTimeout(stylePortalDownloadButtons, 400);
    setTimeout(stylePortalDownloadButtons, 1500);

    /* Плашки статуса Online / Offline в профиле и карточке автора */
    function fixOnlineStatus() {
        try {
        if (!document.body) return;
        if (!window.matchMedia('(prefers-color-scheme: dark)').matches) return;

        function makeBadge(isOnline) {
            var badge = document.createElement('span');
            badge.className = 'nnm-status-badge ' + (isOnline ? 'nnm-status-online' : 'nnm-status-offline');
            badge.textContent = isOnline ? 'Online' : 'Offline';
            return badge;
        }

        /* Разворачиваем вложенные плашки, если они уже появились */
        document.querySelectorAll('.nnm-status-badge').forEach(function (badge) {
            if (badge.querySelector('.nnm-status-badge')) {
                badge.textContent = badge.classList.contains('nnm-status-offline') ? 'Offline' : 'Online';
            }
        });

        document.querySelectorAll('img').forEach(function (img) {
            if (img.parentElement && img.parentElement.classList &&
                img.parentElement.classList.contains('nnm-status-badge')) return;
            var src = (img.getAttribute('src') || '').toLowerCase();
            var alt = (img.getAttribute('alt') || '').toLowerCase();
            var title = (img.getAttribute('title') || '').toLowerCase();
            var isOnline = src.indexOf('online.gif') !== -1 || alt === 'online' || title === 'online';
            var isOffline = src.indexOf('offline') !== -1 || alt === 'offline' || title === 'offline';
            if (!isOnline && !isOffline) return;
            if (img.parentElement && img.parentElement.querySelector('.nnm-status-badge')) return;
            img.replaceWith(makeBadge(isOnline));
        });

        if (!document.body) return;
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        var nodes = [];
        while (walker.nextNode()) {
            var node = walker.currentNode;
            var text = (node.nodeValue || '').trim();
            if (!/^(online|offline|онлайн|оффлайн)$/i.test(text)) continue;
            var parent = node.parentElement;
            if (!parent) continue;
            var skip = false;
            for (var anc = parent; anc && anc.nodeType === 1; anc = anc.parentElement) {
                var tag = anc.tagName.toLowerCase();
                if (tag === 'select' || tag === 'option' || tag === 'script' ||
                    tag === 'style' || tag === 'textarea' ||
                    (anc.className && anc.className.indexOf('nnm-status-badge') !== -1)) {
                    skip = true;
                    break;
                }
            }
            if (skip) continue;
            if ((parent.textContent || '').trim() !== text) continue;
            if (parent.querySelector('.nnm-status-badge')) continue;
            nodes.push({ node: node, online: /^(online|онлайн)$/i.test(text) });
        }
        nodes.forEach(function (item) {
            item.node.parentElement.replaceChild(makeBadge(item.online), item.node);
        });
        } catch (e) {}
    }

    /* Наложение градиента на правый край баннера (DOM-слой без :has()/::after) */
    function fixHeaderBannerFade() {
        try {
        if (!window.matchMedia('(prefers-color-scheme: dark)').matches) return;
        var img = document.querySelector('table.header a[href="/"] > img');
        if (!img) return;
        var a = img.parentElement;
        if (a.querySelector('.nnm-banner-fade')) return;

        a.classList.add('nnm-banner-wrap');
        a.style.setProperty('position', 'relative', 'important');
        a.style.setProperty('display', 'inline-block', 'important');
        a.style.setProperty('line-height', '0', 'important');
        a.style.setProperty('vertical-align', 'top', 'important');

        var fade = document.createElement('span');
        fade.className = 'nnm-banner-fade';
        fade.setAttribute('aria-hidden', 'true');
        [
            ['position', 'absolute'],
            ['top', '0'],
            ['right', '0'],
            ['bottom', '0'],
            ['width', '22%'],
            ['pointer-events', 'none'],
            ['z-index', '1'],
            ['background', 'linear-gradient(to left, #26282b 0%, rgba(38,40,43,.94) 22%, rgba(38,40,43,.5) 60%, rgba(38,40,43,0) 100%)']
        ].forEach(function (pair) {
            fade.style.setProperty(pair[0], pair[1], 'important');
        });
        a.appendChild(fade);
        } catch (e) {}
    }

    fixHeaderBannerFade();
    setTimeout(fixHeaderBannerFade, 400);
    setTimeout(fixHeaderBannerFade, 1500);

    fixOnlineStatus();
    setTimeout(fixOnlineStatus, 400);
    setTimeout(fixOnlineStatus, 1500);

const replyBtns = document.querySelectorAll('a[href*="privmsg.php?mode=quote"]');
const buttonsBar = document.querySelector('td.catBottom[colspan="3"]');

if (replyBtns.length && buttonsBar) {
    const replyBtn = replyBtns[0];

    // Удаляем остальные дубли кнопки "Ответить"
    replyBtns.forEach((btn, index) => {
        if (index !== 0) {
            btn.remove();
        }
    });

    // Переносим единственную кнопку в левую часть панели
    buttonsBar.prepend(replyBtn);
    replyBtn.style.float = 'left';
    replyBtn.style.margin = '15px 0 0 3px';
}

    /* Блокировка рекламных iframe (vectra-pro.net и аналоги в div#xNNN) */
    function blockAdFrames() {
        document.querySelectorAll('iframe[src*="vectra-pro.net"], div[id^="x"] iframe').forEach(function (fr) {
            var src = fr.getAttribute('src') || '';
            var host = fr.parentElement;
            if (src.indexOf('vectra-pro.net') !== -1 || (host && /^x\d+$/.test(host.id))) {
                fr.removeAttribute('src');
                fr.src = 'about:blank';
                var box = host && /^x\d+$/.test(host.id) ? host : fr;
                if (box.parentNode) box.parentNode.removeChild(box);
            }
        });
    }
    blockAdFrames();
    setTimeout(blockAdFrames, 400);
    setTimeout(blockAdFrames, 1500);
    /* Блокировка баннеров между <!-- NNM-Club Ads Start --> ... <!-- NNM-Club Ads End --> и ссылок Amnezia */
    function blockAdBlocks() {
        if (!document.body) return;
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_COMMENT);
        var c;
        while ((c = walker.nextNode())) {
            if ((c.nodeValue || '').indexOf('NNM-Club Ads Start') === -1) continue;
            var n = c.nextSibling;
            while (n) {
                var next = n.nextSibling;
                if (n.nodeType === 8 && (n.nodeValue || '').indexOf('NNM-Club Ads End') !== -1) break;
                if (n.parentNode) n.parentNode.removeChild(n);
                n = next;
            }
        }
        document.querySelectorAll('img[src*="/img/ads/"], a[href*="amnezia"], a[href*="storage.googleapis.com/amnezia"]').forEach(function (el) {
            if (el.parentNode) el.parentNode.removeChild(el);
        });
        document.querySelectorAll('a').forEach(function (a) {
            var t = (a.textContent || '').toLowerCase();
            if (t.indexOf('amnezia') !== -1 || (t.indexOf('скидка') !== -1 && t.indexOf('vpn') !== -1)) {
                if (a.parentNode) a.parentNode.removeChild(a);
            }
        });
    }
    blockAdBlocks();
    setTimeout(blockAdBlocks, 400);
    setTimeout(blockAdBlocks, 1500);

    new MutationObserver(blockAdFrames).observe(document.documentElement || document, { childList: true, subtree: true });

    /* При @run-at document-start DOM ещё пуст — повторяем все DOM-правки
       сразу после разбора документа, не дожидаясь таймеров 400/1500 мс */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            fixInjectedWhiteBars();
            fixTelegramBadges();
            replaceFolderIcons();
            applyDarkBadges();
            fixIndexBlocks();
            checkDarkFreeLeech();
            fixBackToTopButterfly();
            stylePortalDownloadButtons();
            fixHeaderBannerFade();
            fixOnlineStatus();
        }, { once: true });
    }
})();
