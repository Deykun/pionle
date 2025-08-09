import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { Keyboard } from "@/config/types";
import { configByLang } from "@/config";

type KeyboardStoreState = {
  key: string;
  timestamp: number;
  active: string;
  keyboard: Keyboard;
};

export const useKeyboardStore = create<KeyboardStoreState>()(
  devtools(
    () =>
      ({
        key: "",
        timestamp: new Date().getTime(),
        active: "",
        keyboard: configByLang["pl"].keyboards[0],
      } satisfies KeyboardStoreState),
    { name: "keyboardStore" }
  )
);

export const type = (keyCap: string) => {
  // const gameState = useGameStore.getState();
  // const wordLength = gameState.byKey[gameState.key]?.size.columns || 0;

  // if (keyCap === "enter") {
  //   const { typed } = useKeyboardStore.getState();
  //   submitWord(typed).then((isSuccess) => {
  //     if (isSuccess) {
  //       useKeyboardStore.setState({
  //         typed: "",
  //       });
  //     }
  //   });

  //   return;
  // }

  useKeyboardStore.setState((state) => {
    const isKeySupported = state.keyboard.keyLines
      .flatMap((key) => key)
      .includes(keyCap);
    if (!isKeySupported) {
      return {};
    }

    return {
      key: keyCap,
      timestamp: new Date().getTime(),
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
