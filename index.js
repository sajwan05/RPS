console.log("Hello, World!");

function getComputerChoice() {
    let computerChoice = Math.floor(Math.random() * 3) + 1;
    if (computerChoice === 1) {
        return "rock";
    }else if (computerChoice === 2) {
        return "paper";
    }else {
        return "scissors";
    }
   
}

function getHumanChoice(){
    let humanChoice= prompt("Rock Paper Scissors shoot....").toLowerCase();
    return humanChoice;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    if ( (humanChoice === 'rock' && computerChoice === 'scissors') || (humanChoice === 'paper' && computerChoice === "rock") || (humanChoice === "scissors" && computerChoice === "paper")){
        console.log(`You Win! ${humanChoice} beats ${computerChoice}`);
        humanScore++;
    }else if((computerChoice === "rock" && humanChoice === "scissors") || (computerChoice === "paper" && humanChoice === "rock") || (computerChoice === "scissors" && humanChoice === "paper")){
        console.log(`You Lose! ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    }else {
        console.log("It's a Tie!");
    }
}

let playerChoice = getHumanChoice();
let computerChoice = getComputerChoice();

playRound(playerChoice, computerChoice);




