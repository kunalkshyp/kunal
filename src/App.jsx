import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ClickSpark from './components/reactbits/ClickSpark';
import LiquidChrome from './components/reactbits/LiquidChrome';
import GhostCursor from './components/reactbits/GhostCursor';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import PageTransition from './components/layout/PageTransition';
import Home from './pages/Home';
import ProjectDetails from './pages/ProjectDetails';
import NotFound from './pages/NotFound';
import { useReducedMotion } from './hooks/useReducedMotion';

export default function App() {
  const reducedMotion = useReducedMotion();

  return (
    <ClickSpark
      sparkColor="#C65D3A"
      sparkSize={8}
      sparkRadius={16}
      sparkCount={7}
      duration={360}
    >
      <BrowserRouter>
        <div className="relative flex min-h-screen flex-col bg-[#0E0E0D] text-[#F3F1EB]">
          {/* Fixed full-site Liquid Chrome background */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          >
            <LiquidChrome
              color="#9A968E"
              speed={reducedMotion ? 0 : 0.14}
              amplitude={0.28}
              frequencyX={2.6}
              frequencyY={2.2}
              detail={3}
              thickness={1.15}
              depth={0.95}
              roughness={0.34}
              exposure={0.62}
              interactive={!reducedMotion}
              rippleStrength={0.75}
              rippleSize={1.0}
              tilt={0.6}
              maxDevicePixelRatio={1.5}
            />
            {/* Dark editorial scrim for crisp typography contrast across all sections */}
            <div className="absolute inset-0 bg-[#0E0E0D]/58" />
          </div>

          {/* Subtle ambient Ghost Cursor trail (desktop, respects reduced motion) */}
          {!reducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
            >
              <GhostCursor
                color="#C65D3A"
                brightness={0.6}
                size={68}
                trailLength={38}
                inertia={0.55}
                turbulence={0.45}
                bloomStrength={0.42}
                grainIntensity={0.04}
                maxDevicePixelRatio={1.5}
                theme="dark"
                zIndex={20}
              />
            </div>
          )}

          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <PageTransition>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/work/:slug" element={<ProjectDetails />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </PageTransition>
            <Footer />
          </div>
        </div>
      </BrowserRouter>
    </ClickSpark>
  );
}
