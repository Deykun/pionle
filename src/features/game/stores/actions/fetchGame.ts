import type { Lang } from "@/config/types";
import type { Board, Game, GuessBoard } from "../gameStore";
import { getBoardPosition } from "../../utils/position";
import { getRandomElement } from "@/utils/array";

type FetchGameParam = {
  lang: Lang;
  size: {
    rows: number;
    columns: number;
  };
};

const getEmptyStateForGrid = (rows: number, columns: number) => {
  const board: GuessBoard = {};

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      board[getBoardPosition(row, column)] = {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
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

export type FinderBoard = string[][];

const convertBoardToSolution = ({
  board,
  size,
}: {
  board: FinderBoard;
  size: {
    rows: number;
    columns: number;
  };
}) => {
  const solutionBoard: Board = {};

  for (let row = 0; row < size.rows; row++) {
    for (let column = 0; column < size.columns; column++) {
      solutionBoard[getBoardPosition(row, column)] = {
        letter: board[row][column],
      };
    }
  }

  return solutionBoard;
};

export const fetchGame = async ({
  lang,
  size,
}: FetchGameParam): Promise<Game> => {
  const response = await fetch(
    `./dictionaries/${lang}/winning/${size.rows}x${size.columns}/boards.json`
  );

  const boards = (await response.json()) as FinderBoard[];

  const randomBoard = getRandomElement(boards);

  return {
    ...getEmptyStateForGrid(size.rows, size.columns),
    solution: convertBoardToSolution({ board: randomBoard, size }),
    guess: {
      mode: "row",
      row: "",
      column: "",
    },
    guesses: [],
  };
};
