import { useEffect } from 'react';
import { create } from 'zustand';

type NavTheme = 'light' | 'dark';

interface NavThemeState {
  theme: NavTheme;
  setTheme: (theme: NavTheme) => void;
}

export const useNavTheme = create<NavThemeState>((set) => ({
  theme: 'light',
  setTheme: (theme) => set({ theme }),
}));

export function useNavThemeObserver() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('section[data-theme]'));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestTheme: NavTheme | null = null;
        let bestRatio = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const theme = (entry.target as HTMLElement).dataset.theme as NavTheme | undefined;
          if (!theme) return;
          if (entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestTheme = theme;
          }
        });
        if (bestTheme && bestRatio > 0.35) {
          useNavTheme.getState().setTheme(bestTheme);
        }
      },
      {
        threshold: [0, 0.25, 0.5, 0.75, 1],
        rootMargin: '-30% 0px -30% 0px',
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);
}
