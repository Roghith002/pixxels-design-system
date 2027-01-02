import { Badge, Chip, Toggle } from '../ui';
import { Bell, GearSix, House, Link as Link2, MagnifyingGlass, Trash } from '../icons';

/* Pictures for the docs cards. Each one is drawn from the real tokens. */

export const ArtColour = () => (
  <span className="fh-sw">
    {[100, 300, 500, 700, 900].map((n) => (
      <i key={n} style={{ background: `var(--px-color-primary-${n})` }} />
    ))}
  </span>
);

export const ArtType = () => <span className="fh-aa">Aa</span>;

export const ArtSpacing = () => (
  <span className="fh-bars">
    {[8, 16, 24, 40, 64].map((n) => (
      <i key={n} style={{ width: n * 1.6 }} />
    ))}
  </span>
);

export const ArtRadius = () => (
  <span className="fh-rd">
    {['none', 'sm', 'lg', '3xl', 'full'].map((n) => (
      <i key={n} style={{ borderRadius: `var(--px-radius-${n})` }} />
    ))}
  </span>
);

export const ArtElevation = () => (
  <span className="fh-el">
    {['xs', 'md', 'xl'].map((n) => (
      <i key={n} style={{ boxShadow: `var(--px-shadow-down-${n})` }} />
    ))}
  </span>
);

export const ArtIcons = () => (
  <span className="fh-ic">
    {[House, Bell, MagnifyingGlass, GearSix, Link2, Trash].map((I, i) => (
      <b key={i}>
        <I size={22} />
      </b>
    ))}
  </span>
);

export const ArtPlayground = () => (
  <span className="fh-dots">
    {['#0f766e', '#be123c', 'var(--px-color-primary-500)'].map((c) => (
      <i key={c} style={{ background: c }} />
    ))}
  </span>
);

export const ArtTokens = () => <code className="fh-tk">--px-color-primary</code>;

export const ArtPrinciples = () => (
  <span className="fh-pr">
    {[1, 2, 3, 4, 5, 6].map((n) => (
      <i key={n}>{n}</i>
    ))}
  </span>
);

export const ArtKeys = () => (
  <span className="fh-keys">
    {['Tab', 'Enter', 'Esc'].map((k) => (
      <kbd key={k}>{k}</kbd>
    ))}
  </span>
);

export const ArtBrand = () => (
  <span className="fh-dots">
    {['primary', 'success', 'warning', 'error', 'info'].map((n) => (
      <i key={n} style={{ background: `var(--px-color-${n}-500)` }} />
    ))}
  </span>
);

export const ArtStack = () => (
  <span className="fh-pills">
    {['React', 'Vue', 'Angular', 'HTML', 'llms.txt'].map((n) => (
      <b key={n}>{n}</b>
    ))}
  </span>
);

export const ArtParts = () => (
  <span className="fh-parts">
    <Toggle label="Notifications" defaultChecked />
    <span>
      <Badge type="success">Active</Badge>
      <Chip>Design</Chip>
    </span>
  </span>
);
