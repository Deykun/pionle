import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { getBoardPosition, type BoardPosition } from "../utils/position";

type Board = {
  [position: BoardPosition]: {
    value: string;
  };
};

export type GuessBoardCell = {
  value: string;
  wrongPositions: string[];
};

export type GuessBoard = Board & {
  [position: BoardPosition]: GuessBoardCell,
};

type GameStoreState = {
  size: {
    rows: number;
    columns: number;
  };
  board: GuessBoard;
  solution: Board;
  guesses: string[];
};

const getEmptyStateForGrid = (rows: number, columns: number) => {
  const board: Board = {};

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      board[getBoardPosition(row, column)] = {
        value: row === 0 && column === 0 ? "m" : "",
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

const getFakeSolution = (rows: number, columns: number) => {
  const source = [
    ["m", "o", "ż", "e"],
    ["a", "p", "e", "l"],
    ["r", "o", "b", "i"],
    ["k", "r", "e", "t"],
    ["a", "u", "r", "a"],
  ];

  const board: Board = {};

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      board[getBoardPosition(row, column)] = {
        // It's flipped
        value: source[column][row],
      };
    }
  }

  return board;
};

export const useGameStore = create<GameStoreState>()(
  devtools(
    () =>
      ({
        ...getEmptyStateForGrid(4, 5),
        board: getEmptyStateForGrid(4, 5),
        solution: getFakeSolution(4, 5),
        guesses: [],
      } satisfies GameStoreState),
    { name: "gameStore" }
  )
);

export const submitWord = async (word: string) => {
  const state = useGameStore.getState();
  if (word.length !== state.size.columns) {
    alert("Too short");
  }

  const charactersPerColumn = word.split("");
  console.log(charactersPerColumn);

  useGameStore.setState(() => {
    // const board = board.map

    // getBoardPosition(row, column)
    // const board = state;

    // board
    return {};
  });
};

export default useGameStore;
