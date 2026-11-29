import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Progressive-enhancement scroll reveal with subtle in/out viewport transition.
 * Immediately visible in test environments without IntersectionObserver.
 */
export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const supportsObserver =
    typeof window !== 'undefined' && 'IntersectionObserver' in window;
  const [visible, setVisible] = useState(!supportsObserver);

  useEffect(() => {
    if (!supportsObserver || !ref.current) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [supportsObserver]);

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-item ${visible ? 'reveal-shown' : 'reveal-hidden'} ${className}`}
    >
      {children}
    </div>
  );
}
