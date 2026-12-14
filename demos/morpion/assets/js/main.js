const gameContainer = document.querySelector("#game-container");
document.body.classList.toggle("is-embedded", window.self !== window.top);
const initialMenu = gameContainer.innerHTML;
let board = [];
let currentPlayer = "X";
let againstComputer = false;
let connectFour = false;
let finished = false;
let status;
let grid;

const modes = {
  "btn-jcj": [false, false],
  "btn-jco": [false, true],
  "btn-jcj-four": [true, false],
  "btn-jco-four": [true, true],
};

gameContainer.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (modes[button.id]) startGame(...modes[button.id]);
  if (button.dataset.action === "restart")
    startGame(connectFour, againstComputer);
  if (button.dataset.action === "menu") {
    gameContainer.innerHTML = initialMenu;
    gameContainer.querySelector("button").focus();
  }
});

function startGame(isConnectFour, isComputer) {
  connectFour = isConnectFour;
  againstComputer = isComputer;
  finished = false;
  currentPlayer = "X";
  board = Array.from({ length: connectFour ? 6 : 3 }, () =>
    Array(connectFour ? 7 : 3).fill(""),
  );

  status = document.createElement("p");
  status.className = "game-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  status.setAttribute("aria-atomic", "true");
  grid = document.createElement("div");
  grid.className = "game-board";
  grid.setAttribute("role", "group");
  grid.setAttribute(
    "aria-label",
    connectFour ? "Grille de Puissance 4" : "Grille de morpion",
  );

  const controls = document.createElement("div");
  controls.className = "game-controls";
  for (const [action, label] of [
    ["restart", "Recommencer"],
    ["menu", "Changer de jeu"],
  ]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn";
    button.dataset.action = action;
    button.textContent = label;
    controls.appendChild(button);
  }
  gameContainer.replaceChildren(status, grid, controls);
  renderBoard();
  updateTurn();
  grid.querySelector("button:not(:disabled)")?.focus({ preventScroll: true });
}

function availableRow(column) {
  for (let row = board.length - 1; row >= 0; row--) {
    if (!board[row][column]) return row;
  }
  return -1;
}

function legalMoves() {
  const moves = [];
  if (connectFour) {
    for (let column = 0; column < board[0].length; column++) {
      const row = availableRow(column);
      if (row !== -1) moves.push({ row, column });
    }
  } else {
    board.forEach((row, rowIndex) =>
      row.forEach((cell, column) => {
        if (!cell) moves.push({ row: rowIndex, column });
      }),
    );
  }
  return moves;
}

function renderBoard() {
  grid.replaceChildren();
  board.forEach((row, rowIndex) => {
    const rowElement = document.createElement("div");
    rowElement.className = "row";
    row.forEach((symbol, column) => {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "cell";
      cell.textContent = symbol;
      cell.dataset.symbol = symbol;
      cell.setAttribute(
        "aria-label",
        "Ligne " +
          (rowIndex + 1) +
          ", colonne " +
          (column + 1) +
          " : " +
          (symbol || "vide"),
      );
      cell.disabled =
        finished ||
        (connectFour ? availableRow(column) === -1 : Boolean(symbol));
      cell.addEventListener("click", () => playTurn(rowIndex, column));
      rowElement.appendChild(cell);
    });
    grid.appendChild(rowElement);
  });
}

function hasWon(row, column) {
  const symbol = board[row][column];
  const target = connectFour ? 4 : 3;
  return [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ].some(([deltaRow, deltaColumn]) => {
    let count = 1;
    for (const direction of [-1, 1]) {
      let nextRow = row + deltaRow * direction;
      let nextColumn = column + deltaColumn * direction;
      while (board[nextRow]?.[nextColumn] === symbol) {
        count++;
        nextRow += deltaRow * direction;
        nextColumn += deltaColumn * direction;
      }
    }
    return count >= target;
  });
}

function makeMove(row, column) {
  board[row][column] = currentPlayer;
  if (hasWon(row, column)) {
    finished = true;
    status.textContent = againstComputer
      ? currentPlayer === "X"
        ? "Vous avez gagné !"
        : "L’ordinateur a gagné."
      : "Le joueur " + currentPlayer + " a gagné !";
  } else if (legalMoves().length === 0) {
    finished = true;
    status.textContent = "Match nul !";
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
  }
  renderBoard();
  return finished;
}

function updateTurn() {
  if (finished) return;
  status.textContent = againstComputer
    ? "À vous de jouer (X)."
    : "Au tour du joueur " + currentPlayer + ".";
  if (connectFour)
    status.textContent += " Choisissez une colonne : le jeton tombe en bas.";
}

function playTurn(selectedRow, column) {
  if (finished || (againstComputer && currentPlayer !== "X")) return;
  const row = connectFour ? availableRow(column) : selectedRow;
  if (row === -1 || board[row][column]) return;

  if (!makeMove(row, column) && againstComputer) {
    const moves = legalMoves();
    const move = moves[Math.floor(Math.random() * moves.length)];
    if (move) makeMove(move.row, move.column);
  }
  updateTurn();
  if (finished) {
    gameContainer
      .querySelector('[data-action="restart"]')
      .focus({ preventScroll: true });
  } else {
    grid.querySelector("button:not(:disabled)")?.focus({ preventScroll: true });
  }
}
