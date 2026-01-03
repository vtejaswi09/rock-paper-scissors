
const buttons = document.querySelectorAll(".choices button");
const message = document.getElementById("message");
const userScoreEl = document.getElementById("userScore");
const computerScoreEl = document.getElementById("computerScore");
const modal = document.getElementById("winnerModal");
const finalWinner = document.getElementById("finalWinner");
const scoreInput = document.getElementById("scoreLimit");

const setScoreBtn = document.getElementById("setScoreBtn");
const restartBtn = document.getElementById("restartBtn");
const themeToggle = document.getElementById("themeToggle");

let userScore = 0;
let computerScore = 0;
let scoreLimit = 5;
let gameOver = false;

const choices = ["rock", "paper", "scissors"];


setScoreBtn.addEventListener("click", () => {
  const val = parseInt(scoreInput.value);
  if (val > 0) {
    scoreLimit = val;
    resetGame();
    message.textContent = `First to ${scoreLimit} wins!`;
  }
});


buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (gameOver) return;

    const userChoice = btn.dataset.choice;
    const computerChoice =
      choices[Math.floor(Math.random() * choices.length)];

    playGame(userChoice, computerChoice);
  });
});


function playGame(user, computer) {
  if (user === computer) {
    message.textContent = `Draw! Both chose ${user}`;
    message.className = "draw";
    return;
  }

  const userWins =
    (user === "rock" && computer === "scissors") ||
    (user === "paper" && computer === "rock") ||
    (user === "scissors" && computer === "paper");

  if (userWins) {
    userScore++;
    userScoreEl.textContent = userScore;
    message.textContent = `You Win! ${user} beats ${computer}`;
    message.className = "win";
  } else {
    computerScore++;
    computerScoreEl.textContent = computerScore;
    message.textContent = `You Lose! ${computer} beats ${user}`;
    message.className = "lose";
  }

  checkWinner();
}

function checkWinner() {
  if (userScore === scoreLimit) {
    showWinner("🎉 YOU WON THE GAME!");
  } else if (computerScore === scoreLimit) {
    showWinner("😢 COMPUTER WON THE GAME!");
  }
}


function showWinner(text) {
  finalWinner.textContent = text;
  modal.style.display = "flex";
  gameOver = true;
  buttons.forEach(btn => btn.disabled = true);
}


function resetGame() {
  userScore = 0;
  computerScore = 0;
  gameOver = false;

  userScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;
  message.textContent = "Make your move!";
  message.className = "";

  modal.style.display = "none";
  buttons.forEach(btn => btn.disabled = false);
}

restartBtn.addEventListener("click", resetGame);



const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️ Light";
}


themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️ Light";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙 Dark";
    localStorage.setItem("theme", "light");
  }
});
