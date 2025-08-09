import { readFileSync } from "node:fs";
import { buildPopular, buildSpellingChecker } from "./utils/builder";
import { getWordsFromDictionary } from "./utils/dictionary";
import { DICTIONARIES } from "../../resources/cs";

const lang = "cs";

const spellcheckerDictionary = readFileSync(
  `./resources/${lang}/${DICTIONARIES.spellchecker.dir}/dictionary.txt`,
  "utf-8"
);

const spellcheckerWords = getWordsFromDictionary(spellcheckerDictionary, {
  pattern: "word",
  lang,
});

const words = spellcheckerWords;

buildSpellingChecker({
  lang,
  words,
});

const frequencyDictionary = readFileSync(
  `./resources/${lang}/${DICTIONARIES.popularity.dir}/dictionary.txt`,
  "utf-8"
);

const frequencyWords = getWordsFromDictionary(frequencyDictionary, {
  pattern: "word ignore",
  lang,
});

const wordsSet = new Set(words);

export const popularWords = frequencyWords.filter((word) => wordsSet.has(word));

buildPopular({
  lang,
  words: popularWords,
});
