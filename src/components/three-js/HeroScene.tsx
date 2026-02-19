'use client';

import React, { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface HeroSceneProps {
  particleCount?: number;
  nodeCount?: number;
  connectionDistance?: number;
  interactive?: boolean;
  className?: string;
}

interface Particle {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  targetPosition: THREE.Vector3;
}

interface Node {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
}

function HeroSceneComponent({
  particleCount = 800,
  nodeCount = 40,
  connectionDistance = 80,
  interactive = true,
}: Omit<HeroSceneProps, 'className'>) {
  const particlesRef = useRef<Particle[]>([]);
  const nodesRef = useRef<Node[]>([]);
  const particlePointsRef = useRef<THREE.Points>(null);
  const nodePointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const { camera, gl } = useThree();
  const timeRef = useRef(0);

  // Initialize scene
  useEffect(() => {
    const particles: Particle[] = [];
    const particlePositions = new Float32Array(particleCount * 3);

    // Particles
    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 200;
      const y = (Math.random() - 0.5) * 200;
      const z = (Math.random() - 0.5) * 80;

      particles.push({
        position: new THREE.Vector3(x, y, z),
        velocity: new THREE.Vector3(0, 0, 0),
        targetPosition: new THREE.Vector3(x, y, z),
      });

      particlePositions[i * 3] = x;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = z;
    }

    particlesRef.current = particles;

    // Nodes
    const nodes: Node[] = [];
    const nodePositions = new Float32Array(nodeCount * 3);
    const linePositions: number[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.random() - 0.5) * 150;
      const y = (Math.random() - 0.5) * 150;
      const z = (Math.random() - 0.5) * 60;

      nodes.push({
        position: new THREE.Vector3(x, y, z),
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.3,
          (Math.random() - 0.5) * 0.3,
          (Math.random() - 0.5) * 0.3
        ),
      });

      nodePositions[i * 3] = x;
      nodePositions[i * 3 + 1] = y;
      nodePositions[i * 3 + 2] = z;
    }

    // Create connections
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = nodes[i].position.distanceTo(nodes[j].position);
        if (dist < connectionDistance) {
          linePositions.push(
            nodes[i].position.x,
            nodes[i].position.y,
            nodes[i].position.z,
            nodes[j].position.x,
            nodes[j].position.y,
            nodes[j].position.z
          );
        }
      }
    }

    nodesRef.current = nodes;

    // Update geometry
    if (particlePointsRef.current) {
      particlePointsRef.current.geometry.setAttribute(
        'position',
        new THREE.BufferAttribute(particlePositions, 3)
      );
    }

    if (nodePointsRef.current) {
      nodePointsRef.current.geometry.setAttribute(
        'position',
        new THREE.BufferAttribute(nodePositions, 3)
      );
    }

    if (linesRef.current) {
      linesRef.current.geometry.setAttribute(
        'position',
        new THREE.BufferAttribute(new Float32Array(linePositions), 3)
      );
    }
  }, [particleCount, nodeCount, connectionDistance]);

  // Mouse tracking
  useEffect(() => {
    if (!interactive) return;

    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [interactive]);

  // Animation loop
  useFrame(() => {
    timeRef.current += 0.01;

    const raycaster = new THREE.Raycaster();
    const planeZ = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const mouseIntersect = new THREE.Vector3();

    if (interactive) {
      raycaster.setFromCamera(mouseRef.current, camera);
      raycaster.ray.intersectPlane(planeZ, mouseIntersect);
    }

    // Update particles
    if (particlePointsRef.current && particlePointsRef.current.geometry.attributes.position) {
      const positions = particlePointsRef.current.geometry.attributes.position.array as Float32Array;

      particlesRef.current.forEach((particle, i) => {
        if (interactive) {
          const dist = particle.position.distanceTo(mouseIntersect);
          const influence = Math.max(0, 1 - dist / 80);
          particle.targetPosition.lerp(mouseIntersect, influence * 0.01);
        }

        particle.position.lerp(particle.targetPosition, 0.04);

        positions[i * 3] = particle.position.x;
        positions[i * 3 + 1] = particle.position.y;
        positions[i * 3 + 2] = particle.position.z;
      });

      particlePointsRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Update nodes
    if (nodePointsRef.current && nodePointsRef.current.geometry.attributes.position) {
      const positions = nodePointsRef.current.geometry.attributes.position.array as Float32Array;

      nodesRef.current.forEach((node, i) => {
        node.position.add(node.velocity);

        if (Math.abs(node.position.x) > 80) node.velocity.x *= -1;
        if (Math.abs(node.position.y) > 80) node.velocity.y *= -1;
        if (Math.abs(node.position.z) > 40) node.velocity.z *= -1;

        positions[i * 3] = node.position.x;
        positions[i * 3 + 1] = node.position.y;
        positions[i * 3 + 2] = node.position.z;
      });

      nodePointsRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Update line positions
    if (linesRef.current && nodesRef.current.length > 0 && linesRef.current.geometry.attributes.position) {
      const linePositions = linesRef.current.geometry.attributes.position.array as Float32Array;
      let idx = 0;

      for (let i = 0; i < nodesRef.current.length; i++) {
        for (let j = i + 1; j < nodesRef.current.length; j++) {
          const dist = nodesRef.current[i].position.distanceTo(nodesRef.current[j].position);
          if (dist < connectionDistance) {
            linePositions[idx] = nodesRef.current[i].position.x;
            linePositions[idx + 1] = nodesRef.current[i].position.y;
            linePositions[idx + 2] = nodesRef.current[i].position.z;
            linePositions[idx + 3] = nodesRef.current[j].position.x;
            linePositions[idx + 4] = nodesRef.current[j].position.y;
            linePositions[idx + 5] = nodesRef.current[j].position.z;
            idx += 6;
          }
        }
      }

      linesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Particle field */}
      <points ref={particlePointsRef}>
        <bufferGeometry />
        <pointsMaterial
          size={2}
          color={0x0a7ea4}
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>

      {/* Neural network nodes */}
      <points ref={nodePointsRef}>
        <bufferGeometry />
        <pointsMaterial
          size={3}
          color={0x3a86ff}
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>

      {/* Connection lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial
          color={0x0a7ea4}
          transparent
          opacity={0.2}
          linewidth={1}
        />
      </lineSegments>
    </group>
  );
}

export function HeroScene(props: HeroSceneProps) {
  const { className = '' } = props;

  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 100], fov: 75 }}
        gl={{ antialias: true, alpha: true }}
      >
        <HeroSceneComponent {...props} />
      </Canvas>
    </div>
  );
}
