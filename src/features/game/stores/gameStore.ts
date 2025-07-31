import { create } from "zustand";
import { devtools } from "zustand/middleware";
import {
  getBoardPosition,
  updateBoard,
  type BoardPosition,
} from "../utils/position";

type Board = {
  [position: BoardPosition]: {
    letter: string;
  };
};

export type GuessBoardCell = {
  letter: string;
  incorrectPositionLetters: string[];
  incorrectLetters: string[];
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
        letter: "",
        incorrectPositionLetters: [],
        incorrectLetters: [],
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
    ["c", "z", "o", "ł", "g"],
    ["z", "a", "p", "a", "l"],
    ["a", "t", "o", "m", "u"],
    ["s", "e", "n", "a", "t"],
    ["u", "m", "y", "ł", "a"],
  ];

  const board: Board = {};

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      board[getBoardPosition(row, column)] = {
        letter: source[row][column],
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
    modify: ({ cell, letter, solution, restInRow, restInColumn }) => {
      const isAlreadyGuessed = cell.letter;
      if (isAlreadyGuessed) {
        return cell;
      }

      const isJustGuessed = letter === solution;
      const isWrongPosition =
        !isJustGuessed &&
        restInRow.includes(letter) &&
        restInColumn.includes(letter);

      return {
        ...cell,
        letter: isJustGuessed ? letter : "",
        incorrectPositionLetters: isWrongPosition
          ? Array.from(new Set([...cell.incorrectPositionLetters, letter]))
          : cell.incorrectPositionLetters,
        incorrectLetters: !isJustGuessed
          ? Array.from(new Set([...cell.incorrectLetters, letter]))
          : cell.incorrectLetters,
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
