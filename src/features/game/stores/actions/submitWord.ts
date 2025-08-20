import { useGameStore } from "../gameStore";
import { updateBoard } from "../../utils/position";
import { getDoesWordExist } from "./getDoesWordExist";
import i18n from "@/i18n";
import type { Lang } from "@/config/types";

export const submitWord = async (word: string) => {
  const state = useGameStore.getState();

  const key = state.key;
  const game = state.byKey[key];
  if (!key || !game) {
    return false;
  }

  console.log(`Word: ${word}`);
  const mode = game.guess.mode;

  const isExpectedLength =
    mode === "row"
      ? word.length !== game.size.columns
      : word.length !== game.size.rows;
  if (isExpectedLength) {
    return false;
  }

  const doesWordExist = await getDoesWordExist({
    word,
    lang: i18n.language as Lang,
  });

  if (!doesWordExist) {
    return false;
  }

  const board = updateBoard({
    word,
    game,
    modify: ({
      cell,
      letter,
      solution,
      restInRow,
      restInColumn,
      typedInRowButIncorrect,
      typedInColumnButIncorrect,
    }) => {
      const isAlreadyGuessed = cell.letter;
      if (isAlreadyGuessed) {
        return cell;
      }

      const isJustGuessed = letter === solution;
      const isGuessed = isJustGuessed || cell.letter;

      const isWrongPositionInRow = !isGuessed && restInRow.includes(letter);
      const isWrongPositionInColumn =
        !isGuessed && restInColumn.includes(letter);

      return {
        ...cell,
        letter: isJustGuessed ? letter : cell.letter,
        row: {
          incorrectPositionLetters: isWrongPositionInRow
            ? Array.from(
                new Set([...cell.row.incorrectPositionLetters, letter])
              )
            : cell.row.incorrectPositionLetters,
          incorrectLetters: Array.from(
            new Set([...cell.row.incorrectLetters, ...typedInRowButIncorrect])
          ),
        },
        column: {
          incorrectPositionLetters: isWrongPositionInColumn
            ? Array.from(
                new Set([...cell.column.incorrectPositionLetters, letter])
              )
            : cell.column.incorrectPositionLetters,
          incorrectLetters: Array.from(
            new Set([
              ...cell.column.incorrectLetters,
              ...typedInColumnButIncorrect,
            ])
          ),
        },
      };
    },
  });

  useGameStore.setState({
    ...state,
    byKey: {
      ...state.byKey,
      [key]: {
        ...game,
        board,
        guess: {
          ...game.guess,
          row: "",
          column: "",
        },
        guesses: [...game.guesses, word],
      },
    },
  });

  return true;
};
