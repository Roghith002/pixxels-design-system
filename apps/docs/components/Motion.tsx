'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** All scroll and load animation for Home lives here. Content stays visible without JS or with reduced motion. */
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    // Reduced motion: no scrubbing or movement, content stays as it is.
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      document.documentElement.classList.add('motion');

      /* HERO intro */
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.status-chip', { y: 24, opacity: 0, duration: 0.6 })
        .from('.hero h1 span', { yPercent: 40, opacity: 0, duration: 0.9, stagger: 0.12 }, '-=0.3')
        .from('.hero .t-lede', { y: 24, opacity: 0, duration: 0.7 }, '-=0.5')
        .from('.hero-ctas > *', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.5')
        .from('.win-figma', { x: 80, y: 40, opacity: 0, duration: 1, ease: 'power4.out' }, 0.5)
        .from('.win-code', { x: 100, y: 60, opacity: 0, duration: 1, ease: 'power4.out' }, 0.7)
        .from(
          '.float',
          { scale: 0.8, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'back.out(1.6)' },
          1.1,
        );

      /* HERO scroll: windows drift apart, copy lifts away */
      const hs = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 };
      gsap.to('.win-figma', { yPercent: -8, xPercent: -2, rotate: -1.5, scrollTrigger: hs });
      gsap.to('.win-code', { yPercent: 14, xPercent: 4, rotate: 1.5, scrollTrigger: hs });
      gsap.to('.float-sync', { y: -60, scrollTrigger: hs });
      gsap.to('.float-token', { y: 40, scrollTrigger: hs });
      gsap.to('.hero-content', { y: -80, opacity: 0.2, scrollTrigger: hs });
      gsap.to('.ticker-track', { x: -240, ease: 'none', scrollTrigger: { ...hs, scrub: true } });

      /* Generic staggered reveals */
      const reveal = (sel: string, vars: gsap.TweenVars = {}) => {
        gsap.utils.toArray<HTMLElement>(sel).forEach((el) => {
          const kids = el.matches('.grid3,.doors,.principles,.panes')
            ? Array.from(el.children)
            : [el];
          gsap.from(kids, {
            y: 56,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.12,
            clearProps: 'transform,opacity',
            ...vars,
            scrollTrigger: { trigger: el, start: 'top 82%', once: true },
          });
        });
      };
      reveal('.section-header, .st-header, .arc-head');
      reveal('.doors, .grid3, .principles');
      gsap.utils
        .toArray<HTMLElement>('.step-code')
        .forEach((el) =>
          gsap.from(el, {
            clipPath: 'inset(0 100% 0 0)',
            duration: 0.9,
            ease: 'power3.inOut',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }),
        );
      reveal('.matrix', {});
      reveal('.install, .cta .btn', { stagger: 0.1 });
      gsap.from('.giant-word', {
        yPercent: 40,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.giant-word', start: 'top 100%', once: true },
      });
      gsap.from('.cta h2', {
        scale: 0.92,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.cta', start: 'top 70%', once: true },
      });

      /* Background patterns drift slowly */
      gsap.utils
        .toArray<HTMLElement>('.section > .decor')
        .forEach((d) =>
          gsap.fromTo(
            d,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: d.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          ),
        );

      /* STATES matrix: highlight sweeps default -> disabled */
      const cols = gsap.utils.toArray<HTMLElement>('.matrix .mrow');
      if (cols.length) {
        const hi = document.querySelector<HTMLElement>('.matrix-hi');
        if (hi) {
          gsap.fromTo(
            hi,
            { xPercent: 0 },
            {
              xPercent: 400,
              ease: 'none',
              scrollTrigger: {
                trigger: '.matrix',
                start: 'top 70%',
                end: 'bottom 40%',
                scrub: true,
              },
            },
          );
        }
      }

      /* Desktop only: pinned scenes */
      const desk = gsap.matchMedia();
      desk.add('(min-width: 1101px)', () => {
        const root = document.querySelector<HTMLElement>('#same');
        if (!root) return;
        const panes = root.querySelectorAll<HTMLElement>('.pane');
        const code = root.querySelector<HTMLElement>('#tok-code');
        const state = { t: 0 };
        const from = [122, 62, 237],
          to = [87, 44, 168]; // primary/500 to primary/700
        const hexOf = (t: number) =>
          '#' +
          from
            .map((f, i) =>
              Math.round(f + (to[i] - f) * t)
                .toString(16)
                .padStart(2, '0'),
            )
            .join('')
            .toUpperCase();
        const st = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: '+=1800',
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });
        st.to(panes[0], {
          boxShadow: '0 0 0 4px rgba(122,62,237,.35), 0 12px 24px rgba(18,18,18,.12)',
          duration: 0.5,
        })
          .to(state, {
            t: 1,
            duration: 1.4,
            ease: 'none',
            onUpdate: () => {
              root.style.setProperty('--demo', hexOf(state.t));
              if (code) code.textContent = hexOf(state.t);
            },
          })
          .to(panes[0], { boxShadow: '0 2px 4px rgba(18,18,18,.08)', duration: 0.3 }, '<0.8')
          .to(panes[1], { boxShadow: '0 0 0 4px rgba(166,126,243,.5)', duration: 0.4 }, '<')
          .to(panes[1], { boxShadow: '0 2px 4px rgba(18,18,18,.08)', duration: 0.3 }, '>0.5')
          .to(panes[2], { boxShadow: '0 0 0 4px rgba(122,62,237,.35)', duration: 0.4 }, '<')
          .to({}, { duration: 0.6 });
        return () => {
          root.style.removeProperty('--demo');
          if (code) code.textContent = '#7A3EED';
        };
      });
      return () => desk.revert();
    });
    return () => mm.revert();
  }, []);
  return null;
}
