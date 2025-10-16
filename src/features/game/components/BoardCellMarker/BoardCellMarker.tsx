import { useMemo } from "react";
import { cn } from "@/utils/tailwind";
import useGameStore from "@/features/game/stores/gameStore";

import IconCaretDown from "@/components/Icons/IconCaretDown";
import IconCaretRight from "@/components/Icons/IconCaretRight";
import IconArrowFlip from "@/components/Icons/IconArrowFlip";
import { rotateBoard } from "../../stores/actions/rotateBoard";

type Props = {
  row: number;
  column: number;
  numberOfGridRows: number;
  numberOfGridColumns: number;
};

export const BoardCellMarker = ({
  row,
  column,
  numberOfGridRows,
  numberOfGridColumns,
}: Props) => {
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

  const { isFirst, isLast, axis } = useMemo(() => {
    const isFirst = row === -1 || column === -1;
    const isLast =
      row === numberOfGridRows - 2 || column === numberOfGridColumns - 2;

    // Change in X makes it it an y axis
    const isX = column > -1 && column < numberOfGridColumns - 2;
    const isY = row > -1 && row < numberOfGridRows - 2;

    let axis = "both";
    if (isX && !isY) {
      axis = "x";
    }
    if (isY && !isX) {
      axis = "y";
    }

    return {
      isFirst,
      isLast,
      axis,
    };
  }, [row, column, numberOfGridRows, numberOfGridColumns]);

  const handleRotate = () => {
    (document.activeElement as HTMLElement)?.blur();
    rotateBoard();
  };

  const unrotatedClassName = cn(
    "size-6 duration-300 delay-300 transition-bounce",
    {
      "scale-x-[-1] -rotate-90": mode === "column",
    }
  );

  return (
    <span
      className={cn(
        "size-6 place-self-center",
        "duration-600 delay-0 transition-bounce",
        {
          "scale-x-[-1] -rotate-90": mode === "column",
        }
      )}
    >
      <span
        className={cn(
          "block size-full rounded-lg group",
          "text-center uppercase font-bold",
          "text-text leading-6",
          "bg-background"
        )}
      >
        <span
          className={cn("relative z-10 inline-flex", "text-md leading-none")}
        >
          {isFirst && axis === "x" && (
            <IconCaretDown
              className={cn(unrotatedClassName, "text-correct-on-background")}
            />
          )}
          {isFirst && axis === "y" && (
            <IconCaretRight className={unrotatedClassName} />
          )}
          {isFirst && isLast && column === numberOfGridColumns - 2 && (
            <button
              className={cn(
                unrotatedClassName,
                "bg-blue-100 text-blue-900 border-blue-100 rounded-full",
                "inline-flex justify-center items-center"
              )}
              onClick={handleRotate}
            >
              <IconArrowFlip className="size-4" />
            </button>
          )}
          {isLast && (
            <span
              className={cn(
                "text-xs text-correct-on-background",
                "opacity-100",
                "duration-500 transition-opacity",
                {
                  "text-md leading-none opacity-0": typed.length === 0,
                }
              )}
            >
              {typed}
            </span>
          )}
        </span>
      </span>
    </span>
  );
};

export default BoardCellMarker;
