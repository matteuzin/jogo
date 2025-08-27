const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");

const box = 20;
let snake;
let direction;
let food;
let score;
let game;

function startGame() {
  snake = [{ x: 9 * box, y: 10 * box }];
  direction = null;
  score = 0;
  scoreEl.textContent = score;

  food = {
    x: Math.floor(Math.random() * (canvas.width / box)) * box,
    y: Math.floor(Math.random() * (canvas.height / box)) * box
  };

  clearInterval(game);
  game = setInterval(draw, 180);
}

// 🔹 Teclado
document.addEventListener("keydown", event => {
  if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

// 🔹 Controles Touch
document.getElementById("btnUp").addEventListener("click", () => {
  if (direction !== "DOWN") direction = "UP";
});
document.getElementById("btnDown").addEventListener("click", () => {
  if (direction !== "UP") direction = "DOWN";
});
document.getElementById("btnLeft").addEventListener("click", () => {
  if (direction !== "RIGHT") direction = "LEFT";
});
document.getElementById("btnRight").addEventListener("click", () => {
  if (direction !== "LEFT") direction = "RIGHT";
});

restartBtn.addEventListener("click", startGame);

function draw() {
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, "#0f0f0f");
  gradient.addColorStop(1, "#1c1c1c");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < snake.length; i++) {
    let hue = (i * 15) % 360;
    ctx.fillStyle = i === 0 ? "lime" : `hsl(${hue}, 70%, 50%)`;
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
    ctx.strokeStyle = "#000";
    ctx.strokeRect(snake[i].x, snake[i].y, box, box);
  }

  const appleGradient = ctx.createRadialGradient(
    food.x + box/2, food.y + box/2, 3,
    food.x + box/2, food.y + box/2, box/2
  );
  appleGradient.addColorStop(0, "yellow");
  appleGradient.addColorStop(1, "red");

  ctx.fillStyle = appleGradient;
  ctx.beginPath();
  ctx.arc(food.x + box/2, food.y + box/2, box/2 - 2, 0, Math.PI * 2);
  ctx.fill();

  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (direction === "LEFT") snakeX -= box;
  if (direction === "UP") snakeY -= box;
  if (direction === "RIGHT") snakeX += box;
  if (direction === "DOWN") snakeY += box;

  if (snakeX === food.x && snakeY === food.y) {
    score++;
    scoreEl.textContent = score;

    food = {
      x: Math.floor(Math.random() * (canvas.width / box)) * box,
      y: Math.floor(Math.random() * (canvas.height / box)) * box
    };
  } else {
    snake.pop();
  }

  const newHead = { x: snakeX, y: snakeY };

  if (
    snakeX < 0 || snakeY < 0 ||
    snakeX >= canvas.width || snakeY >= canvas.height ||
    collision(newHead, snake)
  ) {
    clearInterval(game);
    alert("💀 Game Over! Sua pontuação: " + score);
  }

  snake.unshift(newHead);
}

function collision(head, array) {
  for (let i = 0; i < array.length; i++) {
    if (head.x === array[i].x && head.y === array[i].y) {
      return true;
    }
  }
  return false;
}

startGame();
