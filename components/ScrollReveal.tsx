'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { getRevealDelayMs } from '@/lib/scroll-utils';

type RevealCallback = () => void;

const revealListeners = new WeakMap<Element, RevealCallback>();
let sharedRevealObserver: IntersectionObserver | null = null;

function getSharedRevealObserver(): IntersectionObserver | null {
  if (
    typeof window === 'undefined' ||
    typeof IntersectionObserver === 'undefined'
  ) {
    return null;
  }

  if (!sharedRevealObserver) {
    sharedRevealObserver = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const onReveal = revealListeners.get(entry.target);
            if (onReveal) {
              onReveal();
              revealListeners.delete(entry.target);
            }
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px',
      }
    );
  }

  return sharedRevealObserver;
}

interface ScrollRevealProps {
  children: ReactNode;
  /** Optional sibling index for 60ms stagger (capped at 300ms max). */
  staggerIndex?: number;
  className?: string;
}

export default function ScrollReveal({
  children,
  staggerIndex = 0,
  className = '',
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const delayMs = getRevealDelayMs(staggerIndex);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || isRevealed) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const rafId = window.requestAnimationFrame(() => {
        setIsRevealed(true);
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = getSharedRevealObserver();
    if (!observer) {
      const rafId = window.requestAnimationFrame(() => {
        setIsRevealed(true);
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    revealListeners.set(node, () => {
      setIsRevealed(true);
    });
    observer.observe(node);

    return () => {
      revealListeners.delete(node);
      observer.unobserve(node);
    };
  }, [isRevealed]);

  return (
    <div
      ref={containerRef}
      data-scroll-reveal="true"
      data-revealed={isRevealed ? 'true' : 'false'}
      data-delay={delayMs}
      className={`scroll-reveal ${className}`.trim()}
    >
      {children}
    </div>
  );
}
