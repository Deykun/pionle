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

    return "regular";
  }, [guessedValue, typed, wrongPositions]);

  const character = guessedValue || typed;

  return (
    <span
      key={`${column}-${row}`}
      className={cn(
        "size-10 leading-10 rounded-sm",
        "text-center uppercase font-bold text-transparent",
        "relative",
        {
          "bg-green text-white": type === "guessed",
          "border-1 text-yellow-600 border-yellow-300": type === "position",
          "bg-transparent border-1 text-black border-outline":
            type === "regular",
        }
      )}
    >
      <span
        className={cn("text-sm duration-500 scale-1 opacity-100", {
          "scale-0 opacity-0": character.length === 0,
          "text-md": type === "guessed",
        })}
      >
        {character}
      </span>

      {type !== "guessed" && wrongPositions.length > 0 && (
        <span
          className={cn(
            "absolute bottom-0.25 right-0.25",
            "text-[9px] font-medium text-yellow-800 leading-none"
          )}
        >
          {wrongPositions.join(" ")}
        </span>
      )}
    </span>
  );
};

export default BoardCell;
