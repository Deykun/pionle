import chalk from "chalk";
import type { FinderBoard } from "@/features/game/stores/actions/fetchGame";
import { formatLargeNumber } from "@/utils/format";
import { formatDuration, timerStart, timerStatus } from "../../../utils/time";
import { getBoardWithWordInRow } from "../utils/get-board-with-word-in-row";
import { getIsVerticalPartValid } from "./build-words-index";

type CheckBoardRowParams = {
  row: number;
  size: {
    rows: number;
    columns: number;
  };
  validPartialBoards: FinderBoard[];
  horizontalWords: string[];
  verticalWords: string[];
};

export const checkBoardsRow = ({
  row,
  size,
  validPartialBoards,
  horizontalWords,
  verticalWords,
}: CheckBoardRowParams): FinderBoard[] => {
  timerStart({ key: "row" });

  const nextRowPrediction: {
    valid: number;
    invalid: number;
    max: number;
  } = {
    valid: 0,
    invalid: 0,
    max: validPartialBoards.length * horizontalWords.length,
  };

  const newValidPartialBoards = validPartialBoards.flatMap(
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
                ? `\n\nThe next row ${chalk.green(row + 1 + 1)} / ${chalk.green(
                    size.rows
                  )} will take ${chalk.yellow(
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

  return newValidPartialBoards;
};
