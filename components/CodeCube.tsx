'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useState, Suspense } from 'react';
import * as THREE from 'three';

function CodeCube() {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const speed = hovered ? 1.6 : 0.5;
    groupRef.current.rotation.y += delta * speed;
    groupRef.current.rotation.x += delta * speed * 0.4;
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Main cube */}
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial
          color="#0e1426"
          metalness={0.7}
          roughness={0.3}
          emissive="#00f0ff"
          emissiveIntensity={0.05}
        />
      </mesh>

      {/* Wireframe overlay */}
      <mesh>
        <boxGeometry args={[2.02, 2.02, 2.02]} />
        <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.25} />
      </mesh>

      {/* Inner glow core */}
      <mesh>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshBasicMaterial color="#ff2bd6" wireframe transparent opacity={0.4} />
      </mesh>

      {/* Inner rotating accent */}
      <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <octahedronGeometry args={[0.5, 0]} />
        <meshBasicMaterial color="#c5ff4d" wireframe transparent opacity={0.6} />
      </mesh>

      {/* Corner spheres for tech feel */}
      {[
        [1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1],
        [-1, 1, 1], [-1, 1, -1], [-1, -1, 1], [-1, -1, -1],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color={i % 2 === 0 ? '#00f0ff' : '#ff2bd6'} />
        </mesh>
      ))}
    </group>
  );
}

export default function CodeCube3D() {
  return (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [3.5, 2.5, 3.5], fov: 45 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1.2} color="#00f0ff" />
        <pointLight position={[-5, -3, -5]} intensity={0.9} color="#ff2bd6" />
        <pointLight position={[0, 5, 0]} intensity={0.6} color="#c5ff4d" />
        <Suspense fallback={null}>
          <CodeCube />
        </Suspense>
      </Canvas>
    </div>
  );
}
