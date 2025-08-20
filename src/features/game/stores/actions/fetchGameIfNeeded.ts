import i18next from "i18next";
import type { Lang } from "@/config/types";
import useGameStore, { type Game } from "../gameStore";
import { fetchGame } from "./fetchGame";

export const fetchGameIfNeeded = async () => {
  const state = useGameStore.getState();
  const key = state.key;

  if (!key || state.byKey[key]) {
    return;
  }

  const isAlreadyFetching = key === state.keyBeingLoaded;
  if (isAlreadyFetching) {
    return;
  }

  useGameStore.setState({
    keyBeingLoaded: key,
  });

  // const game = await fetchGame({
  //   lang: i18next.language as Lang,
  //   size: { rows: 4, columns: 4 },
  // });

  const game: Game = {
    size: {
      rows: 4,
      columns: 4,
    },
    board: {
      "0x0": {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
      },
      "0x1": {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
      },
      "0x2": {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
      },
      "0x3": {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
      },
      "1x0": {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
      },
      "1x1": {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
      },
      "1x2": {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
      },
      "1x3": {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
      },
      "2x0": {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
      },
      "2x1": {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
      },
      "2x2": {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
      },
      "2x3": {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
      },
      "3x0": {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
      },
      "3x1": {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
      },
      "3x2": {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
      },
      "3x3": {
        letter: "",
        row: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
        column: {
          incorrectPositionLetters: [],
          incorrectLetters: [],
        },
      },
    },
    solution: {
      "0x0": {
        letter: "d",
      },
      "0x1": {
        letter: "e",
      },
      "0x2": {
        letter: "m",
      },
      "0x3": {
        letter: "o",
      },
      "1x0": {
        letter: "a",
      },
      "1x1": {
        letter: "t",
      },
      "1x2": {
        letter: "a",
      },
      "1x3": {
        letter: "k",
      },
      "2x0": {
        letter: "m",
      },
      "2x1": {
        letter: "a",
      },
      "2x2": {
        letter: "j",
      },
      "2x3": {
        letter: "u",
      },
      "3x0": {
        letter: "e",
      },
      "3x1": {
        letter: "t",
      },
      "3x2": {
        letter: "a",
      },
      "3x3": {
        letter: "p",
      },
    },
    guess: {
      mode: "row",
      row: "",
      column: "",
    },
    guesses: [],
  };

  useGameStore.setState((state) => ({
    ...state,
    byKey: {
      ...state.byKey,
      [key]: game,
    },
  }));
};
