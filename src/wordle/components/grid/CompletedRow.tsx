import { getGuessStatuses } from "../../lib/statuses";
import { Cell } from "./Cell";

type Props = {
  guess: string;
  isRevealing?: boolean;
  isWinning?: boolean;
};

export const CompletedRow = ({ guess, isRevealing, isWinning }: Props) => {
  const statuses = getGuessStatuses(guess);

  return (
    <div className="wd-row">
      {guess.split("").map((letter, i) => (
        <Cell
          key={i}
          value={letter}
          status={statuses[i]}
          position={i}
          isRevealing={isRevealing}
          isCompleted
          isWinning={isWinning}
        />
      ))}
    </div>
  );
};
