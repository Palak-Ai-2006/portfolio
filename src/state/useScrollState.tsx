import { createContext, useContext, type ReactNode } from 'react';
import { useScroll, type MotionValue } from 'framer-motion';

interface ScrollState {
  progress: MotionValue<number>;
}

const ScrollContext = createContext<ScrollState | null>(null);

export function ScrollProvider({ children }: { children: ReactNode }) {
  const { scrollYProgress } = useScroll();
  return (
    <ScrollContext.Provider value={{ progress: scrollYProgress }}>
      {children}
    </ScrollContext.Provider>
  );
}

export function useScrollProgress(): MotionValue<number> {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error('useScrollProgress must be used inside <ScrollProvider>');
  return ctx.progress;
}
