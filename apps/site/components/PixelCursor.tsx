'use client';
import { useEffect, useRef } from 'react';

/**
 * The cursor is a small square, one "pixel", with a smooth trail of shrinking squares behind it.
 * Over buttons and links it stays a square with its trail and takes a colour that reads on the button.
 * Over text fields and the hero stage it steps aside so the normal text cursor shows. Not used on touch screens.
 * The square itself follows the mouse with no delay. Only the trail lags, and it lasts about a third of a second.
 */
const LIFE = 420; // ms a trail square lasts
const STEP = 3; // px between trail squares, so fast moves stay a solid line
const MAX = 450; // most squares alive at once
const SIZE = 11; // starting size of a trail square

export default function PixelCursor() {
  const cur = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      !window.matchMedia('(hover: hover)').matches
    )
      return;
    const el = cur.current!,
      canvas = cv.current!,
      g = canvas.getContext('2d')!;
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.add('has-pixel-cursor');

    const css = getComputedStyle(root);
    const tok = (n: string) => css.getPropertyValue(`--px-color-${n}`).trim();
    const cols = { dark: tok('primary-500'), light: tok('primary-200') };

    let dpr = 1,
      w = 0,
      h = 0;
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
    };
    size();

    const pts: { x: number; y: number; t: number }[] = [];
    let x = -100,
      y = -100,
      lx = -1,
      ly = -1,
      seen = false;
    let light = false,
      trailOn = true,
      raf = 0;
    let lastTarget: Element | null = null;

    const luminance = (rgb: string) => {
      const m = rgb.match(/[\d.]+/g);
      if (!m) return 1;
      const [r, gr, b] = m.slice(0, 3).map((v) => {
        const c = +v / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * r + 0.7152 * gr + 0.0722 * b;
    };
    const isLightOn = (n: Element | null) => {
      for (let e = n; e; e = e.parentElement) {
        const bg = getComputedStyle(e).backgroundColor;
        const a = bg.match(/[\d.]+/g);
        if (bg && bg !== 'transparent' && !(a && a.length === 4 && +a[3] === 0))
          return luminance(bg) < 0.2;
      }
      return false;
    };

    const classify = (t: Element | null) => {
      if (!t || t === lastTarget) return;
      lastTarget = t;
      const field = !!t.closest('input, textarea, select, [contenteditable="true"], .hero2__stage');
      const hot =
        !field && !!t.closest('a, button, [role="button"], summary, label, [data-cursor="frame"]');
      el.classList.toggle('is-field', field);
      el.classList.toggle('is-hot', hot);
      trailOn = !field && !t.closest('[data-notrail], .ft__giant');
      light = isLightOn(t);
      el.classList.toggle('is-light', light);
    };

    const push = (nx: number, ny: number) => {
      if (reduce || !trailOn) {
        lx = nx;
        ly = ny;
        return;
      }
      if (lx < 0) {
        lx = nx;
        ly = ny;
      }
      const dx = nx - lx,
        dy = ny - ly,
        d = Math.hypot(dx, dy),
        n = Math.floor(d / STEP);
      const now = performance.now();
      for (let i = 1; i <= n; i++) pts.push({ x: lx + (dx * i) / n, y: ly + (dy * i) / n, t: now });
      if (n > 0) {
        lx = lx + (dx * n) / n;
        ly = ly + (dy * n) / n;
      }
      if (pts.length > MAX) pts.splice(0, pts.length - MAX);
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const draw = (now: number) => {
      raf = 0;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      while (pts.length && now - pts[0].t > LIFE) pts.shift();
      g.fillStyle = light ? cols.light : cols.dark;
      for (const p of pts) {
        const k = 1 - (now - p.t) / LIFE;
        const s = Math.max(1, Math.round(SIZE * k * k));
        g.globalAlpha = 0.75 * k;
        g.fillRect(Math.round(p.x - s / 2), Math.round(p.y - s / 2), s, s);
      }
      g.globalAlpha = 1;
      if (pts.length) raf = requestAnimationFrame(draw);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!seen) {
        seen = true;
        el.classList.add('is-on');
        lx = x;
        ly = y;
      }
      classify(e.target as Element);
      push(x, y);
    };
    const leave = () => {
      el.classList.remove('is-on');
      seen = false;
      lx = -1;
    };
    const down = () => el.classList.add('is-down');
    const up = () => el.classList.remove('is-down');
    const scroll = () => {
      lastTarget = null;
      const t = document.elementFromPoint(x, y);
      classify(t);
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', size);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove('has-pixel-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', size);
    };
  }, []);

  return (
    <>
      <canvas ref={cv} className="pcur__trail" aria-hidden="true" />
      <div ref={cur} className="pcur" aria-hidden="true">
        <i className="pcur__dot" />
      </div>
    </>
  );
}
