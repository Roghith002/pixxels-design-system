'use client';
import { useState } from 'react';
import { Button, Checkbox, Toggle } from '../ui';

const THEMES: Record<string, Record<string, string>> = {
  Default: {},
  Teal: {
    '--px-color-primary': '#0f766e',
    '--px-color-on-primary': '#ffffff',
    '--px-color-primary-container': '#ccfbf1',
    '--px-color-on-primary-container': '#134e4a',
  },
  Rose: {
    '--px-color-primary': '#be123c',
    '--px-color-on-primary': '#ffffff',
    '--px-color-primary-container': '#ffe4e6',
    '--px-color-on-primary-container': '#881337',
  },
};

/** Shows the scoped override: only the wrapper below changes colour. Nothing is saved; a reload goes back to the default. */
export default function ThemeDemo() {
  const [t, setT] = useState('Default');
  return (
    <div className="dx-theme">
      <div role="group" aria-label="Theme" className="dx-tok__bar">
        <div>
          {Object.keys(THEMES).map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={t === n}
              className={t === n ? 'is-on' : ''}
              onClick={() => setT(n)}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
      <div className="dx-ex__stage" style={THEMES[t] as React.CSSProperties}>
        <div className="dx-theme__row">
          <Button variant="filled">Create</Button>
          <Button variant="tonal">Save</Button>
          <Button variant="outline">Cancel</Button>
          <Toggle label="Admin" defaultChecked />
          <Checkbox label="Send invite" defaultChecked />
        </div>
      </div>
    </div>
  );
}
