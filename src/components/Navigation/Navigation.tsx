// import { useTranslation } from "react-i18next";
import { useTranslation } from "react-i18next";
// import { Link, useLocation } from "wouter";
import { Link } from "wouter";

import IconFlag from "@/components/Icons/IconFlag";
import IconSettings from "../Icons/IconSettings";
import IconInfo from "../Icons/IconInfo";

const Navigation = () => {
  // const [path] = useLocation();
  const { i18n, t } = useTranslation();

  return (
    <header className="flex justify-between items-center border border-t-0 border-outline px-3 py-1 rounded-b-lg">
      <button>
        <IconInfo className="size-6" />
      </button>
      <div className="relative px-2">
        <Link
          to={`/pionle/${i18n.language}`}
          className="text-[28px] font-[700] uppercase tracking-wider"
        >
          PIONLE
        </Link>
        <Link
          to={`/pionle/${i18n.language === "pl" ? "en" : "pl"}`}
          className="absolute top-1/2 right-0 translate-x-1/1 -translate-y-1/2"
          onClick={() => (document.activeElement as HTMLElement)?.blur()}
        >
          <IconFlag
            className="size-4 rounded-full shadow border-1 border-outline saturate-50"
            code={i18n.language}
          />
        </Link>
      </div>
      <Link
        to={`/pionle/${i18n.language}/${t("route.settings")}`}
        className="leading-none"
      >
        <IconSettings className="size-6" />
      </Link>
    </header>
  );
};

export default Navigation;
