import { getGuessStatuses } from "../../lib/statuses";
import { MiniCell } from "./MiniCell";

type Props = {
  guess: string;
};

export const MiniCompletedRow = ({ guess }: Props) => {
  const statuses = getGuessStatuses(guess);

  return (
    <div
      className="wd-row"
      style={{
        gridTemplateColumns: "repeat(5, 32px)",
        gridTemplateRows: "32px",
        height: 32,
        gap: 4,
        marginBottom: 4,
      }}
    >
      {guess.split("").map((_, i) => (
        <MiniCell key={i} status={statuses[i]} />
      ))}
    </div>
  );
};
