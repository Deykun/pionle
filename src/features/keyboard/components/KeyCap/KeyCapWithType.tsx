import useKeyboardStore, { type } from "../../stores/keyboardStore";

import KeyCap from "./KeyCap";

type Props = {
  className?: string;
  character: string;
};

const KeyCapWithType = ({ className, character }: Props) => {
  const isActive = useKeyboardStore((state) => state.active === character);

  return (
    <KeyCap
      className={className}
      character={character}
      isActive={isActive}
      onClick={() => type(character)}
    />
  );
};

export default KeyCapWithType;
