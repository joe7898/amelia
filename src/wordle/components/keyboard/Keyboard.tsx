import { useEffect } from "react";
import { KeyValue } from "../../lib/keyboard";
import { getStatuses } from "../../lib/statuses";
import { Key } from "./Key";

type Props = {
  onChar: (value: string) => void;
  onDelete: () => void;
  onEnter: () => void;
  guesses: string[];
  isRevealing: boolean;
};

export const Keyboard = ({
  onChar,
  onDelete,
  onEnter,
  guesses,
  isRevealing,
}: Props) => {
  const displayedGuesses = isRevealing ? guesses.slice(0, -1) : guesses;
  const charStatuses = getStatuses(displayedGuesses);

  const onClick = (value: KeyValue) => {
    if (value === "ENTER") {
      return onEnter();
    }
    if (value === "DELETE") {
      return onDelete();
    }
    return onChar(value);
  };

  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      if (e.code === "Enter") {
        onEnter();
      } else if (e.code === "Backspace") {
        onDelete();
      } else {
        const key = e.key.toUpperCase();
        if (key.length === 1 && key >= "A" && key <= "Z") {
          onChar(key);
        }
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [onEnter, onDelete, onChar]);

  return (
    <div className="wd-keyboard">
      <div className="wd-keyboard-row">
        {["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"].map((key) => (
          <Key
            key={key}
            value={key as KeyValue}
            onClick={onClick}
            status={charStatuses[key]}
          />
        ))}
      </div>
      <div className="wd-keyboard-row">
        {["A", "S", "D", "F", "G", "H", "J", "K", "L"].map((key) => (
          <Key
            key={key}
            value={key as KeyValue}
            onClick={onClick}
            status={charStatuses[key]}
          />
        ))}
      </div>
      <div className="wd-keyboard-row">
        <Key wide value="ENTER" onClick={onClick}>
          Enter
        </Key>
        {["Z", "X", "C", "V", "B", "N", "M"].map((key) => (
          <Key
            key={key}
            value={key as KeyValue}
            onClick={onClick}
            status={charStatuses[key]}
          />
        ))}
        <Key wide value="DELETE" onClick={onClick}>
          ⌫
        </Key>
      </div>
    </div>
  );
};
