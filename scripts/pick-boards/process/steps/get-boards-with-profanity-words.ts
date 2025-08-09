import chalk from "chalk";
import type { FinderBoard } from "@/features/game/stores/actions/fetchGame";
import { formatLargeNumber } from "../../../../src/utils/format";
import { timerStart, timerStatus } from "../../../utils/time";
import { getIsWordMatching } from "../utils/get-is-word-matching";

type GetBoardsWithPopularWordsParams = {
  boards: FinderBoard[];
  profanityWords: string[];
};

type GetBoardsWithProfanityWordsResponse = {
  withProfanity: FinderBoard[];
  withoutProfanity: FinderBoard[];
};

export const getBoardsWithProfanityWords = ({
  boards,
  profanityWords,
}: GetBoardsWithPopularWordsParams): GetBoardsWithProfanityWordsResponse => {
  if (profanityWords.length === 0) {
    return {
      withProfanity: [],
      withoutProfanity: boards,
    };
  }

  timerStart({ key: "pickingProfanity" });

  return boards.reduce(
    (stack: GetBoardsWithProfanityWordsResponse, board, boardIndex) => {
      let hasWordWithProfanity = false;

      if (boardIndex % 5000 === 0) {
        const { progressPercent, timeLeftText } = timerStatus({
          progressPercent: boardIndex / boards.length,
          key: "pickingProfanity",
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

        if (getIsWordMatching(profanityWords, wordCreatedHorizontally)) {
          return false;
        }

        return true;
      });

      if (!areVerticalWordsValid) {
        hasWordWithProfanity = true;
      }

      if (!hasWordWithProfanity) {
        for (let column = 0; column < board[0].length; column++) {
          const wordCreatedVertically = board
            .map((row) => row[column])
            .join("");

          if (getIsWordMatching(profanityWords, wordCreatedVertically)) {
            hasWordWithProfanity = true;
          }
        }
      }

      if (hasWordWithProfanity) {
        stack.withProfanity.push(board);
      } else {
        stack.withoutProfanity.push(board);
      }

      return stack;
    },
    {
      withProfanity: [],
      withoutProfanity: [],
    }
  );
};
