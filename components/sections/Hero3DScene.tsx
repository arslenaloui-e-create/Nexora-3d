'use client';

import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type PointerEvent,
} from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const MODEL_PATH = '/models/baquebo.glb';

type SceneMode = 'cad' | 'studio';

interface PointerTarget {
  x: number;
  y: number;
}

interface SharedModelProps {
  pointerRef: MutableRefObject<PointerTarget>;
  scrollProgressRef: MutableRefObject<number>;
  isMobile: boolean;
  wireframe: boolean;
}

export function Hero3DPlaceholder() {
  return (
    <div
      role="status"
      aria-label="Chargement du modèle 3D"
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-nexora-border/70 bg-nexora-card/50"
    >
      <div
        aria-hidden="true"
        className="h-44 w-44 rounded-full bg-[#00A9FF]/25 blur-3xl animate-pulse sm:h-56 sm:w-56"
      />
      <div
        aria-hidden="true"
        className="absolute h-28 w-28 rounded-full border border-[#00A9FF]/40 shadow-[0_0_40px_rgba(0,169,255,0.28)] animate-pulse sm:h-36 sm:w-36"
      />
      <span className="sr-only">Chargement de la scène 3D...</span>
    </div>
  );
}

/**
 * Procedural mechanical turbine / planetary rotor CAD assembly built in Three.js.
 * Gives immediate engineering credibility and zero network latency on load.
 */
function MechanicalCadAssembly({
  pointerRef,
  scrollProgressRef,
  isMobile,
  wireframe,
}: SharedModelProps) {
  const rootRef = useRef<THREE.Group>(null);
  const innerGearRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const autoY = useRef(0);
  const smoothPointer = useRef<PointerTarget>({ x: 0, y: 0 });

  const teethAngles = useMemo(
    () => Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2),
    [],
  );
  const boltAngles = useMemo(
    () => Array.from({ length: 6 }, (_, i) => (i / 6) * Math.PI * 2),
    [],
  );

  useFrame((_, delta) => {
    if (!rootRef.current) return;
    const dt = Math.min(delta, 0.1);
    autoY.current += dt * 0.28;

    const targetX = isMobile ? 0.25 : 0.25 + pointerRef.current.y * 0.35;
    const targetY = isMobile ? 0 : pointerRef.current.x * 0.55;
    const scrollTilt = scrollProgressRef.current * 0.45;
    const smoothing = 1 - Math.exp(-4.5 * dt);

    smoothPointer.current.x = THREE.MathUtils.lerp(
      smoothPointer.current.x,
      targetX,
      smoothing,
    );
    smoothPointer.current.y = THREE.MathUtils.lerp(
      smoothPointer.current.y,
      targetY,
      smoothing,
    );

    rootRef.current.rotation.x = smoothPointer.current.x + scrollTilt * 0.4;
    rootRef.current.rotation.y =
      autoY.current + smoothPointer.current.y + scrollTilt;
    rootRef.current.position.y = Math.sin(autoY.current * 1.4) * 0.08 - scrollTilt * 0.35;

    if (innerGearRef.current) {
      innerGearRef.current.rotation.z -= dt * 0.45;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.18;
    }
  });

  return (
    <group ref={rootRef} scale={1.08}>
      {/* Main machined housing */}
      <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.55, 1.55, 0.44, 48, 1, false]} />
        <meshStandardMaterial
          color="#162A3E"
          metalness={0.86}
          roughness={0.22}
          wireframe={wireframe}
        />
      </mesh>

      {/* Recessed inner chamber */}
      <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.56, 0.09, 20, 64]} />
        <meshStandardMaterial
          color="#00A9FF"
          metalness={0.78}
          roughness={0.18}
          emissive="#006699"
          emissiveIntensity={0.4}
          wireframe={wireframe}
        />
      </mesh>

      {/* Precision gimbal ring */}
      <mesh ref={outerRingRef} castShadow rotation={[0.38, 0.2, 0]}>
        <torusGeometry args={[2.12, 0.045, 16, 72]} />
        <meshStandardMaterial
          color="#20C4FF"
          metalness={0.9}
          roughness={0.15}
          emissive="#0088CC"
          emissiveIntensity={0.3}
          wireframe={wireframe}
        />
      </mesh>

      {/* Counter-angled secondary calibration ring */}
      <mesh castShadow rotation={[-0.45, 0.6, 0.3]}>
        <torusGeometry args={[2.38, 0.02, 12, 72]} />
        <meshStandardMaterial
          color="#B6FF00"
          metalness={0.7}
          roughness={0.25}
          emissive="#5B8000"
          emissiveIntensity={0.35}
          wireframe={wireframe}
        />
      </mesh>

      {/* Rotating gear core + teeth */}
      <group ref={innerGearRef}>
        <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.92, 0.92, 0.58, 32]} />
          <meshStandardMaterial
            color="#1E3852"
            metalness={0.9}
            roughness={0.18}
            wireframe={wireframe}
          />
        </mesh>

        {/* Central drive shaft */}
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.32, 0.32, 1.05, 32]} />
          <meshStandardMaterial
            color="#20C4FF"
            metalness={0.92}
            roughness={0.14}
            emissive="#0077B3"
            emissiveIntensity={0.45}
            wireframe={wireframe}
          />
        </mesh>

        {teethAngles.map((angle, idx) => (
          <mesh
            key={idx}
            castShadow
            position={[Math.cos(angle) * 1.04, Math.sin(angle) * 1.04, 0]}
            rotation={[0, 0, angle]}
          >
            <boxGeometry args={[0.26, 0.14, 0.48]} />
            <meshStandardMaterial
              color="#2A4A6B"
              metalness={0.85}
              roughness={0.22}
              wireframe={wireframe}
            />
          </mesh>
        ))}

        {/* Precision dowel pins */}
        {boltAngles.map((angle, idx) => (
          <mesh
            key={`bolt-${idx}`}
            castShadow
            position={[Math.cos(angle) * 0.62, Math.sin(angle) * 0.62, 0.3]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.075, 0.075, 0.18, 16]} />
            <meshStandardMaterial
              color="#B6FF00"
              metalness={0.75}
              roughness={0.22}
              wireframe={wireframe}
            />
          </mesh>
        ))}
      </group>

      {/* Outer mounting brackets */}
      {boltAngles.map((angle, idx) => (
        <mesh
          key={`mount-${idx}`}
          castShadow
          position={[Math.cos(angle) * 1.66, Math.sin(angle) * 1.66, 0]}
          rotation={[0, 0, angle]}
        >
          <boxGeometry args={[0.24, 0.22, 0.56]} />
          <meshStandardMaterial
            color="#122234"
            metalness={0.85}
            roughness={0.25}
            wireframe={wireframe}
          />
        </mesh>
      ))}
    </group>
  );
}

function StudioBaqueboModel({
  pointerRef,
  scrollProgressRef,
  isMobile,
  wireframe,
}: SharedModelProps) {
  const { scene } = useGLTF(MODEL_PATH);
  const groupRef = useRef<THREE.Group>(null);
  const autoRotationYRef = useRef(0);
  const smoothPointerRef = useRef<PointerTarget>({ x: 0, y: 0 });

  const preparedScene = useMemo(() => {
    const cloned = scene.clone(true);
    cloned.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material instanceof THREE.MeshStandardMaterial) {
          child.material = child.material.clone();
          child.material.wireframe = wireframe;
        }
      }
    });
    return cloned;
  }, [scene, wireframe]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    const dt = Math.min(delta, 0.1);
    autoRotationYRef.current += dt * 0.25;

    const targetX = isMobile ? 0 : pointerRef.current.y * 0.35;
    const targetY = isMobile ? 0 : pointerRef.current.x * 0.55;
    const scrollTilt = scrollProgressRef.current * 0.4;
    const smoothing = 1 - Math.exp(-4.5 * dt);

    smoothPointerRef.current.x = THREE.MathUtils.lerp(
      smoothPointerRef.current.x,
      targetX,
      smoothing,
    );
    smoothPointerRef.current.y = THREE.MathUtils.lerp(
      smoothPointerRef.current.y,
      targetY,
      smoothing,
    );

    groupRef.current.rotation.x = smoothPointerRef.current.x + scrollTilt * 0.3;
    groupRef.current.rotation.y =
      autoRotationYRef.current + smoothPointerRef.current.y + scrollTilt;
  });

  return (
    <group ref={groupRef}>
      <primitive object={preparedScene} scale={0.18} position={[0, -0.5, 0]} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);

export default function Hero3DScene() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mode, setMode] = useState<SceneMode>('cad');
  const [wireframe, setWireframe] = useState(false);
  const pointerRef = useRef<PointerTarget>({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    setMounted(true);

    const updateViewport = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        pointerRef.current = { x: 0, y: 0 };
      }
    };

    const handleScroll = () => {
      const maxScroll = Math.max(window.innerHeight, 1);
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    updateViewport();
    handleScroll();
    window.addEventListener('resize', updateViewport);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('resize', updateViewport);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (isMobile) return;

    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;

    pointerRef.current = {
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  if (!mounted) {
    return <Hero3DPlaceholder />;
  }

  return (
    <div className="relative h-full w-full rounded-2xl border border-nexora-border/70 bg-nexora-card/30 backdrop-blur-sm overflow-hidden">
      {/* Subtle CAD viewport HUD */}
      <div className="pointer-events-none absolute top-3.5 left-4 right-4 z-10 flex items-center justify-between text-[11px] font-mono text-nexora-muted">
        <span className="inline-flex items-center gap-2 rounded-full border border-nexora-border bg-nexora-bg/80 px-3 py-1 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF00] animate-pulse" />
          <span className="text-nexora-text">CAD // INTERACTIVE 3D</span>
        </span>

        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode((m) => (m === 'cad' ? 'studio' : 'cad'))}
            className="rounded-full border border-nexora-border bg-nexora-bg/85 px-2.5 py-1 text-[11px] font-medium text-nexora-text hover:border-[#00A9FF] hover:text-[#00A9FF] transition-colors backdrop-blur-md"
          >
            {mode === 'cad' ? 'Rotor CAD' : 'Modèle Studio'}
          </button>
          <button
            type="button"
            onClick={() => setWireframe((w) => !w)}
            aria-pressed={wireframe}
            className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors backdrop-blur-md ${
              wireframe
                ? 'border-[#00A9FF] bg-[#00A9FF]/20 text-[#20C4FF]'
                : 'border-nexora-border bg-nexora-bg/85 text-nexora-muted hover:text-nexora-text'
            }`}
          >
            Filaire
          </button>
        </div>
      </div>

      <Suspense fallback={<Hero3DPlaceholder />}>
        <Canvas
          shadows
          dpr={isMobile ? [1, 1] : [1, 1.5]}
          camera={{ position: [5.2, 3.2, 6.8], fov: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="h-full w-full"
        >
          <ambientLight intensity={0.55} />

          <directionalLight
            position={[5, 6, 5]}
            intensity={1.7}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />

          <pointLight
            position={[-5, 2, 2]}
            intensity={1.1}
            color="#00A9FF"
          />

          <pointLight
            position={[3, -2, -4]}
            intensity={0.6}
            color="#B6FF00"
          />

          <Suspense fallback={null}>
            {mode === 'cad' ? (
              <MechanicalCadAssembly
                pointerRef={pointerRef}
                scrollProgressRef={scrollProgressRef}
                isMobile={isMobile}
                wireframe={wireframe}
              />
            ) : (
              <StudioBaqueboModel
                pointerRef={pointerRef}
                scrollProgressRef={scrollProgressRef}
                isMobile={isMobile}
                wireframe={wireframe}
              />
            )}
            <Environment preset="city" />
          </Suspense>

          <ContactShadows
            position={[0, -2.15, 0]}
            opacity={0.42}
            scale={7}
            blur={2.4}
            far={4.5}
          />
        </Canvas>
      </Suspense>

      <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between text-[11px] font-mono text-nexora-muted">
        <span>SOLIDWORKS · STEP · FDM</span>
        <span className="hidden sm:inline">Déplacez le curseur pour orienter</span>
      </div>
    </div>
  );
}
