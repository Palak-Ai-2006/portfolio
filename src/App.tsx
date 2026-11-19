import { Suspense, useEffect } from 'react';
import { motion, useTransform } from 'framer-motion';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import LabScene from './scene/LabScene';
import LoadingScreen from './ui/LoadingScreen';
import HUD from './ui/HUD';
import Hero from './ui/Hero';
import Sections from './ui/Sections';
import { AppStateProvider } from './state/useAppStore';
import { ScrollProvider, useScrollProgress } from './state/useScrollState';
import ModulePage from './pages/ModulePage';
import OverviewPage from './pages/OverviewPage';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppStateProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/projects"
            element={<OverviewPage kind="projects" />}
          />
          <Route
            path="/experience"
            element={<OverviewPage kind="experience" />}
          />
          <Route
            path="/research"
            element={<OverviewPage kind="research" />}
          />
          <Route
            path="/writing"
            element={<OverviewPage kind="writing" />}
          />
          <Route
            path="/education"
            element={<OverviewPage kind="education" />}
          />
          <Route path="/module/:slug" element={<ModulePage />} />
          <Route path="*" element={<ModulePage />} />
        </Routes>
      </AppStateProvider>
    </BrowserRouter>
  );
}

/** Reset scroll to the top whenever the pathname changes. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function HomePage() {
  return (
    <ScrollProvider>
      <HomeInner />
    </ScrollProvider>
  );
}

/**
 * Layering (bottom → top):
 *   z-0   dot-grid background
 *   z-10  fixed 3D canvas (robot). Fades to opacity 0 during the cyber-blue Transition
 *         so there's no robot motion visible behind the cover.
 *   z-20  scanlines overlay
 *   z-30  HUD chrome (always-on + scroll-gated SYSTEM INIT panels)
 *   z-40  scrollable content (Hero, Sections, CoreExpertise fixed overlay at z-25)
 */
function HomeInner() {
  const progress = useScrollProgress();
  // Canvas is hidden in TWO ranges:
  //   (a) 0.260 – 0.533 — the whole transition block: YellowIn → Video → YellowOut →
  //                       BlackScreen. No robot visible anywhere during the sequence.
  //   (b) 0.825 – 1.00  — Black Transition + Projects + Contact (no robot there).
  const canvasOpacity = useTransform(
    progress,
    [0.260, 0.270, 0.520, 0.555, 0.808, 0.825],
    [1, 0, 0, 1, 1, 0]
  );

  return (
    <div className="relative min-h-screen w-full bg-bg text-ink">
      <div className="dot-grid fixed inset-0 z-0" />

      <motion.div style={{ opacity: canvasOpacity }} className="fixed inset-0 z-10">
        <Suspense fallback={<LoadingScreen />}>
          <LabScene />
        </Suspense>
      </motion.div>

      <div className="scanlines pointer-events-none fixed inset-0 z-20" />

      <HUD />

      <main className="relative z-40">
        <Hero />
        <Sections />
      </main>
    </div>
  );
}
