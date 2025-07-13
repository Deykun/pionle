import Header from "@/components/header";
import Keyboard from "@/features/keyboard/components/Keyboard";
import useKeyboardStore from "@/features/keyboard/stores/keyboardStore";
import Board from "@/features/game/components/Board";

const App = () => {
  const typed = useKeyboardStore((state) => state.typed);

  return (
    <div className="w-[500px] max-w-full mx-auto">
      <Header />
      <div className="p-3">Typed: {typed}</div>
      <Board />
      <Keyboard />
    </div>
  );
};

export default App;
