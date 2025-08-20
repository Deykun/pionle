import type { Game, GuessBoard, GuessBoardCell } from "../stores/gameStore";

type Row = number;
type Column = number;

export type BoardPosition = `${Row}x${Column}`;

export const getBoardPosition = (row: number, column: number): BoardPosition =>
  `${row}x${column}`;

type SolutionCellByIndex = {
  [index: number]: string[];
};

type UpdateBoardParams = {
  word: string;
  game: Game;
  modify: (params: {
    cell: GuessBoardCell;
    letter: string;
    solution: string;
    restInRow: string[];
    restInColumn: string[];
    typedInRowButIncorrect: string[];
    typedInColumnButIncorrect: string[];
  }) => GuessBoardCell;
};

export const updateBoard = ({
  word,
  game,
  modify,
}: UpdateBoardParams): GuessBoard => {
  const {
    size,
    board,
    solution,
    guess: { mode },
  } = game;
  const solutionRowByIndex: SolutionCellByIndex = {};
  const solutionColumnByIndex: SolutionCellByIndex = {};

  for (let row = 0; row < size.rows; row++) {
    if (!Array.isArray(solutionRowByIndex[row])) {
      solutionRowByIndex[row] = [];
    }

    for (let column = 0; column < size.columns; column++) {
      if (!Array.isArray(solutionColumnByIndex[column])) {
        solutionColumnByIndex[column] = [];
      }

      solutionRowByIndex[row].push(
        solution[getBoardPosition(row, column)].letter
      );
      solutionColumnByIndex[column].push(
        solution[getBoardPosition(row, column)].letter
      );
    }
  }

  const newBoard: GuessBoard = {};

  // TODO: validate vertically
  const wordLetters = word.split("");

  for (let row = 0; row < size.rows; row++) {
    for (let column = 0; column < size.columns; column++) {
      const restInRow = solutionRowByIndex[row].filter(
        (_, columnInRow) => columnInRow !== column
      );
      const restInColumn = solutionColumnByIndex[column].filter(
        (_, rowInColumn) => rowInColumn !== row
      );
      const typedInRowButIncorrect = wordLetters.filter(
        (letter) => !solutionRowByIndex[row].includes(letter)
      );
      const typedInColumnButIncorrect = wordLetters.filter(
        (letter) => !solutionColumnByIndex[column].includes(letter)
      );

      const letter = mode === "row" ? word.at(column) : word.at(row);

      newBoard[getBoardPosition(row, column)] = modify({
        cell: board[getBoardPosition(row, column)],
        letter: letter || "",
        solution: solution[getBoardPosition(row, column)].letter,
        restInRow,
        restInColumn,
        typedInRowButIncorrect,
        typedInColumnButIncorrect,
      });
    }
  }

  return newBoard;
};
