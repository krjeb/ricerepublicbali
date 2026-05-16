// Used to trigger color swaps in global UI (e.g., ViewMenuButton) via CSS

import { useEffect, useRef, type ReactNode } from 'react';

interface SectionTrackerProps {
  children: ReactNode;
  sectionName: string;
  triggerPoint?: number;
}

export function SectionTracker({
  children,
  sectionName,
  triggerPoint = 0.975,
}: SectionTrackerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const triggerPx = window.innerHeight * triggerPoint;

      // Logic: Is the trigger point inside this section?
      const isInside = rect.top <= triggerPx && rect.bottom >= triggerPx;

      if (isInside) {
        document.body.setAttribute('data-section', sectionName);
      } else {
        // Only revert to default if THIS section is currently the active one
        if (document.body.getAttribute('data-section') === sectionName) {
          document.body.setAttribute('data-section', 'default');
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on mount to check initial position
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionName, triggerPoint]);

  return <div ref={containerRef}>{children}</div>;
}
