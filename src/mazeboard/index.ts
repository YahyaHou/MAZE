import { MAZE_GATE, MAZE_PLAYER } from "../constants/index.js";
import { randomPermutation } from "../helpers/index.js";
import { Board, Cell, KeyInput, MazeTheme } from "../types/index.js";

export function initializeCells(width: number, height: number): Cell[][] {
  const cells: Cell[][] = new Array(height * 2 + 1);
  for (let i = 0; i < cells.length; i++) {
    cells[i] = new Array(width * 2 + 1);
    for (let j = 0; j < cells[i].length; j++) {
      cells[i][j] = {
        isWall: true,
        isVisited: false
      };
    }
  }
  return cells;
}

export function carve(cells: Cell[][], x: number, y: number) {
  cells[y][x].isVisited = true;
  cells[y][x].isWall = false;

  const directions = randomPermutation(4);

  for (const direction of directions) {
    switch (direction) {
      case 0:
        if (y - 2 > 0 && !cells[y - 2][x].isVisited) {
          cells[y - 1][x].isWall = false;
          carve(cells, x, y - 2);
        }
        break;

      case 1:
        if (x + 2 < cells[y].length - 1 && !cells[y][x + 2].isVisited) {
          cells[y][x + 1].isWall = false;
          carve(cells, x + 2, y);
        }
        break;

      case 2:
        if (y + 2 < cells.length - 1 && !cells[y + 2][x].isVisited) {
          cells[y + 1][x].isWall = false;
          carve(cells, x, y + 2);
        }
        break;

      case 3:
        if (x - 2 > 0 && !cells[y][x - 2].isVisited) {
          cells[y][x - 1].isWall = false;
          carve(cells, x - 2, y);
        }
        break;
    }
  }
}

export function boardToString(b: Board, theme: MazeTheme): string {
  let s = "";

  for (let i = 0; i < b.cells.length; i++) {
    const row = b.cells[i];

    for (let j = 0; j < row.length; j++) {
      const col = row[j];

      if (i === b.playerYPosition && j === b.playerXPosition) {
        s += theme.playerColor(MAZE_PLAYER);
      } else if (
        b.isGhostActive &&
        i === b.ghostYPosition &&
        j === b.ghostXPosition
      ) {
        s += theme.ghostColor("G");
      } else if (i === b.gateYPosition && j === b.gateXPosition) {
        s += theme.gateColor(MAZE_GATE);
      } else if (col.isWall) {
        s += theme.wallColor(theme.wallChar);
      } else {
        s += " ";
      }
    }
    s += "\n";
  }
  return s;
}

export function handleMove(b: Board, input: KeyInput) {
  const { char, key } = input;

  switch (true) {
    case char === "q":
      process.exit(0);

    case char === "w" || key === "up":
      if (
        b.playerYPosition > 0 &&
        !b.cells[b.playerYPosition - 1][b.playerXPosition].isWall
      ) {
        b.playerYPosition--;
      }
      break;

    case char === "d" || key === "right":
      if (
        b.playerXPosition < b.cells[b.playerYPosition].length - 1 &&
        !b.cells[b.playerYPosition][b.playerXPosition + 1].isWall
      ) {
        b.playerXPosition++;
      }
      break;

    case char === "s" || key === "down":
      if (
        b.playerYPosition < b.cells.length - 1 &&
        !b.cells[b.playerYPosition + 1][b.playerXPosition].isWall
      ) {
        b.playerYPosition++;
      }
      break;

    case char === "a" || key === "left":
      if (
        b.playerXPosition > 0 &&
        !b.cells[b.playerYPosition][b.playerXPosition - 1].isWall
      ) {
        b.playerXPosition--;
      }
      break;
  }
}

export function findFarthestPoint(
  c: Cell[][],
  startX: number,
  startY: number
): [number, number] {
  const distances: number[][] = new Array(c.length);

  for (let i = 0; i < distances.length; i++) {
    distances[i] = new Array(c[i].length);

    for (let j = 0; j < distances[i].length; j++) {
      distances[i][j] = -1;
    }
  }

  const queue: [number, number][] = [];
  queue.push([startX, startY]);

  distances[startY][startX] = 0;

  while (queue.length > 0) {
    const cell = queue.shift()!;
    const x = cell[0];
    const y = cell[1];

    const directions = [
      { dx: -1, dy: 0 },
      { dx: 1, dy: 0 },
      { dx: 0, dy: -1 },
      { dx: 0, dy: 1 }
    ];

    for (const dir of directions) {
      const newX = x + dir.dx;
      const newY = y + dir.dy;

      if (
        newX >= 0 &&
        newX < c[0].length &&
        newY >= 0 &&
        newY < c.length &&
        !c[newY][newX].isWall &&
        distances[newY][newX] === -1
      ) {
        distances[newY][newX] = distances[y][x] + 1;
        queue.push([newX, newY]);
      }
    }
  }

  let maxDistance = -1;
  let farthestX = 0;
  let farthestY = 0;

  for (let y = 0; y < distances.length; y++) {
    const row = distances[y];

    for (let x = 0; x < row.length; x++) {
      const dist = row[x];

      if (dist > maxDistance) {
        maxDistance = dist;
        farthestX = x;
        farthestY = y;
      }
    }
  }

  return [farthestX, farthestY];
}

// Manhattan Distance
export function moveGhost(b: Board) {
  if (!b.isGhostActive) return;

  const directions = [
    { x: 0, y: -1 },
    { x: 0, y: 1 },
    { x: -1, y: 0 },
    { x: 1, y: 0 }
  ];

  const validMoves = directions.filter((dir) => {
    const newX = b.ghostXPosition + dir.x;
    const newY = b.ghostYPosition + dir.y;

    return (
      newY >= 0 &&
      newY < b.cells.length &&
      newX >= 0 &&
      newX < b.cells[0].length &&
      !b.cells[newY][newX].isWall
    );
  });

  if (validMoves.length === 0) return;

  let chosenMove;

  if (Math.random() < 0.7) {
    chosenMove = validMoves.reduce((best, current) => {
      const destBest =
        Math.abs(b.ghostXPosition + best.x - b.playerXPosition) +
        Math.abs(b.ghostYPosition + best.y - b.playerYPosition);
      const destCurr =
        Math.abs(b.ghostXPosition + current.x - b.playerXPosition) +
        Math.abs(b.ghostYPosition + current.y - b.playerYPosition);
      return destCurr < destBest ? current : best;
    });
  } else {
    chosenMove = validMoves[Math.floor(Math.random() * validMoves.length)];
  }

  b.ghostXPosition += chosenMove.x;
  b.ghostYPosition += chosenMove.y;
}
