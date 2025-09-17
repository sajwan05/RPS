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

function playGame() {

    function playRound(humanChoice, computerChoice) {
        if ( (humanChoice === 'rock' && computerChoice === 'scissors') || (humanChoice === 'paper' && computerChoice === "rock") || (humanChoice === "scissors" && computerChoice === "paper")){

            console.log(`You Win the round! ${humanChoice} beats ${computerChoice}`);
            humanScore++;

        }else if((computerChoice === "rock" && humanChoice === "scissors") || (computerChoice === "paper" && humanChoice === "rock") || (computerChoice === "scissors" && humanChoice === "paper")){
            console.log(`You Lose the round! ${computerChoice} beats ${humanChoice}`);
            computerScore++;
        }else {
            console.log("This round is a Tie!");
            humanScore += 0;
            computerScore += 0;
    }
}
    let playerChoice = getHumanChoice();
    let computerChoice = getComputerChoice();
    playRound(playerChoice, computerChoice);

}

for (let i = 1; i <= 5; i++) {
    playGame();
}

if (humanScore > computerScore) {
    console.log(`You won game by ${humanScore} to ${computerScore}`);
}else if (humanScore < computerScore) {
    console.log(`You Lost game! by ${humanScore} to ${computerScore}`);
}else {
    console.log(`Game is Tied!, ${humanScore} = ${computerScore}`);
}



