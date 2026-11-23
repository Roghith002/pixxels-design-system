import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { cx, VisuallyHidden } from '../src';

describe('cx', () => {
  it('joins class names and skips empty values', () => {
    expect(cx('a', false, null, undefined, 'b', 0, 'c')).toBe('a b c');
    expect(cx()).toBe('');
  });
});

describe('VisuallyHidden', () => {
  it('keeps the text in the page for screen readers', () => {
    render(<VisuallyHidden>Close dialog</VisuallyHidden>);
    expect(screen.getByText('Close dialog')).toBeInTheDocument();
  });

  it('passes accessibility checks', async () => {
    const { container } = render(
      <button>
        <VisuallyHidden>Close</VisuallyHidden>
      </button>,
    );
    const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
