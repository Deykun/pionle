import useGameStore from "@/features/game/stores/gameStore";

import { rotateBoard } from "@/features/game/stores/actions/rotateBoard";
import KeyCap from "@/features/keyboard/components/KeyCap/KeyCap";
import IconTextHorizontal from "@/components/Icons/IconTextHorizontal";
import IconTextVertical from "@/components/Icons/IconTextVertical";

export const BoardRotationToggle = () => {
  const mode = useGameStore(
    (store) => store.byKey[store.key]?.guess?.mode || "row"
  );

  const handleClick = () => {
    (document.activeElement as HTMLElement)?.blur();
    rotateBoard();
  };

  return (
    <KeyCap character="rotate" onClick={handleClick}>
      {mode === "row" ? (
        <IconTextHorizontal className="size-6" />
      ) : (
        <IconTextVertical className="size-6" />
      )}
    </KeyCap>
  );
};

export default BoardRotationToggle;
