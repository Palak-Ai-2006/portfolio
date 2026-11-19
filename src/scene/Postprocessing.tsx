import { EffectComposer, Bloom, Vignette, ChromaticAberration, Pixelation } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Vector2 } from 'three';
import { useScrollProgress } from '../state/useScrollState';

/**
 * Scroll-reactive post-processing.
 *
 * Phase 1 — Outline → Glow (0.08–0.30, peaks at 0.14–0.24):
 *   Between Hero and About the robot transforms. Chromatic aberration ramps up
 *   (holographic edge fringes) and bloom intensifies (glow), matching the Macaco
 *   "WHERE POSSIBLE / START TO END" iridescent pose.
 *
 * Phase 2 — Halftone / Pixelation (0.48–0.74, peaks at 0.52–0.70):
 *   During Core Expertise the whole scene pixelates to echo Macaco's dithered
 *   grayscale treatment. Granularity is tuned so the robot's silhouette reads
 *   clearly without going so blocky it becomes unreadable.
 */
export default function Postprocessing() {
  const progress = useScrollProgress();
  const bloomRef = useRef<any>(null);
  const caRef = useRef<any>(null);
  const pixRef = useRef<any>(null);

  useFrame(() => {
    const p = progress.get();

    // Outline/glow ramp — rides the Stats → About transition (0.16 – 0.24).
    let glow = 0;
    if (p >= 0.16 && p <= 0.24) {
      if (p < 0.19) glow = (p - 0.16) / 0.03;
      else if (p < 0.22) glow = 1;
      else glow = 1 - (p - 0.22) / 0.02;
    }
    glow = Math.max(0, Math.min(1, glow));

    if (bloomRef.current) bloomRef.current.intensity = 0.35 + glow * 1.05;
    if (caRef.current) {
      const caOff = 0.0008 + glow * 0.0047;
      caRef.current.offset.set(caOff, caOff);
    }

    // Pixelation disabled — robot renders at full fidelity through the Expertise
    // section. (Keep the effect mounted at granularity 0 so the EffectComposer
    // chain stays stable; set to anything > 0 to bring it back.)
    if (pixRef.current) pixRef.current.granularity = 0;
  });

  return (
    <EffectComposer multisampling={4}>
      <Bloom
        ref={bloomRef}
        intensity={0.35}
        luminanceThreshold={0.85}
        luminanceSmoothing={0.15}
        mipmapBlur
      />
      <Vignette offset={0.25} darkness={0.85} blendFunction={BlendFunction.NORMAL} />
      <ChromaticAberration
        ref={caRef}
        offset={new Vector2(0.0008, 0.0008)}
        radialModulation={false}
        modulationOffset={0}
      />
      <Pixelation ref={pixRef} granularity={0} />
    </EffectComposer>
  );
}
