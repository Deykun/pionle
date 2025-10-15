import { useTranslation } from "react-i18next";

import Button from "@/components/Button/Button";
import IconSun from "@/components/Icons/IconSun";
import IconMoon from "@/components/Icons/IconMoon";

import useThemeStore, { setTheme } from "../stores/themeStore";

const ThemeSettings = () => {
  const theme = useThemeStore((state) => state.theme);
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-2">
      <Button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        {theme === "dark" ? (
          <IconSun className="size-4" />
        ) : (
          <IconMoon className="size-4" />
        )}
        <span>
          {t(
            theme === "dark" ? "settings.changeThemeToLight" : "settings.changeThemeToDark"
          )}
        </span>
      </Button>
    </div>
  );
};

export default ThemeSettings;
