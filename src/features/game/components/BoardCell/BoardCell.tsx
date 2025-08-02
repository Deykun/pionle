import { useMemo } from "react";
import { cn } from "@/utils/tailwind";
import useGameStore from "@/features/game/stores/gameStore";
import useKeyboardStore from "@/features/keyboard/stores/keyboardStore";
import IconHorizontalArrows from "@/components/Icons/IconHorizontalArrows";
import { getBoardPosition } from "../../utils/position";

type Props = {
  row: number;
  column: number;
};

const EMPTY_ARRAY: string[] = [];
export const BoardCell1 = ({ row, column }: Props) => {
  return <span>ss</span>;
};

export const BoardCell = ({ row, column }: Props) => {
  const guessedLetter = useGameStore(
    (store) =>
      store?.byKey[store.key]?.board[getBoardPosition(row, column)]?.letter ||
      ""
  );
  const incorrectPositionLetters = useGameStore(
    (store) =>
      store?.byKey[store.key]?.board[getBoardPosition(row, column)]
        ?.incorrectPositionLetters || EMPTY_ARRAY
  );
  const incorrectLetters = useGameStore(
    (store) =>
      store?.byKey[store.key]?.board[getBoardPosition(row, column)]
        ?.incorrectLetters || EMPTY_ARRAY
  );

  const typed = useKeyboardStore(
    (state) => state.typed.slice(column, column + 1) || ""
  );

  const type = useMemo(() => {
    if (guessedLetter) {
      return "guessed";
    }

    if (incorrectPositionLetters.includes(typed)) {
      return "position";
    }

    if (incorrectLetters.includes(typed)) {
      return "wrong";
    }

    return typed ? "regular" : "empty";
  }, [guessedLetter, typed, incorrectPositionLetters, incorrectLetters]);

  const character = guessedLetter || typed;

  return (
    <span
      key={`${column}-${row}`}
      data-type={type}
      data-incorrect={incorrectLetters.join(", ")}
      className={cn(
        "size-14 rounded-sm group",
        "text-center uppercase font-bold",
        "relative border-1",
        "text-white leading-14",
        {
          "bg-green text-white border-green-800": type === "guessed",
          "bg-gray-100 text-gray-300 border-gray-100": [
            "wrong",
            "position",
          ].includes(type),
          "bg-transparent text-black border-gray-200": [
            "regular",
            "empty",
          ].includes(type),
        }
      )}
    >
      <span
        className={cn(
          "text-md opacity-100",
          "duration-500 transition-opacity",
          {
            "text-md opacity-0": character.length === 0,
            "text-lg": type === "guessed",
          }
        )}
      >
        {character}
      </span>

      {incorrectPositionLetters.length > 0 && (
        <span
          className={cn(
            "absolute bottom-0.25 right-1",
            "font-bold text-yellow-500 text-nowrap",
            "text-[8px] leading-none tracking-wider duration-300",
            "flex items-center gap-0.5",
            {
              "text-green-800": type === "guessed",
              "text-gray-300 tracking-tight": type === "regular",
              "text-gray-500": ["position", "wrong"].includes(type),
            }
          )}
        >
          <IconHorizontalArrows className="size-3 opacity-0 group-hover:opacity-100 duration-300" />
          <span>{incorrectPositionLetters.sort().join(", ")}</span>
        </span>
      )}
    </span>
  );
};

export default BoardCell;
