import { words } from "./dictionaries/pl";
import { buildSpellingChecker } from "./utils/builder";

const lang = "pl";

buildSpellingChecker({
  lang,
  words,
});
