const getUserChoice = userInput => {
  userInput = userInput.toLowerCase();
  if(userInput === 'rock' || userInput === 'paper' || userInput === 'scissors') {
    return userInput;
  } else {
    console.log('Error, please type: rock, paper or scissors.');
  }
} 

const getComputerChoice = () => {
  const randomNumber = Math.floor(Math.random() * 3)
  switch (randomNumber) {
  case 0:
  return 'rock'
  break;
  case 1:
  return 'paper'
  break;
  case 2:
  return 'scissors'
  break;
  }
};
const determineWinner = (userChoice, computerChoice) => {
  if (userChoice === computerChoice){
    return 'This game is a tie!';
  } 
  if (userChoice === 'rock') {
    if (computerChoice === 'paper') {
      return 'Sorry, computer won!'
    } else {
      return 'congratulations you won'
    } 
  }

  if (userChoice === 'paper') {
    if (computerChoice === 'scissors') {
      return 'Sorry computer won!'
    } else {
      return 'congratulations you won'
    }
  }

  if (userChoice === 'scissors') {
    if (computerChoice === 'rock') {
      return 'Sorry computer won!'
    } else {
      return 'congratulations you won'
    }
  }
};

console.log(determineWinner('paper', 'scissors')); // prints something like 'The computer won!'
console.log(determineWinner('paper', 'paper')); // prints something like 'The game is a tie!'
console.log(determineWinner('paper', 'rock')); // prints something like 'The user won!'

const playGame = () => {
   const userChoice = getUserChoice('scissors');
   const computerChoice = getComputerChoice();
   console.log('You threw: ' + userChoice);
   console.log('The computer threw: ' + computerChoice);
   console.log(determineWinner(userChoice, computerChoice));
};

playGame();
  

  
  
  
  
