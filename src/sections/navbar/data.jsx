import { translations } from "../../locale/strings";
import { useLanguage } from "../../context/LanguageContext";

export const useNavLinks = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return [
    { id: 1, link: "header", title: t.home },
    { id: 2, link: "about", title: t.about },
    { id: 3, link: "services", title: t.services },
    { id: 4, link: "portfolio", title: t.portfolio },
    { id: 5, link: "contact", title: t.contact },
  ];
};
