let userscore = 0;
let computerscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorepara = document.querySelector ("#user-score");
const computerScorepara = document.querySelector ("#computer-score");

const getcomputerChoice = ()  =>{
   const options =["rock" , "paper", "scissors"];
   const randomIdx= Math.floor( Math.random()* 3 );
   return options [randomIdx] ;
};

const showWinner =(userWin , userChoice, computerChoice) => {
  if (userWin) {
   userscore++;
   userScorepara.innerText = userscore;
   msg.innerText =`You Win ! Your ${userChoice} beats ${computerChoice}` ;
   msg.style.backgroundColor ="Green";
  }
  else {
   computerscore++;
   computerScorepara.innerText = computerscore;
   msg.innerText =`You Lose ! ${computerChoice} beats  your ${userChoice}` ;
   msg.style.backgroundColor ="Red";
  }
};
const drawGame =() => {
   msg.innerText = "Game was Draw , Play again!." ;
   msg.style.backgroundColor ="#081b31";
};

const playGame = ( userChoice ) => {
   const computerChoice = getcomputerChoice ();
   if (userChoice === computerChoice) {
      drawGame();
   }
   else {
      let userWin  = true;
      if ( userChoice === "rock"){
         userWin = computerChoice === "paper"? false : true;
      }
      else if ( userChoice === "paper"){
         userWin = computerChoice === "scissors"? false : true;
      }
        
      else {
           userWin = computerChoice === "rock"? false : true;
      }

      showWinner(userWin , userChoice , computerChoice);
   }

};

choices.forEach((choice) => {
    choice.addEventListener("click" , () =>{
        const userChoice = choice.getAttribute("id");
     playGame(userChoice);
    });
}); 




 