# Lesson 05: Coin Maze

**Learn:** A two-dimensional array can hold a game map. Keyboard events move the player, and JavaScript updates the board after each move.

1. From the repository root, run `python3 -m http.server 8000`. Open `http://localhost:8000/js/lessons/05-coin-maze/` in a browser. The level JSON files need a local web server.
2. Choose a level. Use **W**, **A**, **S**, and **D** to move through the maze. Walls block movement.
3. Collect all coins, then reach the green exit. Select **Play again** to restart the selected level.
4. Open [level 1](levels/level_1.json) or [level 2](levels/level_2.json). Change a `#` to `.` to open a path, then refresh the page. Each level's `images` paths are relative to this lesson's `index.html`, and can change the floor, wall, player, coin, and exit artwork.
5. After lesson 06, complete activity [01 Build a model data summary](../../activities/01-model-data-summary/README.md).

**Tesla connection:** Arrays and keyboard events can also control interactive parts of the [final project](../../../index.html#final-project).
