import { useEffect, useState } from 'react';

export function useSectionInView<T extends HTMLElement>(
  ref: React.RefObject<T>,
  threshold = 0.05
) {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setInView(entry.intersectionRatio > threshold));
      },
      { threshold: [0, threshold, 0.25, 0.5] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return inView;
}
