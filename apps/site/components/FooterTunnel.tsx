'use client';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/base';

/**
 * A slow flight down a tunnel drawn in hairlines. Walls are filled with the purple steps of the palette
 * and a few panels carry real Pixxels content. Hold the pointer down to fly faster.
 * Three.js loads only when this block is near the screen. Colours are read from the design tokens.
 */
export default function FooterTunnel() {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tag = useRef<HTMLDivElement>(null);
  const [fb, setFb] = useState(false);

  useEffect(() => {
    const host = frame.current!,
      cv = canvas.current!,
      label = tag.current!;
    let stop = () => {};
    let cancelled = false;

    const start = async () => {
      let THREE: typeof import('three');
      let LS2: typeof import('three/examples/jsm/lines/LineSegments2.js').LineSegments2;
      let LSG: typeof import('three/examples/jsm/lines/LineSegmentsGeometry.js').LineSegmentsGeometry;
      let LM: typeof import('three/examples/jsm/lines/LineMaterial.js').LineMaterial;
      try {
        THREE = await import('three');
        LS2 = (await import('three/examples/jsm/lines/LineSegments2.js')).LineSegments2;
        LSG = (await import('three/examples/jsm/lines/LineSegmentsGeometry.js'))
          .LineSegmentsGeometry;
        LM = (await import('three/examples/jsm/lines/LineMaterial.js')).LineMaterial;
      } catch {
        setFb(true);
        return;
      }
      if (cancelled) return;

      const css = getComputedStyle(document.documentElement);
      const tok = (n: string) => css.getPropertyValue(`--px-color-${n}`).trim();
      const paper = tok('neutral-50'),
        ink = tok('primary-900'),
        deep = paper;
      const steps = ['100', '200', '300', '500', '700'].map((n) => ({
        name: `primary ${n}`,
        hex: tok(`primary-${n}`),
      }));
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let renderer: import('three').WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
      } catch {
        setFb(true);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const W = 2,
        H = 1.8,
        D = 1,
        N = 15,
        COLS = 4,
        ROWS = 4;
      const cw = W / COLS,
        rh = H / ROWS;
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(deep);
      scene.fog = new THREE.Fog(new THREE.Color(deep), N * D * 0.35, N * D * 0.95);
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);

      /* hairlines: one shared geometry for a segment */
      const pts: number[] = [];
      const seg = (a: number[], b: number[]) => pts.push(...a, ...b);
      for (let i = 0; i <= COLS; i++) {
        const x = -W / 2 + i * cw;
        seg([x, -H / 2, 0], [x, -H / 2, -D]);
        seg([x, H / 2, 0], [x, H / 2, -D]);
      }
      for (let j = 1; j < ROWS; j++) {
        const y = -H / 2 + j * rh;
        seg([-W / 2, y, 0], [-W / 2, y, -D]);
        seg([W / 2, y, 0], [W / 2, y, -D]);
      }
      seg([-W / 2, -H / 2, 0], [W / 2, -H / 2, 0]);
      seg([-W / 2, H / 2, 0], [W / 2, H / 2, 0]);
      seg([-W / 2, -H / 2, 0], [-W / 2, H / 2, 0]);
      seg([W / 2, -H / 2, 0], [W / 2, H / 2, 0]);
      const lineGeo = new LSG();
      lineGeo.setPositions(pts);
      const lineMat = new LM({
        color: new THREE.Color(ink).getHex(),
        linewidth: 3,
        worldUnits: false,
        fog: true,
      });

      /* slabs */
      const floorGeo = new THREE.PlaneGeometry(cw, D),
        wallGeo = new THREE.PlaneGeometry(D, rh);
      const slots: {
        geo: import('three').PlaneGeometry;
        pos: [number, number, number];
        rot: [number, number, number];
      }[] = [];
      for (let i = 0; i < COLS; i++) {
        const x = -W / 2 + i * cw + cw / 2;
        slots.push({ geo: floorGeo, pos: [x, -H / 2, -D / 2], rot: [-Math.PI / 2, 0, 0] });
        slots.push({ geo: floorGeo, pos: [x, H / 2, -D / 2], rot: [Math.PI / 2, 0, 0] });
      }
      for (let j = 0; j < ROWS; j++) {
        const y = -H / 2 + j * rh + rh / 2;
        slots.push({ geo: wallGeo, pos: [-W / 2, y, -D / 2], rot: [0, Math.PI / 2, 0] });
        slots.push({ geo: wallGeo, pos: [W / 2, y, -D / 2], rot: [0, -Math.PI / 2, 0] });
      }
      const flat = steps
        .slice(0, 4)
        .map(
          (s) =>
            new THREE.MeshBasicMaterial({ color: new THREE.Color(s.hex), side: THREE.DoubleSide }),
        );

      /* panels with real content, drawn to a small canvas */
      const panel = (draw: (c: CanvasRenderingContext2D, w: number, h: number) => void) => {
        const c = document.createElement('canvas');
        c.width = 512;
        c.height = 256;
        const g = c.getContext('2d')!;
        draw(g, 512, 256);
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        return new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide });
      };
      const font = '600 56px "Nunito Sans Variable", "Nunito Sans", sans-serif';
      const chip = (s: { name: string; hex: string }, light: boolean) =>
        panel((g, w, h) => {
          g.fillStyle = s.hex;
          g.fillRect(0, 0, w, h);
          g.fillStyle = light ? ink : paper;
          g.font = font;
          g.textBaseline = 'middle';
          g.fillText(s.name, 28, h / 2 - 22);
          g.font = '400 40px "Nunito Sans Variable", "Nunito Sans", sans-serif';
          g.fillText(s.hex.toUpperCase(), 28, h / 2 + 38);
        });
      const text = (a: string, b: string) =>
        panel((g, w, h) => {
          g.fillStyle = paper;
          g.fillRect(0, 0, w, h);
          g.strokeStyle = ink;
          g.lineWidth = 2;
          g.strokeRect(2, 2, w - 4, h - 4);
          g.fillStyle = ink;
          g.font = '400 96px "Nunito Sans Variable", "Nunito Sans", sans-serif';
          g.textBaseline = 'middle';
          g.fillText(a, 28, h / 2 - 28);
          g.font = '400 40px "Nunito Sans Variable", "Nunito Sans", sans-serif';
          g.fillText(b, 28, h / 2 + 52);
        });
      const textured: import('three').MeshBasicMaterial[] = [
        chip(steps[3], false),
        chip(steps[0], true),
        text('297', 'design tokens'),
        text('Same', 'in Figma and in code'),
      ];
      const markMat = new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide });
      new THREE.TextureLoader().load(asset('/brand/logomark.png'), (t) => {
        const c = document.createElement('canvas');
        c.width = 512;
        c.height = 256;
        const g = c.getContext('2d')!;
        g.fillStyle = paper;
        g.fillRect(0, 0, 512, 256);
        g.drawImage(t.image as CanvasImageSource, 128, 8, 240, 240);
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        markMat.map = tex;
        markMat.opacity = 1;
        markMat.needsUpdate = true;
        textured.push(markMat);
      });

      let fill = 0,
        tex = 0,
        count = 0;
      const populate = (grp: import('three').Group) => {
        const take = count++ % 3 !== 2;
        (grp.userData.slabs as import('three').Mesh[]).forEach((m) => {
          if (!take || Math.random() > 0.6) {
            m.visible = false;
            return;
          }
          m.visible = true;
          if (textured.length && Math.random() > 0.72)
            m.material = textured[tex++ % textured.length];
          else m.material = flat[(fill++ + Math.floor(Math.random() * 3)) % flat.length];
        });
      };
      const segs: import('three').Group[] = [];
      for (let i = 0; i < N; i++) {
        const grp = new THREE.Group();
        grp.position.z = -i * D;
        grp.add(new LS2(lineGeo, lineMat));
        grp.userData.slabs = slots.map((s) => {
          const m = new THREE.Mesh(s.geo, flat[0]);
          m.position.set(...s.pos);
          m.rotation.set(...s.rot);
          m.visible = false;
          grp.add(m);
          return m;
        });
        populate(grp);
        scene.add(grp);
        segs.push(grp);
      }

      const resize = () => {
        const w = Math.max(1, host.clientWidth),
          h = Math.max(1, host.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        const pr = renderer.getPixelRatio();
        lineMat.resolution.set(w * pr, h * pr);
        lineMat.linewidth = 1.25 * pr;
        renderer.render(scene, camera);
      };
      const ro = new ResizeObserver(resize);
      ro.observe(host);
      resize();

      let z = 0,
        raf = 0,
        last = 0,
        pressed = false,
        visible = true,
        speed = 1;
      const frameFn = (now: number) => {
        raf = 0;
        if (!visible || document.hidden) {
          last = 0;
          return;
        }
        const dt = last ? Math.min((now - last) / 1000, 1 / 20) : 1 / 60;
        last = now;
        speed += ((pressed ? 4.5 : 1.1) - speed) * Math.min(1, dt * 4);
        z -= speed * dt;
        camera.position.z = z;
        for (const s of segs) {
          if (s.position.z > z + D) {
            let mn = 0;
            for (const o of segs) mn = Math.min(mn, o.position.z);
            s.position.z = mn - D;
            populate(s);
          }
        }
        renderer.render(scene, camera);
        raf = requestAnimationFrame(frameFn);
      };
      const run = () => {
        if (!raf && !reduce) raf = requestAnimationFrame(frameFn);
      };
      const io = new IntersectionObserver(
        ([e]) => {
          visible = e.isIntersecting;
          if (visible) run();
        },
        { threshold: 0.05 },
      );
      io.observe(host);
      document.addEventListener('visibilitychange', run);
      run();

      const move = (e: PointerEvent) => {
        const r = host.getBoundingClientRect();
        label.style.transform = `translate(${e.clientX - r.left + 16}px, ${e.clientY - r.top + 16}px)`;
      };
      const enter = (e: PointerEvent) => {
        if (e.pointerType === 'mouse') label.style.opacity = '1';
      };
      const leave = () => {
        pressed = false;
        label.style.opacity = '0';
      };
      const down = () => {
        pressed = true;
        label.dataset.on = '1';
        label.textContent = 'Flying';
      };
      const up = () => {
        pressed = false;
        delete label.dataset.on;
        label.textContent = 'Press and hold';
      };
      host.addEventListener('pointermove', move);
      host.addEventListener('pointerenter', enter);
      host.addEventListener('pointerleave', leave);
      host.addEventListener('pointerdown', down);
      window.addEventListener('pointerup', up);

      stop = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        document.removeEventListener('visibilitychange', run);
        host.removeEventListener('pointermove', move);
        host.removeEventListener('pointerenter', enter);
        host.removeEventListener('pointerleave', leave);
        host.removeEventListener('pointerdown', down);
        window.removeEventListener('pointerup', up);
        lineGeo.dispose();
        floorGeo.dispose();
        wallGeo.dispose();
        lineMat.dispose();
        [...flat, ...textured].forEach((m) => {
          m.map?.dispose();
          m.dispose();
        });
        renderer.dispose();
      };
    };

    const io0 = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io0.disconnect();
          start();
        }
      },
      { rootMargin: '300px' },
    );
    io0.observe(host);
    return () => {
      cancelled = true;
      io0.disconnect();
      stop();
    };
  }, []);

  return (
    <div
      className="ftn"
      ref={frame}
      role="img"
      aria-label="A tunnel of purple panels drawn in thin lines"
    >
      <canvas ref={canvas} aria-hidden="true" style={fb ? { display: 'none' } : undefined} />
      {fb && (
        <svg
          className="ftn__static"
          viewBox="0 0 400 300"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const k = i * 28,
              w = 400 - 2 * k,
              h = 300 - 2 * k * 0.75;
            return (
              <rect
                key={i}
                x={k}
                y={k * 0.75}
                width={w}
                height={h}
                fill={`var(--px-color-primary-${['100', '200', '300', '200', '100', '50'][i]})`}
                stroke="var(--px-color-primary-900)"
                strokeWidth="1"
              />
            );
          })}
          {[
            [0, 0, 140, 105],
            [400, 0, 260, 105],
            [0, 300, 140, 195],
            [400, 300, 260, 195],
          ].map((l, i) => (
            <line
              key={i}
              x1={l[0]}
              y1={l[1]}
              x2={l[2]}
              y2={l[3]}
              stroke="var(--px-color-primary-900)"
              strokeWidth="1"
            />
          ))}
        </svg>
      )}
      <div className="ftn__tag" ref={tag} aria-hidden="true">
        Press and hold
      </div>
    </div>
  );
}
