import React, { type PropsWithChildren } from "react";
import { cn } from "@/utils/tailwind";

import IconSend from "@/components/Icons/IconSend";
import IconRemove from "@/components/Icons/IconRemove";

type Props = {
  className?: string;
  character: string;
  isActive?: boolean;
  onClick: () => void;
};

const IconByCharacter: {
  [character: string]: (props: { className: string }) => React.JSX.Element;
} = {
  backspace: IconRemove,
  enter: IconSend,
};

const KeyCap = ({
  children,
  className,
  character,
  onClick,
  isActive,
}: PropsWithChildren<Props>) => {
  const CharacterIcon = IconByCharacter[character];

  return (
    <button
      className={cn(
        "py-2 px-1 min-w-[8%] border-1 border-transparent border-outline rounded-md uppercase duration-200",
        "uppercase text-center font-semibold active:scale-[0.8]",
        "cursor-pointer inline-flex justify-center",
        {
          [className || ""]: className,
          "scale-[0.9]": isActive,
          "min-w-[10%] bg-red-400 text-white border-red-500":
            character === "backspace",
          "min-w-[10%] bg-blue-400 text-white border-blue-500":
            character === "enter",
          "min-w-[10%] bg-blue-100 text-blue-900 border-blue-100":
            character === "rotate",
        }
      )}
      onClick={onClick}
    >
      {CharacterIcon && <CharacterIcon className="size-6" />}
      {!CharacterIcon && !children && character}
      {children}
    </button>
  );
};

export default KeyCap;
