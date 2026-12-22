import { Cell } from "./Cell";

type Props = {
  guess: string;
  isInvalid?: boolean;
};

export const CurrentRow = ({ guess, isInvalid }: Props) => {
  const splitGuess = guess.split("");
  const emptyCells = Array.from(Array(5 - splitGuess.length));

  return (
    <div className={`wd-row${isInvalid ? " wd-row--shake" : ""}`}>
      {splitGuess.map((letter, i) => (
        <Cell key={`${i}-${letter}`} value={letter} />
      ))}
      {emptyCells.map((_, i) => (
        <Cell key={`empty-${i}`} />
      ))}
    </div>
  );
};
