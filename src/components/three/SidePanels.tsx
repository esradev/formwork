import { useEffect } from 'react';
import { Edges } from '@react-three/drei';
import { GeneratedSidePanel } from '@/src/lib/geometry/polygonGenerator';
import { SelectedPart } from '@/src/types/configurator';
import { MaterialSpec } from '@/src/types/furniture';
import { usePhysicalMaterial } from './usePhysicalMaterial';

interface SidePanelsProps {
  sidePanels: GeneratedSidePanel[];
  materialSpec: MaterialSpec;
  selectedPart: SelectedPart;
  hoveredPart: SelectedPart;
  explodedView: number;
  onSelect: (id: 'side-left' | 'side-right') => void;
  onHover: (id: 'side-left' | 'side-right' | null) => void;
}

function SingleSideWing({
  panel,
  materialSpec,
  isSelected,
  isHovered,
  explodedView,
  onSelect,
  onHover,
}: {
  panel: GeneratedSidePanel;
  materialSpec: MaterialSpec;
  isSelected: boolean;
  isHovered: boolean;
  explodedView: number;
  onSelect: (id: 'side-left' | 'side-right') => void;
  onHover: (id: 'side-left' | 'side-right' | null) => void;
}) {
  const material = usePhysicalMaterial(materialSpec);
  const partId = panel.side === 'left' ? 'side-left' : 'side-right';

  useEffect(() => {
    return () => {
      panel.geometry.dispose();
    };
  }, [panel.geometry]);

  const xOffset =
    explodedView * 0.28 * (panel.side === 'left' ? -1 : 1);

  return (
    <mesh
      geometry={panel.geometry}
      material={material}
      position={[xOffset, 0, 0]}
      castShadow
      receiveShadow
      onClick={(e) => {
        e.stopPropagation();
        onSelect(partId);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        onHover(partId);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'auto';
        onHover(null);
      }}
    >
      {(isSelected || isHovered) && (
        <Edges
          threshold={18}
          scale={1.003}
          color={isSelected ? '#D9A66C' : '#F5F5F5'}
        />
      )}
    </mesh>
  );
}

export function SidePanels({
  sidePanels,
  materialSpec,
  selectedPart,
  hoveredPart,
  explodedView,
  onSelect,
  onHover,
}: SidePanelsProps) {
  return (
    <group name="side-panels">
      {sidePanels.map((panel) => {
        const partId = panel.side === 'left' ? 'side-left' : 'side-right';
        return (
          <SingleSideWing
            key={partId}
            panel={panel}
            materialSpec={materialSpec}
            isSelected={selectedPart === partId}
            isHovered={hoveredPart === partId}
            explodedView={explodedView}
            onSelect={onSelect}
            onHover={onHover}
          />
        );
      })}
    </group>
  );
}
