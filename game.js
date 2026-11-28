const realImage = "player-real.png";
const decoyImage = "player-decoy.png";

const totalRounds = 2;
let round = 1;
let score = 0;
let seconds = 15;
let timer;
let locked = false;

const grid = document.getElementById("grid");
const timerText = document.getElementById("timer");
const message = document.getElementById("message");
const locker = document.getElementById("locker");
const finish = document.getElementById("finish");

function startRound() {
  locked = false;
  seconds = 15;
  timerText.textContent = seconds;
  document.getElementById("round").textContent =
    `Round ${round} / ${totalRounds}`;
  document.getElementById("score").textContent = `Score ${score} / 2`;
  message.textContent = "Tap the real player.";
  locker.hidden = true;
  finish.hidden = true;
  grid.hidden = false;
  grid.innerHTML = "";

  const correctPosition = Math.floor(Math.random() * 16);

  for (let i = 0; i < 16; i++) {
    const isCorrect = i === correctPosition;
    const button = document.createElement("button");
    button.className = "tile";

    const image = document.createElement("img");
    image.src = isCorrect ? realImage : decoyImage;
    image.alt = "Player portrait";

    button.appendChild(image);
    button.onclick = () => choosePlayer(button, isCorrect);
    grid.appendChild(button);
  }

  clearInterval(timer);
  timer = setInterval(() => {
    seconds--;
    timerText.textContent = seconds;

    if (seconds <= 0) {
      wrongAnswer();
    }
  }, 1000);
}

function choosePlayer(button, isCorrect) {
  if (locked) return;

  if (!isCorrect) {
    button.classList.add("wrong");
    wrongAnswer();
    return;
  }

  locked = true;
  clearInterval(timer);
  button.classList.add("correct");
  score++;
  document.getElementById("score").textContent = `Score ${score} / 2`;
  message.textContent = "Correct!";

  if (round < totalRounds) {
    setTimeout(() => {
      round++;
      startRound();
    }, 900);
  } else {
    endGame();
  }
}

function wrongAnswer() {
  if (locked) return;

  locked = true;
  clearInterval(timer);
  message.textContent = "Wrong — that was a lookalike.";
  locker.hidden = false;
}

document.getElementById("continue").onclick = () => {
  if (round < totalRounds) {
    round++;
    startRound();
  } else {
    endGame();
  }
};

function endGame() {
  clearInterval(timer);
  grid.hidden = true;
  locker.hidden = true;
  finish.hidden = false;
  document.getElementById("result").textContent =
    `You found ${score} of ${totalRounds} players.`;
}

document.getElementById("replay").onclick = () => {
  round = 1;
  score = 0;
  startRound();
};

startRound();
