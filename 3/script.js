const tooltip = document.getElementById("tooltip");
const buttons = document.querySelectorAll("button[data-tooltip]");

let tooltipTimeout;
const tooltipOffset = 10;

// Функция для позиционирования подсказки
function positionTooltip(button, text) {
  const buttonRect = button.getBoundingClientRect();

  tooltip.textContent = text;

  tooltip.style.opacity = "1";

  const tooltipRect = tooltip.getBoundingClientRect();

  tooltip.style.opacity = "0";

  // Проверяем, помещается ли подсказка сверху
  if (buttonRect.top > tooltipRect.height + tooltipOffset) {
    // Показываем сверху
    tooltip.style.top = `${buttonRect.top - tooltipRect.height - tooltipOffset}px`;
    tooltip.style.left = `${buttonRect.left + (buttonRect.width - tooltipRect.width) / 2}px`;
    tooltip.className = "tooltip top";
  } else {
    // Показываем снизу
    tooltip.style.top = `${buttonRect.bottom + tooltipOffset}px`;
    tooltip.style.left = `${buttonRect.left + (buttonRect.width - tooltipRect.width) / 2}px`;
    tooltip.className = "tooltip bottom";
  }
}

// Функция для показа подсказки
function showTooltip(button, text) {
  clearTimeout(tooltipTimeout);

  positionTooltip(button, text);

  tooltip.style.opacity = "1";
}

// Функция для скрытия подсказки
function hideTooltip() {
  tooltipTimeout = setTimeout(() => {
    tooltip.style.opacity = "0";
  }, 200);
}

// Добавляем обработчики для всех кнопок с data-tooltip
buttons.forEach((button) => {
  const tooltipText = button.getAttribute("data-tooltip");

  button.addEventListener("mouseenter", () => {
    showTooltip(button, tooltipText);
  });

  button.addEventListener("mouseleave", () => {
    hideTooltip();
  });

  button.addEventListener("focus", () => {
    showTooltip(button, tooltipText);
  });

  button.addEventListener("blur", () => {
    hideTooltip();
  });
});

// Обновляем позицию подсказки при прокрутке
window.addEventListener("scroll", () => {
  const activeButton = document.querySelector(
    "button[data-tooltip]:hover, button[data-tooltip]:focus",
  );

  if (activeButton && tooltip.style.opacity === "1") {
    const tooltipText = activeButton.getAttribute("data-tooltip");
    positionTooltip(activeButton, tooltipText);
  }
});
