import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

type ThemeStoreState = {
  theme: "dark" | "light";
};

export const useThemeStore = create<ThemeStoreState>()(
  persist(
    devtools(
      () =>
        ({
          theme: "dark",
        } satisfies ThemeStoreState),
      { name: "themeStore" }
    ),
    {
      name: "theme-store",
    }
  )
);

export const setTheme = (theme: ThemeStoreState["theme"]) => {
  useThemeStore.setState({ theme });
};

export default useThemeStore;
