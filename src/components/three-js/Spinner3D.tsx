'use client';

import React from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useRef } from 'react';

interface Spinner3DProps {
  size?: number;
  color?: number;
}

function SpinnerGeometry({ size = 1, color = 0x0a7ea4 }: Spinner3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const torusRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.01;
    }
    if (torusRef.current) {
      torusRef.current.rotation.x += 0.003;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={torusRef}>
        <torusGeometry args={[size, size * 0.3, 16, 100]} />
        <meshStandardMaterial
          color={new THREE.Color(color)}
          metalness={0.7}
          roughness={0.2}
          emissive={new THREE.Color(color)}
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Inner spinning ring */}
      <mesh rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[size * 0.6, size * 0.2, 16, 100]} />
        <meshStandardMaterial
          color={new THREE.Color(color)}
          metalness={0.6}
          roughness={0.3}
          transparent
          opacity={0.7}
        />
      </mesh>
    </group>
  );
}

export function Spinner3D({ size = 1, color = 0x0a7ea4 }: Spinner3DProps) {
  return (
    <div className="w-12 h-12">
      <Canvas camera={{ position: [0, 0, 3] }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        <SpinnerGeometry size={size} color={color} />
      </Canvas>
    </div>
  );
}

// Simple CSS-based spinner as fallback
export function Spinner3DFallback() {
  return (
    <div className="relative w-12 h-12">
      <div
        className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-600 border-r-cyan-600 animate-spin"
      />
      <div
        className="absolute inset-1 rounded-full border border-transparent border-t-blue-600 animate-spin"
        style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}
      />
    </div>
  );
}
