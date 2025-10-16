import Board from "@/features/game/components/Board/Board";
import GameKeyboard from "@/features/game/components/GameKeyboard/GameKeyboard";
import GameSettings from "@/features/game/components/GameSettings/GameSettings";

const PageGame = () => {
  return (
    <>
      <Board />
      <GameSettings />
      <GameKeyboard />
    </>
  );
};

export default PageGame;
