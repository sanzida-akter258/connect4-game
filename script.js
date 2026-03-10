const ROWS = 6;
const COLS = 7;

let board = [];
let currentPlayer = 1;
let gameOver = false;
let winningCells = [];

document.addEventListener("DOMContentLoaded", startGame);

function startGame() {
  board = [];

  for (let r = 0; r < ROWS; r++) {
    board[r] = [];
    for (let c = 0; c < COLS; c++) {
      board[r][c] = 0;
    }
  }

  gameOver = false;
  currentPlayer = 1;
  winningCells = [];

  renderBoard();
  document.getElementById("resetBtn").onclick = resetGame;
}

function renderBoard() {
  const boardDiv = document.getElementById("board");
  boardDiv.innerHTML = "";

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.dataset.col = c;

      cell.addEventListener("click", function () {
        playMove(c);
      });

      cell.addEventListener("mouseover", function () {
        if (!gameOver) {
          highlightColumn(c);
        }
      });

      cell.addEventListener("mouseout", function () {
        clearHighlight();
      });

      if (board[r][c] === 1) {
        const piece = document.createElement("div");
        piece.className = "piece player1";
        cell.appendChild(piece);
      }

      if (board[r][c] === 2) {
        const piece = document.createElement("div");
        piece.className = "piece player2";
        cell.appendChild(piece);
      }

      if (isWinningCell(r, c)) {
        cell.classList.add("win");
      }

      boardDiv.appendChild(cell);
    }
  }

  updateStatus();
}

function playMove(col) {
  if (gameOver) return;

  for (let r = ROWS - 1; r >= 0; r--) {
    if (board[r][col] === 0) {
      board[r][col] = currentPlayer;

      if (checkWinner()) {
        gameOver = true;
      } else if (isBoardFull()) {
        document.getElementById("status").textContent = "Draw!";
        gameOver = true;
      } else {
        currentPlayer = currentPlayer === 1 ? 2 : 1;
      }

      renderBoard();
      return;
    }
  }
}

function highlightColumn(col) {
  const cells = document.querySelectorAll(".cell");
  cells.forEach(function (cell) {
    if (Number(cell.dataset.col) === col) {
      cell.classList.add("hover-column");
    }
  });
}

function clearHighlight() {
  const cells = document.querySelectorAll(".cell");
  cells.forEach(function (cell) {
    cell.classList.remove("hover-column");
  });
}

function updateStatus() {
  if (gameOver) return;

  const text =
    currentPlayer === 1
      ? "Player 1's turn (Red)"
      : "Player 2's turn (Yellow)";

  document.getElementById("status").textContent = text;
}

function isBoardFull() {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c] === 0) return false;
    }
  }
  return true;
}

function checkWinner() {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      if (
        board[r][c] &&
        board[r][c] === board[r][c + 1] &&
        board[r][c] === board[r][c + 2] &&
        board[r][c] === board[r][c + 3]
      ) {
        winningCells = [
          [r, c],
          [r, c + 1],
          [r, c + 2],
          [r, c + 3]
        ];
        document.getElementById("status").textContent =
          "Player " + currentPlayer + " wins!";
        return true;
      }
    }
  }

  for (let r = 0; r < ROWS - 3; r++) {
    for (let c = 0; c < COLS; c++) {
      if (
        board[r][c] &&
        board[r][c] === board[r + 1][c] &&
        board[r][c] === board[r + 2][c] &&
        board[r][c] === board[r + 3][c]
      ) {
        winningCells = [
          [r, c],
          [r + 1, c],
          [r + 2, c],
          [r + 3, c]
        ];
        document.getElementById("status").textContent =
          "Player " + currentPlayer + " wins!";
        return true;
      }
    }
  }

  for (let r = 0; r < ROWS - 3; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      if (
        board[r][c] &&
        board[r][c] === board[r + 1][c + 1] &&
        board[r][c] === board[r + 2][c + 2] &&
        board[r][c] === board[r + 3][c + 3]
      ) {
        winningCells = [
          [r, c],
          [r + 1, c + 1],
          [r + 2, c + 2],
          [r + 3, c + 3]
        ];
        document.getElementById("status").textContent =
          "Player " + currentPlayer + " wins!";
        return true;
      }
    }
  }

  for (let r = 3; r < ROWS; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      if (
        board[r][c] &&
        board[r][c] === board[r - 1][c + 1] &&
        board[r][c] === board[r - 2][c + 2] &&
        board[r][c] === board[r - 3][c + 3]
      ) {
        winningCells = [
          [r, c],
          [r - 1, c + 1],
          [r - 2, c + 2],
          [r - 3, c + 3]
        ];
        document.getElementById("status").textContent =
          "Player " + currentPlayer + " wins!";
        return true;
      }
    }
  }

  return false;
}

function isWinningCell(r, c) {
  for (let cell of winningCells) {
    if (cell[0] === r && cell[1] === c) {
      return true;
    }
  }
  return false;
}

function resetGame() {
  startGame();
}