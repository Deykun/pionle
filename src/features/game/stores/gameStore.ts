import i18next from "i18next";
import { create } from "zustand";
import { devtools, persist, subscribeWithSelector } from "zustand/middleware";
import {
  getBoardPosition,
  updateBoard,
  type BoardPosition,
} from "../utils/position";
import type { Lang } from "@/config/types";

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

export type Game = {
  size: {
    rows: number;
    columns: number;
  };
  board: GuessBoard;
  solution: Board;
  guesses: string[];
};

export type GameMode = "daily" | "practice";

export type GameKey = "" | `${Lang}-${GameMode}`;

export type GameStoreState = {
  key: GameKey;
  keyBeingLoaded: GameKey;
  byKey: {
    [key in GameKey]?: Game;
  };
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
    ["g", "ł", "o", "w", "a"],
    ["r", "y", "b", "o", "m"],
    ["o", "k", "o", "ł", "o"],
    ["b", "a", "z", "a", "r"],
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
  subscribeWithSelector(
    persist(
      devtools(
        () =>
          ({
            key: `${i18next.language as Lang}-daily`,
            keyBeingLoaded: "",
            byKey: {},
          } satisfies GameStoreState),
        { name: "gameStore" }
      ),
      {
        name: "game-store",
        // The key is skipped, it is read from the URL
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        partialize: ({ key, keyBeingLoaded, ...state }) => state,
      }
    )
  )
);

i18next.on("languageChanged", (language) => {
  const key = `${language as Lang}-daily`;

  const didLanguageChanged = useGameStore.getState().key !== key;

  if (didLanguageChanged) {
    useGameStore.setState({
      key: `${language as Lang}-daily`,
    });
  }
});

const fetchGameIfNeeded = () => {
  const state = useGameStore.getState();
  const key = state.key;

  if (!key || state.byKey[key]) {
    return;
  }

  const isAlreadyFetching = key === state.keyBeingLoaded;
  if (isAlreadyFetching) {
    return;
  }

  useGameStore.setState((state) => ({
    ...state,
    byKey: {
      ...state.byKey,
      [key]: {
        ...getEmptyStateForGrid(5, 5),
        solution: getFakeSolution(5, 5),
        guesses: [],
      },
    },
  }));
};

fetchGameIfNeeded();

useGameStore.subscribe((state) => state.key, fetchGameIfNeeded);

export const submitWord = async (word: string) => {
  const state = useGameStore.getState();

  const key = state.key;
  const game = state.byKey[key];
  if (!key || !game) {
    return false;
  }

  if (word.length !== game.size.columns) {
    // alert("Too short");
    return false;
  }

  const board = updateBoard({
    word,
    game,
    modify: ({ cell, letter, solution, restInRow, typedInRowButIncorrect }) => {
      const isAlreadyGuessed = cell.letter;
      if (isAlreadyGuessed) {
        return cell;
      }

      const isJustGuessed = letter === solution;
      const isGuessed = isJustGuessed || cell.letter;
      const isWrongPosition = !isGuessed && restInRow.includes(letter);

      return {
        ...cell,
        letter: isJustGuessed ? letter : cell.letter,
        incorrectPositionLetters: isWrongPosition
          ? Array.from(new Set([...cell.incorrectPositionLetters, letter]))
          : cell.incorrectPositionLetters,
        incorrectLetters: Array.from(
          new Set([...cell.incorrectLetters, ...typedInRowButIncorrect])
        ),
      };
    },
  });

  useGameStore.setState({
    ...state,
    byKey: {
      ...state.byKey,
      [key]: {
        ...state.byKey[key],
        board,
        guesses: [...game.guesses, word],
      },
    },
  });

  return true;
};

export default useGameStore;
