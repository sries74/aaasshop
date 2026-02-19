import { useEffect, useState } from 'react';

interface DeviceCapability {
  isMobile: boolean;
  isTablet: boolean;
  isLowEnd: boolean;
  hasWebGL2: boolean;
  hasWebGL: boolean;
  prefersReducedMotion: boolean;
  gpu?: string;
  ram?: string;
}

export function useDeviceCapability(): DeviceCapability {
  const [capability, setCapability] = useState<DeviceCapability>({
    isMobile: false,
    isTablet: false,
    isLowEnd: false,
    hasWebGL2: false,
    hasWebGL: false,
    prefersReducedMotion: false,
  });

  useEffect(() => {
    // Detect mobile/tablet
    const userAgent = navigator.userAgent;
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      userAgent
    );
    const isTablet = /iPad|Android/.test(userAgent) && !/Mobile/.test(userAgent);

    // Detect WebGL support
    const canvas = document.createElement('canvas');
    const hasWebGL2 = !!canvas.getContext('webgl2');
    const hasWebGL = !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));

    // Detect low-end devices (RAM, old Android, etc)
    const isLowEnd =
      isMobile &&
      ((navigator as any).deviceMemory && (navigator as any).deviceMemory <= 4) ||
      false;

    // Detect motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Get GPU info if available
    const ext = (canvas.getContext('webgl') as any)?.getExtension('WEBGL_debug_renderer_info');
    const gpu = ext ? (canvas.getContext('webgl') as any).getParameter(ext.UNMASKED_RENDERER_WEBGL) : undefined;

    setCapability({
      isMobile,
      isTablet,
      isLowEnd,
      hasWebGL2,
      hasWebGL,
      prefersReducedMotion,
      gpu,
    });
  }, []);

  return capability;
}
