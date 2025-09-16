function getComputerChoice(){
    let num=Math.random()*3
    if(num>=0 && num<1){
        return "rock"
    }
    else if (num>=1 && num <2){
        return "paper"
    }
    else{
        return "scissors"
    }
}
function getHumanChoice(){
    let choice=prompt("Enter your choice")
    return choice
}
let humanScore=0
let computerScore=0
function playround(humanChoice, computerChoice ){
    humanChoice=humanChoice.toLowerCase();
    computerChoice=computerChoice.toLowerCase()
    const rules = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper"
    };
    if(humanChoice===computerChoice){
        console.log("It's a tie!");
    }
    else if(rules[humanChoice]===computerChoice){
        humanScore+=1
    }
    else {
        computerScore+=1
    }
}

console.log(humanScore , computerScore)
function playgame() {
    humanScore=0
    computerScore=0
    for (let i = 1; i <=5 ; i++) {
        console.log(`Round ${i}`)
        const humanChoice=getHumanChoice()
        const computerChoice=getComputerChoice()
        playround(humanChoice,computerChoice)
        console.log(`Current Score → Human: ${humanScore}, Computer: ${computerScore}`)
    }
    console.log("Final result")
    if(humanScore>computerScore)
        console.log('you win the game')
    else if (computerScore>humanScore)
        console.log("computer wins the game")
    else
        console.log("Its a tie game")
}

playgame()