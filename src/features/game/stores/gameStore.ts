import i18next from "i18next";
import { create } from "zustand";
import { devtools, persist, subscribeWithSelector } from "zustand/middleware";
import type { Lang } from "@/config/types";
import type { BoardPosition } from "../utils/position";
import { fetchGame } from "./actions/fetchGame";

export type Board = {
  [position: BoardPosition]: {
    letter: string;
  };
};

export type GuessBoardCell = {
  letter: string;
  incorrectPositionLetters: string[];
  incorrectLetters: string[];
};

export type GuessBoard = Board & {
  [position: BoardPosition]: GuessBoardCell;
};

export type Game = {
  size: {
    rows: number;
    columns: number;
  };
  board: GuessBoard;
  solution: Board;
  guess: {
    mode: "row" | "column";
    row: string;
    column: string;
  };
  guesses: string[];
};

export type GameMode = "daily" | "practice";

export type GameKey = "" | `${Lang}-${GameMode}`;

export type GameStoreState = {
  key: GameKey;
  keyBeingLoaded: GameKey;
  byKey: {
    [key in GameKey]?: Game;
  };
};

export const useGameStore = create<GameStoreState>()(
  subscribeWithSelector(
    persist(
      devtools(
        () =>
          ({
            key: `${i18next.language as Lang}-daily`,
            keyBeingLoaded: "",
            byKey: {},
          } satisfies GameStoreState),
        { name: "gameStore" }
      ),
      {
        name: "game-store",
        // The key is skipped, it is read from the URL
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        partialize: ({ key, keyBeingLoaded, ...state }) => state,
      }
    )
  )
);

i18next.on("languageChanged", (language) => {
  const key = `${language as Lang}-daily`;

  const didLanguageChanged = useGameStore.getState().key !== key;

  if (didLanguageChanged) {
    useGameStore.setState({
      key: `${language as Lang}-daily`,
    });
  }
});

const fetchGameIfNeeded = async () => {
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

  const game = await fetchGame({
    lang: i18next.language as Lang,
    size: { rows: 5, columns: 5 },
  });

  useGameStore.setState((state) => ({
    ...state,
    byKey: {
      ...state.byKey,
      [key]: game,
    },
  }));
};

fetchGameIfNeeded();

useGameStore.subscribe((state) => state.key, fetchGameIfNeeded);

export default useGameStore;
