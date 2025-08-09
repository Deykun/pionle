import type { FinderBoard } from "@/features/game/stores/actions/fetchGame";
import chalk from "chalk";

type DivideBoardByNumberOfDuplicatesParams = {
  size: {
    rows: number;
    columns: number;
  };
  validPartialBoards: FinderBoard[];
};

export type BoardsByType = {
  all: FinderBoard[];
  allWordsUnique: FinderBoard[];
  allWordsMirrored: FinderBoard[];
  someWordsDuplicated: FinderBoard[];
};

export const divideBoardByNumberOfDuplicates = ({
  size,
  validPartialBoards,
}: DivideBoardByNumberOfDuplicatesParams): BoardsByType => {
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
      } else if (
        size.rows === size.columns &&
        uniqueWordsCount === mirrorBoardWordCount
      ) {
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

  console.log(
    ` - found ${chalk.blue(boardsByType.allWordsUnique.length)} unique boards`
  );
  console.log(
    ` - found ${chalk.blue(
      boardsByType.someWordsDuplicated.length
    )} boards with duplicated words`
  );
  console.log(
    ` - found ${chalk.blue(
      boardsByType.allWordsMirrored.length
    )} mirrored boards`
  );

  return boardsByType;
};
