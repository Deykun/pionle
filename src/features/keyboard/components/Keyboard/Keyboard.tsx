import { cn } from "@/utils/tailwind";
import KeyCap from "../KeyCap/KeyCap";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import useKeyboardStore from "../../stores/keyboardStore";

type Props = {
  classNameByCharacter?: {
    [character: string]: string;
  };
};

const Keyboard = ({ classNameByCharacter }: Props) => {
  const keyLines = useKeyboardStore((state) => state.keyboard.keyLines);

  useKeyboardListener();

  return (
    <aside
      className={cn(
        "fixed bottom-0 left-1/2 -translate-x-1/2 w-[500px] max-w-full p-3",
        "border border-b-0 border-outline flex flex-col gap-2 rounded-t-lg"
      )}
    >
      {keyLines.map((line) => (
        <div key={line[0]} className="flex justify-center gap-1 xs:gap-2">
          {line.map((key) => (
            <KeyCap
              key={key}
              character={key}
              className={classNameByCharacter?.[key]}
            />
          ))}
        </div>
      ))}
    </aside>
  );
};

export default Keyboard;
