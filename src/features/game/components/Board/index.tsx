import useGameStore from "../../stores/gameStore";
import BoardCell from "../BoardCell";

const createArray = (length: number) => new Array(length).fill(undefined);

const Board = () => {
  const size = useGameStore((store) => store.size);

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
    </div>
  );
};

export default Board;
