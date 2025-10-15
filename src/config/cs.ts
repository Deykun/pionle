import type { Config, Keyboard } from "./types";

const keyboards: Keyboard[] = [
  {
    name: "QWERTZ",
    keyLines: [
      ["q", "w", "e", "r", "t", "z", "u", "i", "o", "p"],
      ["a", "s", "d", "f", "g", "h", "j", "k", "l", "placeholder"],
      ["backspace", "y", "x", "c", "v", "b", "n", "m", "enter"],
      ["á", "č", "ď", "é", "ě", "í", "ň", "ó", "ř"],
      ["š", "ť", "ú", "ů", "ý", "ž"],
    ],
  },
  {
    name: "QWERTY",
    keyLines: [
      ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
      ["a", "s", "d", "f", "g", "h", "j", "k", "l", "placeholder"],
      ["backspace", "z", "x", "c", "v", "b", "n", "m", "enter"],
      ["á", "č", "ď", "é", "ě", "í", "ň", "ó", "ř"],
      ["š", "ť", "ú", "ů", "ý", "ž"],
    ],
  },
];

export const config: Config = {
  keyboards,
};

export default config;
