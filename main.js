let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  choice = Math.floor(Math.random() * 3) + 1;
  if (choice === 1) {
    return "rock";
  } else if (choice === 2) {
    return "paper";
  } else if (choice === 3) {
    return "scissors";
  }
}

// “rock”, “paper” or “scissors”.

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    console.log("empate");
    return 0;
  }

  if (humanChoice === "rock" && computerChoice === "scissors") {
    humanChoice++;
    console.log("gano humano");
  }
  if (humanChoice === "scissors" && computerChoice === "rock") {
    computerChoice++;
    console.log("gano maquina");
  }

  if (humanChoice === "paper" && computerChoice === "rock") {
    humanChoice++;
    console.log("gano humano");
  }
  if (humanChoice === "rock" && computerChoice === "paper") {
    computerChoice++;
    console.log("gano maquina");
  }

  if (humanChoice === "scissors" && computerChoice === "paper") {
    humanChoice++;
    console.log("gano humano");
  }
  if (humanChoice === "paper" && computerChoice === "scissors") {
    computerChoice++;
    console.log("gano maquina");
  }
}

function getHumanChoice() {
  let humanChoise;
  try {
    humanChoise = prompt("Elija: “rock”, “paper” o “scissors”");
    return humanChoise.toLowerCase();
  } catch (e) {
    console.log(e);
  }
}

function playgame() {
  let i = 0;
  while (i < 5) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    i++;
  }

  if (computerScore === humanScore) console.log("---- EMPATE ----");

  if (humanScore > computerScore) {
    console.log("gano la persona |||");
  } else if (computerScore > humanScore) {
    console.log("gano la maquina |||");
  }
}

playgame();
