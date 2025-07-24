import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { getBoardPosition, type BoardPosition } from "../utils/position";

type Board = {
  [position: BoardPosition]: {
    value: string;
  };
};

type GuessBoard = Board & {
  [position: BoardPosition]: {
    wrongPositions: string[];
  };
};

type GameStoreState = {
  size: {
    rows: number;
    columns: number;
  };
  board: GuessBoard;
  solution: Board;
};

const getEmptyStateForGrid = (rows: number, columns: number) => {
  const board: Board = {};

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      board[getBoardPosition(row, column)] = {
        value: "",
      };
    }
  }

  return {
    size: {
      rows,
      columns,
    },
    board,
  };
};

const getRandomLetter = (alphabet: string) => {
  const randomIndex = Math.floor(Math.random() * alphabet.length);

  return alphabet[randomIndex].trim();
};

const getFakeBoard = (rows: number, columns: number) => {
  const board = getEmptyStateForGrid(rows, columns).board;

  return Object.keys(board).reduce((stack: GuessBoard, position) => {
    stack[position as BoardPosition] = {
      value: getRandomLetter("p s      e n     ż d     r    c s            "),
      wrongPositions: [
        getRandomLetter("p s      e n     ż d     r    c s            "),
        getRandomLetter("p s      e n     ż d     r    c s            "),
        getRandomLetter("l            "),
        getRandomLetter("p            "),
        getRandomLetter("e            "),
      ].filter(Boolean),
    };
    return stack;
  }, {});
};

const getFakeSolution = (rows: number, columns: number) => {
  const board = getEmptyStateForGrid(rows, columns).board;

  return Object.keys(board).reduce((stack: Board, position) => {
    stack[position as BoardPosition] = { value: getRandomLetter("abcdefghi") };
    return stack;
  }, {});
};

export const useGameStore = create<GameStoreState>()(
  devtools(
    () =>
      ({
        ...getEmptyStateForGrid(4, 7),
        board: getFakeBoard(4, 7),
        solution: getFakeSolution(4, 7),
      } satisfies GameStoreState),
    { name: "gameStore" }
  )
);

export default useGameStore;
