import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Original abstract metallic sculpture tuned for dark editorial lighting:
 * Brushed titanium core with machined steel & terracotta-bronze orbital rings.
 */
export default function HeroObject({ isMobile = false, reducedMotion = false }) {
  const groupRef = useRef(null);
  const ringOuterRef = useRef(null);
  const ringAccentRef = useRef(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);
    const { pointer, clock } = state;

    if (reducedMotion) {
      group.rotation.x = 0.22;
      group.rotation.y = -0.35;
      return;
    }

    targetRotation.current.x = pointer.y * 0.28 + 0.18;
    targetRotation.current.y = pointer.x * 0.36;

    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      targetRotation.current.x,
      dt * 3.2
    );
    group.rotation.y += dt * 0.14;
    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      group.rotation.y + targetRotation.current.y * dt * 1.8,
      0.25
    );

    group.position.y = Math.sin(clock.elapsedTime * 0.7) * 0.08;

    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z += dt * 0.09;
    }
    if (ringAccentRef.current) {
      ringAccentRef.current.rotation.x -= dt * 0.12;
      ringAccentRef.current.rotation.y += dt * 0.06;
    }
  });

  const knotSegments = isMobile ? 96 : 168;
  const tubeSegments = isMobile ? 20 : 32;
  const ringSegments = isMobile ? 64 : 96;

  return (
    <group ref={groupRef} scale={isMobile ? 0.92 : 1}>
      {/* Brushed titanium core tuned to catch soft studio highlights on dark ground */}
      <mesh>
        <torusKnotGeometry args={[0.92, 0.28, knotSegments, tubeSegments, 2, 3]} />
        <meshStandardMaterial
          color="#9A968E"
          metalness={0.94}
          roughness={0.22}
          envMapIntensity={1.25}
        />
      </mesh>

      {/* Inner dark anodized orbital ring */}
      <mesh rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[1.48, 0.014, 12, ringSegments]} />
        <meshStandardMaterial
          color="#6E6B64"
          metalness={0.9}
          roughness={0.28}
        />
      </mesh>

      {/* Counter-rotating machined outer ring */}
      <group ref={ringOuterRef} rotation={[-0.45, 0.2, 0.3]}>
        <mesh>
          <torusGeometry args={[1.76, 0.01, 12, ringSegments]} />
          <meshStandardMaterial
            color="#B4B0A7"
            metalness={0.92}
            roughness={0.24}
          />
        </mesh>
      </group>

      {/* Restrained terracotta-bronze accent orbit */}
      <group ref={ringAccentRef} rotation={[0.9, -0.35, 0.1]}>
        <mesh>
          <torusGeometry args={[1.62, 0.013, 12, ringSegments]} />
          <meshStandardMaterial
            color="#C65D3A"
            metalness={0.82}
            roughness={0.24}
          />
        </mesh>
        <mesh position={[1.62, 0, 0]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial
            color="#C65D3A"
            metalness={0.7}
            roughness={0.18}
          />
        </mesh>
      </group>
    </group>
  );
}
