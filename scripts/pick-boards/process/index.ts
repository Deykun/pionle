import chalk from "chalk";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { formatLargeNumber } from "../../../src/utils/format";
import { timerStart } from "../../utils/time";
import {
  getBoardsFromFiles,
  type GetFilesParams,
} from "./steps/get-boards-from-files";
import { getBoardsWithPopularWords } from "./steps/get-boards-with-popular-words";
import { getBoardsWithProfanityWords } from "./steps/get-boards-with-profanity-words";

export type PickBoardParams = GetFilesParams & {
  words: string[];
  bannedWords: string[];
  profanityWords: string[];
  limitToXMostPopularWords: number;
};

export const pickBoards = ({
  lang,
  size,
  words,
  bannedWords,
  profanityWords,
  limitToXMostPopularWords,
}: PickBoardParams) => {
  timerStart({ key: "pickBoards" });

  const boards = getBoardsFromFiles({
    lang,
    size,
  });

  console.log(`Read ${chalk.green(formatLargeNumber(boards.length))} boards.`);

  const horizontalWords = words
    .filter((word) => word.length === size.columns)
    .slice(0, limitToXMostPopularWords || words.length);
  const verticalWords = words
    .filter((word) => word.length === size.rows)
    .slice(0, limitToXMostPopularWords || words.length);

  const boardsWithPopularWords = getBoardsWithPopularWords({
    boards,
    horizontalWords,
    verticalWords,
    bannedWords,
  });

  console.log("");
  console.log(
    `Number of boards ${chalk.green(
      formatLargeNumber(boardsWithPopularWords.length)
    )} after rejecting unpopular words.`
  );

  const { withProfanity, withoutProfanity } = getBoardsWithProfanityWords({
    boards: boardsWithPopularWords,
    profanityWords,
  });

  console.log("");
  console.log(
    `Number of boards with profanity ${chalk.green(
      formatLargeNumber(withProfanity.length)
    )}.`
  );
  console.log(
    `Number of boards without profanity ${chalk.green(
      formatLargeNumber(withoutProfanity.length)
    )}.`
  );

  const winningDir = `${lang}/winning/${size.rows}x${size.columns}`;

  if (!existsSync(`./public/dictionaries/${winningDir}`)) {
    mkdirSync(`./public/dictionaries/${winningDir}`, {
      recursive: true,
    });
  }

  writeFileSync(
    `./public/dictionaries/${winningDir}/boards.json`,
    JSON.stringify(withoutProfanity, undefined, 2)
  );

  writeFileSync(
    `./public/dictionaries/${winningDir}/boards-with-profanity.json`,
    JSON.stringify(withProfanity, undefined, 2)
  );
};
