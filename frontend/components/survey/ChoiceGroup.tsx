import type { Option } from "@/lib/surveyConfig";

interface Props {
  options: Option[];
  value: string | undefined;
  onToggle: (value: string) => void;
}

export default function ChoiceGroup({ options, value, onToggle }: Props) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2" role="radiogroup">
      {options.map((opt) => {
        const selected = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onToggle(opt.value)}
            className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-left text-sm ${
              selected
                ? "border-green-700 bg-green-50 text-green-900"
                : "border-gray-200 bg-white text-gray-700 hover:border-green-400"
            }`}
          >
            <span
              className={`h-4 w-4 shrink-0 rounded-full border ${
                selected ? "border-green-700 bg-green-700" : "border-gray-400"
              }`}
            />
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}