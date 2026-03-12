// --- Лабораторна №2: Події миші, список, меню, поведінка ---

// 1. Події миші
function mouseAttrHandler(e) {
    alert('Клік по кнопці через атрибут!');
}

// Через властивість
window.onload = function() {
    // Кнопка через властивість
    document.getElementById('mouse-prop-btn').onclick = function(e) {
        alert('Клік по кнопці через властивість!');
    };

    // Кілька обробників через addEventListener
    let multiBtn = document.getElementById('mouse-multi-btn');
    function handler1() { alert('Перший обробник!'); }
    function handler2() { alert('Другий обробник!'); }
    multiBtn.addEventListener('click', handler1);
    multiBtn.addEventListener('click', handler2);

    // Об'єкт-обробник з handleEvent
    let objHandler = {
        handleEvent(event) {
            alert('Обробник-обʼєкт! Елемент: ' + event.currentTarget.tagName);
        }
    };
    let objBtn = document.getElementById('mouse-object-btn');
    objBtn.addEventListener('click', objHandler);

    // Видалення обробника
    let removeBtn = document.getElementById('mouse-remove-btn');
    function toRemove() { alert('Цей обробник буде видалено після кліку!'); }
    removeBtn.addEventListener('click', toRemove);
    removeBtn.addEventListener('click', function removeHandler() {
        removeBtn.removeEventListener('click', toRemove);
        alert('Обробник видалено!');
    }, { once: true });

    // 2. Список: підсвічування через event.target
    let tourList = document.getElementById('tour-list');
    tourList.onclick = function(e) {
        if (e.target.tagName === 'LI') {
            // Знімаємо підсвічування з усіх
            Array.from(tourList.children).forEach(li => li.style.background = '');
            // Підсвічуємо вибраний
            e.target.style.background = '#ffe082';
        }
    };

    // 3. Меню з data-*
    document.getElementById('menu').onclick = function(e) {
        if (e.target.tagName === 'BUTTON') {
            let action = e.target.dataset.action;
            if (action === 'greet') greetUser();
            if (action === 'tour-dialog') userTourDialog();
            if (action === 'change-bg') changeBackgroundFor30s();
            if (action === 'promo') addPromoBlock();
        }
    };

    // 4. Поведінка через data-behavior
    document.body.addEventListener('click', function(e) {
        if (e.target.dataset.behavior === 'highlight') {
            document.getElementById('main-title').style.background = '#ffd54f';
        }
        if (e.target.dataset.behavior === 'removePromo') {
            removePromoBlock();
        }
    });
};
// tourism.js
// Лабораторна робота: інтеграція JS-функцій у тематику туристичної агенції

// 1. Вітання користувача (index.html)
function greetUser() {
    alert('Ласкаво просимо до туристичної агенції!');
}

// 2. Діалог з користувачем для підбору туру (index.html)
function userTourDialog() {
    let name = prompt('Як вас звати?');
    if (!name) return;
    let country = prompt('Яку країну ви хочете відвідати?');
    if (!country) return;
    let days = prompt('На скільки днів плануєте поїздку?');
    if (!days || isNaN(days)) return;
    let budget = prompt('Який у вас бюджет на подорож?');
    if (!budget || isNaN(budget)) return;
    let confirmTour = confirm(`Підтвердити підбір туру до ${country} на ${days} днів з бюджетом ${budget} грн?`);
    if (confirmTour) {
        alert(`Дякуємо, ${name}! Наш менеджер зв'яжеться з вами для підбору туру.`);
    } else {
        alert('Ви скасували підбір туру.');
    }
}
// 3. Вивід інформації про розробника (about.html)
function showDeveloperInfo(surname, name, position = 'Web-розробник') {
    alert(`Розробник: ${surname} ${name}\nПосада: ${position}`);
}

// 4. Порівняння двох рядків (gallery.html)
function compareStrings() {
    let str1 = prompt('Введіть перший напрямок (місто/країна):');
    let str2 = prompt('Введіть другий напрямок (місто/країна):');
    if (str1 && str2) {
        let bigger = str1 > str2 ? str1 : str2;
        alert(`Більший за алфавітом: ${bigger}`);
    }
}

// 5. Зміна фону сторінки на 30 секунд (index.html)
function changeBackgroundFor30s() {
    let oldBg = document.body.style.background;
    document.body.style.background = 'url(\'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80\') center/cover';
    setTimeout(() => {
        document.body.style.background = oldBg;
    }, 30000);
}
// 6. Перенаправлення через location (contacts.html)
function redirectToThankYou() {
    location.href = 'https://travel.gov.ua/'; // або на вашу сторінку "Дякуємо"
}

// 7. Робота з DOM (index.html, gallery.html)
// getElementById, innerHTML, outerHTML, textContent
function updateTourInfo() {
    
    let info = document.getElementById('bottom');
    if (info) {
        info.innerHTML = '<b>Новий тур: Єгипет, 7 днів, all inclusive!</b>';
    }
}

// querySelectorAll, nodeValue/data
// gallery.html
function highlightGalleryItems() {
    let items = document.querySelectorAll('.gallery-image');
    items.forEach(item => {
        item.style.border = '2px solid orange';
        // Додаємо alt-текст як підпис
        if (item.alt) {
            item.alt = '[HOT] ' + item.alt;
        }
    });
}
// 8. Динамічні зміни через createElement, createTextNode, append, prepend, after, replaceWith, remove (index.html)
function addPromoBlock() {
    // index.html
    let promo = document.createElement('div');
    promo.className = 'promo';
    promo.textContent = 'Акція! Знижка 20% на всі тури до Туреччини!';
    document.body.prepend(promo);
}
function removePromoBlock() {
    // index.html
    let promo = document.querySelector('.promo');
    if (promo) promo.remove();
}

function replaceTourInfo() {
    // index.html
    let info = document.getElementById('bottom');
    if (info) {
        let newInfo = document.createElement('div');
        newInfo.textContent = 'Оновлена інформація про тури!';
        info.replaceWith(newInfo);
    }
    
}

// gallery.html
function addReviewAfterGallery() {
    let lastImg = document.querySelectorAll('.gallery-image');
    if (lastImg.length > 0) {
        let review = document.createElement('div');
        review.textContent = 'Відгук: Все сподобалось, рекомендую!';
        lastImg[lastImg.length - 1].after(review);
    }
}
// document.write (index.html)
function writeWelcome() {
    document.write('<h2>Вітаємо у нашій туристичній агенції!</h2>');
}
