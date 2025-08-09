import type { FinderBoard } from "@/features/game/stores/api/fetchGame";

const cloneBoard = (board: FinderBoard) => {
  return board.map((row) => row.map((cell) => cell));
};

export const getBoardWithWordInRow = (params: {
  board: FinderBoard;
  word: string;
  row: number;
}) => {
  const board = cloneBoard(params.board);

  board[params.row] = params.word.split("");

  return board;
};
