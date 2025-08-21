let compScore = 0
let userScore = 0

let choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let playerScore = document.querySelector("#user-score")
let computerScore = document.querySelector("#comp-score")

const playGame = (userChoice)=>{
console.log("User choice = ", userChoice)
 const computerChoice = gencompChoice()
console.log("Computer Choice = ",computerChoice)

const showWinner = (userWin)=>{

if(userWin){
        msg.innerText = `You won, your ${userChoice} beats ${computerChoice}`
        msg.style.backgroundColor = "green";
        userScore++
        playerScore.innerText=userScore
    }else{
          msg.innerText = `You lose, ${computerChoice} beats ${userChoice}`
          msg.style.backgroundColor = "red";
          compScore++
          computerScore.innerText=compScore

    }
}

const drawGame = ()=> {
    console.log("Game was draw")
    msg.innerText = "Game was draw. Play again"
    msg.style.backgroundColor = "black";
}

if(computerChoice===userChoice){
    drawGame();
} else{

    let userWin = true
    if(computerChoice==="rock" && userChoice==="paper"){
        userWin=true
    }else if(computerChoice==="rock" && userChoice==="scissors"){
        userWin=false
    }else if(computerChoice==="paper"&&userChoice==="scissors"){
        userWin=true
    }else if(computerChoice==="paper"&&userChoice==="rock"){
        userWin=false
    }else if(computerChoice==="scissors"&&userChoice==="paper"){
        userWin=false
    }else if(computerChoice==="scissors"&&userChoice==="rock"){
        userWin=true
    }
        showWinner(userWin)
    
}




}

const gencompChoice = ()=>{
let options = ["rock", "paper", "scissors"]
let number = Math.floor(Math.random()*3)
return options[number]



 
}


choices.forEach((choice)=>{
    choice.addEventListener("click", ()=>{
        const userChoice = choice.getAttribute("Id");
        playGame(userChoice)
       
    })
})