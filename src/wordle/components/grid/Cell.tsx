import { CSSProperties } from "react";
import { CharStatus } from "../../lib/statuses";
import { REVEAL_DELAY_MS } from "../../lib/times";

type Props = {
  value?: string;
  status?: CharStatus;
  isRevealing?: boolean;
  isCompleted?: boolean;
  isWinning?: boolean;
  position?: number;
};

export const Cell = ({
  value,
  status,
  isRevealing,
  isCompleted,
  isWinning,
  position = 0,
}: Props) => {
  const classes = ["wd-tile"];

  if (!value && !status) {
    classes.push("wd-tile--empty");
  } else if (value && !status) {
    classes.push("wd-tile--tbd");
  }

  if (value && !isCompleted && !isRevealing && !status) {
    classes.push("wd-tile--pop");
  }

  if (status) {
    classes.push(`wd-tile--${status}`);
  }

  if (isRevealing && status) {
    classes.push("wd-tile--reveal");
  }

  if (isWinning && isCompleted && !isRevealing) {
    classes.push("wd-tile--win");
  }

  const style: CSSProperties = {};
  if (isRevealing) {
    style.animationDelay = `${position * REVEAL_DELAY_MS}ms`;
  }
  if (isWinning && isCompleted && !isRevealing) {
    style.animationDelay = `${position * 100}ms`;
  }

  return (
    <div className={classes.join(" ")} style={style}>
      {value}
    </div>
  );
};
