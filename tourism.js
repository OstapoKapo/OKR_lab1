
function greetUser() {
    alert('Ласкаво просимо до туристичної агенції!');
}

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

function showDeveloperInfo(surname, name, position = 'Web-розробник') {
    alert(`Розробник: ${surname} ${name}\nПосада: ${position}`);
}

function compareStrings() {
    let str1 = prompt('Введіть перший напрямок (місто/країна):');
    let str2 = prompt('Введіть другий напрямок (місто/країна):');
    if (str1 && str2) {
        let bigger = str1 > str2 ? str1 : str2;
        alert(`Більший за алфавітом: ${bigger}`);
    }
}

function changeBackgroundFor30s() {
    let oldBg = document.body.style.background;
    document.body.style.background = 'url(\'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80\') center/cover';
    setTimeout(() => {
        document.body.style.background = oldBg;
    }, 30000);
}
function redirectToThankYou() {
    location.href = 'https://travel.gov.ua/';
}

function updateTourInfo() {
    
    let info = document.getElementById('bottom');
    if (info) {
        // info.innerHTML = '<b>Новий тур: Єгипет, 7 днів, all inclusive!</b>';
        info.textContent = '<b>Новий тур: Єгипет, 7 днів, all inclusive!</b>';
    }
    
}
updateTourInfo()

function highlightGalleryItems() {
    let items = document.querySelectorAll('.gallery-image');
    items.forEach(item => {
        item.style.border = '2px solid orange';
        if (item.alt) {
            item.alt = '[HOT] ' + item.alt;
        }
    });
}
function addPromoBlock() {
    let promo = document.createElement('div');
    promo.className = 'promo';
    promo.textContent = 'Акція! Знижка 20% на всі тури до Туреччини!';
    document.body.prepend(promo);
}
addPromoBlock()
function removePromoBlock() {
    let promo = document.querySelector('.promo');
    if (promo) promo.remove();
}
removePromoBlock()
function replaceTourInfo() {
    let info = document.getElementById('bottom');
    if (info) {
        let newInfo = document.createElement('div');
        newInfo.textContent = 'Оновлена інформація про тури!';
        info.replaceWith(newInfo);
    }
    
}
 function writeWelcome() {
    document.write('<h2>Вітаємо у нашій туристичній агенції!</h2>');
}
