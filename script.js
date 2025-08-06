let gameCells = document.querySelectorAll(".cell");
let player1 = document.querySelector("player1");
let player2 = document.querySelector("player2");
let restartBtn = document.querySelector(".restartBtn");

// Making variables
let currentPlayer = "x";
let nextPlayer = "o";
let playerTurn = currentPlayer;

let startGame = () => {
  gameCells.forEach((cell) => {
    cell.addEventListener("click", handlClick);
  });
};
let handlClick = (e) => {
  if (e.target.textContent === "") {
    changePlayerTurn();
    e.target.textContent = playerTurn;
    if (checkWin()) {
      console.log(`${playerTurn} is a winner`);
      disableCells()
    } else if (checkTie()) {
      console.log(`it's  a Tie!`);
      disableCells()
    } else {
      changePlayerTurn();
    }
  }
};
// function to change player's turn
let changePlayerTurn = () => {
  if (playerTurn === currentPlayer) {
    playerTurn = nextPlayer;
  } else {
    playerTurn = currentPlayer;
  }
};
// function to check win
let checkWin = () => {
  let winningCondition = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < winningCondition.length; i++) {
    let [pos1, pos2, pos3] = winningCondition[i];

    if (
      gameCells[pos1].textContent !== "" &&
      gameCells[pos1].textContent === gameCells[pos2].textContent &&
      gameCells[pos2].textContent === gameCells[pos3].textContent
    ) {
      return true;
    }
  }
  return false;
};
// function to check and a tie
let checkTie = () => {
    let emptyCellsCount = 0;
    gameCells.forEach(cell => {
        if(cell.textContent === ''){
            emptyCellsCount++
        }
    })
    return emptyCellsCount === 0 && !checkWin()
}
// function to disable game - board cells after a win or tie
let disableCells = () =>{
    gameCells.forEach(cell =>{
   cell.removeEventListener('click', handleClick)
   cell.classList.add('disabled')
    })
}
// calling start game function
startGame();
