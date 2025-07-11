import { create } from "zustand";
import { devtools } from "zustand/middleware";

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
