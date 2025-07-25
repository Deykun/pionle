import { readFileSync } from "node:fs";

import { DICTIONARIES } from "../../../resources/pl";

import { getWordsFromDictionary } from "../utils/dictionary";

const lang = "pl";

const spellcheckerDictionary = readFileSync(
  `./resources/${lang}/${DICTIONARIES.spellchecker.dir}/dictionary.txt`,
  "utf-8"
);
const frequencyDictionary = readFileSync(
  `./resources/${lang}/${DICTIONARIES.popularity.dir}/dictionary.txt`,
  "utf-8"
);

const spellcheckerWords = getWordsFromDictionary(spellcheckerDictionary, {
  pattern: "word",
  lang,
});

export const words = spellcheckerWords;

const frequencyWords = getWordsFromDictionary(frequencyDictionary, {
  pattern: "word ignore",
  lang,
});

/* Gets only X percentage of most popular words */
const XPercentage = 0.02; // 829k - first line with 1 frequency, 1491k - last line ~ 55.6%
const frequencyWordsFirstXPercentage = frequencyWords.slice(
  0,
  Math.floor(frequencyWords.length * XPercentage)
);

export const popularWordsMayIncludeWordsMissingInSpellchecker =
  frequencyWordsFirstXPercentage;
