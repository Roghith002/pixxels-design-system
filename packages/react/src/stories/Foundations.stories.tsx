import type { Meta, StoryObj } from '@storybook/react-vite';
import { PxIcon, Bell, MagnifyingGlass, CheckCircle, Heart } from '@pixxels/icons';
import { cx } from '../utils/cx';

const meta: Meta = { title: 'Foundations/Icons and Focus' };
export default meta;

export const IconSizesAndWeights: StoryObj = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'auto repeat(3, 1fr)',
        gap: 16,
        alignItems: 'center',
      }}
    >
      <span />
      {[16, 20, 24].map((s) => (
        <b key={s} className="px-text-label-md">
          {s}px
        </b>
      ))}
      {(['regular', 'fill'] as const).map((w) => (
        <FragmentRow key={w} weight={w} />
      ))}
    </div>
  ),
};

function FragmentRow({ weight }: { weight: 'regular' | 'fill' }) {
  return (
    <>
      <b className="px-text-label-md">{weight === 'regular' ? 'Outline' : 'Filled'}</b>
      {([16, 20, 24] as const).map((s) => (
        <span key={s} style={{ display: 'flex', gap: 12 }}>
          {[Bell, MagnifyingGlass, CheckCircle, Heart].map((I, i) => (
            <PxIcon key={i} icon={I} size={s} weight={weight} />
          ))}
        </span>
      ))}
    </>
  );
}

export const FocusRing: StoryObj = {
  render: () => (
    <button
      className={cx('px-focus-ring', 'px-text-label-md')}
      style={{
        padding: '10px 16px',
        borderRadius: 'var(--px-radius-md)',
        border: '1px solid var(--px-color-outline-4)',
        background: 'var(--px-color-surface-container-lowest)',
      }}
    >
      Press Tab to focus me
    </button>
  ),
};

export const TextStyles: StoryObj = {
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      {['display-lg', 'heading-md', 'title-md', 'label-md', 'body-md'].map((c) => (
        <div key={c} className={`px-text-${c}`}>
          px-text-{c}: The quick brown fox
        </div>
      ))}
    </div>
  ),
};
