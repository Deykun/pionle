import Header from "@/components/header";
import Keyboard from "@/components/keyboard";

const App = () => {
  return (
    <div className="w-[500px] max-w-full mx-auto">
      <Header />
      <div className="p-3">content</div>
      <Keyboard />
    </div>
  );
};

export default App;
