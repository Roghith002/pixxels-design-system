'use client';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** All scroll motion. Only transform and opacity are animated. Reveals play once. */
export default function MotionRoot() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      root.classList.add('reduce-motion');
    }
    const has = (sel: string) => !!document.querySelector(sel);
    const q = <T extends Element = HTMLElement>(s: string) =>
      Array.from(document.querySelectorAll<T>(s));

    // chapter rail + scroll spy (work in every mode)
    const ids = q('.chapter-rail a').map((a) => a.getAttribute('data-chapter')!);
    const rail = q('.chapter-rail a');
    ids.forEach((id, i) => {
      const el = document.getElementById(id);
      if (!el) return;
      ScrollTrigger.create({
        trigger: el,
        start: 'top 50%',
        end: 'bottom 50%',
        onToggle: (s) => {
          if (s.isActive) rail.forEach((a, k) => a.classList.toggle('is-active', k === i));
        },
      });
    });
    const spy = q('[data-spy]');
    spy.forEach((a) => {
      const t = document.getElementById(a.getAttribute('data-spy')!);
      if (!t) return;
      ScrollTrigger.create({
        trigger: t,
        start: 'top 60%',
        end: 'bottom 60%',
        onToggle: (s) => {
          if (s.isActive) spy.forEach((x) => x.classList.toggle('is-active', x === a));
        },
      });
    });
    gsap.set('.progress-bar span', { scaleX: 0 });
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (s) => {
        gsap.set('.progress-bar span', { scaleX: s.progress });
      },
    });

    if (reduce) {
      return () => ScrollTrigger.getAll().forEach((t) => t.kill());
    }
    root.classList.add('js-motion');

    const mm = gsap.matchMedia();
    const common = () => {
      // hero parallax
      q('[data-depth]').forEach((el) => {
        const d = parseFloat(el.dataset.depth || '0.2');
        gsap.to(el, {
          y: -120 * d * 2,
          ease: 'none',
          scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
        });
      });
      // card reveals, once, grouped by section
      q('.sec').forEach((sec) => {
        const items = Array.from(sec.querySelectorAll<HTMLElement>('[data-reveal]'));
        if (!items.length) return;
        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: { trigger: sec, start: 'top 70%', toggleActions: 'play reset play reset' },
        });
      });
      // section heads
      q('.sec-head').forEach((h) =>
        gsap.from(h.children, {
          y: 28,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: h, start: 'top 85%', toggleActions: 'play reset play reset' },
        }),
      );
      // headlines: each word rises out from behind a mask, once
      q('.st__h, .bd__head h2').forEach((h) => {
        if (h.dataset.split) return;
        h.dataset.split = '1';
        const wrap = (node: Node) => {
          Array.from(node.childNodes).forEach((c) => {
            if (c.nodeType === 3) {
              const frag = document.createDocumentFragment();
              (c.textContent || '').split(/(\s+)/).forEach((part) => {
                if (!part) return;
                if (/^\s+$/.test(part)) return void frag.append(part);
                const m = document.createElement('i');
                m.className = 'mk';
                const inner = document.createElement('i');
                inner.className = 'mk__i';
                inner.textContent = part;
                m.append(inner);
                frag.append(m);
              });
              c.replaceWith(frag);
            } else if (c.nodeType === 1) wrap(c);
          });
        };
        wrap(h);
        const words = h.querySelectorAll('.mk__i');
        gsap.fromTo(
          words,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.8,
            stagger: 0.05,
            ease: 'power4.out',
            scrollTrigger: { trigger: h, start: 'top 88%', toggleActions: 'play reset play reset' },
          },
        );
      });
      // the States section stays put while the next one slides over it
      const st = document.getElementById('states');
      if (st && !st.dataset.pin) {
        st.dataset.pin = '1';
        const pin = () => {
          st.style.top = `${Math.min(0, window.innerHeight - st.offsetHeight)}px`;
        };
        pin();
        window.addEventListener('resize', pin);
        ScrollTrigger.addEventListener('refresh', pin);
      }
      // dot field follows the pointer area lightly
      if (has('[data-dot]') && has('#paths'))
        gsap.from('[data-dot]', {
          opacity: 0,
          duration: 0.6,
          stagger: { each: 0.004, from: 'random' },
          scrollTrigger: {
            trigger: '#paths',
            start: 'top 80%',
            toggleActions: 'play reset play reset',
          },
        });
      // wave ribbon words drift
      q('[data-word]').forEach((w, i) =>
        gsap.to(w, {
          x: i % 2 ? -160 : 160,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-ribbon]',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }),
      );
      // cta
      const h = document.querySelector<HTMLElement>('[data-words]');
      if (h) {
        const words = h.textContent!.split(' ');
        h.replaceChildren();
        words.forEach((w, i) => {
          if (i) h.append(' ');
          const span = document.createElement('span');
          span.textContent = w;
          h.append(span);
        });
        gsap.from(h.querySelectorAll('span'), {
          opacity: 0,
          y: 24,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: { trigger: h, start: 'top 80%', toggleActions: 'play reset play reset' },
        });
      }
      if (has('[data-pop]'))
        gsap.from('[data-pop]', {
          scale: 0.9,
          opacity: 0,
          duration: 0.5,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '[data-pop]',
            start: 'top 90%',
            toggleActions: 'play reset play reset',
          },
        });
      // route line
      const r = document.querySelector<SVGPathElement>('[data-route]');
      if (r) {
        const L = r.getTotalLength();
        gsap.from(r, { strokeDashoffset: 0, duration: 0 });
        gsap.fromTo(
          r,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.route',
              start: 'top 75%',
              toggleActions: 'play reset play reset',
            },
          },
        );
        void L;
      }
      q('.tl__line').forEach((l) =>
        gsap.from(l, {
          scaleY: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: l, start: 'top 85%', toggleActions: 'play reset play reset' },
        }),
      );
    };

    mm.add('(min-width: 1101px) and (min-height: 800px)', () => {
      common();
      // pinned token section, 300vh
      const steps = q('[data-tstep]');
      if (has('[data-pin-tokens]') && steps.length >= 3) {
        gsap.set(steps, { opacity: 0.35, y: 24 });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '[data-pin-tokens]',
            start: 'top top',
            end: '+=300%',
            pin: true,
            scrub: 0.6,
          },
        });
        tl.to(steps[0], { opacity: 1, y: 0, duration: 1 })
          .to(steps[1], { opacity: 1, y: 0, duration: 1 })
          .to(steps[2], { opacity: 1, y: 0, duration: 1 })
          .fromTo('[data-tprog]', { scaleX: 0 }, { scaleX: 1, duration: 3, ease: 'none' }, 0)
          .to('.token-strip span', { y: -6, opacity: 1, stagger: 0.1, duration: 0.5 }, 1.2)
          .to({}, { duration: 0.6 });
      }
      // crosshair, desktop pointers only
      const area = document.querySelector<HTMLElement>('[data-measure]');
      const ch = document.querySelector<HTMLElement>('.crosshair');
      if (area && ch && window.matchMedia('(pointer: fine)').matches) {
        const em = ch.querySelector('em')!;
        const mv = (e: PointerEvent) => {
          ch.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
          const r = area.getBoundingClientRect();
          em.textContent = `${Math.round(e.clientX - r.left)} × ${Math.round(e.clientY - r.top)}`;
        };
        const en = () => ch.classList.add('is-on');
        const lv = () => ch.classList.remove('is-on');
        area.addEventListener('pointermove', mv);
        area.addEventListener('pointerenter', en);
        area.addEventListener('pointerleave', lv);
        return () => {
          area.removeEventListener('pointermove', mv);
          area.removeEventListener('pointerenter', en);
          area.removeEventListener('pointerleave', lv);
        };
      }
    });
    mm.add('(max-width: 1100px), (max-height: 799px)', () => {
      common();
      if (has('.token-strip span')) gsap.set('.token-strip span', { opacity: 1 });
    });
    // Sections play their entrance every time they scroll into view, not only the first time.
    // The component adds "is-in" once; here it is taken away when the section is fully out of
    // view and given back as it returns.
    const watchers: IntersectionObserver[] = [];
    const wire = () => {
      q('.is-armed').forEach((el) => {
        if (el.dataset.replay) return;
        el.dataset.replay = '1';
        const on = new IntersectionObserver(
          (es) => {
            if (es.some((e) => e.isIntersecting)) el.classList.add('is-in');
          },
          { rootMargin: '0px 0px -10% 0px' },
        );
        const off = new IntersectionObserver((es) => {
          if (es.every((e) => !e.isIntersecting)) el.classList.remove('is-in');
        });
        on.observe(el);
        off.observe(el);
        watchers.push(on, off);
      });
    };
    const wireTimer = window.setTimeout(wire, 600);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('px-loader-done', refresh);
    return () => {
      window.removeEventListener('px-loader-done', refresh);
      window.clearTimeout(wireTimer);
      watchers.forEach((w) => w.disconnect());
      mm.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      root.classList.remove('js-motion');
    };
  }, []);
  return null;
}
