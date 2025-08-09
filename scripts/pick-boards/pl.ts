import popularWords from "../../public/dictionaries/pl/popular/index.json";
import { pickBoards } from "./process";

pickBoards({
  lang: "pl",
  size: {
    rows: 4,
    columns: 4,
  },
  words: popularWords,
  bannedWords: ["amanem", "edenem", "iwanem", "kiss", "asura", "cwelu"],
  profanityWords: ["anal-", "kurw-", "-jeb-", "chuj-"],
  limitToXMostPopularWords: 8000,
});
