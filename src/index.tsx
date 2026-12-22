import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import LocaleProvider from "./i18n";
import { BrowserRouter } from "react-router-dom";
import BootErrorBoundary from "./components/BootErrorBoundary";

ReactDOM.render(
  <React.StrictMode>
    <BootErrorBoundary>
      <ThemeProvider>
        <LocaleProvider>
          <BrowserRouter basename={process.env.PUBLIC_URL}>
            <App />
          </BrowserRouter>
        </LocaleProvider>
      </ThemeProvider>
    </BootErrorBoundary>
  </React.StrictMode>,
  document.getElementById("root")
);
