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

  const typed = useGameStore((store) => {
    const mode = store?.byKey[store.key]?.guess?.mode;

    if (!mode) {
      return "";
    }

    return store?.byKey[store.key]?.guess[mode].slice(column, column + 1) || "";
  });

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
        "size-14 rounded-lg group",
        "text-center uppercase font-bold",
        "relative border-2 duration-300",
        "text-white leading-14",
        {
          "text-correct-contrast border-correct": type === "guessed",
          "text-gray-300 border-gray-100": ["wrong", "position"].includes(type),
          "bg-transparent text-black border-gray-200": type === "empty",
          "bg-transparent text-correct-contrast border-correct-soft":
            type === "regular",
        }
      )}
    >
      <span
        className={cn(
          "absolute top-1/2 left-1/2 -translate-1/2",
          "size-full rounded-md",
          "bg-transparent scale-25 duration-300",
          {
            "scale-100 bg-correct": type === "guessed",
            "scale-100 bg-gray-100": ["wrong", "position"].includes(type),
          }
        )}
      ></span>
      <span
        className={cn(
          "relative z-10 inline-flex",
          "text-md leading-none",
          "opacity-100",
          "duration-500 transition-opacity",
          {
            "text-md leading-none opacity-0": character.length === 0,
            "text-lg leading-none": type === "guessed",
          }
        )}
      >
        {character}
      </span>
      {incorrectPositionLetters.length > 0 && (
        <span
          className={cn(
            "absolute bottom-0.25 right-1",
            "font-semibold text-position-contrast text-nowrap",
            "text-[8px] leading-none tracking-wider duration-300",
            "flex items-center gap-0.5",
            {
              "text-correct-with-position tracking-tight": type === "guessed",
              "text-correct tracking-tight": type === "regular",
              "text-gray-500": ["position", "wrong"].includes(type),
            }
          )}
        >
          <IconHorizontalArrows className="size-3 opacity-0 group-hover:opacity-100 duration-300" />
          <span>
            {incorrectPositionLetters.sort().map((letter, index) => (
              <>
                <span
                  className={cn({
                    "text-position-contrast":
                      type === "position" && letter === character,
                  })}
                >
                  {letter}
                </span>
                {index + 1 < incorrectPositionLetters.length ? "," : ""}
              </>
            ))}
          </span>
        </span>
      )}
    </span>
  );
};

export default BoardCell;
