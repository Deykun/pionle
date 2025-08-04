import popularWords from "../../public/dictionaries/en/popular/index.json";
import { pickBoards } from "./process";

pickBoards({
  lang: "en",
  size: {
    rows: 4,
    columns: 4,
  },
  words: popularWords,
  bannedWords: [
    "aaron",
    "agnes",
    "delhi",
    "malta",
    "eliot",
    "becky",
    "silas",
    "emma",
    "eric",
  ],
  profanityWords: ["fuck-"],
  limitToXMostPopularWords: 3000,
});
