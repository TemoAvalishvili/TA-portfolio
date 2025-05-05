import { useEffect } from "react";
import HeaderImage from "../../assets/header.jpg";
import data from "./data.jsx";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-scroll";
import "./header.css";

const Header = () => {
  useEffect(() => {
    AOS.init({ duration: 2000 });
  }, []);

  return (
    <header id="header">
      <div className="container header__container">
        <div className="header__profile" data-aos="fade-in">
          <img src={HeaderImage} alt="Header Portrait" />
        </div>
        <h3 data-aos="fade-up">Temo Avalishvili</h3>
        <p data-aos="fade-up">Full Stack developer</p>
        <div className="header__cta" data-aos="fade-up">
          <Link
            to="contact"
            smooth={true}
            duration={500}
            offset={-80}
            className="btn primary"
          >
            Let's Talk
          </Link>
          <Link
            to="portfolio"
            smooth={true}
            duration={500}
            offset={-80}
            className="btn light"
          >
            My Work
          </Link>
        </div>
        <div className="header__socials">
          {data.map((item) => (
            <a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.icon}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
