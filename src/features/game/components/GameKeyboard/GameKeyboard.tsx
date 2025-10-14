import Keyboard from "@/features/keyboard/components/Keyboard/Keyboard";

import useGameKeyboardStates from "../../hooks/useGameKeyboardStates";

const GameKeyboard = () => {
  const classNameByCharacter = useGameKeyboardStates();

  return <Keyboard classNameByCharacter={classNameByCharacter} />;
};

export default GameKeyboard;
