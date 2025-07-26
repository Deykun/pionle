import type { GuessBoard, GuessBoardCell } from "../stores/gameStore";

type Row = number;
type Column = number;

export type BoardPosition = `${Row}x${Column}`;

export const getBoardPosition = (row: number, column: number): BoardPosition =>
  `${row}x${column}`;

type GuessBoardCellModifier = (
  cell: GuessBoardCell,
  otherInRow: GuessBoardCell[],
  otherInColumn: GuessBoardCell[]
) => GuessBoardCell;

export const iteratePositions = (
  size: {
    rows: number;
    columns: number;
  },
  board: GuessBoard,
  modifier: GuessBoardCellModifier
): GuessBoard => {
  for (let row = 0; row < size.rows; row++) {
    for (let column = 0; column < size.columns; column++) {
      

      board[getBoardPosition(row, column)] = modifier(
        board[getBoardPosition(row, column)],
        // TODO: add
        [],
        []
      );
    }
  }

  return board;
};
