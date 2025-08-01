// import { useTranslation } from "react-i18next";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "wouter";

const Navigation = () => {
  const [path] = useLocation();
  const { i18n } = useTranslation();

  return (
    <header className="flex justify-between border border-t-0 border-outline px-3 py-1 rounded-b-lg">
      <button>🛟</button>
      <Link
        to={`/pionle/${path.includes("pl") ? "en" : "pl"}`}
        className="text-[28px] font-[800] uppercase tracking-wider"
      >
        PIONLE
        <small>{i18n.language}</small>
      </Link>
      <button>🛠️</button>
    </header>
  );
};

export default Navigation;
