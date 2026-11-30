import { render } from '@testing-library/react';
import { MagnifyingGlass, Bell } from '../src';
import { PxIcon, iconSizes } from '../src';

describe('PxIcon', () => {
  it('defaults to 20px, outline, decorative', () => {
    const { container } = render(<PxIcon icon={MagnifyingGlass} />);
    const svg = container.querySelector('svg')!;
    expect(svg.getAttribute('width')).toBe('20');
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.getAttribute('role')).toBeNull();
  });

  it('supports every Pixxels size', () => {
    for (const size of iconSizes) {
      const { container } = render(<PxIcon icon={Bell} size={size} />);
      expect(container.querySelector('svg')!.getAttribute('width')).toBe(String(size));
    }
  });

  it('draws a different shape for fill than for regular', () => {
    const a = render(<PxIcon icon={Bell} weight="regular" />).container.innerHTML;
    const b = render(<PxIcon icon={Bell} weight="fill" />).container.innerHTML;
    expect(a).not.toEqual(b);
  });

  it('is announced to screen readers when it has a label', () => {
    const { getByRole } = render(<PxIcon icon={Bell} label="Notifications" />);
    expect(getByRole('img', { name: 'Notifications' })).toBeTruthy();
  });

  it('uses the surrounding text colour by default', () => {
    const { container } = render(<PxIcon icon={Bell} />);
    expect(container.querySelector('svg')!.getAttribute('fill')).toBe('currentColor');
  });
});

describe('Phosphor re-export', () => {
  it('exposes the full set (over 1,000 icons)', async () => {
    const all = await import('../src');
    expect(Object.keys(all).length).toBeGreaterThan(1000);
  });
});

describe('custom icons and Figma names', () => {
  it('custom icons draw through PxIcon, take size and colour, and have a fill look', async () => {
    const { Dashboard, NotificationCircle, Clear, Paper, Activity } = await import('../src');
    for (const icon of [Dashboard, NotificationCircle, Clear, Paper, Activity]) {
      const { container } = render(<PxIcon icon={icon} size={24} color="red" />);
      const svg = container.querySelector('svg')!;
      expect(svg.getAttribute('width')).toBe('24');
      expect(svg.getAttribute('color')).toBe('red');
      expect(svg.getAttribute('aria-hidden')).toBe('true');
      expect(svg.querySelector('path')).not.toBeNull();
    }
    const a = render(<PxIcon icon={Dashboard} weight="regular" />).container.innerHTML;
    const b = render(<PxIcon icon={Dashboard} weight="fill" />).container.innerHTML;
    expect(a).not.toEqual(b);
  });

  it('every Figma icon name points to a real icon', async () => {
    const { figmaIconNames } = await import('../src');
    const names = Object.keys(figmaIconNames);
    expect(names).toHaveLength(25);
    // Figma icon names have no spaces, so the same name works in Figma and in code.
    expect(names.filter((n) => /\s/.test(n))).toEqual([]);
    for (const name of names) {
      const Icon = figmaIconNames[name]!;
      const { container } = render(<PxIcon icon={Icon} />);
      expect(container.querySelector('svg'), name).not.toBeNull();
    }
  });
});
