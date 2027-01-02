import { useEffect } from 'react';

let started = false;

/**
 * Fields show their focus ring only when someone reaches them with the keyboard. A click shows
 * only the stroke changing to the primary colour. A text field always counts as "keyboard focus"
 * to the browser, so this watches how the person last interacted and sets one CSS variable that
 * every field reads: the ring is switched off after a click or tap, and back on when Tab is pressed.
 */
export function startInputModality() {
  if (started || typeof document === 'undefined') return;
  started = true;
  const root = document.documentElement;
  document.addEventListener(
    'pointerdown',
    () => root.style.setProperty('--px-input-ring', '0 0 0 0 transparent'),
    true,
  );
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Tab') root.style.removeProperty('--px-input-ring');
    },
    true,
  );
}

/** Call once inside any component that shows a focus ring on a typing field. */
export function useInputModality() {
  useEffect(startInputModality, []);
}
