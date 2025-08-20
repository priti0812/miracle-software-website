'use client';

import { useEffect, useRef, useState } from 'react';

interface CounterProps {
  target: number;
  className?: string;
  suffix?: string;
}

export default function Counter({ target, className = '', suffix = '+' }: CounterProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    setIsAnimating(true);
    const duration = 3000;
    const startTime = performance.now();

    function easeOutQuart(t: number) {
      return 1 - Math.pow(1 - t, 4);
    }

    function updateCounter(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);
      const currentValue = Math.floor(target * easedProgress);

      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setIsAnimating(false);
      }
    }

    // Add a small delay for staggered animation
    setTimeout(() => {
      requestAnimationFrame(updateCounter);
    }, Math.random() * 500);
  }, [isVisible, target]);

  return (
    <span 
      ref={counterRef} 
      className={`${className} ${isAnimating ? 'animating' : ''} ${count === target ? 'completed' : ''}`}
    >
      {count.toLocaleString()}{suffix}
    </span>
  );
} 