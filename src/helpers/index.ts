import chalk from "chalk";
import { boardToString } from "../mazeboard/index.js";
import { Board, Difficulty, MazeTheme } from "../types/index.js";
import { clearConsole } from "../utils/index.js";

export function randomPermutation(n: number) {
  const arr = Array.from({ length: n }, (_, i) => i);

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
}

export function initialTime(difficulty: Difficulty) {
  let initialTime: number;
  switch (difficulty) {
    case "Easy":
      initialTime = 60;
      break;
    case "Medium":
      initialTime = 100;
      break;
    case "Hard":
      initialTime = 130;
      break;
    default:
      initialTime = 90;
  }
  return initialTime;
}

export const render = (board: Board, theme: MazeTheme, time: number) => {
  clearConsole();
  console.log(boardToString(board, theme));
  if (time <= 10) {
    const warning = chalk.red.bold.inverse(
      " !!! HURRY UP !!! You're running out of time ⏱ "
    );
    const timer = chalk.red.bold(`${time} seconds`);
    console.log(`${warning} Remaining: ${timer}`);
  } else {
    console.log(chalk.whiteBright(`Remaining: ${chalk.bold(time)} seconds`));
  }
};

export const checkGhostCollision = (board: Board, ticker: NodeJS.Timeout) => {
  if (
    board.isGhostActive &&
    board.playerXPosition === board.ghostXPosition &&
    board.playerYPosition === board.ghostYPosition
  ) {
    clearInterval(ticker);
    clearConsole();
    console.log(
      chalk.red.bold("\nBOO! 👻 The Ghost caught you! GAME OVER! ❌")
    );
    process.exit(0);
  }
};
