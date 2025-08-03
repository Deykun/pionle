import popularWords from "../../public/dictionaries/en/popular/index.json";
import { pickBoards } from "./process";

pickBoards({
  lang: "en",
  size: {
    rows: 5,
    columns: 5,
  },
  words: popularWords,
  bannedWords: ["aaron", "agnes", "delhi", "malta", "eliot", "becky", "silas"],
  profanityWords: ['fucks'],
  limitToXMostPopularWords: 3000,
});
