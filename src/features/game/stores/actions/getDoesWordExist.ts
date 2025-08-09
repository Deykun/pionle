import type { Lang } from "@/config/types";

type GetDoesWordExistParams = {
  lang: Lang;
  word: string;
};

export const getDoesWordExist = async ({
  lang,
  word,
}: GetDoesWordExistParams) => {
  const wordLength = word.length;

  try {
    const response = await fetch(
      `./dictionaries/${lang}/spellchecker/chunk-${wordLength}ch.json`
    ).catch((error) => {
      throw error;
    });

    const result = await response.json();

    return result.includes(word);
  } catch {
    //
  }

  return false;
};
