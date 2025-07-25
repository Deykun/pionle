import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import popularWords from "../../public/dictionaries/pl/popular/index.json";
import { findBoards } from "./utils/finder";

const lang = "pl";

const validBoards = findBoards({
  size: {
    rows: 4,
    columns: 4,
  },
  words: popularWords,
});

console.log(validBoards);

if (!existsSync(`./public/dictionaries/${lang}/solutions`)) {
  mkdirSync(`./public/dictionaries/${lang}/solutions`, {
    recursive: true,
  });
}

writeFileSync(
  `./public/dictionaries/${lang}/solutions/solution.json`,
  JSON.stringify(validBoards)
);
