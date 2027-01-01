'use client';
import { useEffect, useRef } from 'react';

type Group = { label: string; count: number };
type Props = {
  tokens: { total: number; groups: Group[] };
  components: { total: number; groups: { label: string; items: string[] }[] };
  packages: { name: string; role: string }[];
};

/**
 * Three cards that stack as you scroll: tokens, components, packages.
 * Each number counts up when its card arrives, every time. The card underneath settles back as the next one covers it.
 */
export function Numbers({ tokens, components, packages }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;

    const cards = Array.from(root.querySelectorAll<HTMLElement>('.nm__card'));
    const rafs = new Map<HTMLElement, number>();

    const finish = (card: HTMLElement) => {
      cancelAnimationFrame(rafs.get(card) ?? 0);
      card.querySelectorAll<HTMLElement>('[data-count]').forEach((n) => {
        n.textContent = n.dataset.count ?? '';
      });
      card.querySelectorAll('.nm__cell.off').forEach((c) => c.classList.remove('off'));
    };

    const play = (card: HTMLElement) => {
      cancelAnimationFrame(rafs.get(card) ?? 0);
      const num = card.querySelector<HTMLElement>('[data-count]');
      const cells = Array.from(card.querySelectorAll<HTMLElement>('.nm__matrix .nm__cell'));
      const total = Number(num?.dataset.count ?? 0);
      cells.forEach((c) => c.classList.add('off'));
      if (num) num.textContent = '0';
      const t0 = performance.now();
      const dur = cells.length ? 1800 : 1200;
      let lit = 0;
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        if (num) num.textContent = String(Math.round(total * e));
        const upTo = Math.round(cells.length * e);
        for (; lit < upTo; lit++) cells[lit].classList.remove('off');
        if (p < 1) rafs.set(card, requestAnimationFrame(tick));
      };
      rafs.set(card, requestAnimationFrame(tick));
    };

    root.classList.add('nm--armed');

    const on = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          const card = e.target as HTMLElement;
          if (e.isIntersecting && !card.classList.contains('nm__card--in')) {
            card.classList.add('nm__card--in');
            play(card);
          }
        });
      },
      { threshold: 0.3 },
    );
    const off = new IntersectionObserver((es) => {
      es.forEach((e) => {
        const card = e.target as HTMLElement;
        if (!e.isIntersecting) {
          card.classList.remove('nm__card--in');
          finish(card);
        }
      });
    });
    cards.forEach((c) => {
      on.observe(c);
      off.observe(c);
    });

    // As the next card slides over this one, this one settles back a little.
    let raf = 0;
    const settle = () => {
      raf = 0;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        card.style.setProperty('--h', `${card.offsetHeight || 1}px`);
        if (!next) return;
        const stuck = parseFloat(getComputedStyle(card).top) || 0;
        const gap = next.getBoundingClientRect().top - stuck;
        const h = card.offsetHeight || 1;
        card.style.setProperty('--h', `${h}px`);
        const p = Math.min(1, Math.max(0, 1 - gap / h));
        card.style.setProperty('--p', p.toFixed(3));
      });
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(settle);
    };
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    settle();

    return () => {
      on.disconnect();
      off.disconnect();
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
      cancelAnimationFrame(raf);
      rafs.forEach((r) => cancelAnimationFrame(r));
    };
  }, []);

  return (
    <section ref={ref} className="nm" id="numbers" aria-label="Pixxels in numbers">
      <header className="nm__head">
        <span className="nm__kicker">Pixxels in numbers</span>
        <h2 className="nm__title">Small system. Everything counted.</h2>
        <p className="nm__sub">Real figures, taken from the code.</p>
      </header>

      <div className="nm__stack">
        <article className="nm__card nm__card--tokens" style={{ ['--i' as string]: 0 }}>
          <div className="nm__bar">
            <span>01 · Tokens</span>
            <span>Figma and code</span>
          </div>
          <div className="nm__body">
            <div className="nm__fig">
              <b className="nm__n" data-count={tokens.total}>
                {tokens.total}
              </b>
              <h3 className="nm__l">design tokens</h3>
              <p className="nm__d">
                Colour, type, space, radius and depth. Each one is named the same in Figma and in
                code.
              </p>
            </div>
            <div className="nm__viz">
              <div className="nm__matrix" aria-hidden="true">
                {tokens.groups.flatMap((g, gi) =>
                  Array.from({ length: g.count }, (_, k) => (
                    <i key={`${gi}-${k}`} className={`nm__cell nm__cell--g${gi}`} />
                  )),
                )}
              </div>
              <ul className="nm__legend">
                {tokens.groups.map((g, gi) => (
                  <li key={g.label}>
                    <i className={`nm__cell nm__cell--g${gi}`} aria-hidden="true" />
                    {g.label} <b>{g.count}</b>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        <article className="nm__card nm__card--components" style={{ ['--i' as string]: 1 }}>
          <div className="nm__bar">
            <span>02 · Components</span>
            <span>React</span>
          </div>
          <div className="nm__body">
            <div className="nm__fig">
              <b className="nm__n" data-count={components.total}>
                {components.total}
              </b>
              <h3 className="nm__l">components</h3>
              <p className="nm__d">Each with live examples, usage guidance and a props table.</p>
            </div>
            <div className="nm__viz nm__groups">
              {components.groups.map((g) => (
                <div className="nm__grp" key={g.label}>
                  <h4>
                    {g.label} <span>{g.items.length}</span>
                  </h4>
                  <ul>
                    {g.items.map((n, k) => (
                      <li key={n} style={{ ['--k' as string]: k }}>
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </article>

        <article className="nm__card nm__card--packages" style={{ ['--i' as string]: 2 }}>
          <div className="nm__bar">
            <span>03 · Packages</span>
            <span>npm</span>
          </div>
          <div className="nm__body">
            <div className="nm__fig">
              <b className="nm__n" data-count={packages.length}>
                {packages.length}
              </b>
              <h3 className="nm__l">packages on npm</h3>
              <p className="nm__d">
                Free to use and modify. Take the whole system or just one part.
              </p>
            </div>
            <div className="nm__viz">
              <ul className="nm__pkgs">
                {packages.map((p, k) => (
                  <li key={p.name} style={{ ['--k' as string]: k }}>
                    <a
                      href={`https://www.npmjs.com/package/${p.name}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <code>{p.name}</code>
                      <span>{p.role}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <code className="nm__cmd">npm install @pixxels/react @pixxels/tokens</code>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
