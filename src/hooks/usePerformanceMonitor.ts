import { useEffect, useState, useRef } from 'react';

interface PerformanceMetrics {
  fps: number;
  isSlow: boolean;
  frameTime: number;
}

export function usePerformanceMonitor(threshold: number = 30): PerformanceMetrics {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 60,
    isSlow: false,
    frameTime: 16.67,
  });

  const frameCountRef = useRef(0);
  const lastTimeRef = useRef(performance.now());
  const fpsRef = useRef(60);

  useEffect(() => {
    let animationFrameId: number;

    const measureFPS = () => {
      const now = performance.now();
      const deltaTime = now - lastTimeRef.current;

      frameCountRef.current++;

      // Update FPS every 500ms
      if (deltaTime >= 500) {
        fpsRef.current = Math.round((frameCountRef.current * 1000) / deltaTime);
        frameCountRef.current = 0;
        lastTimeRef.current = now;

        setMetrics({
          fps: fpsRef.current,
          isSlow: fpsRef.current < threshold,
          frameTime: 1000 / fpsRef.current,
        });
      }

      animationFrameId = requestAnimationFrame(measureFPS);
    };

    animationFrameId = requestAnimationFrame(measureFPS);

    return () => cancelAnimationFrame(animationFrameId);
  }, [threshold]);

  return metrics;
}
