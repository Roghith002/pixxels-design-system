import { useMemo } from 'react';
import { Select, type SelectProps } from './Select';
import { COUNTRIES, Flag, type Country } from './countries';

export interface CountrySelectProps extends Omit<SelectProps, 'options'> {
  /** The countries to list. Defaults to a starter list. */
  countries?: Country[];
}

/** A select for choosing a country. Each option shows its flag. `value` is the two letter code, for example "IN". */
export function CountrySelect({
  countries = COUNTRIES,
  label = 'Country',
  placeholder = 'Select a country',
  ...rest
}: CountrySelectProps) {
  const options = useMemo(
    () =>
      countries.map((c) => ({
        value: c.code,
        label: c.name,
        leading: <Flag code={c.code} />,
      })),
    [countries],
  );
  return <Select {...rest} label={label} placeholder={placeholder} options={options} />;
}
