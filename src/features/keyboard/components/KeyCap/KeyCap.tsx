import { cn } from "@/utils/tailwind";
import useKeyboardStore, { type } from "../../stores/keyboardStore";

type Props = {
  character: string;
};

const KeyCap = ({ character }: Props) => {
  const isActive = useKeyboardStore((state) => state.active === character);

  return (
    <button
      className={cn(
        "py-1 px-3 border border-outline rounded-md uppercase duration-100",
        "uppercase font-semibold active:scale-[0.8]",
        {
          "scale-[0.8]": isActive,
        }
      )}
      onClick={() => type(character)}
    >
      {character}
    </button>
  );
};

export default KeyCap;
