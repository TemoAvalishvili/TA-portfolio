import Logo from "../../assets/logo.jpg";
import data from "./data";
import { IoIosColorPalette } from "react-icons/io";
import { Link } from "react-scroll";
import { useModalContext } from "../../context/modal-context";
import "./navbar.css";

const Navbar = () => {
  const { showModalHandler } = useModalContext();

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
          {data.map((item) => (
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

        <button id="theme__icon" onClick={showModalHandler}>
          <IoIosColorPalette />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
