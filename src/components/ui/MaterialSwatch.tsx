import { MaterialSpec } from '@/src/types/furniture';

interface MaterialSwatchProps {
  material: MaterialSpec;
  active: boolean;
  onClick: () => void;
}

export function MaterialSwatch({
  material,
  active,
  onClick,
}: MaterialSwatchProps) {
  // Subtle metallic highlight gradient purely to visualize finish on the swatch chip
  const sheen =
    material.metalness > 0.6
      ? `linear-gradient(135deg, ${material.color} 0%, #ffffff38 48%, ${material.color} 100%)`
      : material.texture === 'marble-vein'
      ? `linear-gradient(135deg, ${material.color} 0%, #585b62 50%, ${material.color} 100%)`
      : material.color;

  return (
    <button
      type="button"
      onClick={onClick}
      title={material.name}
      className={`group flex items-center gap-2.5 p-2 rounded border text-start transition-colors ${
        active
          ? 'border-[#D9A66C] bg-[#D9A66C]/10 text-[#F5F5F5]'
          : 'border-[#353A40] bg-[#1B1E21] text-[#A1A1AA] hover:border-[#525860] hover:text-[#F5F5F5]'
      }`}
    >
      <span
        className="w-6 h-6 rounded-sm border border-white/15 shrink-0"
        style={{ background: sheen }}
      />
      <span className="text-[11px] font-medium leading-tight line-clamp-2">
        {material.name}
      </span>
    </button>
  );
}
