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

const getHasWordsStartingWith = (
  prefix: string,
  verticalWords: string[]
): boolean => {
  if (typeof hasWordStartingWithCache[prefix] === "boolean") {
    return hasWordStartingWithCache[prefix];
  }

  if (prefix.length <= existingStartsCache.length) {
    return existingStartsCache[prefix.length - 1].has(prefix);
  }

  const hasWordStartingWith = verticalWords.some((word) =>
    word.startsWith(prefix)
  );

  if (hasWordStartingWith === false) {
    hasWordStartingWithCache[prefix] = hasWordStartingWith;
  }

  return hasWordStartingWith;
};

export const getIsVerticalPartValid = (params: {
  board: FinderBoard;
  verticalWords: string[];
}) => {
  for (let column = 0; column < params.board[0].length; column++) {
    const wordCreatedVertically = params.board
      .map((row) => row[column])
      .join("");

    const hasWordStartingWith = getHasWordsStartingWith(
      wordCreatedVertically,
      params.verticalWords
    );

    if (!hasWordStartingWith) {
      return false;
    }
  }

  return true;
};
