import type { GuessBoard } from "../stores/gameStore";
import { getWordFromBoardForIndex } from "./getWordFromBoardForIndex";
import { getBoardPosition } from "./position";

const incorrectEmpty = {
  incorrectPositionLetters: [],
  incorrectLetters: [],
};

const getIndexOfGuessedWordsForMode = ({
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
}) => {
  const indexOfGuessedWordsForMode: number[] = [];

  if (mode === "row") {
    for (let row = 0; row < size.rows; row++) {
      let isRowGuessedWord = true;

      for (let column = 0; column < size.columns; column++) {
        if (isRowGuessedWord) {
          const cell = board[getBoardPosition(row, column)];
          if (!cell.letter) {
            isRowGuessedWord = false;
          }
        }
      }

      if (isRowGuessedWord) {
        indexOfGuessedWordsForMode.push(row);
      }
    }
  }

  if (mode === "column") {
    for (let column = 0; column < size.columns; column++) {
      let isColumnGuessedWord = true;

      for (let row = 0; row < size.rows; row++) {
        if (isColumnGuessedWord) {
          const cell = board[getBoardPosition(row, column)];
          if (!cell.letter) {
            isColumnGuessedWord = false;
          }
        }
      }

      if (isColumnGuessedWord) {
        indexOfGuessedWordsForMode.push(column);
      }
    }
  }

  return indexOfGuessedWordsForMode;
};

export const getBoardWithoutGuessedWords = ({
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
}): GuessBoard => {
  const indexOfGuessedWordsForMode = getIndexOfGuessedWordsForMode({
    board,
    mode,
    size,
  });

  if (indexOfGuessedWordsForMode.length === 0) {
    return board;
  }

  const guessedWordsByIndex = indexOfGuessedWordsForMode.reduce(
    (
      stack: {
        [index: number]: string[];
      },
      index
    ) => {
      stack[index] = getWordFromBoardForIndex(index, {
        board,
        mode,
        size,
      }).split("");

      return stack;
    },
    {}
  );

  const newBoard: GuessBoard = JSON.parse(JSON.stringify(board));

  for (let row = 0; row < size.rows; row++) {
    for (let column = 0; column < size.columns; column++) {
      const isGuessedRow =
        mode === "row" && indexOfGuessedWordsForMode.includes(row);
      const isGuessedColumn =
        mode === "column" && indexOfGuessedWordsForMode.includes(column);

      if (isGuessedRow || isGuessedColumn) {
        const cell = newBoard[getBoardPosition(row, column)];

        const index = mode === "row" ? row : column;

        newBoard[getBoardPosition(row, column)] = {
          letter: "",
          row: {
            ...incorrectEmpty,
            incorrectLetters: [
              ...cell.row.incorrectLetters,
              // We marked correct letters wrong to avoid hinting at them.
              ...guessedWordsByIndex[index],
            ],
          },
          column: {
            ...incorrectEmpty,
            incorrectLetters: [
              ...cell.column.incorrectLetters,
              // We marked correct letters wrong to avoid hinting at them.
              ...guessedWordsByIndex[index],
            ],
          },
        };
      }
    }
  }

  return newBoard;
};
