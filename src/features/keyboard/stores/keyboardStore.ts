import { create } from "zustand";
import { devtools } from "zustand/middleware";
import useGameStore from "@/features/game/stores/gameStore";

type KeyboardStoreState = {
  typed: string;
  last: string;
  active: string;
};

export const useKeyboardStore = create<KeyboardStoreState>()(
  devtools(
    () =>
      ({
        typed: "",
        last: "",
        active: "",
      } satisfies KeyboardStoreState),
    { name: "keyboardStore" }
  )
);

export const type = (keyCap: string) => {
  const wordLength = useGameStore.getState().size.columns;

  useKeyboardStore.setState((state) => {
    if (keyCap === "enter") {
      return {
        last: keyCap,
      };
    }

    if (keyCap === "backspace") {
      return {
        typed: state.typed.slice(0, -1),
        last: keyCap,
      };
    }

    if (state.typed.length >= wordLength) {
      return {};
    }

    return {
      typed: state.typed + keyCap,
      last: keyCap,
    };
  });
};

export const startPressing = (keyCap: string) => {
  useKeyboardStore.setState({ active: keyCap });
};

export const stopPressing = () => {
  useKeyboardStore.setState({ active: "" });
};

export default useKeyboardStore;
