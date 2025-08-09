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

  if (word.length !== game.size.columns) {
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
    modify: ({ cell, letter, solution, restInRow, typedInRowButIncorrect }) => {
      const isAlreadyGuessed = cell.letter;
      if (isAlreadyGuessed) {
        return cell;
      }

      const isJustGuessed = letter === solution;
      const isGuessed = isJustGuessed || cell.letter;
      const isWrongPosition = !isGuessed && restInRow.includes(letter);

      return {
        ...cell,
        letter: isJustGuessed ? letter : cell.letter,
        incorrectPositionLetters: isWrongPosition
          ? Array.from(new Set([...cell.incorrectPositionLetters, letter]))
          : cell.incorrectPositionLetters,
        incorrectLetters: Array.from(
          new Set([...cell.incorrectLetters, ...typedInRowButIncorrect])
        ),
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
