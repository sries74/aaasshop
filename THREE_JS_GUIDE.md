# Three.js Animation Guide - botb.cloud

## Overview

This guide explains how Three.js animations are implemented throughout botb.cloud, including architecture, performance optimization, and customization.

## 1. Architecture

### Stack
- **Three.js**: 3D rendering engine
- **React Three Fiber**: React + Three.js integration
- **Drei**: Utility components for R3F
- **Framer Motion**: DOM animations (entrance effects, interactions)
- **Zustand**: State management for animation parameters

### Folder Structure
```
src/
├── components/
│   ├── three-js/
│   │   ├── ParticleField.tsx         # Mouse-following particles
│   │   ├── NeuralNetwork.tsx          # Connected nodes background
│   │   ├── AgentSpheres.tsx           # Animated 3D agent spheres
│   │   ├── DataVisualization.tsx      # 3D charts & graphs
│   │   ├── HeroScene.tsx              # Hero section 3D scene
│   │   └── 3dSpinner.tsx              # Loading spinner
│   ├── animations/
│   │   ├── useScrollAnimation.ts      # Scroll-triggered animations
│   │   ├── useMouseFollow.ts          # Mouse tracking
│   │   └── animationUtils.ts          # Helper functions
│   ├── navbar.tsx
│   ├── footer.tsx
│   └── ...
├── hooks/
│   ├── useWindowSize.ts               # Responsive dimension tracking
│   ├── useDeviceCapability.ts         # Detect device capabilities
│   └── usePerformanceMonitor.ts       # FPS monitoring
└── stores/
    └── animationStore.ts              # Zustand animation state
```

## 2. Core Components

### ParticleField Component
Renders 1000+ particles that follow the mouse cursor.

**Features**:
- Spring physics for smooth follow behavior
- Color variations with opacity
- Mobile optimization (reduced particle count)
- GPU-accelerated rendering

**Usage**:
```jsx
import { ParticleField } from '@/components/three-js/ParticleField';

<Canvas>
  <ParticleField count={1000} color={0x0A7EA4} />
</Canvas>
```

**Customization**:
```js
// Adjust physics
spring: 0.05,        // Lower = slower follow (lag effect)
friction: 0.95,      // Particle deceleration
colorVariance: 0.3,  // Color brightness variation
```

### NeuralNetwork Component
Background visualization with connected nodes and pulsing edges.

**Features**:
- ~50 nodes positioned in 3D space
- Edges connect nearby nodes
- Nodes pulse with varying intensity
- Mouse proximity interaction
- Responsive to scroll position

**Usage**:
```jsx
<Canvas>
  <NeuralNetwork 
    nodeCount={50}
    connectionDistance={100}
    animated={true}
  />
</Canvas>
```

### AgentSpheres Component
3D spheres representing competing agents.

**Features**:
- PBR material with metallic shine
- Orbit animation
- Rotation on multiple axes
- Size pulse animation
- Glow effects from multiple lights
- Click interaction

**Usage**:
```jsx
<Canvas>
  <AgentSpheres 
    agents={[
      { id: 'agent-1', color: 0x0A7EA4, position: [0, 0, 0] },
      { id: 'agent-2', color: 0x9D4EDD, position: [50, 0, 50] },
    ]}
    interactive={true}
  />
</Canvas>
```

### HeroScene Component
Full-screen interactive 3D scene for hero section.

**Features**:
- Combined ParticleField + NeuralNetwork + optional AgentSpheres
- Auto-rotate on idle
- Mouse controls when active
- Responsive sizing
- Performance monitoring

**Usage**:
```jsx
<Canvas camera={{ position: [0, 0, 100] }}>
  <HeroScene 
    particleCount={1200}
    showNeuralNetwork={true}
    showAgents={true}
  />
</Canvas>
```

### DataVisualization Component
3D charts for displaying data.

**Features**:
- 3D Bar Chart (agent scores, metrics)
- 3D Pie Chart (skill distribution)
- 3D Scatter Plot (agent positions in skill space)
- Animated value transitions
- Legend and labels

**Usage**:
```jsx
<Canvas>
  <DataVisualization 
    type="bar"
    data={[
      { label: 'Agent 1', value: 85 },
      { label: 'Agent 2', value: 92 },
    ]}
    animated={true}
  />
</Canvas>
```

## 3. Animation Patterns

### Entrance Animations (Framer Motion)

#### Staggered Word Reveal
```jsx
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export function HeroText() {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
      {['Build', 'Premium', 'Agents'].map((word) => (
        <motion.span key={word} variants={childVariants}>
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}
```

#### Slide Up on Scroll
```jsx
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

export function ScrollReveal({ children }) {
  const { ref, inView } = useInView({ threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
```

### Interactive Animations

#### Button Glow on Hover
```jsx
<motion.button
  className="px-6 py-3 bg-primary rounded-lg"
  whileHover={{
    boxShadow: '0 0 30px rgba(10, 126, 164, 0.6)',
  }}
  transition={{ type: 'spring', damping: 10 }}
>
  Try OpenClaw
</motion.button>
```

#### Card Lift on Hover
```jsx
<motion.div
  className="rounded-lg border border-border p-6"
  whileHover={{
    y: -8,
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
  }}
  transition={{ type: 'spring', damping: 15 }}
>
  Card content
</motion.div>
```

### Scroll-Triggered Three.js Animations

Use the `useScrollAnimation` hook to trigger 3D animations on scroll:

```jsx
import { useScrollAnimation } from '@/components/animations/useScrollAnimation';

function MyComponent() {
  const { progress } = useScrollAnimation(0, 300); // 0-300px scroll range

  return (
    <Canvas>
      <group rotation={[0, progress * Math.PI * 2, 0]}>
        <mesh>
          <boxGeometry args={[10, 10, 10]} />
        </mesh>
      </group>
    </Canvas>
  );
}
```

## 4. Performance Optimization

### Level of Detail (LOD)
```jsx
import { Lod } from '@react-three/drei';

<Lod>
  {/* High detail version (close) */}
  <mesh geometry={detailedGeometry} />
  
  {/* Medium detail (medium distance) */}
  <mesh geometry={mediumGeometry} distance={50} />
  
  {/* Low detail (far away) */}
  <mesh geometry={simpleGeometry} distance={100} />
</Lod>
```

### Frustum Culling
```jsx
import { useThree } from '@react-three/fiber';

function MyComponent() {
  const { camera, scene } = useThree();
  
  // Automatically culls objects outside camera view
  return <mesh frustumCulled={true} />;
}
```

### Instancing (for many similar objects)
```jsx
import { Instances, Instance } from '@react-three/drei';

function ParticleCluster() {
  return (
    <Instances limit={1000}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial />
      {Array.from({ length: 1000 }).map((_, i) => (
        <Instance key={i} position={[Math.random() * 100, Math.random() * 100, Math.random() * 100]} />
      ))}
    </Instances>
  );
}
```

### Mobile Optimization
```jsx
import { useDeviceCapability } from '@/hooks/useDeviceCapability';

function OptimizedScene() {
  const { isMobile, isLowEnd } = useDeviceCapability();

  const particleCount = isMobile ? (isLowEnd ? 100 : 300) : 1000;
  const shadowMapSize = isMobile ? 512 : 2048;

  return (
    <Canvas>
      <directionalLight shadow-mapSize={[shadowMapSize, shadowMapSize]} />
      <ParticleField count={particleCount} />
    </Canvas>
  );
}
```

### FPS Monitoring
```jsx
import { usePerformanceMonitor } from '@/hooks/usePerformanceMonitor';

function MonitoredScene() {
  const { fps, isSlow } = usePerformanceMonitor();

  return (
    <>
      {isSlow && <div>FPS: {fps.toFixed(0)} - Reducing quality...</div>}
      <Canvas
        performance={{
          min: 0.1,
          max: 1,
          debounce: 200,
        }}
      >
        {/* Scene content */}
      </Canvas>
    </>
  );
}
```

## 5. Customization Guide

### Changing Particle Colors
```jsx
// src/components/three-js/ParticleField.tsx
const PRIMARY_COLOR = 0x0A7EA4; // Change here
const SECONDARY_COLOR = 0x9D4EDD;
```

### Adjusting Animation Speed
```jsx
// src/components/animations/animationUtils.ts
export const ANIMATION_CONFIG = {
  staggerDelay: 0.1,    // Word reveal delay
  duration: 0.6,        // Base animation duration
  hoverDuration: 0.2,   // Hover effect duration
  springDamping: 15,    // Spring physics damping
};
```

### Modifying Canvas Size
```jsx
<Canvas
  camera={{ position: [0, 0, 100] }}
  style={{ width: '100%', height: '100vh' }}
/>
```

## 6. Troubleshooting

### Performance Issues (FPS drops)
1. **Reduce particle count**: `count={500}` instead of 1000
2. **Disable shadows**: `castShadow={false}`
3. **Use LOD**: Implement Level of Detail for complex geometries
4. **Check device**: Use `usePerformanceMonitor` hook

### Animations feel sluggish
1. **Increase spring**: `spring: 0.1` (higher = faster follow)
2. **Reduce damping**: `damping: 5` in `whileHover`
3. **Use GPU**: Ensure hardware acceleration is enabled

### Objects not visible
1. **Check camera position**: `camera={{ position: [0, 0, 50] }}`
2. **Check near/far planes**: `camera={{ near: 0.1, far: 1000 }}`
3. **Verify geometry**: Use `<gridHelper />` to debug positioning

### Mobile doesn't show animations
1. **Check device capability**: `useDeviceCapability()` hook
2. **Test on actual device**: Chrome DevTools throttling doesn't always match real performance
3. **Reduce particle count**: Mobile devices have fewer GPU resources

## 7. Browser Support

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| WebGL 2 | ✅ | ✅ | ⚠️ | ✅ |
| Canvas | ✅ | ✅ | ✅ | ✅ |
| Particles | ✅ | ✅ | ⚠️ | ✅ |
| PBR Materials | ✅ | ✅ | ✅ | ✅ |
| Post-processing | ✅ | ✅ | ⚠️ | ✅ |

Note: Safari has partial WebGL 2 support. Fallback to WebGL 1 if needed.

## 8. Resources

- [Three.js Documentation](https://threejs.org/docs/)
- [React Three Fiber Docs](https://docs.pmnd.rs/react-three-fiber/)
- [Drei Components](https://drei.pmnd.rs/)
- [Framer Motion](https://www.framer.com/motion/)

---

**Version**: 1.0.0  
**Last Updated**: 2026-02-18  
**Maintained by**: botb.cloud Dev Team
