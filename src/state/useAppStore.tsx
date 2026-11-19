import { createContext, useContext, useState, useMemo, type ReactNode } from 'react';

export type SectionId =
  | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  | 'l1' | 'l2' | 'l3' | 'l4' | 'l5';

interface AppState {
  activePanel: SectionId | null;
  hoverTarget: SectionId | null;
  setActivePanel: (id: SectionId | null) => void;
  setHoverTarget: (id: SectionId | null) => void;
}

const AppStateContext = createContext<AppState | null>(null);

/**
 * Minimal app state: active panel + current hover target. Implemented with Context +
 * useState instead of a store library — avoids the Vite/React dep-dedupe pitfalls that
 * trip libraries using use-sync-external-store, and the state tree here is small enough
 * that re-renders are not a concern.
 */
export function AppStateProvider({ children }: { children: ReactNode }) {
  const [activePanel, setActivePanel] = useState<SectionId | null>(null);
  const [hoverTarget, setHoverTarget] = useState<SectionId | null>(null);

  const value = useMemo<AppState>(
    () => ({ activePanel, hoverTarget, setActivePanel, setHoverTarget }),
    [activePanel, hoverTarget]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppStore<T>(selector: (s: AppState) => T): T {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppStore must be used inside <AppStateProvider>');
  return selector(ctx);
}
