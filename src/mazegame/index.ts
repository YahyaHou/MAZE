import * as readline from "readline";

import { Board, Difficulty, MazeTheme } from "../types/index.js";
import { THEMES, VALID_DIFFICULTY_LEVELS } from "../constants/index.js";
import {
  carve,
  findFarthestPoint,
  initializeCells
} from "../mazeboard/index.js";
import chalk from "chalk";

export const detectWin = (board: Board) => {
  return (
    board.playerXPosition === board.gateXPosition &&
    board.playerYPosition === board.gateYPosition
  );
};

export async function getDifficultyLevel(): Promise<Difficulty> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const askQuestion = (question: string): Promise<string> => {
    return new Promise((resolve) => {
      rl.question(question, resolve);
    });
  };

  while (true) {
    let difficulty = await askQuestion(
      chalk.magenta.bold("Choose a difficulty level (Easy, Medium, or Hard): ")
    );

    difficulty = difficulty.trim();
    if (VALID_DIFFICULTY_LEVELS.includes(difficulty as Difficulty)) {
      rl.close();
      return difficulty as Difficulty;
    }
    console.error(
      chalk.red.bold(
        "Invalid difficulty level. Please choose from Easy, Medium, or Hard."
      )
    );
  }
}

export async function getTheme(): Promise<MazeTheme> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const askQuestion = (question: string): Promise<string> => {
    return new Promise((resolve) => rl.question(question, resolve));
  };

  const themeNames = Object.keys(THEMES);

  while (true) {
    console.log("\n--- Available Themes ---");
    console.log(themeNames.join(`, `));
    let choice = await askQuestion(chalk.bold("Choose a theme name: "));
    choice = choice.trim();

    if (THEMES[choice]) {
      rl.close();
      return THEMES[choice];
    }

    console.error(
      chalk.red(`Invalid theme. Please pick from: ${themeNames.join(", ")}`)
    );
  }
}

export function initializeBoard(difficultyLevel: Difficulty): Board {
  let board: Board;

  switch (difficultyLevel) {
    case "Hard": {
      const width = 32;
      const height = 16;

      board = {
        cells: initializeCells(width, height),
        playerXPosition: Math.floor(Math.random() * width) * 2 + 1,
        playerYPosition: Math.floor(Math.random() * height) * 2 + 1,
        gateXPosition: 0,
        gateYPosition: 0,
        ghostXPosition: 0,
        ghostYPosition: 0,
        isGhostActive: true
      };
      break;
    }

    case "Medium": {
      const width = 24;
      const height = 10;

      board = {
        cells: initializeCells(width, height),
        playerXPosition: Math.floor(Math.random() * width) * 2 + 1,
        playerYPosition: Math.floor(Math.random() * height) * 2 + 1,
        gateXPosition: 0,
        gateYPosition: 0,
        ghostXPosition: 0,
        ghostYPosition: 0,
        isGhostActive: true
      };
      break;
    }

    case "Easy": {
      const width = 12;
      const height = 6;

      board = {
        cells: initializeCells(width, height),
        playerXPosition: Math.floor(Math.random() * width) * 2 + 1,
        playerYPosition: Math.floor(Math.random() * height) * 2 + 1,
        gateXPosition: 0,
        gateYPosition: 0,
        ghostXPosition: 0,
        ghostYPosition: 0,
        isGhostActive: false
      };
      break;
    }

    default:
      throw new Error("Invalid difficulty level");
  }

  carve(board.cells, board.playerXPosition, board.playerYPosition);

  const [gateX, gateY] = findFarthestPoint(
    board.cells,
    board.playerXPosition,
    board.playerYPosition
  );

  board.gateXPosition = gateX;
  board.gateYPosition = gateY;
  board.ghostXPosition = gateX;
  board.ghostYPosition = gateY;

  board.cells[gateY][gateX].isWall = false;

  return board;
}
