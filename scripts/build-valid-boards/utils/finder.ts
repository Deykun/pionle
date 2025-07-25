import chalk from "chalk";

import { timerStart, timerStatus } from "../../utils/time";
import { formatLargeNumber } from "../../../src/utils/format";

import { createEmptyBoard } from "./board";

export type FinderBoard = string[][];

export type FinderMeta = {
  size: {
    rows: number;
    columns: number;
  };
  boards: {
    all: number;
    allWordsUnique: number;
    allWordsMirrored: number;
    someWordsDuplicated: number;
  };
  words: {
    passed: number;
    usedForRows: number;
    usedForColumns: number;
  };
  durationInSeconds: number;
  timePerRow: {
    row: number;
    durationInSeconds: number;
    boards: number;
  }[];
};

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

const existingStartsCache: [
  Set<string>,
  Set<string>,
  Set<string>,
  Set<string>,
  Set<string>,
  Set<string>
] = [new Set(), new Set(), new Set(), new Set(), new Set(), new Set()];

const hasWordStartingWithCache: {
  [start: string]: boolean;
} = {};

const buildExistingStartsIndex = (verticalWords: string[]) => {
  verticalWords.forEach((word, index) => {
    existingStartsCache[0].add(word.slice(0, 1));
    existingStartsCache[1].add(word.slice(0, 2));
    existingStartsCache[2].add(word.slice(0, 3));
    existingStartsCache[3].add(word.slice(0, 4));
    existingStartsCache[4].add(word.slice(0, 5));
    existingStartsCache[5].add(word.slice(0, 6));

    if (index % 300 === 0) {
      console.log(
        `${chalk.red(
          ((index / verticalWords.length) * 100).toFixed(1)
        )}% - building index`
      );
    }
  });
};

const getHasWordsStartingWith = (
  prefix: string,
  verticalWords: string[]
): boolean => {
  if (typeof hasWordStartingWithCache[prefix] === "boolean") {
    return hasWordStartingWithCache[prefix];
  }

  if (prefix.length <= existingStartsCache.length) {
    return existingStartsCache[prefix.length - 1].has(prefix);
  }

  const hasWordStartingWith = verticalWords.some((word) =>
    word.startsWith(prefix)
  );

  if (hasWordStartingWith === false) {
    hasWordStartingWithCache[prefix] = hasWordStartingWith;
  }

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

type BoardsByType = {
  all: FinderBoard[];
  allWordsUnique: FinderBoard[];
  allWordsMirrored: FinderBoard[];
  someWordsDuplicated: FinderBoard[];
};

export const findBoards = ({
  size,
  words,
}: FindBoardParams): {
  boardsByType: BoardsByType;
  meta: FinderMeta;
} => {
  timerStart({ key: "findBoards" });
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

  const meta: FinderMeta = {
    size,
    words: {
      passed: words.length,
      usedForRows: horizontalWords.length,
      usedForColumns: verticalWords.length,
    },
    boards: {
      all: 0,
      allWordsUnique: 0,
      allWordsMirrored: 0,
      someWordsDuplicated: 0,
    },
    durationInSeconds: 0,
    timePerRow: [],
  };

  buildExistingStartsIndex(verticalWords);

  const emptyBoard = createEmptyBoard(size);

  let validPartialBoards: FinderBoard[] = horizontalWords.map((word) =>
    getBoardWithWordInRow({ board: emptyBoard, word, row: 0 })
  );

  let newValidPartialBoards: FinderBoard[] = [];
  for (let row = 1; row < size.rows; row++) {
    timerStart({ key: "row" });

    newValidPartialBoards = validPartialBoards.flatMap(
      (board, rootBoardIndex) => {
        if (rootBoardIndex % 500 === 0) {
          const { progressPercent, timeLeftText } = timerStatus({
            progressPercent: rootBoardIndex / validPartialBoards.length,
            key: "row",
          });
          const { timePassedText: timePassedTextInTotal } = timerStatus({
            key: "findBoards",
          });
          console.log(
            [
              `${chalk.red(progressPercent)}% - checking row ${chalk.green(
                row + 1
              )} for the board below (${chalk.blue(
                formatLargeNumber(rootBoardIndex)
              )} out of ${chalk.blue(
                formatLargeNumber(validPartialBoards.length)
              )} completed`,
              timeLeftText
                ? ` - will finish in ${chalk.yellow(
                    timeLeftText
                  )} - entire process running for ${chalk.gray(
                    timePassedTextInTotal
                  )})`
                : ")",
            ]
              .filter(Boolean)
              .join("")
          );
          console.log(board);
        }

        return horizontalWords
          .map((word) => getBoardWithWordInRow({ board, word, row }))
          .filter((board) => {
            return getIsVerticalPartValid({
              board,
              verticalWords,
            });
          });
      }
    );

    validPartialBoards = newValidPartialBoards;

    const { timePassedInSeconds } = timerStatus({
      key: "row",
    });

    meta.timePerRow.push({
      row: row + 1,
      durationInSeconds: timePassedInSeconds,
      boards: validPartialBoards.length,
    });

    console.log(
      ` - for ${chalk.green(row + 1)} row has ${chalk.blue(
        formatLargeNumber(newValidPartialBoards.length)
      )} valid boards.`
    );
  }

  console.log(
    `Found ${chalk.blue(validPartialBoards.length)} valid ${chalk.green(
      size.rows
    )}×${chalk.green(size.columns)} boards.`
  );

  console.log("");
  console.log("Diving boards by number of duplicates.");

  const uniqBoardWordsCount = size.columns + size.rows;
  // Only possible for squares 2x2 3x3 4x4 etc.
  const mirrorBoardWordCount = size.columns;

  const boardsByType = validPartialBoards.reduce(
    (stack: BoardsByType, board) => {
      const wordsInRows = board.map((row) => row.join(""));

      const wordsInColumns: string[] = [];
      for (let column = 0; column < size.columns; column++) {
        wordsInColumns.push(board.map((row) => row[column]).join(""));
      }

      const uniqueWordsCount = Array.from(
        new Set([...wordsInRows, ...wordsInColumns])
      ).length;

      stack.all.push(board);
      if (uniqueWordsCount === uniqBoardWordsCount) {
        stack.allWordsUnique.push(board);
      } else if (uniqueWordsCount === mirrorBoardWordCount) {
        stack.allWordsMirrored.push(board);
      } else {
        stack.someWordsDuplicated.push(board);
      }

      return stack;
    },
    {
      all: [],
      allWordsUnique: [],
      allWordsMirrored: [],
      someWordsDuplicated: [],
    }
  );

  meta.boards = {
    all: boardsByType.all.length,
    allWordsUnique: boardsByType.allWordsUnique.length,
    allWordsMirrored: boardsByType.allWordsMirrored.length,
    someWordsDuplicated: boardsByType.someWordsDuplicated.length,
  };

  const { timePassedInSeconds } = timerStatus({
    key: "findBoards",
  });

  meta.durationInSeconds = timePassedInSeconds;

  return {
    meta,
    boardsByType,
  };
};
