interface ColorPickerProps {
  label: string;
  value: string;
  onChange: (hex: string) => void;
  swatches?: string[];
}

export function ColorPicker({
  label,
  value,
  onChange,
  swatches,
}: ColorPickerProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-[#A1A1AA]">{label}</span>
        <div className="flex items-center gap-2">
          <span className="font-mono-tabular text-[11px] text-[#A1A1AA] uppercase">
            {value}
          </span>
          <label className="relative w-7 h-6 rounded border border-[#353A40] overflow-hidden cursor-pointer shrink-0">
            <span
              className="block w-full h-full"
              style={{ backgroundColor: value }}
            />
            <input
              type="color"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="absolute inset-0 opacity-0 cursor-pointer"
              aria-label={label}
            />
          </label>
        </div>
      </div>

      {swatches && swatches.length > 0 && (
        <div className="flex items-center gap-1.5 flex-wrap">
          {swatches.map((hex) => {
            const active = hex.toLowerCase() === value.toLowerCase();
            return (
              <button
                key={hex}
                type="button"
                onClick={() => onChange(hex)}
                aria-label={`Select color ${hex}`}
                className={`w-5 h-5 rounded-sm border transition-transform ${
                  active
                    ? 'border-[#D9A66C] scale-110'
                    : 'border-[#353A40] hover:border-[#A1A1AA]'
                }`}
                style={{ backgroundColor: hex }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
