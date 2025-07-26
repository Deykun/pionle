import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import popularWords from "../../public/dictionaries/pl/popular/index.json";
import { findBoards } from "./utils/finder";

const lang = "pl";

const size = {
  rows: 5,
  columns: 5,
};

const boardStartingWith = "b";

const { boardsByType, meta } = findBoards({
  size,
  words: popularWords,
  boardStartingWith,
  horizontalWordsLimit: 6000,
});

const solutionDir = `${lang}/solutions/${size.rows}x${size.columns}`;

if (!existsSync(`./public/dictionaries/${solutionDir}`)) {
  mkdirSync(`./public/dictionaries/${solutionDir}`, {
    recursive: true,
  });
}

const fileAffix = boardStartingWith ? `-${boardStartingWith}` : "";

if (boardsByType.allWordsUnique.length > 0) {
  writeFileSync(
    `./public/dictionaries/${solutionDir}/${size.rows}x${size.columns}${fileAffix}-uniq.json`,
    JSON.stringify(boardsByType.allWordsUnique)
  );
}

if (boardsByType.allWordsMirrored.length > 0) {
  writeFileSync(
    `./public/dictionaries/${solutionDir}/${size.rows}x${size.columns}${fileAffix}-mirrored.json`,
    JSON.stringify(boardsByType.allWordsMirrored)
  );
}

if (boardsByType.someWordsDuplicated.length > 0) {
  writeFileSync(
    `./public/dictionaries/${solutionDir}/${size.rows}x${size.columns}${fileAffix}-duplicated.json`,
    JSON.stringify(boardsByType.someWordsDuplicated)
  );
}

writeFileSync(
  `./public/dictionaries/${solutionDir}/${size.rows}x${size.columns}${fileAffix}-meta.json`,
  JSON.stringify(meta)
);
