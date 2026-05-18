import promptSync from "prompt-sync";
const prompt = promptSync();

// Player score variables
let humanScore = 0,
  computerScore = 0;

console.log(playGame());

// play entire game
function playGame(){
    for(let i = 0; i < 5; i++){
        console.log(playRound());
    }
    return (humanScore > computerScore) ? "You win!" 
        : (computerScore > humanScore) ? "Computer won!"
        : "Game draw";
}

// play single round
function playRound(humanChoice, computerChoice) {
  humanChoice = getHumanChoice().toLowerCase();
  computerChoice = getComputerChoice();
  console.log(`You chose: ${humanChoice}`);
  console.log(`Computer chose: ${computerChoice}`);

  // computer wins
  if (humanChoice === "rock" && computerChoice === "paper") {
    computerScore++;
    return "You lose! paper beats rock!";
  }
  if (humanChoice === "paper" && computerChoice === "scissors") {
    computerScore++;
    return "You lose! scissors beats paper!";
  }
  if (humanChoice === "scissors" && computerChoice === "rock") {
    computerScore++;
    return "You lose! rock beats scissors";
  }
  // human wins
  if (humanChoice === "paper" && computerChoice === "rock") {
    humanScore++;
    return "You Win! paper beats rock!";
  }
  if (humanChoice === "scissors" && computerChoice === "paper") {
    humanScore++;
    return "You Win! scissors beats paper!";
  }
  if (humanChoice === "rock" && computerChoice === "scissors") {
    humanScore++;
    return "You Win! rock beats scissors";
  }

  // draw
  if(humanChoice === computerChoice){
    return "Round draw!"
  }
}

//Get computer choice
function getComputerChoice() {
  const choice = Math.floor(Math.random() * 3) + 1;
  switch (choice) {
    case 1:
      return "rock";
    case 2:
      return "paper";
    case 3:
      return "scissors";
  }
}

// Get human choice
function getHumanChoice() {
  const choice = prompt("Enter your choice (rock/paper/scissors): ");
  return choice;
}
