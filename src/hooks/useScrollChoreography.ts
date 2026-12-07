import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ScrollCoreProxy } from '../components/webgl/IntelligenceCoreCanvas';

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinates GSAP ScrollTrigger choreography across the exhibition:
 * 1. Immediate, non-blocking hero micro-settle (never hides H1/CTAs at opacity: 0)
 * 2. Scrubbed scroll proxy driving The Intelligence Core 3D sculpture
 * 3. Fast, crisp editorial section reveals & hairline horizontal draws
 * Respects `prefers-reduced-motion: reduce` cleanly.
 */
export function useScrollChoreography(
  rootRef: React.RefObject<HTMLDivElement | null>,
  scrollProxyRef: React.MutableRefObject<ScrollCoreProxy>
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Subtle above-the-fold motion without ever hiding content (LCP & instant visibility)
        gsap.from('.hero-stagger', {
          y: 10,
          duration: 0.45,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'transform',
        });

        // 2. Decoupled scroll proxy driving The Intelligence Core camera/rotation
        gsap.to(scrollProxyRef.current, {
          progress: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });

        // 3. Fast editorial scroll reveals (start early at 96% so scrolled views are crisp immediately)
        gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
          gsap.from(el, {
            y: 14,
            opacity: 0.35,
            duration: 0.4,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 96%',
              once: true,
            },
          });
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [rootRef, scrollProxyRef]);
}
