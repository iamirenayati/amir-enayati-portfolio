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
      <div className="absolute h-56 w-56 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--primary)_22%,transparent)_0%,transparent_72%)]" />
      <svg
        viewBox="0 0 320 320"
        className="h-[82%] w-[82%] max-h-[340px] max-w-[340px]"
      >
        <defs>
          <radialGradient id="coreWarmPearl" cx="36%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="42%" stopColor="var(--secondary)" stopOpacity="0.92" />
            <stop offset="78%" stopColor="var(--primary)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--card-foreground)" stopOpacity="0.82" />
          </radialGradient>
          <linearGradient id="ringTerracotta" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.95" />
            <stop offset="55%" stopColor="var(--chart-2)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        <circle
          cx="160"
          cy="160"
          r="128"
          fill="none"
          stroke="var(--border)"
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
          stroke="url(#ringTerracotta)"
          strokeWidth="1.7"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="116"
          ry="44"
          transform="rotate(34 160 160)"
          fill="none"
          stroke="var(--secondary-foreground)"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="96"
          ry="34"
          transform="rotate(86 160 160)"
          fill="none"
          stroke="var(--chart-2)"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        <circle
          cx="160"
          cy="160"
          r="52"
          fill="url(#coreWarmPearl)"
          stroke="var(--border)"
          strokeWidth="1.2"
        />
        <polygon
          points="160,104 208,132 208,188 160,216 112,188 112,132"
          fill="none"
          stroke="var(--secondary-foreground)"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        <circle cx="248" cy="110" r="5" fill="var(--primary)" />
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
      <div className="relative aspect-square w-full max-h-[440px] overflow-hidden border border-border bg-sidebar bg-[radial-gradient(circle_at_50%_42%,color-mix(in_srgb,var(--primary)_14%,transparent)_0%,color-mix(in_srgb,var(--chart-2)_7%,transparent)_46%,transparent_78%)]">
        {/* Corner precision ticks */}
        <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-input" />
        <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-input" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-input" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-input" />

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

      <figcaption className="mt-3 flex items-center justify-between border-t border-border pt-2.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        <span>The Intelligence Core</span>
        <span className="text-foreground">Research · Reasoning · Creation</span>
      </figcaption>
    </figure>
  );
}
