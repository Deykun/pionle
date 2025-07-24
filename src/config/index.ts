import type { Config, Lang } from "./types";

import configCs from "./cs";
import configEn from "./en";
import configPl from "./pl";

export const configByLang: Record<Lang, Config> = {
  cs: configCs,
  en: configEn,
  pl: configPl,
};
