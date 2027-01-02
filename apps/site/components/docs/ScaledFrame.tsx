import type { ReactNode } from 'react';

/**
 * Shows a component at its real size, shrunk to fit. A menu that is 240 wide and 900 tall keeps its
 * proportions, so it looks the way it does on a real screen.
 */
export default function ScaledFrame({
  width,
  height,
  scale,
  children,
}: {
  /** Real width, in pixels. */
  width: number;
  /** Real height, in pixels. */
  height: number;
  /** 0.6 shows it at 60 percent. */
  scale: number;
  children: ReactNode;
}) {
  return (
    <div style={{ width: width * scale, height: height * scale }}>
      <div
        style={{
          width,
          height,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        {children}
      </div>
    </div>
  );
}
