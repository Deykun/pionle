import { Route, Switch } from "wouter";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";

import { languages } from "@/locales";

import PageGame from "@/pages/game";
import PageSettings from "@/pages/settings";

const Routes = () => {
  // const [path] = useLocation();
  const { t, i18n } = useTranslation();

  // useEffect(() => {
  //   if (i18n.language !== document.documentElement?.lang) {
  //     document.documentElement.lang = i18n.language;
  //   }
  // }, [i18n.language]);

  return (
    <>
      <Helmet>
        <title>PIONLE</title>
      </Helmet>
      <Switch>
        {languages.flatMap((lang) => (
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
