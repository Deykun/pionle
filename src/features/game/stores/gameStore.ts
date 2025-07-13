import { create } from "zustand";
import { devtools } from "zustand/middleware";

type GameStoreState = {
  size: {
    rows: number;
    columns: number;
  };
};

export const useGameStore = create<GameStoreState>()(
  devtools(
    () =>
      ({
        size: {
          rows: 5,
          columns: 6,
        },
      } satisfies GameStoreState),
    { name: "gameStore" }
  )
);

export default useGameStore;
