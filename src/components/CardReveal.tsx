type Props = {
  setShowStats: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function CardReveal({ setShowStats }: Props) {
  return (
    <div className="text-center space-y-4 px-2">
      <p className="text-3xl">🎄</p>
      <h2
        className="text-2xl font-extrabold dark:text-gray-100"
        style={{ fontFamily: "'Montserrat'" }}
      >
        Congrats
      </h2>
      <p className="text-lg text-gray-800 dark:text-gray-200 pt-1">
        You probably know what the present is by now,
        <br />
        but check inside the envelope!
      </p>
      <button
        type="button"
        className="text-sm text-gray-500 dark:text-gray-400 underline"
        onClick={() => setShowStats(false)}
      >
        Close
      </button>
    </div>
  );
}
