import type {
  GameStoreState,
  GuessBoard,
  GuessBoardCell,
} from "../stores/gameStore";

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
  state: GameStoreState;
  modify: (params: {
    cell: GuessBoardCell;
    value: string;
    solution: string;
    restInRow: string[];
    restInColumn: string[];
  }) => GuessBoardCell;
};

export const updateBoard = ({
  word,
  state,
  modify,
}: UpdateBoardParams): GuessBoard => {
  const { size, board, solution } = state;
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
        solution[getBoardPosition(row, column)].value
      );
      solutionColumnByIndex[column].push(
        solution[getBoardPosition(row, column)].value
      );
    }
  }

  const newBoard: GuessBoard = {};

  for (let row = 0; row < size.rows; row++) {
    for (let column = 0; column < size.columns; column++) {
      const restInRow = solutionRowByIndex[row].filter(
        (_, columnInRow) => columnInRow !== column
      );
      const restInColumn = solutionColumnByIndex[column].filter(
        (_, rowInColumn) => rowInColumn !== row
      );

      newBoard[getBoardPosition(row, column)] = modify({
        cell: board[getBoardPosition(row, column)],
        value: word.at(column) || "",
        solution: solution[getBoardPosition(row, column)].value,
        restInRow,
        restInColumn,
      });
    }
  }

  return newBoard;
};
