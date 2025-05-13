import ReactDOM from "react-dom/client";
import App from "./App";
import { ModalProvider } from "./context/modal-context";
import { ThemeProvider } from "./context/theme-context";
import { LanguageProvider } from "./context/LanguageContext"; // ✅ Add this
import { BrowserRouter } from "react-router-dom";
import "./index.css";

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(
  <BrowserRouter>
    <ThemeProvider>
      <LanguageProvider>
        <ModalProvider>
          <App />
        </ModalProvider>
      </LanguageProvider>
    </ThemeProvider>
  </BrowserRouter>
);
