import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ScrollCoreProxy } from '../components/webgl/IntelligenceCoreCanvas';

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinates GSAP ScrollTrigger choreography across the exhibition:
 * 1. Signature hero entrance
 * 2. Scrubbed scroll proxy driving The Intelligence Core 3D sculpture
 * 3. Restrained editorial section reveals & hairline horizontal draws
 * Respects `prefers-reduced-motion: reduce` cleanly (static immediate visibility).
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
        // 1. Signature hero entrance (immediate, crisp)
        gsap.from('.hero-stagger', {
          y: 18,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        // 2. Decoupled scroll proxy driving The Intelligence Core camera/rotation
        gsap.to(scrollProxyRef.current, {
          progress: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.9,
          },
        });

        // 3. Editorial scroll reveals
        gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
          gsap.from(el, {
            y: 22,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });

        // 4. Specular hairline horizontal rule draw-in
        gsap.utils.toArray<HTMLElement>('.gsap-rule').forEach((rule) => {
          gsap.from(rule, {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.85,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: rule,
              start: 'top 90%',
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
