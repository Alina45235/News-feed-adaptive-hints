const newsData = [
  {
    id: 1,
    title: "Новости технологий",
    content:
      "Компания Apple анонсировала новую линейку смартфонов с улучшенной камерой и более мощным процессором. Ожидается, что устройства поступят в продажу в следующем месяце.",
    date: "15 апреля 2024",
  },
  {
    id: 2,
    title: "Кибербезопасность",
    content:
      "Эксперты предупреждают о новой волне кибератак, направленных на финансовые учреждения. Рекомендуется обновить системы защиты и усилить меры безопасности.",
    date: "14 апреля 2024",
  },
  {
    id: 3,
    title: "Искусственный интеллект",
    content:
      "Ученые разработали новую модель ИИ, способную диагностировать заболевания по медицинским снимкам с точностью 98%. Технология может революционизировать медицину.",
    date: "13 апреля 2024",
  },
  {
    id: 4,
    title: "Космические исследования",
    content:
      "NASA объявило о планах новой миссии на Марс. Запуск запланирован на 2026 год, целью является поиск следов древней жизни на красной планете.",
    date: "12 апреля 2024",
  },
  {
    id: 5,
    title: "Экологические инициативы",
    content:
      "Евросоюз утвердил новый пакет мер по борьбе с изменением климата. Страны обязались сократить выбросы CO2 на 55% к 2030 году.",
    date: "11 апреля 2024",
  },
  {
    id: 6,
    title: "Финансовые рынки",
    content:
      "Фондовые рынки демонстрируют устойчивый рост на фоне положительных экономических данных. Индекс Dow Jones достиг исторического максимума.",
    date: "10 апреля 2024",
  },
  {
    id: 7,
    title: "Образование будущего",
    content:
      "Университеты внедряют смешанные форматы обучения, сочетающие онлайн и офлайн занятия. Исследования показывают повышение эффективности такого подхода.",
    date: "9 апреля 2024",
  },
  {
    id: 8,
    title: "Стартап экосистема",
    content:
      "Венчурные инвесторы вложили рекордные $150 млрд в технологические стартапы за первый квартал 2024 года. Наибольший интерес вызывают AI и биотехнологии.",
    date: "8 апреля 2024",
  },
  {
    id: 9,
    title: "Цифровая трансформация",
    content:
      "Более 70% компаний ускорили цифровую трансформацию из-за изменений на рынке. Основные инвестиции направляются в облачные технологии и автоматизацию.",
    date: "7 апреля 2024",
  },
  {
    id: 10,
    title: "Будущее работы",
    content:
      "Исследование показывает, что 40% сотрудников предпочитают гибридный режим работы. Компании адаптируют офисные пространства под новые потребности.",
    date: "6 апреля 2024",
  },
];

const newsContainer = document.getElementById("newsContainer");
const loadingIndicator = document.getElementById("loadingIndicator");
const endMessage = document.getElementById("endMessage");

let loadedCount = 0;
const itemsPerLoad = 3;
let isLoading = false;

// Функция для создания элемента новости
function createNewsElement(news) {
  const newsElement = document.createElement("article");
  newsElement.className = "news-item";
  newsElement.innerHTML = `
        <h2 class="news-title">${news.title}</h2>
        <p class="news-content">${news.content}</p>
        <p class="news-date">${news.date}</p>
    `;
  return newsElement;
}

// Функция для загрузки новостей
function loadMoreNews() {
  if (isLoading || loadedCount >= newsData.length) return;

  isLoading = true;
  loadingIndicator.style.display = "block";

  setTimeout(() => {
    const nextNews = newsData.slice(loadedCount, loadedCount + itemsPerLoad);

    nextNews.forEach((news) => {
      const newsElement = createNewsElement(news);
      newsContainer.appendChild(newsElement);
    });

    loadedCount += nextNews.length;

    if (loadedCount >= newsData.length) {
      endMessage.style.display = "block";
    }

    isLoading = false;
    loadingIndicator.style.display = "none";
  }, 800);
}

// Функция для проверки, достигнут ли конец страницы
function checkScroll() {
  const scrollPosition =
    window.innerHeight + document.documentElement.scrollTop;
  const pageHeight = document.documentElement.offsetHeight;

  if (
    scrollPosition >= pageHeight - 100 &&
    !isLoading &&
    loadedCount < newsData.length
  ) {
    loadMoreNews();
  }
}

// Функция для начальной загрузки новостей
function initialLoad() {
  const initialNews = newsData.slice(0, itemsPerLoad);

  initialNews.forEach((news) => {
    const newsElement = createNewsElement(news);
    newsContainer.appendChild(newsElement);
  });

  loadedCount = initialNews.length;
}

window.addEventListener("scroll", checkScroll);

let scrollTimeout;
window.addEventListener("scroll", () => {
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(checkScroll, 100);
});

initialLoad();

setTimeout(checkScroll, 500);
