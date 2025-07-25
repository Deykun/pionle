import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { popularWordsMayIncludeWordsMissingInSpellchecker } from "../build-spelling-checker/dictionaries/pl";
import { findBoards } from "./utils/finder";

const lang = "pl";

const validBoards = findBoards({
  size: {
    rows: 5,
    columns: 5,
  },
  words: popularWordsMayIncludeWordsMissingInSpellchecker,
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
