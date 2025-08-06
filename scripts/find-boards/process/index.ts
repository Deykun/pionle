import type { Lang } from "@/config/types";
import chalk from "chalk";
import { timerStart, timerStatus } from "scripts/utils/time";
import {
  getWordsToCheck,
  type GetWordsToCheckParams,
} from "./step/get-words-to-check";
import { buildExistingStartsIndex } from "./step/build-words-index";
import { getValidPartialPartialBoards } from "./step/get-valid-partial-boards";
import { checkBoardsRow } from "./step/check-boards-row";
import type { FinderBoard } from "@/features/game/stores/api/fetchGame";
import { formatLargeNumber } from "@/utils/format";
import { getMetaInitValue } from "./utils/get-meta-init-value";

export type FindBoardsParams = GetWordsToCheckParams & {
  lang: Lang;
  words: string[];
  boardStartingWith?: string;
};

type PromisingBoards = {
  [row: number]: FinderBoard[];
};

export const findBoards = (params: FindBoardsParams) => {
  const {
    lang,
    size,
    words,
    boardStartingWith = "",
    horizontalWordsLimit,
    verticalWordsLimit,
  } = params;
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
};
