import { Fragment } from 'react';
import { H2 } from './parts';
import { A11Y } from './a11y-data';

const rich = (s: string) =>
  s.split('`').map((p, i) => (i % 2 ? <code key={i}>{p}</code> : <Fragment key={i}>{p}</Fragment>));

/** The Accessibility tab. Keyboard keys first, then what assistive technology gets. */
export default function A11yTab({ slug }: { slug: string }) {
  const d = A11Y[slug];
  if (!d) return null;
  return (
    <>
      <p>
        What people who use a keyboard or a screen reader get from this component, and what you need
        to do to keep it that way.
      </p>
      {d.keys.length > 0 && (
        <>
          <H2>Keyboard</H2>
          <div className="dx-table" role="group" aria-label="Keyboard" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Key</th>
                  <th scope="col">What it does</th>
                </tr>
              </thead>
              <tbody>
                {d.keys.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">
                      <kbd>{k}</kbd>
                    </th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      {d.keys.length === 0 && (
        <>
          <H2>Keyboard</H2>
          <p>
            This component is not interactive, so it has no keyboard behaviour and is skipped when
            people tab through the page.
          </p>
        </>
      )}
      <H2>Screen readers and good practice</H2>
      <ul>
        {d.notes.map((n) => (
          <li key={n}>{rich(n)}</li>
        ))}
      </ul>
    </>
  );
}
