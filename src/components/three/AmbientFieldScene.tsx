import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function FloatingLattice() {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
      groupRef.current.rotation.x += delta * 0.03;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y -= delta * 0.02;
    }
  });

  return (
    <>
      <group ref={groupRef} position={[2.4, 0, -1]}>
        <mesh>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshStandardMaterial
            color="#D6B46A"
            wireframe
            transparent
            opacity={0.18}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        <mesh rotation={[Math.PI / 4, 0.3, 0]}>
          <torusGeometry args={[2.3, 0.01, 12, 96]} />
          <meshStandardMaterial
            color="#D8D8D8"
            transparent
            opacity={0.24}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
      </group>

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={90}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.025}
          color="#D6B46A"
          transparent
          opacity={0.45}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

export function AmbientFieldScene() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-85">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.4} color="#F5F0E6" />
        <pointLight position={[4, 3, 4]} intensity={1.4} color="#D6B46A" />
        <FloatingLattice />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-[#090909]/30 via-transparent to-[#090909]" />
    </div>
  );
}
