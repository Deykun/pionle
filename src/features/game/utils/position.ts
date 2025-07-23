type Row = number;
type Column = number;

export type BoardPosition = `${Row}x${Column}`;

export const getBoardPosition = (row: number, column: number): BoardPosition =>
  `${row}x${column}`;
