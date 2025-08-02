import chalk from "chalk";
import { formatLargeNumber } from "../../../src/utils/format";
import { timerStart } from "../../utils/time";
import {
  getBoardsFromFiles,
  type GetFilesParams,
} from "./steps/get-boards-from-files";
import { getBoardsWithPopularWords } from "./steps/get-boards-with-popular-words";

export type PickBoardParams = GetFilesParams & {
  words: string[];
  limitToXMostPopularWords: number;
};

export const pickBoards = ({
  lang,
  size,
  words,
  limitToXMostPopularWords,
}: PickBoardParams) => {
  timerStart({ key: "pickBoards" });

  const horizontalWords = words
    .filter((word) => word.length === size.columns)
    .slice(0, limitToXMostPopularWords || words.length);
  const verticalWords = words
    .filter((word) => word.length === size.rows)
    .slice(0, limitToXMostPopularWords || words.length);

  const boards = getBoardsFromFiles({
    lang,
    size,
  });

  console.log(`Read ${chalk.green(formatLargeNumber(boards.length))} boards.`);

  const boardsWithPopularWords = getBoardsWithPopularWords({
    boards,
    horizontalWords,
    verticalWords,
  });

  console.log(
    `Number of boards ${chalk.green(
      formatLargeNumber(boardsWithPopularWords.length)
    )} after rejecting unpopular words.`
  );
};
