import type { FinderBoard } from "@/features/game/stores/actions/fetchGame";

const existingStartsCache: Set<string>[] = [];

const hasWordStartingWithCache: {
  [start: string]: boolean;
} = {};

export const buildExistingStartsIndex = (verticalWords: string[]) => {
  const characters = verticalWords[0].split("");

  characters.forEach((_, index) => {
    existingStartsCache[index] = new Set();
  });

  verticalWords.forEach((word) => {
    characters.forEach((_, index) => {
      existingStartsCache[index].add(word.slice(0, index + 1));
    });
  });
};

export const getHasWordsStartingWith = (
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
