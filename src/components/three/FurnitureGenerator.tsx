import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import {
  generateCountertop,
  generateFrontPanels,
  generateSidePanels,
} from '@/src/lib/geometry/polygonGenerator';
import { useConfiguratorStore } from '@/src/store/configuratorStore';
import { BaseStructure } from './BaseStructure';
import { Countertop } from './Countertop';
import { DimensionGuides3D } from './DimensionGuides3D';
import { FrontPanels } from './FrontPanels';
import { LEDLighting } from './LEDLighting';
import { SidePanels } from './SidePanels';

interface FurnitureGeneratorProps {
  isSoftwareGl: boolean;
}

export function FurnitureGenerator({ isSoftwareGl }: FurnitureGeneratorProps) {
  const rootRef = useRef<THREE.Group | null>(null);

  const config = useConfiguratorStore((s) => s.config);
  const selectedPart = useConfiguratorStore((s) => s.selectedPart);
  const hoveredPart = useConfiguratorStore((s) => s.hoveredPart);
  const explodedView = useConfiguratorStore((s) => s.explodedView);
  const showDimensions = useConfiguratorStore((s) => s.showDimensions);
  const unit = useConfiguratorStore((s) => s.unit);
  const presetTransitionKey = useConfiguratorStore((s) => s.presetTransitionKey);
  const setSelectedPart = useConfiguratorStore((s) => s.setSelectedPart);
  const setHoveredPart = useConfiguratorStore((s) => s.setHoveredPart);

  // Procedural geometry generation memoized cleanly
  const frontPanels = useMemo(() => generateFrontPanels(config), [config]);
  const countertop = useMemo(() => generateCountertop(config), [config]);
  const sidePanels = useMemo(() => generateSidePanels(config), [config]);

  // Subtle architectural GSAP settle animation on preset switch or mount
  useEffect(() => {
    const group = rootRef.current;
    if (!group) return;
    gsap.killTweensOf(group.scale);
    gsap.killTweensOf(group.position);

    group.scale.set(0.96, 0.94, 0.96);
    group.position.y = 0.03;

    gsap.to(group.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 0.45,
      ease: 'power3.out',
    });
    gsap.to(group.position, {
      y: 0,
      duration: 0.45,
      ease: 'power3.out',
    });
  }, [presetTransitionKey]);

  return (
    <group>
      <group ref={rootRef} name="procedural-furniture-root">
        <BaseStructure
          config={config}
          selectedPart={selectedPart}
          hoveredPart={hoveredPart}
          explodedView={explodedView}
          onSelect={(id) => setSelectedPart(id)}
          onHover={(id) => setHoveredPart(id)}
        />

        <FrontPanels
          panels={frontPanels}
          selectedPart={selectedPart}
          hoveredPart={hoveredPart}
          explodedView={explodedView}
          edgeChamferPolish={config.finishing.edgeChamferPolish}
          onSelect={(id) => setSelectedPart(id)}
          onHover={(id) => setHoveredPart(id)}
        />

        <SidePanels
          sidePanels={sidePanels}
          materialSpec={config.materials.sidePanels}
          selectedPart={selectedPart}
          hoveredPart={hoveredPart}
          explodedView={explodedView}
          onSelect={(id) => setSelectedPart(id)}
          onHover={(id) => setHoveredPart(id)}
        />

        <Countertop
          generated={countertop}
          config={config}
          selectedPart={selectedPart}
          hoveredPart={hoveredPart}
          explodedView={explodedView}
          onSelect={(id) => setSelectedPart(id)}
          onHover={(id) => setHoveredPart(id)}
        />

        <LEDLighting
          config={config}
          panels={frontPanels}
          isSoftwareGl={isSoftwareGl}
        />
      </group>

      <DimensionGuides3D
        config={config}
        unit={unit}
        visible={showDimensions}
      />
    </group>
  );
}
