const GRID_SIZE = 30;
const INITIAL_SPEED = 200;
const MIN_SPEED = 10;
const SPEED_STEP = 2;

const board = document.getElementById('gameBoard');
const scoreEl = document.getElementById('score');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');

let snake = [];
let food = null;
let direction = { x: 1, y: 0 };
let inputQueue = [];
let gameInterval = null;
let score = 0;
let speed = INITIAL_SPEED;
let isRunning = false;
let isPaused = false;

const dirs = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
};

function initBoard() {
  board.innerHTML = '';

  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.dataset.x = String(x);
      cell.dataset.y = String(y);
      board.appendChild(cell);
    }
  }
}

function startGame() {
  clearInterval(gameInterval);
  gameInterval = null;

  snake = [
    { x: 2, y: 0 },
    { x: 1, y: 0 },
    { x: 0, y: 0 },
  ];

  direction = { x: 1, y: 0 };
  inputQueue = [];
  food = randomFood();
  score = 0;
  speed = INITIAL_SPEED;
  isRunning = true;
  isPaused = false;

  updateScore();
  draw();
  pauseBtn.textContent = '暫停';

  gameInterval = setInterval(gameLoop, speed);
}

function gameLoop() {
  if (!isRunning || isPaused) {
    return;
  }

  const newHead = moveSnake();

  if (isCollision(newHead)) {
    clearInterval(gameInterval);
    gameInterval = null;
    isRunning = false;
    isPaused = false;
    pauseBtn.textContent = '暫停';
    alert(`遊戲結束！最終分數：${score}`);
    return;
  }

  snake.unshift(newHead);

  if (!handleFood(newHead)) {
    snake.pop();
  }

  draw();
}

function moveSnake() {
  const nextDirection = getNextDirection();
  direction = nextDirection;

  const head = snake[0];
  const wrapped = wrapPosition({
    x: head.x + direction.x,
    y: head.y + direction.y,
  });

  return wrapped;
}

function getNextDirection() {
  let candidate = direction;

  while (inputQueue.length > 0) {
    const queued = inputQueue.shift();

    if (!isOppositeDirection(queued, candidate)) {
      candidate = queued;
      break;
    }
  }

  return candidate;
}

function wrapPosition({ x, y }) {
  let wrappedX = x;
  let wrappedY = y;

  if (wrappedX < 0) wrappedX = GRID_SIZE - 1;
  if (wrappedX >= GRID_SIZE) wrappedX = 0;
  if (wrappedY < 0) wrappedY = GRID_SIZE - 1;
  if (wrappedY >= GRID_SIZE) wrappedY = 0;

  return { x: wrappedX, y: wrappedY };
}

function isCollision(head) {
  return snake.some((segment) => segment.x === head.x && segment.y === head.y);
}

function handleFood(head) {
  if (head.x !== food.x || head.y !== food.y) {
    return false;
  }

  score += 1;
  updateScore();

  speed = Math.max(MIN_SPEED, speed - SPEED_STEP);
  food = randomFood();

  clearInterval(gameInterval);
  gameInterval = setInterval(gameLoop, speed);

  return true;
}

function randomFood() {
  const occupied = new Set(snake.map((segment) => `${segment.x},${segment.y}`));
  const candidates = [];

  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      const key = `${x},${y}`;
      if (!occupied.has(key)) {
        candidates.push({ x, y });
      }
    }
  }

  if (candidates.length === 0) {
    return { x: 0, y: 0 };
  }

  const randomIndex = Math.floor(Math.random() * candidates.length);
  return candidates[randomIndex];
}

function clearBoard() {
  board.querySelectorAll('.cell').forEach((cell) => {
    cell.classList.remove('snake', 'food');
  });
}

function drawSnake() {
  snake.forEach((segment) => {
    const cell = board.querySelector(`[data-x="${segment.x}"][data-y="${segment.y}"]`);
    if (cell) {
      cell.classList.add('snake');
    }
  });
}

function drawFood() {
  const cell = board.querySelector(`[data-x="${food.x}"][data-y="${food.y}"]`);
  if (cell) {
    cell.classList.add('food');
  }
}

function draw() {
  clearBoard();
  drawFood();
  drawSnake();
}

function togglePause() {
  if (!isRunning) {
    return;
  }

  isPaused = !isPaused;
  pauseBtn.textContent = isPaused ? '繼續' : '暫停';
}

function updateScore() {
  scoreEl.textContent = `分數：${score}`;
}

function isOppositeDirection(next, current) {
  return next.x + current.x === 0 && next.y + current.y === 0;
}

function handleKey(event) {
  const newDir = dirs[event.code];

  if (!newDir || !isRunning || isPaused) {
    return;
  }

  const queueTail = inputQueue[inputQueue.length - 1] || direction;
  if (isOppositeDirection(newDir, queueTail)) {
    return;
  }

  inputQueue.push(newDir);
}

window.addEventListener('keydown', handleKey);
startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', togglePause);

initBoard();
