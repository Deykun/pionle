import type { Config, Keyboard } from "./types";

const keyboards: Keyboard[] = [
  {
    name: "QWERTY",
    keyLines: [
      ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
      ["a", "s", "d", "f", "g", "h", "j", "k", "l", "placeholder"],
      ["backspace", "z", "x", "c", "v", "b", "n", "m", "enter"],
      ["ą", "ć", "ę", "ł", "ń", "ó", "ś", "ź", "ż"],
    ],
  },
];

export const config: Config = {
  keyboards,
};

export default config;
