import popularWords from "../../public/dictionaries/pl/popular/index.json";
import { pickBoards } from "./process/picker";

pickBoards({
  lang: "pl",
  size: {
    rows: 5,
    columns: 5,
  },
  words: popularWords,
  bannedWords: [],
  limitToXMostPopularWords: 10000,
});
