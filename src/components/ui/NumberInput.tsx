import { Minus, Plus } from 'lucide-react';

interface NumberInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}

export function NumberInput({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
}: NumberInputProps) {
  const clamp = (v: number) => Math.max(min, Math.min(max, v));

  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs text-[#A1A1AA] truncate">{label}</span>
      <div className="flex items-center border border-[#353A40] bg-[#1B1E21] rounded">
        <button
          type="button"
          onClick={() => onChange(clamp(value - step))}
          disabled={value <= min}
          aria-label={`Decrease ${label}`}
          className="px-2 py-1 text-[#A1A1AA] hover:text-[#F5F5F5] disabled:opacity-35 transition-colors"
        >
          <Minus className="w-3 h-3" />
        </button>
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => {
            const parsed = parseFloat(e.target.value);
            if (!Number.isNaN(parsed)) onChange(clamp(parsed));
          }}
          className="w-12 bg-transparent text-center text-xs font-mono-tabular text-[#F5F5F5] focus:outline-none py-1"
        />
        {unit && (
          <span className="text-[11px] font-mono-tabular text-[#A1A1AA] pe-1">
            {unit}
          </span>
        )}
        <button
          type="button"
          onClick={() => onChange(clamp(value + step))}
          disabled={value >= max}
          aria-label={`Increase ${label}`}
          className="px-2 py-1 text-[#A1A1AA] hover:text-[#F5F5F5] disabled:opacity-35 transition-colors"
        >
          <Plus className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
