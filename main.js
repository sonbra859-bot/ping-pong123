
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const paddleWidth = 15, paddleHeight = 100, ballSize = 15;

let leftPaddle = { x: 20, y: canvas.height/2 - paddleHeight/2, dy: 0 };
let rightPaddle = { x: canvas.width - 35, y: canvas.height/2 - paddleHeight/2, dy: 0 };
let ball = { x: canvas.width/2, y: canvas.height/2, dx: 5, dy: 3 };

let score = { left: 0, right: 0 };

// Control de paletas
const keys = {};
document.addEventListener('keydown', e => keys[e.key] = true);
document.addEventListener('keyup', e => keys[e.key] = false);

function movePaddles() {
  // Jugador izquierdo (W/S)
  if (keys['w'] && leftPaddle.y > 0) leftPaddle.y -= 8;
  if (keys['s'] && leftPaddle.y < canvas.height - paddleHeight) leftPaddle.y += 8;

  // Jugador derecho (ArrowUp/ArrowDown)
  if (keys['ArrowUp'] && rightPaddle.y > 0) rightPaddle.y -= 8;
  if (keys['ArrowDown'] && rightPaddle.y < canvas.height - paddleHeight) rightPaddle.y += 8;
}

// Dibujar paletas y bola
function draw() {
  // Fondo con efecto futurista
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.fillRect(0,0,canvas.width,canvas.height);

  // Paletas
  ctx.fillStyle = '#0ff';
  ctx.fillRect(leftPaddle.x, leftPaddle.y, paddleWidth, paddleHeight);
  ctx.fillRect(rightPaddle.x, rightPaddle.y, paddleWidth, paddleHeight);

  // Bola con efecto neón
  ctx.fillStyle = '#0ff';
  ctx.shadowColor = '#0ff';
  ctx.shadowBlur = 20;
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ballSize, 0, Math.PI*2);
  ctx.fill();
  ctx.shadowBlur = 0;
}

// Actualizar posición de la bola
function updateBall() {
  ball.x += ball.dx;
  ball.y += ball.dy;

  // Rebote superior/inferior
  if (ball.y - ballSize < 0 || ball.y + ballSize > canvas.height) ball.dy *= -1;

  // Rebote paletas
  if (ball.x - ballSize < leftPaddle.x + paddleWidth &&
      ball.y > leftPaddle.y && ball.y < leftPaddle.y + paddleHeight) {
    ball.dx *= -1.1; // velocidad aumenta
  }

  if (ball.x + ballSize > rightPaddle.x &&
      ball.y > rightPaddle.y && ball.y < rightPaddle.y + paddleHeight) {
    ball.dx *= -1.1;
  }

  // Puntaje
  if (ball.x - ballSize < 0) { score.right++; resetBall(); }
  if (ball.x + ballSize > canvas.width) { score.left++; resetBall(); }

  document.getElementById('score').textContent = `${score.left} : ${score.right}`;
}

function resetBall() {
  ball.x = canvas.width/2;
  ball.y = canvas.height/2;
  ball.dx = Math.random() > 0.5 ? 5 : -5;
  ball.dy = (Math.random() * 4 - 2);
}

function gameLoop() {
  movePaddles();
  updateBall();
  draw();
  requestAnimationFrame(gameLoop);
}

// Iniciar juego
gameLoop();