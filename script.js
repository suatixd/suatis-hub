let currentGame = "";
let score = 0;
let time = 15;
let timer;
let correctAnswer = 0;

/* SCREEN SWITCH */
function show(id) {
  document.querySelectorAll(".screen")
    .forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

/* MENU */
function backMenu() {
  clearInterval(timer);
  show("menu");
}

/* INSTAGRAM */
function openIG() {
  window.open("https://instagram.com/af1_swety", "_blank");
}

/* CHRISTMAS MODE */
const toggle = document.getElementById("christmasToggle");
toggle.addEventListener("change", () => {
  document.body.className = toggle.checked ? "christmas" : "normal";
});

/* REFLEX GAME */
function startReflex() {
  currentGame = "reflex";
  score = 0;
  time = 15;
  show("reflex");
  updateHUD();
  spawnBall();

  timer = setInterval(() => {
    time--;
    updateHUD();
    if (time <= 0 || score >= 15) endGame(score >= 15);
  }, 1000);
}

function updateHUD() {
  document.getElementById("reflexScore").innerText = `Score: ${score}/15`;
  document.getElementById("reflexTime").innerText = `Time: ${time}`;
}

function spawnBall() {
  if (score >= 15) return;

  const area = document.getElementById("playArea");
  area.innerHTML = "";

  const ball = document.createElement("div");
  ball.className = "ball";
  ball.style.left = Math.random() * 360 + "px";
  ball.style.top = Math.random() * 360 + "px";

  ball.onclick = () => {
    score++;
    updateHUD();
    spawnBall();
  };

  area.appendChild(ball);
}

/* MATH GAME */
function startMath() {
  currentGame = "math";
  score = 0;
  show("math");
  newQuestion();
}

function newQuestion() {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  correctAnswer = a + b;
  document.getElementById("question").innerText = `${a} + ${b}`;
  document.getElementById("answer").value = "";
}

function submitAnswer() {
  const val = Number(document.getElementById("answer").value);
  if (val === correctAnswer) {
    score++;
    if (score >= 15) endGame(true);
    else newQuestion();
  } else {
    endGame(false);
  }
}

document.getElementById("answer").addEventListener("keydown", e => {
  if (e.key === "Enter") submitAnswer();
});

/* END */
function endGame(win) {
  clearInterval(timer);
  show("end");
  document.getElementById("endText").innerText =
    win ? "YOU WIN!" : "GAME OVER";
}

function retry() {
  if (currentGame === "reflex") startReflex();
  else startMath();
}
