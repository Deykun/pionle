import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import popularWords from "../../public/dictionaries/pl/popular/index.json";
import { findBoards } from "./utils/finder";

const lang = "pl";

const size = {
  rows: 8,
  columns: 8,
};

const boardStartingWith = "k";

const { boardsByType, meta, promisingBoards } = findBoards({
  size,
  words: popularWords,
  boardStartingWith,
  horizontalWordsLimit: 14000,
  verticalWordsLimit: 140000,
});

const solutionDir = `${lang}/solutions/${size.rows}x${size.columns}`;
const promisingDir = `${lang}/solutions-seeds/${size.rows}x${size.columns}`;

if (!existsSync(`./public/dictionaries/${solutionDir}`)) {
  mkdirSync(`./public/dictionaries/${solutionDir}`, {
    recursive: true,
  });
}

if (!existsSync(`./public/dictionaries/${promisingDir}`)) {
  mkdirSync(`./public/dictionaries/${promisingDir}`, {
    recursive: true,
  });
}

const fileAffix = boardStartingWith ? `-${boardStartingWith}` : "";

if (boardsByType.allWordsUnique.length > 0) {
  writeFileSync(
    `./public/dictionaries/${solutionDir}/${size.rows}x${size.columns}${fileAffix}-uniq.json`,
    JSON.stringify(boardsByType.allWordsUnique, undefined, 2)
  );
}

if (boardsByType.allWordsMirrored.length > 0) {
  writeFileSync(
    `./public/dictionaries/${solutionDir}/${size.rows}x${size.columns}${fileAffix}-mirrored.json`,
    JSON.stringify(boardsByType.allWordsMirrored, undefined, 2)
  );
}

if (boardsByType.someWordsDuplicated.length > 0) {
  writeFileSync(
    `./public/dictionaries/${solutionDir}/${size.rows}x${size.columns}${fileAffix}-duplicated.json`,
    JSON.stringify(boardsByType.someWordsDuplicated, undefined, 2)
  );
}

writeFileSync(
  `./public/dictionaries/${solutionDir}/${size.rows}x${size.columns}${fileAffix}-meta.json`,
  JSON.stringify(meta, undefined, 2)
);

if (size.rows > 5 || size.columns > 5) {
  writeFileSync(
    `./public/dictionaries/${promisingDir}/${size.rows}x${size.columns}${fileAffix}-seed.json`,
    JSON.stringify(promisingBoards, undefined, 2)
  );
}
