import { useEffect, useRef, useState } from 'react';

interface UseScrollAnimationOptions {
  threshold?: number;
  once?: boolean;
  offset?: number;
}

export function useScrollAnimation(
  startOffset: number = 0,
  endOffset: number = 300,
  options: UseScrollAnimationOptions = {}
) {
  const { threshold = 0, once = false, offset = 0 } = options;
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (once && hasTriggeredRef.current) return;
          setIsVisible(true);
          hasTriggeredRef.current = true;
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.unobserve(element);
  }, [threshold, once]);

  useEffect(() => {
    const handleScroll = () => {
      const element = elementRef.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const elementTop = rect.top + window.scrollY - offset;
      const scrollPosition = window.scrollY;

      // Calculate progress from 0 to 1
      let calculatedProgress = (scrollPosition - elementTop) / (endOffset - startOffset);
      calculatedProgress = Math.max(0, Math.min(1, calculatedProgress));

      setProgress(calculatedProgress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [startOffset, endOffset, offset]);

  return {
    ref: elementRef,
    isVisible,
    progress,
  };
}
