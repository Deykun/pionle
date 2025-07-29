import { create } from "zustand";
import { devtools } from "zustand/middleware";
import {
  getBoardPosition,
  updateBoard,
  type BoardPosition,
} from "../utils/position";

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
  [position: BoardPosition]: GuessBoardCell;
};

export type GameStoreState = {
  size: {
    rows: number;
    columns: number;
  };
  board: GuessBoard;
  solution: Board;
  guesses: string[];
};

const getEmptyStateForGrid = (rows: number, columns: number) => {
  const board: GuessBoard = {};

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      board[getBoardPosition(row, column)] = {
        value: "",
        wrongPositions: [],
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
    ["b", "r", "a", "t", "u"],
    ["l", "a", "s", "e", "m"],
    ["a", "s", "t", "m", "y"],
    ["s", "t", "e", "a", "k"],
    ["k", "a", "r", "t", "a"],
  ];

  const board: Board = {};

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      board[getBoardPosition(row, column)] = {
        value: source[row][column],
      };
    }
  }

  return board;
};

export const useGameStore = create<GameStoreState>()(
  devtools(
    () =>
      ({
        ...getEmptyStateForGrid(5, 5),
        solution: getFakeSolution(5, 5),
        guesses: [],
      } satisfies GameStoreState),
    { name: "gameStore" }
  )
);

export const submitWord = async (word: string) => {
  const state = useGameStore.getState();
  if (word.length !== state.size.columns) {
    // alert("Too short");
    return false;
  }

  const board = updateBoard({
    word,
    state,
    modify: ({ cell, value, solution, restInRow, restInColumn }) => {
      const isAlreadyGuessed = cell.value;
      if (isAlreadyGuessed) {
        return cell;
      }

      const isJustGuessed = value === solution;
      const isWrongPosition =
        !isJustGuessed &&
        restInRow.includes(value) &&
        restInColumn.includes(value);

      return {
        ...cell,
        value: isJustGuessed ? value : "",
        wrongPositions: isWrongPosition
          ? Array.from(new Set(...cell.wrongPositions, value))
          : cell.wrongPositions,
      };
    },
  });

  useGameStore.setState({
    board,
    guesses: [...state.guesses, word],
  });

  return true;
};

export default useGameStore;
