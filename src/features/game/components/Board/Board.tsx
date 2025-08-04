import { createArray } from "@/utils/array";
import useGameStore from "@/features/game/stores/gameStore";

import BoardCell from "../BoardCell/BoardCell";
import BoardTip from "../BoardTip/BoardTip";

const Board = () => {
  const size = useGameStore((store) => store.byKey[store.key]?.size);

  if (!size) {
    return <div className="text-center">Loading...</div>;
  }

  return (
    <div className="text-center">
      <div
        className={`inline-grid gap-2 p-3`}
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
      <BoardTip />
    </div>
  );
};

export default Board;
