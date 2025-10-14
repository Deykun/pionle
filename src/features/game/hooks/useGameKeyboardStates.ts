import { useMemo } from "react";
import useGameStore from "../stores/gameStore";
import { getBoardPosition } from "../utils/position";
import { getBoardWithoutGuessedWords } from "../utils/getBoardWithoutGuessedWords";

const EMPTY_OBJECT = {};

type ClassNameByCharacter = {
  [character: string]: string;
};

function useGameKeyboardStates(): ClassNameByCharacter {
  const mode = useGameStore(
    (store) => store.byKey[store.key]?.guess?.mode || "row"
  );

  const boardKey = useGameStore((store) => store.key);
  const guess = useGameStore((store) => store.byKey[store.key]?.guess);
  const size = useGameStore((store) => store.byKey[store.key]?.size);
  const typed = useGameStore((store) => store.byKey[store.key]?.guess[mode]);
  const board = useGameStore((store) => store?.byKey[store.key]?.board);

  const classNameByCharacter = useMemo(() => {
    if (!board || !guess || !size) {
      return EMPTY_OBJECT;
    }

    if (typeof typed !== "string") {
      return EMPTY_OBJECT;
    }

    const modeSize = mode === "row" ? size.columns : size.rows;
    const modeSizeAlt = mode === "row" ? size.rows : size.columns;

    const isAllTyped = typed.length === modeSize;
    if (isAllTyped) {
      return EMPTY_OBJECT;
    }

    const boardWithoutGuessedWords = getBoardWithoutGuessedWords({
      board,
      mode,
      size,
    });

    const allTypedLettersRaw = Object.values(boardWithoutGuessedWords).reduce(
      (stack: string[], cell) => {
        return [
          ...stack,
          ...cell.row.incorrectLetters,
          ...cell.row.incorrectPositionLetters,
          ...cell.column.incorrectLetters,
          ...cell.column.incorrectPositionLetters,
        ];
      },
      []
    );
    const allTypedLetters = Array.from(new Set(allTypedLettersRaw));

    const typedIndex = typed.length;

    const correctLetters: string[] = [];
    let incorrectLettersRaw: string[] = [];

    for (let cellIndex = 0; cellIndex < modeSize; cellIndex++) {
      const cellPosition =
        mode === "row"
          ? getBoardPosition(cellIndex, typedIndex)
          : getBoardPosition(typedIndex, cellIndex);
      const cell = boardWithoutGuessedWords[cellPosition];

      if (cell.letter) {
        correctLetters.push(cell.letter);
      }

      incorrectLettersRaw = [
        ...incorrectLettersRaw,
        ...cell[mode].incorrectLetters,
        ...cell[mode].incorrectPositionLetters,
      ];
    }

    const areAllGuessed = modeSize === correctLetters.length;

    const numbersOfIncorrectLettersForTypedIndex = incorrectLettersRaw.reduce(
      (
        stack: {
          [letter: string]: number;
        },
        letter
      ) => {
        stack[letter] = stack[letter] ? stack[letter] + 1 : 1;

        return stack;
      },
      {}
    );

    const incorrectLetters = Object.entries(
      numbersOfIncorrectLettersForTypedIndex
    )
      .filter(([, number]) => number === modeSizeAlt)
      .map(([letter]) => letter);

    return allTypedLetters.reduce((stack: ClassNameByCharacter, letter) => {
      if (correctLetters.includes(letter)) {
        stack[letter] = "bg-correct border-correct text-correct-contrast";

        return stack;
      }

      if (areAllGuessed || incorrectLetters.includes(letter)) {
        stack[letter] = "bg-gray-100 border-gray-100 text-gray-300";

        return stack;
      }

      stack[letter] =
        "bg-correct-soft border-correct-soft text-correct-contrast";

      return stack;
    }, {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [boardKey, typed?.length, mode]);

  return classNameByCharacter;
}

export default useGameKeyboardStates;
