// 1. Обробка події кліку для зміни теми сайту та контрасту тексту
const themeBtn = document.getElementById('themeToggleBtn');

if (themeBtn) {
    themeBtn.addEventListener('click', function () {
        document.body.classList.toggle('dark-theme');

        // Перевірка стану та вивід інформації у консоль браузера (Завдання №2)
        if (document.body.classList.contains('dark-theme')) {
            themeBtn.textContent = 'Світла тема';
            console.log('Статус: Активовано темну тему.');
        } else {
            themeBtn.textContent = 'Змінити тему';
            console.log('Статус: Активовано світлу тему.');
        }
    });
}

// 2. Динамічне створення елемента на сторінці (Завдання №1)
const container = document.querySelector('.container');

if (container) {
    const infoBanner = document.createElement('div');
    infoBanner.textContent = '🚀 Доступний для нових фріланс-проєктів у 2026 році!';
    infoBanner.style.marginTop = '35px';
    infoBanner.style.padding = '15px';
    infoBanner.style.textAlign = 'center';
    infoBanner.style.borderRadius = '8px';
    infoBanner.style.backgroundColor = 'rgba(56, 189, 248, 0.15)';
    infoBanner.style.border = '1px solid #38bdf8';
    infoBanner.style.fontWeight = '600';

    container.appendChild(infoBanner);
    console.log('Динамічний елемент успішно додано на сторінку.');
}