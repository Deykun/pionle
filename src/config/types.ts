export type Lang = 'en' | 'pl';

export type Keyboard = {
  name: string;
  keyLines: string[][];
};

export type Config = {
  keyboards: Keyboard[];
};
