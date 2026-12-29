import React, { useMemo, useRef, useState, useEffect, Component, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function GoldParticleDust({ count = 160 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const radius = 2.2 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.35) * 4.6;
      pos[i * 3] = Math.cos(theta) * radius;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(theta) * radius - 0.5;
      spd[i] = 0.15 + Math.random() * 0.35;
    }
    return { positions: pos, speeds: spd };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.025;
    const arr = pointsRef.current.geometry.attributes.position.array as Float32Array;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += Math.sin(t * speeds[i] + i) * 0.0008;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.026}
        color="#D6B46A"
        transparent
        opacity={0.62}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function SovereignSculpture({
  pointer,
  reducedMotion,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const platinumRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const shardPositions = useMemo(
    () => [
      { pos: [1.65, 0.72, -0.35] as [number, number, number], rot: [0.4, 0.8, 0.2] as [number, number, number], scale: 0.22 },
      { pos: [-1.72, -0.35, 0.45] as [number, number, number], rot: [-0.3, 0.5, 0.7] as [number, number, number], scale: 0.19 },
      { pos: [1.25, -0.82, 0.65] as [number, number, number], rot: [0.6, -0.4, 0.3] as [number, number, number], scale: 0.16 },
      { pos: [-1.25, 0.95, -0.55] as [number, number, number], rot: [0.2, 0.9, -0.4] as [number, number, number], scale: 0.17 },
    ],
    []
  );

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;

    if (rootRef.current) {
      const targetRotY = pointer.current.x * 0.32 + t * 0.08;
      const targetRotX = -pointer.current.y * 0.18;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        0.045
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        0.045
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.16;
      coreRef.current.rotation.z = Math.sin(t * 0.35) * 0.14;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.12;
      outerRingRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.25) * 0.08;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= delta * 0.18;
      innerRingRef.current.rotation.x = -Math.PI / 4 + Math.cos(t * 0.3) * 0.1;
    }

    if (platinumRingRef.current) {
      platinumRingRef.current.rotation.z -= delta * 0.09;
    }
  });

  return (
    <group ref={rootRef} position={[0, 0.25, 0]}>
      <Float speed={reducedMotion ? 0 : 1.3} rotationIntensity={0.08} floatIntensity={0.28}>
        {/* Faceted Obsidian Black Monolith Core */}
        <mesh ref={coreRef} castShadow receiveShadow>
          <octahedronGeometry args={[0.92, 0]} />
          <meshPhysicalMaterial
            color="#0d0d0d"
            metalness={0.82}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.08}
            reflectivity={0.95}
            envMapIntensity={1.65}
          />
        </mesh>

        {/* Precision Champagne-Gold Inner Cage */}
        <mesh rotation={[0, Math.PI / 4, 0]}>
          <octahedronGeometry args={[0.98, 0]} />
          <meshStandardMaterial
            color="#D6B46A"
            metalness={0.96}
            roughness={0.18}
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* Primary Champagne-Gold Orbital Ring */}
        <mesh ref={outerRingRef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.68, 0.028, 24, 140]} />
          <meshStandardMaterial
            color="#D6B46A"
            metalness={0.95}
            roughness={0.16}
            envMapIntensity={1.9}
          />
        </mesh>

        {/* Secondary Muted-Gold Counter Ring */}
        <mesh ref={innerRingRef} rotation={[-Math.PI / 4, 0.4, 0.2]}>
          <torusGeometry args={[1.36, 0.018, 20, 120]} />
          <meshStandardMaterial
            color="#A88A4A"
            metalness={0.92}
            roughness={0.22}
            envMapIntensity={1.6}
          />
        </mesh>

        {/* Platinum Silver Architectural Ring */}
        <mesh ref={platinumRingRef} rotation={[Math.PI / 2.15, -0.35, 0]}>
          <torusGeometry args={[2.05, 0.011, 16, 150]} />
          <meshStandardMaterial
            color="#D8D8D8"
            metalness={0.95}
            roughness={0.14}
            envMapIntensity={1.5}
          />
        </mesh>

        {/* Floating Metallic Gold Geometric Shards */}
        {shardPositions.map((shard, idx) => (
          <Float
            key={idx}
            speed={reducedMotion ? 0 : 1.5 + idx * 0.2}
            rotationIntensity={0.45}
            floatIntensity={0.45}
          >
            <mesh position={shard.pos} rotation={shard.rot} scale={shard.scale}>
              <icosahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#D6B46A' : '#D8D8D8'}
                metalness={0.96}
                roughness={0.16}
                envMapIntensity={1.8}
              />
            </mesh>
          </Float>
        ))}
      </Float>
    </group>
  );
}

function CameraRig({
  pointer,
  reducedMotion,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const basePos = useMemo(() => new THREE.Vector3(0, 0.45, 5.6), []);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    // Smooth cinematic entrance & gentle interactive mouse drift
    const targetX = basePos.x + pointer.current.x * 0.42 + Math.sin(t * 0.2) * 0.12;
    const targetY = basePos.y + pointer.current.y * 0.24 + Math.cos(t * 0.16) * 0.06;
    const targetZ = basePos.z - Math.abs(pointer.current.x) * 0.15;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.035);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.035);
    camera.lookAt(0, 0.18, 0);
  });

  return null;
}

function SceneFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#090909]">
      <div className="architectural-grid absolute inset-0 opacity-60" />
      <div
        className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(214,180,106,0.16) 0%, rgba(25,25,25,0.45) 45%, rgba(9,9,9,0) 72%)',
        }}
      />
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[rgba(214,180,106,0.28)]" />
      <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(216,216,216,0.18)]" />
    </div>
  );
}

export function LuxuryHeroScene() {
  const pointer = useRef({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener('change', onChange);

    const onPointerMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      pointer.current = { x, y };
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      media.removeEventListener('change', onChange);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0">
      <WebGLErrorBoundary fallback={<SceneFallback />}>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.45, 5.6], fov: 42, near: 0.1, far: 40 }}
          gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
          onCreated={({ gl }) => {
            gl.setClearColor('#090909');
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.05;
          }}
        >
          <color attach="background" args={['#090909']} />
          <fog attach="fog" args={['#090909', 6.5, 16]} />

          {/* Procedural Studio Lighting Environment (zero external network fetches) */}
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 0, 0]}>
              <Lightformer
                form="rect"
                intensity={2.4}
                color="#F5E1B0"
                scale={[8, 2, 1]}
                position={[0, 4, -2]}
              />
              <Lightformer
                form="rect"
                intensity={1.5}
                color="#D8D8D8"
                scale={[6, 1.5, 1]}
                position={[-4, 1, 2]}
                rotation={[0, Math.PI / 2, 0]}
              />
              <Lightformer
                form="ring"
                intensity={1.8}
                color="#D6B46A"
                scale={4}
                position={[4, 2, 1]}
                rotation={[0, -Math.PI / 2, 0]}
              />
            </group>
          </Environment>

          <ambientLight intensity={0.22} color="#F5F0E6" />
          <spotLight
            position={[4.5, 5.5, 4.5]}
            angle={0.42}
            penumbra={0.85}
            intensity={3.2}
            color="#F2D99C"
          />
          <pointLight position={[-4.5, 2.2, 2.5]} intensity={1.4} color="#D8D8D8" />
          <pointLight position={[0, -1.2, 3]} intensity={0.9} color="#A88A4A" />

          <SovereignSculpture pointer={pointer} reducedMotion={reducedMotion} />
          <GoldParticleDust count={150} />

          {/* Dark Obsidian Reflective Floor */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.95, 0]}>
            <planeGeometry args={[28, 28]} />
            <MeshReflectorMaterial
              blur={[320, 90]}
              resolution={512}
              mixBlur={0.92}
              mixStrength={18}
              roughness={0.55}
              depthScale={1.1}
              minDepthThreshold={0.4}
              maxDepthThreshold={1.4}
              color="#0a0a0a"
              metalness={0.78}
              mirror={0.45}
            />
          </mesh>

          <CameraRig pointer={pointer} reducedMotion={reducedMotion} />
        </Canvas>
      </WebGLErrorBoundary>

      {/* Atmospheric vignette ensuring sharp editorial typography legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 68% 44%, rgba(9,9,9,0.12) 0%, rgba(9,9,9,0.68) 58%, rgba(9,9,9,0.94) 100%)',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#090909] via-[#090909]/80 to-transparent" />
    </div>
  );
}
