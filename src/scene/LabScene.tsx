import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import { useRef, type RefObject } from 'react';
import * as THREE from 'three';
import Robot from './Robot';
import Postprocessing from './Postprocessing';
import { useScrollProgress } from '../state/useScrollState';

/**
 * Scroll layout (total ~2164vh, scrollable ~2064vh):
 *   Hero          0.000 – 0.048  (100vh)   intro → HERO pose, holds
 *   Stats         0.048 – 0.121  (150vh)   camera arrives on HEAD and HOLDS
 *   About         0.121 – 0.266  (300vh)   robot arrives on LEFT early, HOLDS
 *   YellowIn      0.266 – 0.315  (100vh)   canvas HIDDEN
 *   Video         0.315 – 0.460  (300vh)   canvas HIDDEN
 *   YellowOut     0.460 – 0.509  (100vh)   canvas HIDDEN
 *   BlackScreen   0.509 – 0.533  (50vh)    canvas HIDDEN
 *   Expertise     0.533 – 0.872  (700vh)   box → title → arrive+HOLD per label
 *   Black Trans   0.872 – 0.920  (100vh)   canvas HIDDEN
 *   Projects      0.920 – 1.000  (164vh)   canvas HIDDEN
 *   Contact       beyond                    canvas HIDDEN
 */
interface KF {
  t: number;
  pos: readonly [number, number, number];
  look: readonly [number, number, number];
  key: number;
  fill: number;
  rim: number;
}

const INTRO: KF = { t: 0.000, pos: [ 1.10, 1.78, 1.00], look: [ 0.20, 1.72, 0.00], key: 0.35, fill: 0.10, rim: 0.80 };
const HERO:  KF = { t: 0.020, pos: [ 0.60, 1.90, 4.80], look: [ 0.00, 1.10, 0.00], key: 2.20, fill: 0.60, rim: 1.40 };
const HEAD:  KF = { t: 0.075, pos: [ 0.00, 1.78, 2.00], look: [ 0.00, 1.75, 0.00], key: 1.80, fill: 0.50, rim: 1.70 };
const ABOUT: KF = { t: 0.145, pos: [ 0.60, 1.90, 4.80], look: [ 0.80, 1.10, 0.00], key: 2.00, fill: 0.55, rim: 1.30 };

const OVER: KF = { t: 0.555, pos: [ 0.00, 1.60, 3.20], look: [ 0.00, 1.40, 0.00], key: 1.60, fill: 0.50, rim: 1.40 };
const EDU:  KF = { t: 0.610, pos: [ 0.30, 1.80, 1.80], look: [ 0.00, 1.72, 0.00], key: 1.60, fill: 0.50, rim: 1.40 };
const RES:  KF = { t: 0.650, pos: [ 0.30, 1.35, 1.80], look: [ 0.00, 1.25, 0.00], key: 1.50, fill: 0.60, rim: 1.60 };
const EXP:  KF = { t: 0.690, pos: [ 0.85, 0.95, 1.50], look: [ 0.45, 0.85, 0.00], key: 1.50, fill: 0.60, rim: 1.30 };
const PROJ: KF = { t: 0.730, pos: [-0.40, 1.05, 1.80], look: [-0.10, 0.95, 0.00], key: 1.50, fill: 0.60, rim: 1.30 };
const WRIT: KF = { t: 0.770, pos: [-0.65, 1.55, 1.60], look: [-0.35, 1.45, 0.00], key: 1.60, fill: 0.50, rim: 1.40 };

const FRAMES: KF[] = [
  INTRO,
  HERO,
  { ...HERO, t: 0.048 },       // hold HERO through end of hero section
  HEAD,
  { ...HEAD, t: 0.120 },       // hold HEAD through all of stats
  ABOUT,
  { ...ABOUT, t: 0.260 },      // hold ABOUT through whole about section
  { ...ABOUT, t: 0.533 },      // keep ABOUT pose through yellow / video / black (canvas hidden)
  OVER,
  { ...OVER, t: 0.600 },       // hold OVER while title shows
  EDU,
  { ...EDU,  t: 0.640 },       // hold EDU on head — label fully visible & tappable
  RES,
  { ...RES,  t: 0.680 },       // hold RES on chest
  EXP,
  { ...EXP,  t: 0.720 },       // hold EXP on right hand
  PROJ,
  { ...PROJ, t: 0.760 },       // hold PROJ on left waist
  WRIT,
  { ...WRIT, t: 0.800 },       // hold WRIT on left shoulder
  { ...OVER, t: 0.830 },       // pull back out
  { ...OVER, t: 1.00 },
];

const _target = new THREE.Vector3();
const _look = new THREE.Vector3();

function CameraRig({
  keyLight,
  fillLight,
  rimLight,
}: {
  keyLight: RefObject<THREE.DirectionalLight>;
  fillLight: RefObject<THREE.DirectionalLight>;
  rimLight: RefObject<THREE.DirectionalLight>;
}) {
  const { camera } = useThree();
  const progress = useScrollProgress();

  useFrame(() => {
    const t = progress.get();

    let i = 0;
    while (i < FRAMES.length - 1 && FRAMES[i + 1].t < t) i++;
    const a = FRAMES[i];
    const b = FRAMES[Math.min(i + 1, FRAMES.length - 1)];
    const span = b.t - a.t;
    const localT = span > 0 ? Math.min(1, Math.max(0, (t - a.t) / span)) : 0;
    const eased = localT * localT * (3 - 2 * localT);

    _target.set(
      a.pos[0] + (b.pos[0] - a.pos[0]) * eased,
      a.pos[1] + (b.pos[1] - a.pos[1]) * eased,
      a.pos[2] + (b.pos[2] - a.pos[2]) * eased,
    );
    _look.set(
      a.look[0] + (b.look[0] - a.look[0]) * eased,
      a.look[1] + (b.look[1] - a.look[1]) * eased,
      a.look[2] + (b.look[2] - a.look[2]) * eased,
    );

    camera.position.lerp(_target, 0.08);
    camera.lookAt(_look);
    camera.updateProjectionMatrix();

    const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
    if (keyLight.current)  keyLight.current.intensity  = lerp(a.key,  b.key,  eased);
    if (fillLight.current) fillLight.current.intensity = lerp(a.fill, b.fill, eased);
    if (rimLight.current)  rimLight.current.intensity  = lerp(a.rim,  b.rim,  eased);
  });

  return null;
}

export default function LabScene() {
  const keyLight = useRef<THREE.DirectionalLight>(null);
  const fillLight = useRef<THREE.DirectionalLight>(null);
  const rimLight = useRef<THREE.DirectionalLight>(null);

  return (
    <Canvas
      camera={{ position: [1.1, 1.78, 1.0], fov: 30, near: 0.1, far: 100 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
        outputColorSpace: THREE.SRGBColorSpace,
        alpha: true,
      }}
      dpr={[1, 2]}
    >
      <Environment
        files="/hdris/industrial_workshop_foundry_2k.hdr"
        background={false}
        environmentIntensity={0.55}
      />

      <ambientLight intensity={0.08} />
      <directionalLight ref={keyLight}  position={[-3, 4,  3]} intensity={0.35} color="#eaf6ff" castShadow />
      <directionalLight ref={fillLight} position={[ 3, 3,  2]} intensity={0.10} color="#6b9cff" />
      <directionalLight ref={rimLight}  position={[ 0, 2, -4]} intensity={0.80} color="#00e5ff" />

      <CameraRig keyLight={keyLight} fillLight={fillLight} rimLight={rimLight} />
      <Robot />

      <ContactShadows
        position={[0, 0, 0]}
        opacity={0.55}
        scale={6}
        blur={2.4}
        far={3}
        resolution={1024}
        color="#000000"
      />

      <Postprocessing />
    </Canvas>
  );
}
