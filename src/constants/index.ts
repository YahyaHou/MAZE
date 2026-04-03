import chalk from "chalk";
import { Difficulty, MazeTheme } from "../types/index.js";

export const MAZE_PLAYER = "┃";
export const MAZE_GATE = "┃";

export const EASY_LEVEL: Difficulty = "Easy";
export const MEDIUM_LEVEL: Difficulty = "Medium";
export const HARD_LEVEL: Difficulty = "Hard";

export const VALID_DIFFICULTY_LEVELS: Difficulty[] = [
  EASY_LEVEL,
  MEDIUM_LEVEL,
  HARD_LEVEL
];

export const THEMES: Record<string, MazeTheme> = {
  cyberpunk: {
    playerColor: chalk.magentaBright.bold,
    gateColor: chalk.yellowBright,
    ghostColor: chalk.cyanBright.bold,
    wallColor: chalk.blue,
    wallChar: "▓"
  },
  deepSea: {
    playerColor: chalk.cyanBright,
    gateColor: chalk.white.bold,
    ghostColor: chalk.blueBright,
    wallColor: chalk.blue.dim,
    wallChar: "░"
  },
  forest: {
    playerColor: chalk.whiteBright,
    gateColor: chalk.magenta.dim,
    ghostColor: chalk.yellow,
    wallColor: chalk.green,
    wallChar: "♣"
  },
  midnightGold: {
    playerColor: chalk.yellowBright.bold,
    gateColor: chalk.white.underline,
    ghostColor: chalk.redBright,
    wallColor: chalk.gray,
    wallChar: "█"
  },
  hacker: {
    playerColor: chalk.greenBright.bold,
    gateColor: chalk.white,
    ghostColor: chalk.green,
    wallColor: chalk.green.dim,
    wallChar: "▒"
  },
  inferno: {
    playerColor: chalk.redBright.bold,
    gateColor: chalk.yellow.bold,
    ghostColor: chalk.white,
    wallColor: chalk.red.dim,
    wallChar: "╬"
  },
  vaporwave: {
    playerColor: chalk.cyan.bold,
    gateColor: chalk.whiteBright,
    ghostColor: chalk.magentaBright,
    wallColor: chalk.magenta.dim,
    wallChar: "░"
  },
  arctic: {
    playerColor: chalk.blueBright.bold,
    gateColor: chalk.cyan,
    ghostColor: chalk.white.bold,
    wallColor: chalk.white,
    wallChar: "❄"
  },
  monarchy: {
    playerColor: chalk.yellow.bold,
    gateColor: chalk.redBright,
    ghostColor: chalk.blueBright,
    wallColor: chalk.magenta,
    wallChar: "█"
  }
};
