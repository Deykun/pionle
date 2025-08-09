import popularWords from "../../public/dictionaries/en/popular/index.json";
import { findBoards } from "./process";

const lang = "en";

const size = {
  rows: 5,
  columns: 5,
};

const boardStartingWith = "a";

findBoards({
  lang,
  size,
  words: popularWords,
  boardStartingWith,
  horizontalWordsLimit: 3000,
  verticalWordsLimit: 3000,
});
