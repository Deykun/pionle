import { useEffect } from "react";
import useThemeStore from "../stores/themeStore";

function useTheme() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
}

export default useTheme;
