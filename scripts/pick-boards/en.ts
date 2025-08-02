import popularWords from "../../public/dictionaries/en/popular/index.json";
import { pickBoards } from "./process/picker";

pickBoards({
  lang: "en",
  size: {
    rows: 5,
    columns: 5,
  },
  words: popularWords,
  bannedWords: ["aaron", "agnes", "delhi", "malta", "eliot", "becky", "silas"],
  limitToXMostPopularWords: 3000,
});
