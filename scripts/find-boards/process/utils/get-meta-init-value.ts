export type FinderMeta = {
  size: {
    rows: number;
    columns: number;
  };
  boardStartingWith: string;
  boards: {
    all: number;
    allWordsUnique: number;
    allWordsMirrored: number;
    someWordsDuplicated: number;
  };
  words: {
    passed: number;
    usedForRows: number;
    usedForColumns: number;
  };
  durationInSeconds: number;
  timePerRow: {
    row: number;
    durationInSeconds: number;
    boards: number;
    combinations: number;
  }[];
};

type GetMetaInitValueParams = {
  size: {
    rows: number;
    columns: number;
  };
  boardStartingWith?: string;
  words: string[];
  horizontalWords: string[];
  verticalWords: string[];
};

export const getMetaInitValue = ({
  size,
  boardStartingWith = "",
  words,
  horizontalWords,
  verticalWords,
}: GetMetaInitValueParams): FinderMeta => ({
  size,
  words: {
    passed: words.length,
    usedForRows: horizontalWords.length,
    usedForColumns: verticalWords.length,
  },
  boardStartingWith,
  boards: {
    all: 0,
    allWordsUnique: 0,
    allWordsMirrored: 0,
    someWordsDuplicated: 0,
  },
  durationInSeconds: 0,
  timePerRow: [],
});
