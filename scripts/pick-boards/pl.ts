import popularWords from "../../public/dictionaries/pl/popular/index.json";
import { pickBoards } from "./process/picker";

pickBoards({
  lang: "pl",
  size: {
    rows: 6,
    columns: 6,
  },
  words: popularWords,
  bannedWords: ["amanem", "edenem", "iwanem"],
  limitToXMostPopularWords: 40000,
});
