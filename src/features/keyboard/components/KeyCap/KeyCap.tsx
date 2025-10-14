import React from "react";
import { cn } from "@/utils/tailwind";
import useKeyboardStore, { type } from "../../stores/keyboardStore";

import IconSend from "@/components/Icons/IconSend";
import IconRemove from "@/components/Icons/IconRemove";

type Props = {
  className?: string;
  character: string;
};

const IconByCharacter: {
  [character: string]: (props: { className: string }) => React.JSX.Element;
} = {
  backspace: IconRemove,
  enter: IconSend,
};

const KeyCap = ({ className, character }: Props) => {
  const isActive = useKeyboardStore((state) => state.active === character);

  const CharacterIcon = IconByCharacter[character];

  return (
    <button
      className={cn(
        "py-2 px-1 min-w-[8%] border-2 border-outline rounded-md uppercase duration-200",
        "uppercase text-center font-semibold active:scale-[0.8]",
        "cursor-pointer inline-flex justify-center",
        {
          [className || ""]: className,
          "scale-[0.9]": isActive,
          "min-w-[10%] bg-red-400 text-white border-red-500":
            character === "backspace",
          "min-w-[10%] bg-blue-400 text-white border-blue-500":
            character === "enter",
        }
      )}
      onClick={() => type(character)}
    >
      {CharacterIcon && <CharacterIcon className="size-6" />}
      {!CharacterIcon && character}
    </button>
  );
};

export default KeyCap;
