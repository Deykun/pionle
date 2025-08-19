import { cn } from "@/utils/tailwind";
import { createArray } from "@/utils/array";
import useGameStore from "@/features/game/stores/gameStore";
import useOnTyping from "@/features/keyboard/hooks/useOnTyping";

import BoardCell from "../BoardCell/BoardCell";
import BoardTip from "../BoardTip/BoardTip";
import { typeInGame } from "../../stores/actions/typeInGame";

const Board = () => {
  const mode = useGameStore(
    (store) => store.byKey[store.key]?.guess?.mode || "row"
  );
  const size = useGameStore((store) => store.byKey[store.key]?.size);

  useOnTyping(typeInGame);

  if (!size) {
    return <div className="text-center">Loading...</div>;
  }

  return (
    <div className="text-center">
      <div
        className={cn({
          "board-flip": mode === "column",
          "board-flip-alt": mode === "row",
        })}
      >
        <div
          className={cn(
            "inline-grid gap-2 p-3",
            "duration-600 transition-bounce",
            {
              "scale-x-[-1] -rotate-90": mode === "column",
            }
          )}
          style={{
            gridTemplateRows: `repeat(${size.rows}, minmax(0, auto))`,
            gridTemplateColumns: `repeat(${size.columns}, minmax(0, auto))`,
          }}
        >
          {createArray(size.rows).map((_, rowIndex) =>
            createArray(size.columns).map((_, columnIndex) => (
              <BoardCell
                key={`${columnIndex}-${rowIndex}`}
                row={rowIndex}
                column={columnIndex}
              />
            ))
          )}
        </div>
      </div>
      <BoardTip />
    </div>
  );
};

export default Board;
