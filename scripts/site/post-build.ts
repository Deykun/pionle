import fs, { existsSync, mkdirSync } from "fs";
import { languages } from "@/locales";
import type { Lang } from "@/config/types";
import i18n from "@/i18n";

const createSubpage = ({
  lang,
  path,
  filename,
}: {
  lang: Lang;
  path: string;
  filename: string;
}) => {
  if (!existsSync(path)) {
    mkdirSync(path, {
      recursive: true,
    });
  }

  let html = fs.readFileSync("./dist/index.html", "utf-8");
  html = html.replace('lang="en"', `lang="${lang}"`);

  fs.writeFileSync(`${path}/${filename}`, html);
};

const buildSeoSubpagesForLang = (lang: Lang) => {
  createSubpage({
    lang,
    path: `./dist/${lang}`,
    filename: `index.html`,
  });

  createSubpage({
    lang,
    path: `./dist/${lang}`,
    filename: `${i18n.t("route.settings", { lng: lang })}.html`,
  });
};

languages.forEach((lang) => {
  buildSeoSubpagesForLang(lang as Lang);
});

createSubpage({
  lang: "en",
  path: `./dist`,
  filename: `404.html`,
});
