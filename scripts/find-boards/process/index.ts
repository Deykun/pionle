import type { Lang } from "@/config/types";
import chalk from "chalk";
import { timerStart, timerStatus } from "../../utils/time";
import {
  getWordsToCheck,
  type GetWordsToCheckParams,
} from "./step/get-words-to-check";
import { buildExistingStartsIndex } from "./step/build-words-index";
import { getValidPartialPartialBoards } from "./step/get-valid-partial-boards";
import { checkBoardsRow } from "./step/check-boards-row";
import type { FinderBoard } from "@/features/game/stores/actions/fetchGame";
import { formatLargeNumber } from "@/utils/format";
import { getMetaInitValue } from "./utils/get-meta-init-value";
import { divideBoardByNumberOfDuplicates } from "./step/divide-boards-by-number-of-duplicates";
import { saveBoards } from "./step/save-boards";

export type FindBoardsParams = GetWordsToCheckParams & {
  lang: Lang;
  words: string[];
  boardStartingWith?: string;
};

export type PromisingBoards = {
  [row: number]: FinderBoard[];
};

export const findBoards = (params: FindBoardsParams) => {
  const { lang, size, boardStartingWith = "" } = params;
  timerStart({ key: "findBoards" });

  console.log(
    `Looking for valid ${chalk.green(size.rows)}×${chalk.green(
      size.columns
    )} boards.`
  );

  const { horizontalWords, verticalWords } = getWordsToCheck(params);

  const meta = getMetaInitValue({
    ...params,
    horizontalWords,
    verticalWords,
  });

  buildExistingStartsIndex(verticalWords);

  let validPartialBoards = getValidPartialPartialBoards({
    horizontalWords,
    boardStartingWith,
  });

  let promisingBoards: PromisingBoards = {};

  for (let row = 1; row < size.rows; row++) {
    const newValidPartialBoards = checkBoardsRow({
      row,
      size,
      validPartialBoards,
      horizontalWords,
      verticalWords,
    });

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

    validPartialBoards = newValidPartialBoards;
  }

  console.log(
    `Found ${chalk.blue(validPartialBoards.length)} valid ${chalk.green(
      size.rows
    )}×${chalk.green(size.columns)} boards.`
  );

  const boardsByType = divideBoardByNumberOfDuplicates({
    size,
    validPartialBoards,
  });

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

  saveBoards({
    lang,
    size,
    boardStartingWith,
    boardsByType,
    meta,
    promisingBoards,
  });
};
