// Player score variables
let humanScore = 0,
  computerScore = 0,
  playerSelection;

// buttons
const rockBtn = document.querySelector("#rock-btn");
const paperBtn = document.querySelector("#paper-btn");
const scissorsBtn = document.querySelector("#scissors-btn");
const playAgain = document.querySelector("#again");

const score = document.querySelector("#score");
const result = document.querySelector("#result");
const instruction = document.querySelector("#instruction");

// event listener
rockBtn.addEventListener("click", () => {
  playerSelection = rockBtn.textContent;
  playRound();
});
paperBtn.addEventListener("click", () => {
  playerSelection = paperBtn.textContent;
  playRound();
});
scissorsBtn.addEventListener("click", () => {
  playerSelection = scissorsBtn.textContent;
  playRound();
});
playAgain.addEventListener("click", () => {
  result.textContent = "Choose above options to start";
  rockBtn.classList.toggle("hidden");
  paperBtn.classList.toggle("hidden");
  scissorsBtn.classList.toggle("hidden");
  playAgain.classList.toggle("hidden");
  instruction.classList.toggle("hidden");
});

// play single round
function playRound(humanChoice, computerChoice) {
  humanChoice = playerSelection.toLowerCase();
  computerChoice = getComputerChoice();

  // computer wins
  if (humanChoice === "rock" && computerChoice === "paper") {
    computerScore++;
    result.textContent = "You lose! paper beats rock!";
  }
  if (humanChoice === "paper" && computerChoice === "scissors") {
    computerScore++;
    result.textContent = "You lose! scissors beats paper!";
  }
  if (humanChoice === "scissors" && computerChoice === "rock") {
    computerScore++;
    result.textContent = "You lose! rock beats scissors";
  }
  // human wins
  if (humanChoice === "paper" && computerChoice === "rock") {
    humanScore++;
    result.textContent = "You Win! paper beats rock!";
  }
  if (humanChoice === "scissors" && computerChoice === "paper") {
    humanScore++;
    result.textContent = "You Win! scissors beats paper!";
  }
  if (humanChoice === "rock" && computerChoice === "scissors") {
    humanScore++;
    result.textContent = "You Win! rock beats scissors";
  }

  // draw
  if (humanChoice === computerChoice) {
    result.textContent = "Draw!";
  }

  score.textContent = `You : ${humanScore}, Computer : ${computerScore}`;

  if (humanScore === 5) {
    result.textContent = "You win the game!";
    end();
  } else if (computerScore === 5) {
    result.textContent = "Computer wins the game!";
    end();
  }
}

function end() {
  humanScore = 0;
  computerScore = 0;
  score.textContent = "";
  playAgain.classList.toggle("hidden");
  rockBtn.classList.toggle("hidden");
  paperBtn.classList.toggle("hidden");
  scissorsBtn.classList.toggle("hidden");
  instruction.classList.toggle("hidden");
}

//Get computer choice
const computerChoices = ["rock", "paper", "scissors"];
function getComputerChoice() {
  const choice = Math.floor(Math.random() * computerChoices.length);
  return computerChoices[choice];
}
