interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  label?: string;
  value: T;
  options: SegmentedOption<T>[];
  onChange: (val: T) => void;
}

export function SegmentedControl<T extends string>({
  label,
  value,
  options,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <div className="space-y-1.5">
      {label && <span className="block text-xs text-[#A1A1AA]">{label}</span>}
      <div className="grid grid-flow-col auto-cols-fr gap-1 p-1 bg-[#1B1E21] border border-[#353A40] rounded">
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className={`px-2 py-1.5 text-[11px] font-medium rounded-sm transition-colors whitespace-nowrap truncate ${
                active
                  ? 'bg-[#D9A66C] text-[#111315] font-semibold'
                  : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
