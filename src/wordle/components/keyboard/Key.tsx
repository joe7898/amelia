import { ReactNode } from "react";
import { KeyValue } from "../../lib/keyboard";
import { CharStatus } from "../../lib/statuses";

type Props = {
  children?: ReactNode;
  value: KeyValue;
  wide?: boolean;
  status?: CharStatus;
  onClick: (value: KeyValue) => void;
};

export const Key = ({ children, status, wide, value, onClick }: Props) => {
  const classes = ["wd-key"];
  if (wide) classes.push("wd-key--wide");
  if (status) classes.push(`wd-key--${status}`);

  return (
    <button
      type="button"
      className={classes.join(" ")}
      onClick={() => onClick(value)}
    >
      {children || value}
    </button>
  );
};
