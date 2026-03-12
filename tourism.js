// --- Лабораторна №3: Mouse Events та Drag-and-Drop ---

// 1. Mouseover/mouseout для списку турів
window.addEventListener('DOMContentLoaded', function() {
    const tourList = document.getElementById('tour-mouse-list');
    if (tourList) {
        tourList.addEventListener('mouseover', function(e) {
            if (e.target.classList.contains('tour-mouse-item')) {
                e.target.style.background = '#ffe082';
                e.target.style.color = '#6d4c00';
            }
        });
        tourList.addEventListener('mouseout', function(e) {
            if (e.target.classList.contains('tour-mouse-item')) {
                // Повертаємо стиль, якщо миша пішла з елемента
                if (!e.relatedTarget || !e.relatedTarget.classList || !e.relatedTarget.classList.contains('tour-mouse-item')) {
                    e.target.style.background = '#fffde7';
                    e.target.style.color = '';
                }
            }
        });
    }

    // 2. Drag-and-drop для зображення туру
    const dragImg = document.getElementById('drag-img');
    const dragZone = document.getElementById('drag-zone');
    let offsetX, offsetY, isDragging = false;


    if (dragImg && dragZone) {
        // Вимикаємо стандартний drag для img
        dragImg.ondragstart = function() { return false; };
        dragImg.addEventListener('mousedown', function(e) {
            isDragging = true;
            dragImg.style.cursor = 'grabbing';
            offsetX = e.offsetX;
            offsetY = e.offsetY;
            document.body.style.userSelect = 'none';
        });

        document.addEventListener('mousemove', function(e) {
            if (isDragging) {
                let rect = dragZone.getBoundingClientRect();
                let x = e.clientX - rect.left - offsetX;
                let y = e.clientY - rect.top - offsetY;
                // Обмеження в межах dragZone
                x = Math.max(0, Math.min(x, rect.width - dragImg.offsetWidth));
                y = Math.max(0, Math.min(y, rect.height - dragImg.offsetHeight));
                dragImg.style.left = x + 'px';
                dragImg.style.top = y + 'px';
            }
        });

        document.addEventListener('mouseup', function(e) {
            if (isDragging) {
                isDragging = false;
                dragImg.style.cursor = 'grab';
                document.body.style.userSelect = '';
            }
        });
    }
});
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
