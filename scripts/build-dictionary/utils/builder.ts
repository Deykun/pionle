import type { Lang } from "@/config/types";
import chalk from "chalk";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

import { formatLargeNumber } from "../../../src/utils/format";

type WordsByLength = {
  [length: number]: string[];
};

export const buildSpellingChecker = (params: {
  lang: Lang;
  words: string[];
}) => {
  if (!existsSync(`./public/dictionaries/${params.lang}/spellchecker`)) {
    mkdirSync(`./public/dictionaries/${params.lang}/spellchecker`, {
      recursive: true,
    });
  }

  console.log("");
  console.log("Dividing words by length");

  const wordsByLength: WordsByLength = params.words.reduce(
    (stack: WordsByLength, word) => {
      const wordLength = word.length;

      if (Array.isArray(stack[wordLength])) {
        stack[wordLength].push(word);
      } else {
        stack[wordLength] = [word];
      }

      return stack;
    },
    {}
  );

  console.log("");
  console.log("Saving words by length");

  Object.entries(wordsByLength).forEach(([lengthOfWord, words]) => {
    const chunkFileName = `chunk-${lengthOfWord}ch.json`;

    writeFileSync(
      `./public/dictionaries/${params.lang}/spellchecker/${chunkFileName}`,
      JSON.stringify(words)
    );

    console.log(
      ` - ${chalk.green(
        `${formatLargeNumber(words.length)}`
      )} words with ${chalk.blue(lengthOfWord)} characters - ${chalk.underline(
        chunkFileName
      )} saved`
    );
  });
};

export const buildPopular = (params: { lang: Lang; words: string[] }) => {
  if (!existsSync(`./public/dictionaries/${params.lang}/popular`)) {
    mkdirSync(`./public/dictionaries/${params.lang}/popular`, {
      recursive: true,
    });
  }

  console.log("");
  console.log("Saving words by popularity");

  writeFileSync(
    `./public/dictionaries/${params.lang}/popular/index.json`,
    JSON.stringify(params.words)
  );

  console.log(
    ` - ${chalk.green(
      `${formatLargeNumber(params.words.length)}`
    )} words with - ${chalk.underline("popular/index.json")} saved`
  );
};
