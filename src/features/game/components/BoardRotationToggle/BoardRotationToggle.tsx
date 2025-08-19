import useGameStore from "@/features/game/stores/gameStore";

import { rotateBoard } from "@/features/game/stores/actions/rotateBoard";
import IconTextHorizontal from "@/components/Icons/IconTextHorizontal";
import IconTextVertical from "@/components/Icons/IconTextVertical";

export const BoardRotationToggle = () => {
  const mode = useGameStore(
    (store) => store.byKey[store.key]?.guess?.mode || "row"
  );

  return (
    <button onClick={rotateBoard}>
      {mode === "row" ? <IconTextHorizontal className="size-6" /> : <IconTextVertical className="size-6" />}
    </button>
  );
};

export default BoardRotationToggle;
