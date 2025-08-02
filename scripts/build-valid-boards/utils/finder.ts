import chalk from "chalk";

import { formatDuration, timerStart, timerStatus } from "../../utils/time";
import { removeDiacritics } from "../../../src/utils/words";
import { formatLargeNumber } from "../../../src/utils/format";

export type FinderBoard = string[][];

export type FinderMeta = {
  size: {
    rows: number;
    columns: number;
  };
  boardStartingWith: string;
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
    combinations: number;
  }[];
};

const cloneBoard = (board: FinderBoard) => {
  return board.map((row) => row.map((cell) => cell));
};

const getBoardWithWordInRow = (params: {
  board: FinderBoard;
  word: string;
  row: number;
}) => {
  const board = cloneBoard(params.board);

  board[params.row] = params.word.split("");

  return board;
};

const existingStartsCache: [
  Set<string>,
  Set<string>,
  Set<string>,
  Set<string>,
  Set<string>,
  Set<string>,
  Set<string>,
  Set<string>,
  Set<string>
] = [
  new Set(),
  new Set(),
  new Set(),
  new Set(),
  new Set(),
  new Set(),
  new Set(),
  new Set(),
  new Set(),
];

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
    existingStartsCache[6].add(word.slice(0, 7));
    existingStartsCache[7].add(word.slice(0, 8));
    existingStartsCache[8].add(word.slice(0, 9));

    if (index % 5000 === 0) {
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
      .join("");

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
  boardStartingWith?: string;
  horizontalWordsLimit?: number;
  verticalWordsLimit?: number;
  words: string[];
};

type BoardsByType = {
  all: FinderBoard[];
  allWordsUnique: FinderBoard[];
  allWordsMirrored: FinderBoard[];
  someWordsDuplicated: FinderBoard[];
};

type PromisingBoards = {
  [row: number]: FinderBoard[];
};

export const findBoards = ({
  size,
  words,
  boardStartingWith = "",
  horizontalWordsLimit,
  verticalWordsLimit,
}: FindBoardParams): {
  boardsByType: BoardsByType;
  meta: FinderMeta;
  promisingBoards: PromisingBoards;
} => {
  timerStart({ key: "findBoards" });
  console.log(" ");
  console.log(
    `Looking for valid ${chalk.green(size.rows)}×${chalk.green(
      size.columns
    )} boards.`
  );

  const horizontalWords = words
    .filter((word) => word.length === size.columns)
    .slice(0, horizontalWordsLimit || words.length);

  const verticalWords = words
    .filter((word) => word.length === size.rows)
    .slice(0, verticalWordsLimit || horizontalWordsLimit || words.length);

  console.log(
    ` - ${chalk.blue(
      formatLargeNumber(horizontalWords.length)
    )} valid words for ${size.columns}.`
  );
  if (size.columns !== size.rows) {
    console.log(
      ` - ${chalk.blue(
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
    boardStartingWith,
    boards: {
      all: 0,
      allWordsUnique: 0,
      allWordsMirrored: 0,
      someWordsDuplicated: 0,
    },
    durationInSeconds: 0,
    timePerRow: [],
  };

  let promisingBoards: PromisingBoards = {};

  buildExistingStartsIndex(verticalWords);

  const boardStartingWithForFilter = removeDiacritics(boardStartingWith);

  let validPartialBoards: FinderBoard[] = horizontalWords
    .filter((word) => {
      return (
        boardStartingWith === "" ||
        removeDiacritics(word).startsWith(boardStartingWithForFilter)
      );
    })
    .map((word) =>
      getBoardWithWordInRow({
        board: [],
        word,
        row: 0,
      })
    );

  if (boardStartingWith) {
    console.log(" ");
    console.log(
      `boardStartingWith = "${chalk.red(
        boardStartingWith
      )}" limited number of starting boards from ${chalk.green(
        horizontalWords.length
      )} to ${chalk.green(validPartialBoards.length)}.`
    );
    console.log(" ");
  }

  let newValidPartialBoards: FinderBoard[] = [];
  for (let row = 1; row < size.rows; row++) {
    timerStart({ key: "row" });

    let nextRowPrediction = {
      valid: 0,
      invalid: 0,
      max: validPartialBoards.length * horizontalWords.length,
    };

    newValidPartialBoards = validPartialBoards.flatMap(
      (board, rootBoardIndex) => {
        return horizontalWords
          .map((word, wordIndex) => {
            if (
              (wordIndex * rootBoardIndex) % 750000 === 0 &&
              wordIndex !== 0 &&
              rootBoardIndex !== 0
            ) {
              const { progressPercent, timeLeftText, timePassedInSeconds } =
                timerStatus({
                  progressPercent: rootBoardIndex / validPartialBoards.length,
                  key: "row",
                });
              const { timePassedText: timePassedTextInTotal } = timerStatus({
                key: "findBoards",
              });

              const numberOfBoardsInNextStep = nextRowPrediction.valid
                ? Math.floor(
                    (nextRowPrediction.valid /
                      (nextRowPrediction.valid + nextRowPrediction.invalid)) *
                      nextRowPrediction.max
                  )
                : 0;

              let durationOfNextStep = "";
              if (numberOfBoardsInNextStep && row + 1 !== size.rows) {
                const speedPerBoard = rootBoardIndex / timePassedInSeconds;
                durationOfNextStep = formatDuration(
                  numberOfBoardsInNextStep / speedPerBoard
                );
              }

              const boardBeingChecked = getBoardWithWordInRow({
                board,
                word,
                row,
              });

              console.log(
                "\n",
                "\n",
                "\n",
                "\n",
                "\n",
                "\n",
                ...boardBeingChecked
                  .map((row) => row.join(" "))
                  .map((rowWord, index) =>
                    index === row ? `${rowWord} ? 🤔` : rowWord
                  )
                  .join("\n"),
                "\n",
                `\n${chalk.red(
                  progressPercent
                )}% - checking the board above - ${chalk.blue(
                  formatLargeNumber(rootBoardIndex)
                )} out of ${chalk.blue(
                  formatLargeNumber(validPartialBoards.length)
                )} completed.`,
                timeLeftText
                  ? `\n\nWill finish the row ${chalk.green(
                      row + 1
                    )} / ${chalk.green(size.rows)} in ${chalk.yellow(
                      timeLeftText
                    )}. ${chalk.gray(
                      `(entire process running for ${timePassedTextInTotal})`
                    )}`
                  : "",
                numberOfBoardsInNextStep && row + 1 !== size.rows
                  ? `\n\nThe next row ${chalk.green(
                      row + 1 + 1
                    )} / ${chalk.green(size.rows)} will take ${chalk.yellow(
                      durationOfNextStep
                    )}.\nFound ${chalk.blue(
                      formatLargeNumber(nextRowPrediction.valid)
                    )} from ${chalk.blue(
                      formatLargeNumber(numberOfBoardsInNextStep)
                    )} expected boards for the next row.`
                  : "",
                numberOfBoardsInNextStep && row + 1 === size.rows
                  ? `\nThe number of expected valid boards ${chalk.green(
                      formatLargeNumber(numberOfBoardsInNextStep)
                    )}`
                  : "",
                "\n",
                "\n"
              );
            }

            return getBoardWithWordInRow({
              board,
              word,
              row,
            });
          })
          .filter((board) => {
            // const isValid = row < 2 || getIsVerticalPartValid({
            const isValid = getIsVerticalPartValid({
              board,
              verticalWords,
            });

            if (isValid) {
              nextRowPrediction.valid += 1;
            } else {
              nextRowPrediction.invalid += 1;
            }

            return isValid;
          });
      }
    );

    if (row > 2) {
      // Number of results is small
      if (newValidPartialBoards.length < 10000) {
        // Previous isn't huge
        const limitForHuge = row < 4 ? 50000 : 300000;
        if (
          validPartialBoards.length > 0 &&
          validPartialBoards.length < limitForHuge
        ) {
          // Resetting previous if set
          if (validPartialBoards.length > 150000) {
            promisingBoards = {};
          }

          promisingBoards[row] = validPartialBoards;
        }
      }
    }

    validPartialBoards = newValidPartialBoards;

    const { timePassedInSeconds } = timerStatus({
      key: "row",
    });

    meta.timePerRow.push({
      row: row + 1,
      durationInSeconds: timePassedInSeconds,
      boards: validPartialBoards.length,
      combinations: validPartialBoards.length * horizontalWords.length,
    });

    console.log(
      ` - ${chalk.green(row + 1)} row has ${chalk.blue(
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

  if (meta.boards.all > 0) {
    console.log(
      ` - found ${chalk.blue(meta.boards.allWordsUnique)} unique boards`
    );
    console.log(
      ` - found ${chalk.blue(
        meta.boards.someWordsDuplicated
      )} boards with duplicated words`
    );
    console.log(
      ` - found ${chalk.blue(meta.boards.allWordsMirrored)} mirrored boards`
    );
  }

  const { timePassedInSeconds } = timerStatus({
    key: "findBoards",
  });

  meta.durationInSeconds = timePassedInSeconds;

  return {
    meta,
    boardsByType,
    promisingBoards,
  };
};
