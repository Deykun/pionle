import Keyboard from "@/features/keyboard/components/Keyboard/Keyboard";
import Board from "@/features/game/components/Board/Board";
import BoardRotationToggle from "@/features/game/components/BoardRotationToggle/BoardRotationToggle";

const PageGame = () => {
  return (
    <>
      <Board />
      <Keyboard />
      <BoardRotationToggle />
    </>
  );
};

export default PageGame;
