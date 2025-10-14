import Board from "@/features/game/components/Board/Board";
import BoardRotationToggle from "@/features/game/components/BoardRotationToggle/BoardRotationToggle";
import GameKeyboard from "@/features/game/components/GameKeyboard/GameKeyboard";

const PageGame = () => {
  return (
    <>
      <Board />
      <GameKeyboard />
      <BoardRotationToggle />
    </>
  );
};

export default PageGame;
