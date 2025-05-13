import Logo from "../../assets/logo.jpg";
import { IoIosColorPalette } from "react-icons/io";
import { Link } from "react-scroll";
import { useModalContext } from "../../context/modal-context";
import { useNavLinks } from "./data";
import LanguageDropdown from "./LanguageDropdown";
import "./navbar.css";

const Navbar = () => {
  const { showModalHandler } = useModalContext();
  const navLinks = useNavLinks();

  return (
    <nav>
      <div className="container nav__container">
        <Link
          to="header"
          smooth={true}
          duration={500}
          offset={-80}
          className="nav__logo"
        >
          <img src={Logo} alt="Logo" />
        </Link>

        <ul className="nav__menu">
          {navLinks.map((item) => (
            <li key={item.id}>
              <Link
                to={item.link}
                smooth={true}
                duration={500}
                offset={-80}
                spy={true}
                activeClass="active"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav__right">
          <LanguageDropdown />
          <button id="theme__icon" onClick={showModalHandler}>
            <IoIosColorPalette />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
