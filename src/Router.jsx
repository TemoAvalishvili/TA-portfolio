import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import App from "./App";
import About from "./sections/about/About";
import Services from "./sections/services/Services";
import Portfolio from "./sections/portfolio/Portfolio";
import Contact from "./sections/contact/Contact";
import FAQs from "./sections/faqs/FAQs";

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/contact" element={<Contact />} />
        {/* You can add a 404 route later */}
      </Routes>
    </Router>
  );
};

export default AppRouter;
