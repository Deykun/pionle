import { useMemo } from "react";
import { cn } from "@/utils/tailwind";
import useGameStore from "@/features/game/stores/gameStore";
import IconHorizontalArrows from "@/components/Icons/IconHorizontalArrows";
import { getBoardPosition } from "../../utils/position";

type Props = {
  row: number;
  column: number;
};

const EMPTY_ARRAY: string[] = [];

export const BoardCell = ({ row, column }: Props) => {
  const mode = useGameStore(
    (store) => store.byKey[store.key]?.guess?.mode || "row"
  );
  const typed = useGameStore((store) => {
    const guess = store?.byKey[store.key]?.guess;

    if (!guess) {
      return "";
    }

    if (guess.mode === "row") {
      return guess.row.slice(column, column + 1) || "";
    }

    return guess.column.slice(row, row + 1) || "";
  });
  const guessedLetter = useGameStore(
    (store) =>
      store?.byKey[store.key]?.board[getBoardPosition(row, column)]?.letter ||
      ""
  );
  const incorrectPositionLetters = useGameStore(
    (store) =>
      store?.byKey[store.key]?.board[getBoardPosition(row, column)]?.[mode]
        .incorrectPositionLetters || EMPTY_ARRAY
  );
  const incorrectLetters = useGameStore(
    (store) =>
      store?.byKey[store.key]?.board[getBoardPosition(row, column)]?.[mode]
        .incorrectLetters || EMPTY_ARRAY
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
      className={cn("size-14", "duration-600 delay-150 transition-bounce", {
        "scale-x-[-1] -rotate-90": mode === "column",
      })}
    >
      <span
        className={cn(
          "block size-full rounded-lg group",
          "text-center uppercase font-bold",
          "relative border-2 duration-300",
          "text-white leading-14",
          "bg-background",
          {
            "text-correct-contrast border-correct border-background": type === "guessed",
            "text-gray-300 border-gray-100": ["wrong", "position"].includes(
              type
            ),
            "text-black border-gray-200 border-dashed": type === "empty",
            "text-correct-contrast border-correct-soft border-dashed": type === "regular",
          }
        )}
      >
        <span
          className={cn(
            "absolute top-1/2 left-1/2 -translate-1/2",
            "size-[calc(100%_+_2px)] rounded-md",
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
            key={incorrectPositionLetters.join("")}
            className={cn(
              "absolute bottom-0.25 right-1",
              "font-semibold text-position-contrast text-nowrap",
              "text-[8px] leading-none tracking-wider duration-300",
              "flex items-center gap-0.5",
              "board-cell",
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
    </span>
  );
};

export default BoardCell;
