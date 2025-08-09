import popularWords from "../../public/dictionaries/pl/popular/index.json";
import { findBoards } from "./process";

const lang = "pl";

const size = {
  rows: 3,
  columns: 3,
};

const boardStartingWith = "z";

findBoards({
  lang,
  size,
  words: popularWords,
  boardStartingWith,
  horizontalWordsLimit: 1500,
  verticalWordsLimit: 1500,
});
