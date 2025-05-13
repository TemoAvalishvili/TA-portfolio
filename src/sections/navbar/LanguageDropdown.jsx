import { useState, useRef, useEffect } from "react";
import { useLanguage } from "../../context/LanguageContext";
import "./language-dropdown.css";

const LanguageDropdown = () => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef();

  const toggleDropdown = () => setIsOpen((prev) => !prev);
  const selectLanguage = (lang) => {
    setLanguage(lang);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="lang-dropdown" ref={dropdownRef}>
      <button onClick={toggleDropdown} className="lang-dropdown__toggle">
        {language === "ka" ? "🇬🇪" : "🇺🇸"}
      </button>
      {isOpen && (
        <ul className="lang-dropdown__menu">
          <li onClick={() => selectLanguage("ka")}>🇬🇪</li>
          <li onClick={() => selectLanguage("en")}>🇺🇸</li>
        </ul>
      )}
    </div>
  );
};

export default LanguageDropdown;
