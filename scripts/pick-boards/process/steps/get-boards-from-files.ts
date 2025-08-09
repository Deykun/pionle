import { readdirSync, readFileSync } from "node:fs";
import type { Lang } from "@/config/types";
import type { FinderBoard } from "@/features/game/stores/actions/fetchGame";

export type GetFilesParams = {
  lang: Lang;
  size: {
    rows: number;
    columns: number;
  };
};

function transpose<T>(matrix: T[][]): T[][] {
  if (matrix.length === 0) return [];

  return matrix[0].map((_, colIndex) => matrix.map((row) => row[colIndex]));
}

const getKeyForBoard = (board: FinderBoard) =>
  board.flatMap((v) => v.join("")).join("");

export const getBoardsFromFiles = ({ lang, size }: GetFilesParams) => {
  const filesToRead = readdirSync(
    `./public/dictionaries/${lang}/solutions/${size.rows}x${size.columns}`
  )
    .filter((name) => name.includes("uniq"))
    .map(
      (name) =>
        `./public/dictionaries/${lang}/solutions/${size.rows}x${size.columns}/${name}`
    );

  const boardsByKeys = filesToRead.reduce(
    (
      stack: {
        [key: string]: FinderBoard;
      },
      filePath
    ) => {
      const fileContent = readFileSync(filePath, "utf-8");

      const boards = JSON.parse(fileContent) as unknown as FinderBoard[];

      boards.forEach((board) => {
        stack[getKeyForBoard(board)] = board;

        if (size.rows === size.columns) {
          const transposedBoard = transpose(board);
          stack[getKeyForBoard(transposedBoard)] = transposedBoard;
        }
      });

      return stack;
    },
    {}
  );

  // ByKeys guarantees no duplicates.
  return Object.values(boardsByKeys);
};
