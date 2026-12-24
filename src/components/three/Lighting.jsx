import { ContactShadows, Environment, Lightformer } from '@react-three/drei';

/**
 * Soft studio lighting using procedural Lightformers (no external HDR network dependency).
 */
export default function Lighting({ isMobile = false }) {
  return (
    <>
      <hemisphereLight args={['#F8F6F1', '#8E8A81', 0.65]} />

      <directionalLight
        position={[4, 6, 5]}
        intensity={1.65}
        color="#FFF8EE"
      />

      {/* Restrained warm terracotta-tinted rim light */}
      <directionalLight
        position={[-5, -2, -3]}
        intensity={0.55}
        color="#E5A287"
      />

      {/* Procedural studio softbox environment baked once into a single frame */}
      <Environment resolution={isMobile ? 128 : 256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.2}
          position={[0, 6, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 6, 1]}
          color="#FFFFFF"
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          position={[-6, 2, 4]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 8, 1]}
          color="#F3F1EB"
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          position={[6, -1, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={6}
          color="#C65D3A"
        />
        <Lightformer
          form="rect"
          intensity={0.7}
          position={[0, -5, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[14, 14, 1]}
          color="#D6D3CB"
        />
      </Environment>

      {/* Subtle grounded shadow */}
      {!isMobile && (
        <ContactShadows
          position={[0, -2.05, 0]}
          opacity={0.22}
          scale={6.5}
          blur={2.8}
          far={4.2}
          resolution={256}
          frames={1}
          color="#171717"
        />
      )}
    </>
  );
}
