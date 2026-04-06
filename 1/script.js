// Получаем кнопку "Вверх"
const scrollToTopBtn = document.getElementById('scrollToTopBtn');

// Функция для проверки прокрутки и показа/скрытия кнопки
function toggleScrollButton() {
    // window.scrollY - текущая позиция прокрутки от верха страницы
    if (window.scrollY > 100) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
}

// Функция для плавной прокрутки к верху страницы
function scrollToTop() {
    // метод для прокрутки страницы
    window.scrollTo({
        top: 0,
        behavior: 'smooth' 
    });
}

// обработчик события прокрутки
window.addEventListener('scroll', toggleScrollButton);

//обработчик клика на кнопку
scrollToTopBtn.addEventListener('click', scrollToTop);

// Вызываем функцию при загрузке страницы для начального состояния
toggleScrollButton();