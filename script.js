const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");

let board = ["","","","","","","","",""];
let current = "X";
let gameActive = false;
let mode = null; // ai or 2p

// start mode
function setMode(m){
  mode = m;
  restart();
  statusEl.innerText = "Player X turn";
}

// create board
function drawBoard(){
  boardEl.innerHTML = "";

  board.forEach((val, i) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.innerText = val;
    cell.addEventListener("click", () => play(i));
    boardEl.appendChild(cell);
  });
}

// play move
function play(i){

  if(!gameActive || board[i] !== "") return;

  board[i] = current;
  drawBoard();

  if(checkWin(current)){
    statusEl.innerText = current + " Wins!";
    gameActive = false;
    return;
  }

  if(!board.includes("")){
    statusEl.innerText = "Draw!";
    gameActive = false;
    return;
  }

  current = current === "X" ? "O" : "X";
  statusEl.innerText = "Player " + current + " turn";

  if(mode === "ai" && current === "O"){
    setTimeout(aiMove, 400);
  }
}

// AI (MINIMAX)
function aiMove(){
  let bestScore = -Infinity;
  let move;

  for(let i=0;i<9;i++){
    if(board[i] === ""){
      board[i] = "O";
      let score = minimax(board, 0, false);
      board[i] = "";

      if(score > bestScore){
        bestScore = score;
        move = i;
      }
    }
  }

  play(move);
}

// minimax AI brain
function minimax(newBoard, depth, isMax){

  if(checkWin("O")) return 10 - depth;
  if(checkWin("X")) return depth - 10;
  if(!newBoard.includes("")) return 0;

  if(isMax){

    let best = -Infinity;

    for(let i=0;i<9;i++){
      if(newBoard[i] === ""){
        newBoard[i] = "O";
        best = Math.max(best, minimax(newBoard, depth+1, false));
        newBoard[i] = "";
      }
    }

    return best;

  } else {

    let best = Infinity;

    for(let i=0;i<9;i++){
      if(newBoard[i] === ""){
        newBoard[i] = "X";
        best = Math.min(best, minimax(newBoard, depth+1, true));
        newBoard[i] = "";
      }
    }

    return best;
  }
}

// check winner
function checkWin(p){

  const win = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ];

  return win.some(c =>
    board[c[0]] === p &&
    board[c[1]] === p &&
    board[c[2]] === p
  );
}

// restart
function restart(){

  board = ["","","","","","","","",""];
  current = "X";
  gameActive = true;

  drawBoard();

  if(mode){
    statusEl.innerText = "Player X turn";
  }
}

// init
drawBoard();