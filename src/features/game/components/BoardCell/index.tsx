import { cn } from "@/utils/tailwind";
import useGameStore from "@/features/game/stores/gameStore";
import useKeyboardStore from "@/features/keyboard/stores/keyboardStore";
import { getBoardPosition } from "../../utils/position";
import { useMemo } from "react";

type Props = {
  row: number;
  column: number;
};

const EMPTY_ARRAY: string[] = [];

export const BoardCell = ({ row, column }: Props) => {
  const guessedValue = useGameStore(
    (store) => store.board[getBoardPosition(row, column)]?.value || ""
  );
  const wrongPositions = useGameStore(
    (store) =>
      store.board[getBoardPosition(row, column)]?.wrongPositions || EMPTY_ARRAY
  );
  const typed = useKeyboardStore(
    (state) => state.typed.slice(column, column + 1) || ""
  );

  const type = useMemo(() => {
    if (guessedValue) {
      return "guessed";
    }

    if (wrongPositions.includes(typed)) {
      return "position";
    }

    return typed ? "regular" : "empty";
  }, [guessedValue, typed, wrongPositions]);

  const character = guessedValue || typed;

  return (
    <span
      key={`${column}-${row}`}
      className={cn(
        "size-10 leading-10 rounded-sm",
        "text-center uppercase font-bold text-transparent",
        "relative",
        "text-white",
        {
          "bg-green text-white": type === "guessed",
          "border-1 text-yellow-600 border-yellow-300 leading-9":
            type === "position",
          "bg-transparent border-1 text-black border-outline": [
            "regular",
            "empty",
          ].includes(type),
        }
      )}
    >
      <span
        className={cn(
          "text-sm opacity-100",
          "duration-500 transition-opacity",
          {
            "text-sm opacity-0": character.length === 0,
            "text-md": type === "guessed",
          }
        )}
      >
        {character}
      </span>

      {type !== "guessed" && wrongPositions.length > 0 && (
        <span
          className={cn(
            "absolute bottom-0.25 right-0.25",
            "font-medium text-yellow-700 leading-none"
          )}
        >
          {wrongPositions.map((wrong) => (
            <span
              key={wrong}
              className={cn(
                "leading-none text-[9px] scale-20",
                "duration-100 ease-in-out",
                {
                  "scale-100":
                    type === "empty" ||
                    (type !== "regular" && character === wrong),
                  "text-red-700": character === wrong,
                }
              )}
            >
              {wrong}{" "}
            </span>
          ))}
        </span>
      )}
    </span>
  );
};

export default BoardCell;
