import chalk from "chalk";
import type { FinderBoard } from "@/features/game/stores/actions/fetchGame";
import { formatLargeNumber } from "../../../../src/utils/format";
import { timerStart, timerStatus } from "../../../utils/time";
import { getIsWordMatching } from "../utils/get-is-word-matching";

export type GetBoardWithPopularWordsParams = {
  boards: FinderBoard[];
  horizontalWords: string[];
  verticalWords: string[];
  bannedWords: string[];
};

export const getBoardsWithPopularWords = ({
  boards,
  horizontalWords,
  verticalWords,
  bannedWords,
}: GetBoardWithPopularWordsParams): FinderBoard[] => {
  timerStart({ key: "pickingPopular" });

  const boardsWithPopularWords = boards.filter((board, boardIndex) => {
    if (boardIndex % 5000 === 0) {
      const { progressPercent, timeLeftText } = timerStatus({
        progressPercent: boardIndex / boards.length,
        key: "pickingPopular",
      });
      const { timePassedText: timePassedTextInTotal } = timerStatus({
        key: "pickBoards",
      });
      console.log(
        `\n${chalk.red(progressPercent)}% - checking the board - ${chalk.blue(
          formatLargeNumber(boardIndex)
        )} out of ${chalk.blue(formatLargeNumber(boards.length))} completed.`,
        timeLeftText
          ? `\nWill finish in ${chalk.yellow(timeLeftText)}. ${chalk.gray(
              `(entire process running for ${timePassedTextInTotal})`
            )}`
          : ""
      );
    }

    const areVerticalWordsValid = board.every((row) => {
      const wordCreatedHorizontally = row.join("");

      if (!horizontalWords.includes(wordCreatedHorizontally)) {
        return false;
      }

      if (getIsWordMatching(bannedWords, wordCreatedHorizontally)) {
        return false;
      }

      return true;
    });

    if (!areVerticalWordsValid) {
      return false;
    }

    for (let column = 0; column < board[0].length; column++) {
      const wordCreatedVertically = board.map((row) => row[column]).join("");

      if (!verticalWords.includes(wordCreatedVertically)) {
        return false;
      }

      if (getIsWordMatching(bannedWords, wordCreatedVertically)) {
        return false;
      }
    }

    return true;
  });

  return boardsWithPopularWords;
};
