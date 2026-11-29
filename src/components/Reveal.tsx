import { type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Clean container wrapper that guarantees 100% immediate visibility
 * without hiding content at opacity-0 during fast mobile scrolling.
 */
export function Reveal({ children, className = '' }: RevealProps) {
  return <div className={className}>{children}</div>;
}
