import { useContext, useEffect, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Game from "./pages/Game";
import Header from "./components/Header";
import Help from "./pages/Help";
import Info from "./pages/Info";
import Settings from "./pages/Settings";
import CardReveal from "./components/CardReveal";
import { ThemeContext } from "./context/ThemeContext";
import Fade from "./transitions/Fade";
import Wordle from "./wordle/App";
import BodyStyle from "./components/BodyStyle";

function App() {
  const [reSpin, setReSpin] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const themeContext = useContext(ThemeContext);

  useEffect(() => {
    if (reSpin) setTimeout(() => setReSpin(false), 1);
  }, [reSpin]);

  const dark = themeContext.theme.nightMode ? "dark" : "";
  const isWordle = location.pathname === "/";

  useEffect(() => {
    document.title = isWordle ? "Wordle" : "Globle";
    const theme = document.querySelector('meta[name="theme-color"]');
    if (theme) theme.setAttribute("content", isWordle ? "#121213" : "#7ec8e3");
    document.body.style.background = isWordle ? "#121213" : "#ffffff";
  }, [isWordle]);

  useEffect(() => {
    if (isWordle) setShowStats(false);
  }, [isWordle]);

  useEffect(() => {
    import("./components/Globe");
    import("react-globe.gl");
    const prefix = process.env.PUBLIC_URL || "";
    ["earth-day.webp", "earth-night.webp"].forEach((file) => {
      const img = new Image();
      img.src = `${prefix}/images/${file}`;
    });
  }, []);

  if (isWordle) {
    return (
      <Wordle
        onContinue={() => {
          setShowStats(false);
          navigate("/game");
        }}
      />
    );
  }

  return (
    <>
      <BodyStyle />
      <div
        className={`max-w-xs sm:max-w-md md:max-w-2xl mx-auto 
      z-20 absolute top-0 bottom-0 left-0 right-0 block ${dark}`}
      >
      <Header setReSpin={setReSpin} />

      <Fade
        show={showStats}
        background="border-4 border-sky-300 dark:border-slate-700 bg-sky-100 
        dark:bg-slate-900 drop-shadow-xl 
      absolute z-10 w-full sm:w-fit inset-x-0 mx-auto py-6 px-6 rounded-md 
      space-y-2"
      >
        <CardReveal setShowStats={setShowStats} />
      </Fade>
      <Routes>
        <Route
          path="/game"
          element={<Game reSpin={reSpin} setShowStats={setShowStats} />}
        />
        <Route path="/help" element={<Help />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/info" element={<Info />} />
      </Routes>
    </div>
    </>
  );
}

export default App;
