'use client';
import type { ReactNode } from 'react';
import { EyeSlash } from '@pixxels/icons';
import { Button, Checkbox, TextField } from '../ui';

function Pin({ n }: { n: number }) {
  return (
    <i className="dx-cpin" aria-hidden="true">
      {n}
    </i>
  );
}

/** A sign-in screen built from real Pixxels components, with a numbered pin beside each part. */
export default function RolesScreen() {
  const row = (n: number, node: ReactNode, extra?: ReactNode) => (
    <div className="dx-cscreen__r" data-n={n}>
      <Pin n={n} />
      {node}
      {extra}
    </div>
  );
  return (
    <div className="dx-cscreen" data-n="1">
      <Pin n={1} />
      <div className="dx-cscreen__card" data-n="2" inert>
        <Pin n={2} />
        {row(3, <h4>Welcome back</h4>)}
        {row(4, <p>Enter your details to access your account.</p>)}
        {row(
          5,
          <div className="dx-cscreen__fields">
            <TextField label="Email" defaultValue="name@company.com" aria-label="Email example" />
            <TextField
              label="Password"
              type="password"
              defaultValue="password"
              trailingIcon={EyeSlash}
            />
          </div>,
        )}
        <div className="dx-cscreen__opts">
          {row(6, <Checkbox label="Remember me" />)}
          <div className="dx-cscreen__r dx-cscreen__r--end" data-n="7">
            <span className="dx-cscreen__link">Forgot your password?</span>
            <Pin n={7} />
          </div>
        </div>
        {row(
          8,
          <Button size="lg" className="dx-cscreen__wide">
            Log in
          </Button>,
        )}
        <p className="dx-cscreen__alt">
          Don’t have an account? <span className="dx-cscreen__link">Register now</span>
        </p>
      </div>
    </div>
  );
}
