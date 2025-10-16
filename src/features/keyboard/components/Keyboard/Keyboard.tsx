import type { PropsWithChildren } from "react";
import { cn } from "@/utils/tailwind";
import useKeyboardListener from "../../hooks/useKeyboardListener";
import useKeyboardStore from "../../stores/keyboardStore";
import KeyCapWithType from "../KeyCap/KeyCapWithType";

type Props = {
  classNameByCharacter?: {
    [character: string]: string;
  };
};

const Keyboard = ({
  children,
  classNameByCharacter,
}: PropsWithChildren<Props>) => {
  const keyLines = useKeyboardStore((state) => state.keyboard.keyLines);

  useKeyboardListener();

  return (
    <aside
      className={cn(
        "fixed bottom-0 left-1/2 z-1 -translate-x-1/2 w-[500px] max-w-full p-3",
        "border border-b-0 border-outline flex flex-col gap-2 rounded-t-lg",
        "bg-background"
      )}
    >
      {keyLines.map((line) => (
        <div key={line[0]} className="flex justify-center gap-1 xs:gap-2">
          {line.map((key) => key.startsWith('placeholder') ? children : (
            <KeyCapWithType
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
