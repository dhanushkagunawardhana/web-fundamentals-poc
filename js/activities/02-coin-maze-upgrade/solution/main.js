let maze = [];
let player = { x: 0, y: 0 };
let images = {};
const board = document.querySelector("#board");
const status = document.querySelector("#status");
const levelSelect = document.querySelector("#level-select");
const levelName = document.querySelector("#level-name");
const moves = { w: [0, -1], a: [-1, 0], s: [0, 1], d: [1, 0] };
let coins = 0;
let totalCoins = 0;
let won = false;
let lost = false;

async function loadLevel() {
  const response = await fetch(`levels/${levelSelect.value}.json`);
  const level = await response.json();
  images = level.images;
  maze = level.maze.map((row) => row.split(""));
  const startRow = maze.findIndex((row) => row.includes("P"));
  player = { x: maze[startRow].indexOf("P"), y: startRow };
  totalCoins = maze.flat().filter((tile) => tile === "C").length;
  coins = 0;
  won = false;
  lost = false;
  levelName.textContent = level.name;
  status.textContent = `Coins: 0/${totalCoins}`;
  draw();
}

function draw() {
  board.replaceChildren();
  maze.forEach((row, y) =>
    row.forEach((tile, x) => {
      const cell = document.createElement("div");
      cell.className = "relative aspect-square bg-cover";
      cell.style.backgroundImage = `url(${images[tile === "#" ? "wall" : "floor"]})`;

      const sprite =
        player.x === x && player.y === y
          ? "player"
          : { C: "coin", E: "exit", B: "bomb" }[tile];
      if (sprite) {
        const image = document.createElement("img");
        image.src = images[sprite];
        image.alt = "";
        image.className = "absolute inset-0 h-full w-full object-contain";
        cell.append(image);
      }
      board.append(cell);
    }),
  );
}

window.addEventListener("keydown", (event) => {
  const move = moves[event.key.toLowerCase()];
  if (!move || won || lost) return;
  event.preventDefault();

  const x = player.x + move[0];
  const y = player.y + move[1];
  const tile = maze[y]?.[x];
  if (!tile || tile === "#") return;
  if (tile === "E" && coins < totalCoins) {
    status.textContent = "Collect all coins before using the exit!";
    return;
  }

  player.x = x;
  player.y = y;
  if (tile === "C") {
    coins++;
    maze[y][x] = ".";
  }
  // Bombs end the run. Only restarting or choosing a level clears lost.
  if (tile === "B") {
    lost = true;
    status.textContent =
      "Boom! You stepped on a bomb. Click Play again to restart.";
    draw();
    return;
  }
  if (tile === "E") won = true;
  status.textContent = won
    ? "You escaped! Play again?"
    : `Coins: ${coins}/${totalCoins}`;
  draw();
});

levelSelect.addEventListener("change", loadLevel);
document.querySelector("#restart").addEventListener("click", loadLevel);
loadLevel();
