import { Routes, Route } from "react-router-dom";
import Navbar from "./sections/navbar/Navbar";
import Header from "./sections/header/Header";
import About from "./sections/about/About";
import Services from "./sections/services/Services";
import Portfolio from "./sections/portfolio/Portfolio";
// import Testimonials from "./sections/testimonials/Testimonials";
import FAQs from "./sections/faqs/FAQs";
import Contact from "./sections/contact/Contact";
import Footer from "./sections/footer/Footer";
import FloatingNav from "./sections/floating-nav/FloatingNav";
import Theme from "./theme/Theme";
import { useThemeContext } from "./context/theme-context";
import { useRef, useState, useEffect } from "react";

const Home = ({ themeState, mainRef, showFloatingNav }) => (
  <main
    className={`${themeState.primary} ${themeState.background}`}
    ref={mainRef}
  >
    <Navbar />
    <Header />
    <About />
    <Services />
    <Portfolio />
    {/* <Testimonials /> */}
    <FAQs />
    <Contact />
    <Footer />
    <Theme />
    {showFloatingNav && <FloatingNav />}
  </main>
);

const App = () => {
  const { themeState } = useThemeContext();
  const mainRef = useRef();
  const [showFloatingNav, setShowFloatingNav] = useState(true);
  const [siteYPosition, setSiteYPosition] = useState(0);

  const showFloatingNavHandler = () => setShowFloatingNav(true);
  const hideFloatingNavHandler = () => setShowFloatingNav(false);

  const floatingNavToggleHandler = () => {
    const y = mainRef?.current?.getBoundingClientRect().y;
    if (siteYPosition < y - 20 || siteYPosition > y + 20) {
      showFloatingNavHandler();
    } else {
      hideFloatingNavHandler();
    }
    setSiteYPosition(y);
  };

  useEffect(() => {
    const checkYPosition = setInterval(floatingNavToggleHandler, 2000);
    return () => clearInterval(checkYPosition);
  }, [siteYPosition]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            themeState={themeState}
            mainRef={mainRef}
            showFloatingNav={showFloatingNav}
          />
        }
      />
    </Routes>
  );
};

export default App;
