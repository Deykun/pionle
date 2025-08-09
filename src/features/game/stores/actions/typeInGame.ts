import { applyTypeOnText } from "@/features/keyboard/utils/apply-type-on-text";

import useGameStore, { submitWord } from "../gameStore";

export const typeInGame = async (keyCap: string) => {
  const state = useGameStore.getState();

  const key = state.key;
  const game = state.byKey[key];
  if (!key || !game) {
    return false;
  }

  const isRowMode = game.guess.mode === "row";

  const { word, maxLength } = isRowMode
    ? {
        word: game.guess.row,
        maxLength: game.size.rows,
      }
    : {
        word: game.guess.column,
        maxLength: game.size.columns,
      };

  const { wasUpdated, text } = applyTypeOnText({
    text: word,
    max: maxLength,
    keyCap,
    onSubmit: submitWord,
  });

  if (!wasUpdated) {
    return false;
  }

  useGameStore.setState({
    ...state,
    byKey: {
      ...state.byKey,
      [key]: {
        ...game,
        guess: {
          ...game.guess,
          [game.guess.mode]: text,
        },
      },
    },
  });

  return true;
};
