import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import useGameStore from "@/features/game/stores/gameStore";
import { removeDiacritics } from "@/utils/words";

export const BoardTip = () => {
  const solution = useGameStore((store) => store?.byKey[store.key]?.solution);
  const { t } = useTranslation();

  const numberOfSpecialCharacters = useMemo(() => {
    if (!solution) {
      return 0;
    }

    return Object.values(solution).filter(
      (cell) => removeDiacritics(cell.letter) !== cell.letter
    ).length;
  }, [solution]);

  if (!solution) {
    return null;
  }

  return (
    <p
      className="mt-5 text-xs"
      dangerouslySetInnerHTML={{
        __html: t("board.tip.specialCharacters", {
          postProcess: "interval",
          count: numberOfSpecialCharacters,
        }),
      }}
    />
  );
};

export default BoardTip;
