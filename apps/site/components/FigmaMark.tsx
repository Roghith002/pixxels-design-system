import { asset } from '@/lib/base';

/** The Figma mark, drawn at icon size. Used as a button icon. */
export const FigmaMark = ({ size = 16 }: { size?: number | string }) => {
  const h = typeof size === 'number' ? size : parseInt(String(size), 10) || 16;
  return (
    <img
      src={asset('/brand/figma-logo.svg')}
      alt=""
      height={h}
      width={Math.round(h * 0.67)}
      style={{ display: 'block', flex: 'none' }}
    />
  );
};
