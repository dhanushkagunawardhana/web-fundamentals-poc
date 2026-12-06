// Activity 02: Upgrade the lesson 05 Coin Maze. Keep levels 1 and 2 working.
// TODO 1: Copy levels/level_2.json to levels/level_3.json and name it Frozen Passage.
// Use assets/cold-floor.png and assets/cold-wall.png for floor and wall.
// Add an images.bomb entry pointing to assets/bomb.png. Keep player, coin, exit.
// Design a rectangular maze with 10 columns, enclosing # walls, one P, one E,
// coins C, and bombs B. Ensure all coins and the exit are reachable without bombs.
// Add a level_3 option to #level-select in index.html so players can choose it.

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
// TODO 2: Add a lost boolean to remember when the player steps on a bomb.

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
  // TODO 3: Reset lost here when restarting or changing levels.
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

      // TODO 4: Extend the tile-to-sprite lookup below with B: "bomb".
      // The image path comes from the selected level's images.bomb entry.
      const sprite =
        player.x === x && player.y === y
          ? "player"
          : { C: "coin", E: "exit" }[tile];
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
  // TODO 5: Also stop movement after losing, until Play again is clicked.
  if (!move || won) return;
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
  // TODO 6: If tile is "B", set lost to true after moving the player here.
  // Show "Boom! You stepped on a bomb. Click Play again to restart."
  // Keep that message visible instead of overwriting it with the coin count.
  // Call draw() so the player is shown on the bomb tile, then return.
  if (tile === "E") won = true;
  status.textContent = won
    ? "You escaped! Play again?"
    : `Coins: ${coins}/${totalCoins}`;
  draw();
});

levelSelect.addEventListener("change", loadLevel);
document.querySelector("#restart").addEventListener("click", loadLevel);
loadLevel();
