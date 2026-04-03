import { ChalkInstance } from "chalk";

export type Difficulty = "Easy" | "Medium" | "Hard";

export type Cell = {
  isWall: boolean;
  isVisited: boolean;
};

export type Board = {
  cells: Cell[][];
  playerXPosition: number;
  playerYPosition: number;
  gateXPosition: number;
  gateYPosition: number;
  ghostXPosition: number;
  ghostYPosition: number;
  isGhostActive?: boolean;
};

export type KeyInput = {
  char?: string;
  key?: string;
};

export interface MazeTheme {
  playerColor: ChalkInstance;
  gateColor: ChalkInstance;
  wallColor: ChalkInstance;
  ghostColor: ChalkInstance;
  wallChar: string;
}
