import { Html, Line } from '@react-three/drei';
import { useTranslation } from '@/src/i18n/useTranslation';
import { DimensionUnit } from '@/src/types/configurator';
import { FurnitureConfig } from '@/src/types/furniture';

interface DimensionGuides3DProps {
  config: FurnitureConfig;
  unit: DimensionUnit;
  visible: boolean;
}

export function DimensionGuides3D({
  config,
  unit,
  visible,
}: DimensionGuides3DProps) {
  const { t } = useTranslation();

  if (!visible) return null;

  const formatMeasurement = (cm: number) =>
    unit === 'mm'
      ? `${Math.round(cm * 10)} ${t.units.mm}`
      : `${Math.round(cm)} ${t.units.cm}`;

  const { dimensions, geometry } = config;
  const W = dimensions.width / 100;
  const H = dimensions.height / 100;
  const D = dimensions.depth / 100;
  const facadeProj = (geometry.panelDepthCm / 100) * 0.85;

  const lineColor = '#D9A66C';
  const subColor = '#7C8490';
  const yFloor = 0.014;
  const frontZ = D / 2 + facadeProj + 0.24;
  const rightX = W / 2 + 0.26;

  return (
    <group name="dimension-guides-3d">
      {/* Overall Width Line (Front Floor) */}
      <Line
        points={[
          [-W / 2, yFloor, frontZ],
          [W / 2, yFloor, frontZ],
        ]}
        color={lineColor}
        lineWidth={1.4}
      />
      <Line
        points={[
          [-W / 2, yFloor, frontZ - 0.06],
          [-W / 2, yFloor, frontZ + 0.06],
        ]}
        color={lineColor}
        lineWidth={1.4}
      />
      <Line
        points={[
          [W / 2, yFloor, frontZ - 0.06],
          [W / 2, yFloor, frontZ + 0.06],
        ]}
        color={lineColor}
        lineWidth={1.4}
      />
      <Html position={[0, yFloor + 0.02, frontZ]} center distanceFactor={6}>
        <div className="pointer-events-none select-none bg-[#111315]/90 border border-[#D9A66C]/50 px-2 py-0.5 text-[11px] font-mono-tabular text-[#F5F5F5] whitespace-nowrap rounded-sm shadow-sm">
          {t.viewport.dimW} <span className="dir-ltr">{formatMeasurement(dimensions.width)}</span>
        </div>
      </Html>

      {/* Overall Height Line (Right Edge) */}
      <Line
        points={[
          [rightX, 0, D / 2],
          [rightX, H, D / 2],
        ]}
        color={lineColor}
        lineWidth={1.4}
      />
      <Line
        points={[
          [rightX - 0.05, 0, D / 2],
          [rightX + 0.05, 0, D / 2],
        ]}
        color={lineColor}
        lineWidth={1.4}
      />
      <Line
        points={[
          [rightX - 0.05, H, D / 2],
          [rightX + 0.05, H, D / 2],
        ]}
        color={lineColor}
        lineWidth={1.4}
      />
      <Html
        position={[rightX + 0.08, H * 0.5, D / 2]}
        center
        distanceFactor={6}
      >
        <div className="pointer-events-none select-none bg-[#111315]/90 border border-[#D9A66C]/50 px-2 py-0.5 text-[11px] font-mono-tabular text-[#F5F5F5] whitespace-nowrap rounded-sm shadow-sm">
          {t.viewport.dimH} <span className="dir-ltr">{formatMeasurement(dimensions.height)}</span>
        </div>
      </Html>

      {/* Overall Depth Line (Left Floor) */}
      <Line
        points={[
          [-W / 2 - 0.24, yFloor, -D / 2],
          [-W / 2 - 0.24, yFloor, D / 2],
        ]}
        color={subColor}
        lineWidth={1.2}
      />
      <Line
        points={[
          [-W / 2 - 0.3, yFloor, -D / 2],
          [-W / 2 - 0.18, yFloor, -D / 2],
        ]}
        color={subColor}
        lineWidth={1.2}
      />
      <Line
        points={[
          [-W / 2 - 0.3, yFloor, D / 2],
          [-W / 2 - 0.18, yFloor, D / 2],
        ]}
        color={subColor}
        lineWidth={1.2}
      />
      <Html
        position={[-W / 2 - 0.26, yFloor + 0.02, 0]}
        center
        distanceFactor={6}
      >
        <div className="pointer-events-none select-none bg-[#111315]/90 border border-[#353A40] px-2 py-0.5 text-[11px] font-mono-tabular text-[#A1A1AA] whitespace-nowrap rounded-sm shadow-sm">
          {t.viewport.dimD} <span className="dir-ltr">{formatMeasurement(dimensions.depth)}</span>
        </div>
      </Html>
    </group>
  );
}
