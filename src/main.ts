import chalk from "chalk";
import { checkGhostCollision, initialTime, render } from "./helpers/index.js";
import { handleMove, moveGhost } from "./mazeboard/index.js";
import {
  detectWin,
  getDifficultyLevel,
  getTheme,
  initializeBoard
} from "./mazegame/index.js";
import { Board } from "./types/index.js";
import { clearConsole } from "./utils/index.js";

async function main() {
  const difficultyLevel = await getDifficultyLevel();
  const selectedTheme = await getTheme();
  const board: Board = initializeBoard(difficultyLevel);
  let time = initialTime(difficultyLevel);

  render(board, selectedTheme, time);

  process.stdin.setRawMode(true);
  process.stdin.resume();
  process.stdin.setEncoding("utf8");

  const runeReceiverQueue: string[] = [];
  const keyReceiverQueue: string[] = [];

  process.stdin.on("data", (key: string) => {
    if (key === "\u0003") {
      process.exit(0);
    }
    let keyName: string | undefined;
    switch (key) {
      case "\u001B[A":
        keyName = "up";
        break;
      case "\u001B[B":
        keyName = "down";
        break;
      case "\u001B[C":
        keyName = "right";
        break;
      case "\u001B[D":
        keyName = "left";
        break;
      default:
        keyName = undefined;
    }
    runeReceiverQueue.push(key);
    keyReceiverQueue.push(keyName ?? "");
  });
  let ghostCounter = 0;
  const ghostMoveSpeed = difficultyLevel === "Hard" ? 1 : 2;
  const ticker = setInterval(() => {
    time--;
    ghostCounter++;
    if (time <= 0) {
      clearInterval(ticker);
      clearConsole();
      console.log(chalk.red.bold("GAME OVER: You ran out of time! ❌"));
      process.exit(0);
    }
    if (ghostCounter % ghostMoveSpeed === 0) {
      moveGhost(board);
      checkGhostCollision(board, ticker);
    }
    render(board, selectedTheme, time);
  }, 1000);

  while (true) {
    if (runeReceiverQueue.length > 0) {
      const r = runeReceiverQueue.shift()!;
      const key = keyReceiverQueue.shift()!;

      handleMove(board, { char: r, key });

      checkGhostCollision(board, ticker);

      render(board, selectedTheme, time);

      if (detectWin(board)) {
        clearInterval(ticker);
        console.log(
          chalk.green.bold("CONGRATULATIONS! You escaped the maze! 🎉")
        );
        process.exit(0);
      }
    }
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
}

main();
