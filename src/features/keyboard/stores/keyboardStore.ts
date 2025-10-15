import i18next from "i18next";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { Keyboard, Lang } from "@/config/types";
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
        keyboard: configByLang["en"].keyboards[0],
      } satisfies KeyboardStoreState),
    { name: "keyboardStore" }
  )
);

const refreshKeyboard = () => {
  if (!i18next.language) {
    return;
  }

  useKeyboardStore.setState({
    keyboard: configByLang[i18next.language as Lang].keyboards[0],
  });
};

setTimeout(() => {
  refreshKeyboard();
}, 1);

i18next.on("languageChanged", refreshKeyboard);

export const type = (keyCap: string) => {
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
