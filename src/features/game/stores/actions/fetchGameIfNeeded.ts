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
