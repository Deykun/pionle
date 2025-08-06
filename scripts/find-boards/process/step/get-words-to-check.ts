import { formatLargeNumber } from "@/utils/format";
import chalk from "chalk";

export type GetWordsToCheckParams = {
  words: string[];
  size: {
    rows: number;
    columns: number;
  };
  horizontalWordsLimit?: number;
  verticalWordsLimit?: number;
};

export const getWordsToCheck = ({
  words,
  size,
  horizontalWordsLimit,
  verticalWordsLimit,
}: GetWordsToCheckParams) => {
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

  return {
    horizontalWords,
    verticalWords,
  };
};
