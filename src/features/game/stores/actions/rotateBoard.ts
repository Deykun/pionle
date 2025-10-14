import useGameStore from "../gameStore";

export const rotateBoard = async () => {
  const state = useGameStore.getState();

  const gameKey = state.key;
  const game = state.byKey[gameKey];

  if (!gameKey || !game) {
    return false;
  }

  useGameStore.setState({
    ...state,
    byKey: {
      ...state.byKey,
      [gameKey]: {
        ...game,
        guess: {
          ...game.guess,
          mode: game.guess.mode === "row" ? "column" : "row",
          row: "",
          column: "",
        },
      },
    },
  });

  return true;
};
