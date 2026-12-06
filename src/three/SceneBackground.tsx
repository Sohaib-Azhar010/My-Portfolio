import { Suspense, useRef, useEffect, useMemo, type RefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

type ShapeKind = 'ico' | 'octa' | 'torus' | 'box';

interface ShapeDef {
  kind: ShapeKind;
  position: [number, number, number];
  color: string;
  scale: number;
  speed: number;
}

// Scattered across the z range so the camera flies *through* them on scroll.
// Kept wide on X so they frame the centred hero content instead of colliding
// with it; the ones nearest the camera sit furthest out.
const SHAPES: ShapeDef[] = [
  { kind: 'ico', position: [-7.0, 2.4, -1], color: '#B600A8', scale: 0.6, speed: 1.2 },
  { kind: 'torus', position: [6.8, -2.0, -3], color: '#7621B0', scale: 0.55, speed: 0.9 },
  { kind: 'octa', position: [-6.0, -3.0, -6], color: '#BE4C00', scale: 0.7, speed: 1.5 },
  { kind: 'box', position: [5.8, 3.2, -8], color: '#B600A8', scale: 0.5, speed: 1.1 },
  { kind: 'ico', position: [-6.6, 0.6, -11], color: '#7621B0', scale: 0.85, speed: 0.8 },
  { kind: 'torus', position: [6.2, 2.0, -14], color: '#BE4C00', scale: 0.7, speed: 1.3 },
  { kind: 'octa', position: [-4.4, 3.0, -17], color: '#B600A8', scale: 0.55, speed: 1.0 },
  { kind: 'box', position: [4.0, -3.4, -20], color: '#7621B0', scale: 0.65, speed: 1.4 },
];

function ShapeGeometry({ kind }: { kind: ShapeKind }) {
  switch (kind) {
    case 'ico':
      return <icosahedronGeometry args={[1, 0]} />;
    case 'octa':
      return <octahedronGeometry args={[1, 0]} />;
    case 'torus':
      return <torusGeometry args={[0.7, 0.26, 16, 48]} />;
    case 'box':
      return <boxGeometry args={[1.2, 1.2, 1.2]} />;
  }
}

function FloatingShape({ def }: { def: ShapeDef }) {
  return (
    <Float speed={def.speed} rotationIntensity={0.8} floatIntensity={1.1}>
      <mesh position={def.position} scale={def.scale}>
        <ShapeGeometry kind={def.kind} />
        <meshStandardMaterial
          color={def.color}
          emissive={def.color}
          emissiveIntensity={0.9}
          metalness={0.6}
          roughness={0.3}
          flatShading={def.kind !== 'torus'}
          transparent
          opacity={0.4}
        />
      </mesh>
    </Float>
  );
}

/** Drives the camera forward through the scene as the page scrolls. */
function CameraRig({ scrollRef }: { scrollRef: RefObject<number> }) {
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const s = scrollRef.current;
    const cam = state.camera;

    // Dolly through the shape field across the full page scroll.
    const targetZ = 9 - s * 24;
    cam.position.z = THREE.MathUtils.damp(cam.position.z, targetZ, 4, delta);

    // Subtle mouse parallax layered on top of the scroll drift.
    pointer.current.x = state.pointer.x;
    pointer.current.y = state.pointer.y;
    cam.position.x = THREE.MathUtils.damp(cam.position.x, pointer.current.x * 0.9, 3, delta);
    cam.position.y = THREE.MathUtils.damp(
      cam.position.y,
      pointer.current.y * 0.6 + s * 1.5,
      3,
      delta
    );

    // Gentle roll so the whole field feels like it's banking as you descend.
    cam.rotation.z = THREE.MathUtils.damp(cam.rotation.z, s * 0.28, 3, delta);
    cam.lookAt(0, s * 1.5, cam.position.z - 6);
  });

  return null;
}

function Scene({ scrollRef, lowPower }: { scrollRef: RefObject<number>; lowPower: boolean }) {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 5, 6]} intensity={0.7} color="#D7E2EA" />
      <pointLight position={[-6, -2, 2]} intensity={28} color="#B600A8" distance={22} />
      <pointLight position={[6, 3, -6]} intensity={24} color="#7621B0" distance={22} />

      <CameraRig scrollRef={scrollRef} />

      <Stars
        radius={60}
        depth={50}
        count={lowPower ? 900 : 2600}
        factor={3.5}
        saturation={0}
        fade
        speed={0.5}
      />

      {SHAPES.map((def, i) => (
        <FloatingShape key={i} def={def} />
      ))}

      {!lowPower && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.7} luminanceThreshold={0.25} luminanceSmoothing={0.9} mipmapBlur />
          <Vignette eskil={false} offset={0.28} darkness={0.7} />
        </EffectComposer>
      )}
    </>
  );
}

export default function SceneBackground() {
  const scrollRef = useRef(0);
  const lowPower = useMemo(
    () => typeof window !== 'undefined' && window.innerWidth < 768,
    []
  );

  useEffect(() => {
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    const updateMax = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRef.current = window.scrollY / maxScroll;
    };

    const onScroll = () => {
      scrollRef.current = window.scrollY / maxScroll;
    };

    updateMax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateMax, { passive: true });

    const ro = new ResizeObserver(updateMax);
    ro.observe(document.documentElement);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateMax);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={lowPower ? [1, 1.25] : [1, 1.5]}
        camera={{ position: [0, 0, 9], fov: 45 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <Scene scrollRef={scrollRef} lowPower={lowPower} />
        </Suspense>
      </Canvas>
    </div>
  );
}
