import useTheme from "@/features/theme/hooks/useTheme";

import Navigation from "@/components/Navigation/Navigation";
import Routes from "@/components/Routes/Routes";

const App = () => {
  useTheme();

  return (
    <div className="w-[500px] max-w-full mx-auto flex flex-col gap-3">
      <Navigation />
      <Routes />
    </div>
  );
};

export default App;
