import { cn } from "@/utils/tailwind";
import useKeyboardStore from "@/features/keyboard/stores/keyboardStore";

type Props = {
  row: number;
  column: number;
};

export const BoardCell = ({ row, column }: Props) => {
  const character = useKeyboardStore((state) => state.typed.slice(column, column + 1) || "");

  return (
    <span
      key={`${column}-${row}`}
      className={cn(
        "size-10 leading-10 border-1 border-outline rounded-sm",
        "text-center uppercase font-bold"
      )}
    >
      <span
        className={cn("text-xl duration-500 scale-1 opacity-100", {
          "scale-0 opacity-0": character.length === 0,
        })}
      >
        {character}
      </span>
    </span>
  );
};

export default BoardCell;
