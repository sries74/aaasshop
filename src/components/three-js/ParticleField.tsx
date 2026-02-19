'use client';

import React, { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleFieldProps {
  count?: number;
  color?: number;
  size?: number;
  speed?: number;
}

interface Particle {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  targetPosition: THREE.Vector3;
  opacity: number;
}

function ParticleFieldComponent({
  count = 1000,
  color = 0x0a7ea4,
  size = 2,
  speed = 0.05,
}: ParticleFieldProps) {
  const meshRef = useRef<THREE.Points>(null);
  const particlesRef = useRef<Particle[]>([]);
  const positionArrayRef = useRef<Float32Array | null>(null);
  const colorArrayRef = useRef<Float32Array | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const { camera, gl } = useThree();

  // Initialize particles
  useEffect(() => {
    const particles: Particle[] = [];
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    // Convert hex color to RGB
    const colorObj = new THREE.Color(color);

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 200;
      const y = (Math.random() - 0.5) * 200;
      const z = (Math.random() - 0.5) * 100;

      particles.push({
        position: new THREE.Vector3(x, y, z),
        velocity: new THREE.Vector3(0, 0, 0),
        targetPosition: new THREE.Vector3(x, y, z),
        opacity: Math.random() * 0.5 + 0.3,
      });

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Add color variance
      const variance = 0.3;
      colors[i * 3] = colorObj.r + (Math.random() - 0.5) * variance;
      colors[i * 3 + 1] = colorObj.g + (Math.random() - 0.5) * variance;
      colors[i * 3 + 2] = colorObj.b + (Math.random() - 0.5) * variance;
    }

    particlesRef.current = particles;
    positionArrayRef.current = positions;
    colorArrayRef.current = colors;

    // Update positions and colors in geometry
    if (meshRef.current) {
      meshRef.current.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      meshRef.current.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    }
  }, [count, color]);

  // Handle mouse movement
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Animation loop
  useFrame(() => {
    if (!meshRef.current || !positionArrayRef.current) return;

    const positions = positionArrayRef.current;
    const raycaster = new THREE.Raycaster();

    // Create a plane at z=0 and find intersection with mouse ray
    const planeZ = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const mouseIntersect = new THREE.Vector3();
    raycaster.setFromCamera(mouseRef.current, camera);
    raycaster.ray.intersectPlane(planeZ, mouseIntersect);

    // Update particle positions
    particlesRef.current.forEach((particle, i) => {
      // Spring towards mouse position with distance falloff
      const dist = particle.position.distanceTo(mouseIntersect);
      const influence = Math.max(0, 1 - dist / 100);

      particle.targetPosition.lerp(mouseIntersect, influence * 0.02);
      particle.position.lerp(particle.targetPosition, speed);

      // Update position array
      positions[i * 3] = particle.position.x;
      positions[i * 3 + 1] = particle.position.y;
      positions[i * 3 + 2] = particle.position.z;
    });

    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positionArrayRef.current || new Float32Array(count * 3)}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        sizeAttenuation
        color={new THREE.Color(color)}
        vertexColors
        transparent
        opacity={0.8}
        depthWrite={false}
      />
    </points>
  );
}

export function ParticleField(props: ParticleFieldProps) {
  return (
    <Canvas camera={{ position: [0, 0, 80], fov: 75 }}>
      <ParticleFieldComponent {...props} />
    </Canvas>
  );
}
