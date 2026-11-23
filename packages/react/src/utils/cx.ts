type ClassValue = string | number | false | null | undefined;

/** Joins class names, skipping anything empty. cx('a', isOn && 'b') -> "a b" or "a". */
export function cx(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ');
}
