import { cn } from "@/utils/tailwind";
import { createArray } from "@/utils/array";
import useGameStore from "@/features/game/stores/gameStore";
import useOnTyping from "@/features/keyboard/hooks/useOnTyping";

import BoardCell from "../BoardCell/BoardCell";
import { typeInGame } from "../../stores/actions/typeInGame";
import BoardCellMarker from "../BoardCellMarker/BoardCellMarker";

const Board = () => {
  const mode = useGameStore(
    (store) => store.byKey[store.key]?.guess?.mode || "row"
  );
  const size = useGameStore((store) => store.byKey[store.key]?.size);

  useOnTyping(typeInGame);

  if (!size) {
    return <div className="text-center">Loading...</div>;
  }

  const numberOfGridRows = size.rows + 2;
  const numberOfGridColumns = size.columns + 2;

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
            gridTemplateRows: `repeat(${numberOfGridRows}, minmax(0, auto))`,
            gridTemplateColumns: `repeat(${numberOfGridColumns}, minmax(0, auto))`,
          }}
        >
          {createArray(numberOfGridRows).map((_, rowIndexRaw) =>
            createArray(numberOfGridColumns).map((_, columnIndexRaw) => {
              const rowIndex = rowIndexRaw - 1;
              const columnIndex = columnIndexRaw - 1;

              const isMarker =
                [0, numberOfGridRows - 1].includes(rowIndexRaw) ||
                [0, numberOfGridColumns - 1].includes(columnIndexRaw);

              if (isMarker) {
                return (
                  <BoardCellMarker
                    key={`${columnIndex}-${rowIndex}`}
                    row={rowIndex}
                    column={columnIndex}
                    numberOfGridRows={numberOfGridRows}
                    numberOfGridColumns={numberOfGridColumns}
                  />
                );
              }

              return (
                <BoardCell
                  key={`${columnIndex}-${rowIndex}`}
                  row={rowIndex}
                  column={columnIndex}
                />
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Board;
