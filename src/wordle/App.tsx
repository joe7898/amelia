import { useState, useEffect, useCallback } from "react";
import { Alert } from "./components/alerts/Alert";
import { Grid } from "./components/grid/Grid";
import { Keyboard } from "./components/keyboard/Keyboard";
import { WinModal } from "./components/modals/WinModal";
import { isWordInWordList, isWinningWord, solution } from "./lib/words";
import { REVEAL_TOTAL_MS, SHAKE_MS, BOUNCE_MS } from "./lib/times";
import "./wordle.css";

type Props = {
  onContinue: () => void;
};

function App({ onContinue }: Props) {
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [isGameWon, setIsGameWon] = useState(false);
  const [isWinModalOpen, setIsWinModalOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [isGameLost, setIsGameLost] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const [isInvalid, setIsInvalid] = useState(false);

  useEffect(() => {
    document.title = "Wordle";
  }, []);

  useEffect(() => {
    if (isGameWon) {
      const timeout = setTimeout(
        () => setIsWinModalOpen(true),
        BOUNCE_MS + 200
      );
      return () => clearTimeout(timeout);
    }
  }, [isGameWon]);

  useEffect(() => {
    if (isGameLost) {
      const timeout = setTimeout(() => setIsWinModalOpen(true), 400);
      return () => clearTimeout(timeout);
    }
  }, [isGameLost]);

  const gameOver = isGameWon || isGameLost;

  const shake = (message: string) => {
    setToast(message);
    setIsInvalid(true);
    setTimeout(() => setIsInvalid(false), SHAKE_MS);
    setTimeout(() => setToast(""), 1600);
  };

  const onChar = useCallback(
    (value: string) => {
      if (
        currentGuess.length < 5 &&
        guesses.length < 6 &&
        !gameOver &&
        !isRevealing
      ) {
        setCurrentGuess(`${currentGuess}${value}`);
      }
    },
    [currentGuess, guesses.length, gameOver, isRevealing]
  );

  const onDelete = useCallback(() => {
    if (isRevealing) return;
    setCurrentGuess((guess) => guess.slice(0, -1));
  }, [isRevealing]);

  const onEnter = useCallback(() => {
    if (gameOver || isRevealing) return;

    if (currentGuess.length !== 5) {
      shake("Not enough letters");
      return;
    }

    if (!isWordInWordList(currentGuess)) {
      shake("Not in word list");
      return;
    }

    const winningWord = isWinningWord(currentGuess);
    const nextGuesses = [...guesses, currentGuess];
    setGuesses(nextGuesses);
    setCurrentGuess("");
    setIsRevealing(true);

    setTimeout(() => {
      setIsRevealing(false);
      if (winningWord) {
        setIsGameWon(true);
      } else if (nextGuesses.length === 6) {
        setToast(solution);
        setIsGameLost(true);
      }
    }, REVEAL_TOTAL_MS);
  }, [currentGuess, guesses, gameOver, isRevealing]);

  return (
    <div className="wordle-app relative z-20">
      <header className="wd-header">
        <h1>Wordle</h1>
      </header>
      <div className="wd-board-wrap">
        <Alert message={toast} isOpen={Boolean(toast)} />
        <Grid
          guesses={guesses}
          currentGuess={currentGuess}
          isRevealing={isRevealing}
          isInvalid={isInvalid}
          isWinning={isGameWon}
        />
      </div>
      <Keyboard
        onChar={onChar}
        onDelete={onDelete}
        onEnter={onEnter}
        guesses={guesses}
        isRevealing={isRevealing}
      />
      <WinModal
        isOpen={isWinModalOpen}
        handleClose={() => setIsWinModalOpen(false)}
        guesses={guesses}
        won={isGameWon}
        onContinue={onContinue}
      />
    </div>
  );
}

export default App;
