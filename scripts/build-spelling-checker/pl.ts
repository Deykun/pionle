import { readFileSync } from "node:fs";

import { DICTIONARIES } from "../../resources/pl";

import { buildSpellingChecker } from "./utils/builder";
import { getWordsFromDictionary } from "./utils/dictionary";

const lang = "pl";

const spellcheckerDictionary = readFileSync(
  `./resources/${lang}/${DICTIONARIES.spellchecker.dir}/dictionary.txt`,
  "utf-8"
);

const spellcheckerWords = getWordsFromDictionary(spellcheckerDictionary, {
  pattern: "word",
  lang,
});

buildSpellingChecker({
  lang,
  words: spellcheckerWords,
});
