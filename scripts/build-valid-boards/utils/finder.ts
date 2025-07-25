import chalk from "chalk";

import { formatLargeNumber } from "../../../src/utils/format";

import { createEmptyBoard } from "./board";

export type FinderBoard = string[][];

const cloneObject = <T>(object: T) => {
  return JSON.parse(JSON.stringify(object)) as T;
};

const getBoardWithWordInRow = (params: {
  board: FinderBoard;
  word: string;
  row: number;
}) => {
  const board = cloneObject(params.board);

  board[params.row] = params.word.split("");

  return board;
};

const hasWordStartingWithCache: {
  [start: string]: boolean;
} = {};

const getHasWordsStartingWith = (
  prefix: string,
  verticalWords: string[]
): boolean => {
  if (typeof hasWordStartingWithCache[prefix] === "boolean") {
    return hasWordStartingWithCache[prefix];
  }

  const hasWordStartingWith = verticalWords.some((word) =>
    word.startsWith(prefix)
  );

  hasWordStartingWithCache[prefix] = hasWordStartingWith;

  return hasWordStartingWith;
};

const getIsVerticalPartValid = (params: {
  board: FinderBoard;
  verticalWords: string[];
}) => {
  for (let column = 0; column < params.board[0].length; column++) {
    const wordCreatedVertically = params.board
      .map((row) => row[column])
      .join("")
      .trim();

    const hasWordStartingWith = getHasWordsStartingWith(
      wordCreatedVertically,
      params.verticalWords
    );

    if (!hasWordStartingWith) {
      return false;
    }
  }

  return true;
};

type FindBoardParams = {
  size: {
    rows: number;
    columns: number;
  };
  words: string[];
};

export const findBoards = ({ size, words }: FindBoardParams): FinderBoard[] => {
  console.log(" ");
  console.log(
    `Looking for valid ${chalk.green(size.rows)}×${chalk.green(
      size.columns
    )} boards.`
  );

  const horizontalWords = words.filter((word) => word.length === size.columns);
  const verticalWords =
    size.columns === size.rows
      ? horizontalWords
      : words.filter((word) => word.length === size.rows);

  console.log(
    ` - for ${chalk.blue(
      formatLargeNumber(horizontalWords.length)
    )} valid words for ${size.columns}.`
  );
  if (size.columns !== size.rows) {
    console.log(
      ` - for ${chalk.blue(
        formatLargeNumber(verticalWords.length)
      )} valid words for ${size.rows}.`
    );
  }

  const emptyBoard = createEmptyBoard(size);

  // let validPartialBoards: FinderBoard[] = horizontalWords.map((word) =>
  //   getBoardWithWordInRow({ board: emptyBoard, word, row: 0 })
  // );

  let validPartialBoards: FinderBoard[] = [
    // getBoardWithWordInRow({ board: emptyBoard, word: "hej", row: 0 }),
    getBoardWithWordInRow({ board: emptyBoard, word: "konik", row: 0 }),
  ];

  let newValidPartialBoards: FinderBoard[] = [];
  for (let row = 1; row < size.rows; row++) {
    newValidPartialBoards = validPartialBoards.flatMap((board) =>
      horizontalWords
        .map((word) => getBoardWithWordInRow({ board, word, row }))
        .filter((board, index) => {
          if (index % 500000 === 0) {
            console.log(board);
          }

          return getIsVerticalPartValid({ board, verticalWords });
        })
    );

    validPartialBoards = newValidPartialBoards;

    console.log(
      ` - for ${chalk.green(row + 1)} row has ${chalk.blue(
        formatLargeNumber(newValidPartialBoards.length)
      )} valid boards.`
    );
  }

  // They are valid when the end is reached during checking
  const validBoards = validPartialBoards;

  console.log(
    `Found ${chalk.blue(validPartialBoards.length)} valid ${chalk.green(
      size.rows
    )}×${chalk.green(size.columns)} boards.`
  );

  return validBoards;
};
