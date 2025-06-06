let userName = 'Tyrese Mccando';
userName ? console.log(`Hello, ${userName}!`) : console.log('Hello!')

const userQuestion = console.log('You want to ask the Magic Eight Ball something?');

let randomNumber = Math.floor(Math.random() * 8);

let eightBall = ''; 

switch(randomNumber) {
  case 0:
  eightBall = 'It is certain'
  break;
  case 1:
  eightBall = 'It is decidedly so'
  break;
  case 2:
  eightBall = 'Reply hazy try again'
  break;
  case 3:
  eightBall = 'Cannot predict now';
  break;
  case 4:
  eightBall = 'Do not count on it';
  break;
  case 5:
  eightBall = 'My sources say no';
  break;
  case 6:
  eightBall = 'Outlook not so good';
  break;
  case 7:
  eightBall = 'Outlook not so good';
  break;
}

console.log(`The magic eight ball says ${eightBall}`)
