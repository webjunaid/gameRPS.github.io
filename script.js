let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector(".msg-text");
const userScorePara = document.querySelector("#userScore");
const compScorePara = document.querySelector("#compScore");

const showinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `You win ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msg.innerText = `You Lose ${compChoice} beats ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};

const playGame = (userChoice) => {
  console.log("user choice = ", userChoice);
  const compChoice = genComputerChoice();
  console.log("comp choice = ", compChoice);

  if (userChoice === compChoice) {
    msg.innerText = "Game Draw Play Again!";
    msg.style.backgroundColor = "black";
    msg.style.color = "white";
  } else {
    let userWin = true;

    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissor" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }
    showinner(userWin, userChoice, compChoice);
  }
};

const genComputerChoice = () => {
  const opction = ["rock", "paper", "scissor"];
  const index = Math.floor(Math.random() * 3);
  return opction[index];
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
