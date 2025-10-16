import { useTranslation } from "react-i18next";

import Button from "@/components/Button/Button";
import IconGridEmpty from "@/components/Icons/IconGridEmpty";

import useGameStore, { startNewGame } from "../../stores/gameStore";

const GameSettings = () => {
  const size = useGameStore((store) => store.byKey[store.key]?.size);
  const guesses = useGameStore((store) => store.byKey[store.key]?.guesses);
  const { t } = useTranslation();

  if (!size) {
    return null;
  }

  return (
    <div className="mt-6 flex flex-col gap-2">
      <p className="text-right text-xs text-text-soft">It's a beta version.</p>
      <Button onClick={startNewGame}>
        <IconGridEmpty className="size-4" />
        <span>{t("settings.newGame")}</span>
      </Button>
      <p className="text-right text-xs text-text-soft">{guesses?.length || 0} words.</p>
    </div>
  );
};

export default GameSettings;
