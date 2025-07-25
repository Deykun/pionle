import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import popularWords from "../../public/dictionaries/pl/popular/index.json";
import { findBoards } from "./utils/finder";

const lang = "pl";

const size = {
  rows: 5,
  columns: 5,
};

const { boardsByType, meta } = findBoards({
  size,
  words: popularWords,
});

if (!existsSync(`./public/dictionaries/${lang}/solutions`)) {
  mkdirSync(`./public/dictionaries/${lang}/solutions`, {
    recursive: true,
  });
}

if (boardsByType.allWordsUnique.length > 0) {
  writeFileSync(
    `./public/dictionaries/${lang}/solutions/solution-${size.rows}x${size.columns}-uniq.json`,
    JSON.stringify(boardsByType.allWordsUnique)
  );
}

if (boardsByType.allWordsMirrored.length > 0) {
  writeFileSync(
    `./public/dictionaries/${lang}/solutions/solution-${size.rows}x${size.columns}-mirrored.json`,
    JSON.stringify(boardsByType.allWordsMirrored)
  );
}

if (boardsByType.someWordsDuplicated.length > 0) {
  writeFileSync(
    `./public/dictionaries/${lang}/solutions/solution-${size.rows}x${size.columns}-duplicated.json`,
    JSON.stringify(boardsByType.someWordsDuplicated)
  );
}

writeFileSync(
  `./public/dictionaries/${lang}/solutions/solution-${size.rows}x${size.columns}-meta.json`,
  JSON.stringify(meta)
);
