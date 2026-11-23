import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { PxIcon, Pause, Play } from '@pixxels/icons';
import { cx } from '../../utils/cx';
import styles from './CarouselBanner.module.css';

export interface CarouselBannerProps {
  /** One item per banner: usually an `<img>`, but any content works. */
  slides: ReactNode[];
  /** Index of the banner shown, when you control it yourself. */
  index?: number;
  /** First banner shown when the component controls itself. Default 0. */
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** Changes the banner by itself. Stops while the pointer or keyboard focus is on it. Default true. */
  autoPlay?: boolean;
  /** Milliseconds between banners. Default 5000. */
  interval?: number;
  /** Hides the small pause/play button. Only do this if the banners do not change by themselves. Default false. */
  hidePauseButton?: boolean;
  /** Accessible name of the carousel. Default "Banners". */
  label?: string;
  className?: string;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const q = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(q.matches);
    const on = (e: MediaQueryListEvent) => setReduced(e.matches);
    q.addEventListener?.('change', on);
    return () => q.removeEventListener?.('change', on);
  }, []);
  return reduced;
}

/** A banner that shows one item at a time. Bars underneath show the position and let the user jump. */
export function CarouselBanner({
  slides,
  index,
  defaultIndex = 0,
  onIndexChange,
  autoPlay = true,
  interval = 5000,
  hidePauseButton,
  label = 'Banners',
  className,
}: CarouselBannerProps) {
  const [inner, setInner] = useState(defaultIndex);
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const reduced = usePrefersReducedMotion();
  const current = index ?? inner;
  const count = slides.length;

  const go = useCallback(
    (i: number) => {
      if (index === undefined) setInner(i);
      onIndexChange?.(i);
    },
    [index, onIndexChange],
  );

  useEffect(() => {
    if (!autoPlay || paused || stopped || reduced || count < 2) return;
    const t = setTimeout(() => go((current + 1) % count), interval);
    return () => clearTimeout(t);
  }, [autoPlay, paused, stopped, reduced, count, current, interval, go]);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      className={cx('px-root', styles.root, className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={styles.viewport}>
        <div
          className={styles.track}
          style={{ transform: `translateX(-${current * 100}%)` }}
          aria-live={autoPlay && !paused ? 'off' : 'polite'}
        >
          {slides.map((s, i) => (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== current}
              className={styles.slide}
              {...(i !== current ? { inert: true } : {})}
            >
              {s}
            </div>
          ))}
        </div>
      </div>
      {autoPlay && count > 1 && !hidePauseButton && (
        <button
          type="button"
          className={styles.pause}
          aria-label={stopped ? 'Play banners' : 'Pause banners'}
          onClick={() => setStopped((v) => !v)}
        >
          <PxIcon icon={stopped ? Play : Pause} size={16} weight="fill" />
        </button>
      )}
      {count > 1 && (
        <div className={styles.bars}>
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={cx(styles.bar, i === current && styles.barOn)}
              aria-label={`Go to banner ${i + 1}`}
              aria-current={i === current ? 'true' : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
