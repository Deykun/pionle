import Header from "@/components/header";
import Keyboard from "@/features/keyboard/components/Keyboard";
import Board from "@/features/game/components/Board";

const App = () => {
  return (
    <div className="w-[500px] max-w-full mx-auto">
      <Header />
      <br />
      <br />
      <Board />
      <Keyboard />
    </div>
  );
};

export default App;
