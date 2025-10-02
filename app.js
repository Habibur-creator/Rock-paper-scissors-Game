let userScore = 0;
let comScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const comScorePara = document.querySelector("#com-score");



const computerChoice = () =>{
    const options = ["rock", "paper", "scissors"];
    const randIndex = Math.floor(Math.random() * 3);
    return options [randIndex];
    
}

const showWinner = (userWine, userChoice, compChoice) =>{
    if (userWine){
        userScore ++;
        userScorePara.innerText = userScore;
        msg.innerText = `Congratulations You wine! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        comScore ++;
        comScorePara.innerText = comScore;
        msg.innerText = `You lost. ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";


    }
}

const drwGame = () => {
    msg.innerText = "Game was draw. Play again.";
    msg.style.backgroundColor = "#081b31";


}

const playGame = (userChoice) => {
    const compChoice = computerChoice();

    if (userChoice === compChoice){
        drwGame();
    }else{
        let userWine = true;
        if (userChoice === "rock"){
            userWine = compChoice === "paper" ? false : true ;
        }else if (userChoice === "paper"){
            userWine = compChoice === "scissors" ? false : true;
        }else {
            userWine = compChoice === "rock" ? false : true;
        }
        showWinner(userWine, userChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});