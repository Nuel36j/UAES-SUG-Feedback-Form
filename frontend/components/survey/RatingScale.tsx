interface Props {
  value: number | undefined;
  onToggle: (value: number) => void;
}

export default function RatingScale({ value, onToggle }: Props) {
  return (
    <div>
      <div className="grid grid-cols-5 gap-2 min-[480px]:grid-cols-10 md:gap-1.5" role="radiogroup">
        {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            onClick={() => onToggle(n)}
            className={`h-10 w-10 rounded-full border text-sm font-semibold ${
              value === n
                ? "border-green-700 bg-green-700 text-white"
                : "border-gray-200 bg-gray-50 text-gray-800 hover:border-green-400"
            }`}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-xs text-gray-500">
        <span>Very Poor</span>
        <span>Excellent</span>
      </div>
    </div>
  );
}