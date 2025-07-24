export type Lang = 'cs' | 'en' | 'pl';

export type Keyboard = {
  name: string;
  keyLines: string[][];
};

export type Config = {
  keyboards: Keyboard[];
};
