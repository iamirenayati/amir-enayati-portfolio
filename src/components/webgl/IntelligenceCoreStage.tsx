import { Suspense, lazy, useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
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
        className="h-[84%] w-[84%] max-h-[340px] max-w-[340px]"
      >
        <defs>
          <radialGradient id="coreWarmGallery" cx="35%" cy="28%" r="70%">
            <stop offset="0%" stopColor="#FAF9F5" />
            <stop offset="28%" stopColor="#535146" />
            <stop offset="68%" stopColor="#262320" />
            <stop offset="100%" stopColor="#141413" />
          </radialGradient>
          <linearGradient id="ringTerracotta" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C96442" />
            <stop offset="55%" stopColor="#9C87F5" />
            <stop offset="100%" stopColor="#C96442" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        <circle
          cx="160"
          cy="160"
          r="128"
          fill="none"
          stroke="#B4B2A7"
          strokeOpacity="0.6"
          strokeWidth="1.1"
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
          strokeWidth="2.1"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="116"
          ry="44"
          transform="rotate(34 160 160)"
          fill="none"
          stroke="#3D3929"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="96"
          ry="34"
          transform="rotate(86 160 160)"
          fill="none"
          stroke="#9C87F5"
          strokeOpacity="0.75"
          strokeWidth="1.4"
        />
        <circle
          cx="160"
          cy="160"
          r="52"
          fill="url(#coreWarmGallery)"
          stroke="#C96442"
          strokeOpacity="0.65"
          strokeWidth="1.4"
        />
        <polygon
          points="160,104 208,132 208,188 160,216 112,188 112,132"
          fill="none"
          stroke="#535146"
          strokeOpacity="0.55"
          strokeWidth="1.1"
        />
        <circle cx="248" cy="110" r="5.5" fill="#C96442" />
      </svg>
    </div>
  );
}

export function IntelligenceCoreStage({
  scrollProxyRef,
}: IntelligenceCoreStageProps) {
  const { ui } = useLanguage();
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
      <div className="relative aspect-square w-full max-h-[440px] overflow-hidden border border-input bg-sidebar shadow-[0_1px_2px_rgba(20,20,19,0.06)] bg-[radial-gradient(circle_at_50%_42%,color-mix(in_srgb,var(--primary)_14%,transparent)_0%,color-mix(in_srgb,var(--chart-2)_7%,transparent)_46%,transparent_78%)]">
        {/* Corner precision ticks */}
        <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 border-card-foreground/45" />
        <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r-2 border-t-2 border-card-foreground/45" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-card-foreground/45" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-card-foreground/45" />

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

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-border pt-2.5 font-mono-tech text-[11px] font-medium uppercase tracking-[0.09em] text-muted-foreground sm:text-xs">
        <span>{ui.coreStage.title}</span>
        <span className="text-card-foreground">{ui.coreStage.subtitle}</span>
      </figcaption>
    </figure>
  );
}
