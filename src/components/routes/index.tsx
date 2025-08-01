import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import { useTranslation } from "react-i18next";

import { languages } from "@/locales";

import PageGame from "@/pages/game";
import PageSettings from "@/pages/settings";

const Routes = () => {
  const [path] = useLocation();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    console.log(path);
    console.log(i18n.language);
    if (path.includes("/pl")) {
      if (i18n.language !== "pl") {
        i18n.changeLanguage("pl");
      }
    } else {
      if (i18n.language !== "en") {
        i18n.changeLanguage("en");
      }
    }
  }, [i18n, path]);

  useEffect(() => {
    if (i18n.language !== document.documentElement?.lang) {
      document.documentElement.lang = i18n.language;
      document.title = t("seo.pageTitle");
    }
  }, [i18n.language]);

  console.log({
    x: i18n.languages,
    i18n,
  });

  return (
    <>
      <Switch>
        {languages.map((lang) => (
          <>
            <Route path={`/pionle/${lang}`} component={PageGame} />
            <Route
              path={`/pionle/${lang}/${t("route.settings", { lng: lang })}`}
              component={PageSettings}
            />
          </>
        ))}
      </Switch>
    </>
  );
};

export default Routes;
