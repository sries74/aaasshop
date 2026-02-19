'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface NeuralNetworkProps {
  nodeCount?: number;
  connectionDistance?: number;
  color?: number;
  lineWidth?: number;
  animated?: boolean;
}

interface Node {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  pulsePhase: number;
}

function NeuralNetworkComponent({
  nodeCount = 50,
  connectionDistance = 100,
  color = 0x0a7ea4,
  lineWidth = 1,
  animated = true,
}: NeuralNetworkProps) {
  const nodesRef = useRef<Node[]>([]);
  const linesRef = useRef<THREE.LineSegments>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const timeRef = useRef(0);

  // Initialize nodes and connections
  const { nodePositions, linePositions, connectionIndices } = useMemo(() => {
    const nodes: Node[] = [];
    const positions: number[] = [];

    // Create nodes
    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.random() - 0.5) * 200;
      const y = (Math.random() - 0.5) * 200;
      const z = (Math.random() - 0.5) * 100;

      nodes.push({
        position: new THREE.Vector3(x, y, z),
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.5
        ),
        pulsePhase: Math.random() * Math.PI * 2,
      });

      positions.push(x, y, z);
    }

    // Create connections
    const linePositions: number[] = [];
    const connectionIndices: number[] = [];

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
          connectionIndices.push(i, j);
        }
      }
    }

    nodesRef.current = nodes;

    return {
      nodePositions: new Float32Array(positions),
      linePositions: new Float32Array(linePositions),
      connectionIndices,
    };
  }, [nodeCount, connectionDistance]);

  // Animation loop
  useFrame(() => {
    if (!animated || nodesRef.current.length === 0) return;

    timeRef.current += 0.01;

    // Update node positions
    if (pointsRef.current) {
      const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;

      nodesRef.current.forEach((node, i) => {
        // Gentle drift movement
        node.position.add(node.velocity);

        // Bounce off boundaries
        if (Math.abs(node.position.x) > 100) node.velocity.x *= -1;
        if (Math.abs(node.position.y) > 100) node.velocity.y *= -1;
        if (Math.abs(node.position.z) > 50) node.velocity.z *= -1;

        positions[i * 3] = node.position.x;
        positions[i * 3 + 1] = node.position.y;
        positions[i * 3 + 2] = node.position.z;
      });

      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Update line positions based on nodes
    if (linesRef.current) {
      const linePositions = linesRef.current.geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < connectionIndices.length; i += 2) {
        const nodeIdx1 = connectionIndices[i];
        const nodeIdx2 = connectionIndices[i + 1];
        const lineIdx = i * 3;

        linePositions[lineIdx] = nodesRef.current[nodeIdx1].position.x;
        linePositions[lineIdx + 1] = nodesRef.current[nodeIdx1].position.y;
        linePositions[lineIdx + 2] = nodesRef.current[nodeIdx1].position.z;
        linePositions[lineIdx + 3] = nodesRef.current[nodeIdx2].position.x;
        linePositions[lineIdx + 4] = nodesRef.current[nodeIdx2].position.y;
        linePositions[lineIdx + 5] = nodesRef.current[nodeIdx2].position.z;
      }

      linesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Connection lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={new THREE.Color(color)}
          transparent
          opacity={0.3}
          linewidth={lineWidth}
        />
      </lineSegments>

      {/* Nodes */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodePositions.length / 3}
            array={nodePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={4}
          color={new THREE.Color(color)}
          sizeAttenuation
          transparent
          opacity={0.8}
        />
      </points>
    </group>
  );
}

export function NeuralNetwork(props: NeuralNetworkProps) {
  return (
    <Canvas camera={{ position: [0, 0, 120], fov: 75 }}>
      <NeuralNetworkComponent {...props} />
    </Canvas>
  );
}
