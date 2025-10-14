import type { GuessBoard } from "../stores/gameStore";
import { getBoardPosition } from "./position";

export const getWordFromBoardForIndex = (
  index: number,
  {
    board,
    mode,
    size,
  }: {
    board: GuessBoard;
    mode: "row" | "column";
    size: {
      rows: number;
      columns: number;
    };
  }
) => {
  let word: string = "";

  if (mode === "row") {
    for (let row = 0; row < size.rows; row++) {
      for (let column = 0; column < size.columns; column++) {
        if (index === row) {
          const cell = board[getBoardPosition(row, column)];

          word = `${word}${cell.letter || " "}`;
        }
      }
    }
  }

  if (mode === "column") {
    for (let column = 0; column < size.columns; column++) {
      for (let row = 0; row < size.rows; row++) {
        if (index === column) {
          const cell = board[getBoardPosition(row, column)];

          word = `${word}${cell.letter || " "}`;
        }
      }
    }
  }

  return word;
};
