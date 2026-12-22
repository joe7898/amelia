import { CompletedRow } from "./CompletedRow";
import { CurrentRow } from "./CurrentRow";
import { EmptyRow } from "./EmptyRow";

type Props = {
  guesses: string[];
  currentGuess: string;
  isRevealing: boolean;
  isInvalid: boolean;
  isWinning: boolean;
};

export const Grid = ({
  guesses,
  currentGuess,
  isRevealing,
  isInvalid,
  isWinning,
}: Props) => {
  const empties =
    guesses.length < 5 ? Array.from(Array(5 - guesses.length)) : [];

  return (
    <div className="wd-board">
      {guesses.map((guess, i) => (
        <CompletedRow
          key={i}
          guess={guess}
          isRevealing={isRevealing && i === guesses.length - 1}
          isWinning={isWinning && i === guesses.length - 1}
        />
      ))}
      {guesses.length < 6 && (
        <CurrentRow guess={currentGuess} isInvalid={isInvalid} />
      )}
      {empties.map((_, i) => (
        <EmptyRow key={i} />
      ))}
    </div>
  );
};
