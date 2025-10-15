import Keyboard from "@/features/keyboard/components/Keyboard/Keyboard";

import useGameKeyboardStates from "../../hooks/useGameKeyboardStates";
import BoardRotationToggle from "../BoardRotationToggle/BoardRotationToggle";

const GameKeyboard = () => {
  const classNameByCharacter = useGameKeyboardStates();

  return (
    <Keyboard classNameByCharacter={classNameByCharacter}>
      <BoardRotationToggle />
    </Keyboard>
  );
};

export default GameKeyboard;
