// XP animation component for smooth XP updates
// Following Functional Minimal Tech design principles

'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface XPAnimationProps {
  currentXP: number;
  previousXP: number;
  className?: string;
}

export function XPAnimation({ currentXP, previousXP, className }: XPAnimationProps) {
  const [displayXP, setDisplayXP] = useState(currentXP);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Always update display to current value
    setDisplayXP(currentXP);
    
    // Only animate if there's a meaningful difference and previous value exists
    if (currentXP > previousXP && previousXP > 0) {
      setIsAnimating(true);
      
      // Animate the XP counter
      const duration = 800; // Slightly faster animation
      const startTime = Date.now();
      const startXP = previousXP;
      const endXP = currentXP;
      const difference = endXP - startXP;

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.round(startXP + (difference * easeOut));
        
        setDisplayXP(currentValue);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setIsAnimating(false);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [currentXP, previousXP]);

  return (
    <span
      className={cn(
        'font-mono transition-all duration-300',
        isAnimating && 'xp-counter',
        className
      )}
    >
      {displayXP}
    </span>
  );
}
