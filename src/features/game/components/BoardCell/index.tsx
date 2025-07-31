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
  const guessedLetter = useGameStore(
    (store) => store.board[getBoardPosition(row, column)]?.letter || ""
  );
  const incorrectPositionLetters = useGameStore(
    (store) =>
      store.board[getBoardPosition(row, column)]?.incorrectPositionLetters ||
      EMPTY_ARRAY
  );
  const incorrectLetters = useGameStore(
    (store) =>
      store.board[getBoardPosition(row, column)]?.incorrectLetters ||
      EMPTY_ARRAY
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
      className={cn(
        "size-11 leading-11 rounded-sm",
        "text-center uppercase font-bold text-transparent",
        "relative border-1",
        "text-white leading-11",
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

      {[...incorrectPositionLetters, ...incorrectLetters].length > 0 && (
        <span
          className={cn(
            "absolute bottom-0.25 right-1",
            "font-bold text-yellow-500",
            "text-[8px] leading-none",
            {
              "text-yellow-100": type === "guessed",
              "text-yellow-600": type === "position",
            }
          )}
        >
          {incorrectPositionLetters.join(", ")}
        </span>
      )}
    </span>
  );
};

export default BoardCell;
