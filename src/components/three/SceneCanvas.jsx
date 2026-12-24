import { Component, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import HeroObject from './HeroObject';
import Lighting from './Lighting';
import SceneFallback from './SceneFallback';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function detectWebGLSupport() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function SceneCanvas() {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [webglReady, setWebglReady] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setWebglReady(detectWebGLSupport());

    const mq = window.matchMedia('(max-width: 767px)');
    setIsMobile(mq.matches);
    const onResize = (event) => setIsMobile(event.matches);
    mq.addEventListener('change', onResize);
    return () => mq.removeEventListener('change', onResize);
  }, []);

  // Pause rendering when the hero sculpture scrolls out of view
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (!webglReady || contextLost) {
    return <SceneFallback label="Interactive metallic sculpture fallback" />;
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full"
      aria-hidden="true"
    >
      <SceneErrorBoundary fallback={<SceneFallback />}>
        <Canvas
          frameloop={isVisible && !reducedMotion ? 'always' : 'demand'}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, 0.25, isMobile ? 6.2 : 5.4], fov: 36 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (event) => {
              event.preventDefault();
              setContextLost(true);
            };
            canvas.addEventListener('webglcontextlost', handleLost, false);
          }}
        >
          <Lighting isMobile={isMobile} />
          <HeroObject isMobile={isMobile} reducedMotion={reducedMotion} />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
