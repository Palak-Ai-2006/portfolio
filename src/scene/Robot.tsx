import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Hero robot: PBR-textured Rodin mecha, meshopt-compressed from 43.9 MB → 13.5 MB.
 *
 * Preserves Rodin materials (visor/armor detail stays). Normalizes to 2.0 m tall with
 * feet at y=0. The robot stays front-facing and still — only a subtle idle sway so it
 * never looks frozen. The CAMERA moves (in LabScene) through Expertise; the robot
 * itself does not spin through the page.
 */
export default function Robot() {
  const { scene } = useGLTF('/models/humanoid.draco.glb', false, true);
  const groupRef = useRef<THREE.Group>(null);

  const prepared = useMemo(() => {
    const cloned = scene.clone(true);
    cloned.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (mat && 'envMapIntensity' in mat) mat.envMapIntensity = 1.2;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });

    // Normalize: 2.0 m tall, feet at y=0, centered x/z.
    let box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    box.getSize(size);
    cloned.scale.setScalar(2.0 / (size.y || 1));

    box = new THREE.Box3().setFromObject(cloned);
    const center = new THREE.Vector3();
    box.getCenter(center);
    cloned.position.x -= center.x;
    cloned.position.z -= center.z;
    cloned.position.y -= box.min.y;

    return cloned;
  }, [scene]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    // Idle sway only — the robot stays front-facing. The camera (in LabScene) does
    // the work of moving around it during the Expertise sweep.
    groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.04;
    groupRef.current.rotation.x = Math.sin(t * 0.35) * 0.015;
    groupRef.current.rotation.z = Math.cos(t * 0.28) * 0.012;
  });

  useEffect(() => {
    return () => {
      prepared.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.isMesh && mesh.geometry) mesh.geometry.dispose();
      });
    };
  }, [prepared]);

  return (
    <group ref={groupRef}>
      <primitive object={prepared} />
    </group>
  );
}

useGLTF.preload('/models/humanoid.draco.glb', false, true);
