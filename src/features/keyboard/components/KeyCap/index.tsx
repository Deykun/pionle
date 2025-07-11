import { cn } from "@/utils/tailwind";
import useKeyboardStore, { type } from "../../stores/keyboardStore";

type Props = {
  character: string;
};

const KeyCap = ({ character }: Props) => {
  const isActive = useKeyboardStore((state) => state.active === character);

  return (
    <button
      className={cn("py-1 px-3 border rounded-md uppercase duration-300", {
        "scale-[2]": isActive,
      })}
      onClick={() => type(character)}
    >
      {character}
    </button>
  );
};

export default KeyCap;
