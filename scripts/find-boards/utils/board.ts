import type { FinderBoard } from "./finder";

const createEmptyArray = (length: number) => new Array(length).fill("_");

export const createEmptyBoard = (size: { rows: number; columns: number }) => {
  const board: FinderBoard = [];

  for (let row = 0; row < size.rows; row++) {
    board[row] = createEmptyArray(size.columns);
  }

  return board;
};
