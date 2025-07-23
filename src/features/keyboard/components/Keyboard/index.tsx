import { cn } from "@/utils/tailwind";
import KeyCap from "../KeyCap";
import useKeyboardListener from "../../hooks/useKeyboardListener";

const keyLines = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["backspace", "z", "x", "c", "v", "b", "n", "m", "enter"],
  ["ą", "ć", "ę", "ł", "ń", "ó", "ś", "ź", "ż"],
];

const Keyboard = () => {
  useKeyboardListener();

  return (
    <aside
      className={cn(
        "fixed bottom-0 left-1/2 -translate-x-1/2 w-[500px] max-w-full p-3",
        "border border-b-0 border-outline flex flex-col gap-1 rounded-t-lg"
      )}
    >
      {keyLines.map((line) => (
        <div key={line[0]} className="flex justify-center gap-1">
          {line.map((key) => (
            <KeyCap key={key} character={key} />
          ))}
        </div>
      ))}
    </aside>
  );
};

export default Keyboard;
