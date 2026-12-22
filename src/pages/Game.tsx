import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { GlobeMethods } from "react-globe.gl";
import { Country } from "../lib/country";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { Guesses, Stats } from "../lib/localStorage";
import { dateDiffInDays, today } from "../util/dates";
import { getColourEmoji } from "../util/colour";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FormattedMessage } from "react-intl";
import { isMobile } from "react-device-detect";
import Guesser from "../components/Guesser";
import List from "../components/List";
import {
  clearGlobleReloadFlag,
  globleLooksReady,
  reloadGlobleOnce,
} from "../util/boot";

const Globe = lazy(() => import("../components/Globe"));
const countryData: Country[] = require("../data/country_data.json").features;

type Props = {
  reSpin: boolean;
  setShowStats: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Game({ reSpin, setShowStats }: Props) {
  // Get data from local storage
  const [, storeGuesses] = useLocalStorage<Guesses>(
    "gift-guesses",
    {
      day: today,
      countries: [],
    }
  );

  const firstStats = {
    gamesWon: 0,
    lastWin: new Date(0).toLocaleDateString("en-CA"),
    currentStreak: 0,
    maxStreak: 0,
    usedGuesses: [],
    emojiGuesses: "",
  };
  const [storedStats, storeStats] = useLocalStorage<Stats>(
    "statistics",
    firstStats
  );

  // Set up practice mode
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const practiceMode = !!params.get("practice_mode");

  function enterPracticeMode() {
    const practiceAnswer =
      countryData[Math.floor(Math.random() * countryData.length)];
    localStorage.setItem("practice", JSON.stringify(practiceAnswer));
    navigate("/game?practice_mode=true");
    setGuesses([]);
    setWin(false);
  }

  // Always start fresh so a practice run doesn't spoil the gift.
  const [guesses, setGuesses] = useState<Country[]>([]);
  const [win, setWin] = useState(false);
  const globeRef = useRef<GlobeMethods>(null!);

  // Whenever there's a new guess
  useEffect(() => {
    if (!practiceMode) {
      const guessNames = guesses.map((country) => country.properties.NAME);
      storeGuesses({
        day: today,
        countries: guessNames,
      });
    }
  }, [guesses, storeGuesses, practiceMode]);

  // When the player wins!
  useEffect(() => {
    if (win && storedStats.lastWin !== today && !practiceMode) {
      // Store new stats in local storage
      const lastWin = today;
      const gamesWon = storedStats.gamesWon + 1;
      const streakBroken = dateDiffInDays(storedStats.lastWin, lastWin) > 1;
      const currentStreak = streakBroken ? 1 : storedStats.currentStreak + 1;
      const maxStreak =
        currentStreak > storedStats.maxStreak
          ? currentStreak
          : storedStats.maxStreak;
      const usedGuesses = [...storedStats.usedGuesses, guesses.length];
      const chunks = [];
      for (let i = 0; i < guesses.length; i += 8) {
        chunks.push(guesses.slice(i, i + 8));
      }
      const emojiGuesses = chunks
        .map((each) =>
          each
            .map((guess) => getColourEmoji(guess, guesses[guesses.length - 1]))
            .join("")
        )
        .join("\n");
      const newStats = {
        lastWin,
        gamesWon,
        currentStreak,
        maxStreak,
        usedGuesses,
        emojiGuesses,
      };
      storeStats(newStats);
    }
  }, [win, guesses, storeStats, storedStats, practiceMode]);

  useEffect(() => {
    setShowStats(false);
  }, [setShowStats]);

  useEffect(() => {
    if (win) {
      const timeout = setTimeout(() => setShowStats(true), 1250);
      return () => clearTimeout(timeout);
    }
  }, [win, setShowStats]);

  useEffect(() => {
    const onLost = (event: Event) => {
      event.preventDefault();
      reloadGlobleOnce();
    };
    window.addEventListener("webglcontextlost", onLost, true);
    return () => window.removeEventListener("webglcontextlost", onLost, true);
  }, []);

  useEffect(() => {
    if (reSpin) return;
    const timeout = window.setTimeout(() => {
      if (globleLooksReady()) {
        clearGlobleReloadFlag();
        return;
      }
      reloadGlobleOnce();
    }, 2000);
    return () => window.clearTimeout(timeout);
  }, [reSpin]);

  const globeSize = isMobile ? 320 : 600;

  return (
    <>
      <Guesser
        guesses={guesses}
        setGuesses={setGuesses}
        win={win}
        setWin={setWin}
        practiceMode={practiceMode}
      />
      {!reSpin && (
        <div className="pb-4 mb-5">
          <Suspense
            fallback={
              <div
                className="mx-auto rounded-full bg-sky-200/40 dark:bg-slate-800/40"
                style={{ width: globeSize, height: globeSize }}
              />
            }
          >
            <Globe
              guesses={guesses}
              globeRef={globeRef}
              practiceMode={practiceMode}
            />
          </Suspense>
          <List
            guesses={guesses}
            win={win}
            globeRef={globeRef}
            practiceMode={practiceMode}
          />
          {practiceMode && (
            <div className="my-4 flex flex-wrap gap-3 items-center">
              <span className="dark:text-gray-200">
                <FormattedMessage id="PracticeMode" />
              </span>
              <button
                className="text-white bg-blue-700 hover:bg-blue-800
        focus:ring-4 focus:ring-blue-300 rounded-lg text-sm
        px-4 py-2.5 text-center items-center
        dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                onClick={() => navigate("/help")}
              >
                {" "}
                <FormattedMessage id="PracticeExit" />
              </button>
              <button
                className="text-white bg-blue-700 hover:bg-blue-800
        focus:ring-4 focus:ring-blue-300 rounded-lg text-sm
        px-4 py-2.5 text-center items-center
        dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                onClick={enterPracticeMode}
              >
                <FormattedMessage id="PracticeNew" />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
