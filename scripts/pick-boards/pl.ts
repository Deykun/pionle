import popularWords from "../../public/dictionaries/pl/popular/index.json";
import { pickBoards } from "./process";

pickBoards({
  lang: "pl",
  size: {
    rows: 5,
    columns: 5,
  },
  words: popularWords,
  bannedWords: ["amanem", "edenem", "iwanem"],
  profanityWords: ["anal-", "kurw-", "-jeb-"],
  limitToXMostPopularWords: 8000,
});
