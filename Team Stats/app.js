const team = {
  _players: [
    {firstName: 'Tyrese', lastName: 'Mccando', age: 21},
    {firstName: 'Katrina', lastName: 'Alvarez', age: 25},
    {firstName: 'Nia', lastName: 'Holmes', age: 220},
  ],
  _games: [
    {opponent: 'Spurs', teamPoints: 5, opponentPoints: 2},
    {opponent: 'Man City', teamPoints: 2, opponentPoints: 1},
    {opponent: 'Chelsea', teamPoints: 1, opponentPoints: 0}
  ],
  get players() {
    return this._players;
  },
  get games(){
    return this._games;
  },
  addPlayer(newFirstName, newLastName, newAge){
    let player = {
      firstName: newFirstName,
      lastName: newLastName,
      age: newAge
    };
    this.players.push(player);
  },
  addGame(newOpponent, newTeamPoints, newOpponentPoints) {
    let game = {
      opponent: newOpponent,
      teamPoints: newTeamPoints,
      opponentPoints: newOpponentPoints
    };
    this.games.push(game);
  }
};

team.addPlayer('Adam', 'Brown', 52);
console.log(team.players);

team.addGame('liverpool', 1, 0);
console.log(team.games);
