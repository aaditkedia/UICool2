import { useEffect, useRef, useState, type ReactNode } from 'react';

interface InViewMountProps {
  children: ReactNode;
  rootMargin?: string;
  /** Once mounted, keep mounted even when scrolling away (default true for the pastel hero etc.) */
  keepMounted?: boolean;
  fallback?: ReactNode;
  className?: string;
}

/**
 * Lazy-mounts children when the wrapper scrolls near the viewport.
 * Prevents too many simultaneous WebGL canvases.
 */
export function InViewMount({
  children,
  rootMargin = '300px',
  keepMounted = false,
  fallback = null,
  className,
}: InViewMountProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setMounted(true);
          } else if (!keepMounted) {
            setMounted(false);
          }
        });
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, keepMounted]);

  return (
    <div ref={ref} className={className} style={{ width: '100%', height: '100%' }}>
      {mounted ? children : fallback}
    </div>
  );
}
