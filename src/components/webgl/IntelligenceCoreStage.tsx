import { Suspense, lazy, useEffect, useState } from 'react';
import type { ScrollCoreProxy } from './IntelligenceCoreCanvas';

const IntelligenceCoreCanvas = lazy(() => import('./IntelligenceCoreCanvas'));

interface IntelligenceCoreStageProps {
  scrollProxyRef: React.MutableRefObject<ScrollCoreProxy>;
}

/**
 * Pure SVG/CSS sculptural emblem fallback rendered immediately before WebGL loads,
 * on mobile viewports (<768px), or when reduced-motion is preferred.
 */
function StaticCoreEmblem() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      <div className="absolute h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22)_0%,rgba(11,11,17,0.02)_70%)]" />
      <svg
        viewBox="0 0 320 320"
        className="h-[82%] w-[82%] max-h-[340px] max-w-[340px]"
      >
        <defs>
          <radialGradient id="coreChrome" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#F3F3F7" stopOpacity="0.9" />
            <stop offset="35%" stopColor="#4C1D95" stopOpacity="0.65" />
            <stop offset="72%" stopColor="#141422" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#050508" stopOpacity="1" />
          </radialGradient>
          <linearGradient id="ringChrome" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F3F3F7" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F3F3F7" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        <circle
          cx="160"
          cy="160"
          r="128"
          fill="none"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="124"
          ry="48"
          transform="rotate(-28 160 160)"
          fill="none"
          stroke="url(#ringChrome)"
          strokeWidth="1.4"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="116"
          ry="44"
          transform="rotate(34 160 160)"
          fill="none"
          stroke="rgba(243,243,247,0.34)"
          strokeWidth="1.1"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="96"
          ry="34"
          transform="rotate(86 160 160)"
          fill="none"
          stroke="rgba(167,139,250,0.45)"
          strokeWidth="1"
        />
        <circle cx="160" cy="160" r="52" fill="url(#coreChrome)" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <polygon
          points="160,104 208,132 208,188 160,216 112,188 112,132"
          fill="none"
          stroke="rgba(196,181,253,0.38)"
          strokeWidth="1"
        />
        <circle cx="248" cy="110" r="4.5" fill="#8B5CF6" />
      </svg>
    </div>
  );
}

export function IntelligenceCoreStage({
  scrollProxyRef,
}: IntelligenceCoreStageProps) {
  const [enableWebGL, setEnableWebGL] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktopOrTablet = window.matchMedia('(min-width: 768px)').matches;
    if (reducedMotion || !isDesktopOrTablet) {
      setEnableWebGL(false);
      return;
    }

    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      setEnableWebGL(Boolean(gl));
    } catch {
      setEnableWebGL(false);
    }
  }, []);

  return (
    <figure className="relative flex flex-col">
      <div className="relative aspect-square w-full max-h-[440px] overflow-hidden border border-white/[0.1] bg-[radial-gradient(circle_at_50%_45%,rgba(139,92,246,0.12)_0%,rgba(11,11,17,0.92)_62%,#050508_100%)]">
        {/* Corner precision ticks */}
        <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-white/25" />
        <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-white/25" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-white/25" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-white/25" />

        {enableWebGL ? (
          <Suspense fallback={<StaticCoreEmblem />}>
            <IntelligenceCoreCanvas
              scrollProxyRef={scrollProxyRef}
              onContextLost={() => setEnableWebGL(false)}
            />
          </Suspense>
        ) : (
          <StaticCoreEmblem />
        )}
      </div>

      <figcaption className="mt-3 flex items-center justify-between border-t border-white/[0.08] pt-2.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-zinc-500">
        <span>The Intelligence Core</span>
        <span className="text-zinc-400">Research · Reasoning · Creation</span>
      </figcaption>
    </figure>
  );
}
