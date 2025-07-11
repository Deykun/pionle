import Header from "@/components/header";
import Keyboard from "@/features/keyboard/components/Keyboard";
import useKeyboardStore from "@/features/keyboard/stores/keyboardStore";

const App = () => {
  const typed = useKeyboardStore((state) => state.typed);

  return (
    <div className="w-[500px] max-w-full mx-auto">
      <Header />
      <div className="p-3">{typed}</div>
      <Keyboard />
    </div>
  );
};

export default App;
