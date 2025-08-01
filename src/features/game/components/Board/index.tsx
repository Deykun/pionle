import { createArray } from "@/utils/array";
import useGameStore from "@/features/game/stores/gameStore";
import BoardCell from "../BoardCell";
import { useTranslation } from "react-i18next";

const Board = () => {
  const size = useGameStore((store) => store.size);
  const { t } = useTranslation();

  return (
    <div className="text-center">
      <div>{t("board")}</div>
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
    </div>
  );
};

export default Board;
