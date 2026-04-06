const field = document.getElementById("footballField");
const ball = document.getElementById("footballBall");

const fieldRect = field.getBoundingClientRect();
const ballWidth = ball.offsetWidth;
const ballHeight = ball.offsetHeight;

// Функция для перемещения мяча в точку клика
function moveBallToClick(event) {
  const clickX = event.clientX - fieldRect.left;
  const clickY = event.clientY - fieldRect.top;

  const minX = ballWidth / 2;
  const maxX = fieldRect.width - ballWidth / 2;
  const minY = ballHeight / 2;
  const maxY = fieldRect.height - ballHeight / 2;

  const ballX = Math.max(minX, Math.min(clickX, maxX));
  const ballY = Math.max(minY, Math.min(clickY, maxY));

  ball.style.left = `${ballX - ballWidth / 2}px`;
  ball.style.top = `${ballY - ballHeight / 2}px`;
}

// Функция для обновления размеров поля при ресайзе
function updateFieldRect() {
  const rect = field.getBoundingClientRect();
  fieldRect.left = rect.left;
  fieldRect.top = rect.top;
  fieldRect.width = rect.width;
  fieldRect.height = rect.height;
}

field.addEventListener("click", moveBallToClick);

window.addEventListener("resize", updateFieldRect);

updateFieldRect();
