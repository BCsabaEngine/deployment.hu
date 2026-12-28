import { I18N } from '~/config';

export const formatter: Intl.DateTimeFormat = new Intl.DateTimeFormat(I18N.language, {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

export const getFormattedDate = (date: Date): string => formatter.format(date);

export const trim = (str = '', ch?: string) => {
  let start = 0,
    end = str.length || 0;
  while (start < end && str[start] === ch) ++start;
  while (end > start && str[end - 1] === ch) --end;
  return start > 0 || end < str.length ? str.substring(start, end) : str;
};

// Function to format a number in thousands (K) or millions (M) format depending on its value
export const toUiAmount = (amount: number) => {
  if (!amount) return 0;

  let value: string;

  if (amount >= 1000000000) {
    const formattedNumber = (amount / 1000000000).toFixed(1);
    if (Number(formattedNumber) === parseInt(formattedNumber, 10)) value = parseInt(formattedNumber, 10) + 'B';
    else value = formattedNumber + 'B';
  } else if (amount >= 1000000) {
    const formattedNumber = (amount / 1000000).toFixed(1);
    if (Number(formattedNumber) === parseInt(formattedNumber, 10)) value = parseInt(formattedNumber, 10) + 'M';
    else value = formattedNumber + 'M';
  } else if (amount >= 1000) {
    const formattedNumber = (amount / 1000).toFixed(1);
    if (Number(formattedNumber) === parseInt(formattedNumber, 10)) value = parseInt(formattedNumber, 10) + 'K';
    else value = formattedNumber + 'K';
  } else value = Number(amount).toFixed(0);

  return value;
};

const isMergeable = (value: unknown): value is object =>
  Array.isArray(value) || (!!value && Object.getPrototypeOf(value) === Object.prototype);

// Deep merges plain objects and arrays (by index) into `target`. Values from the sources are copied, never
// shared, and an `undefined` one does not overwrite what is already there.
export const deepMerge = <T extends object>(target: T, ...sources: (object | undefined)[]): T => {
  const out = target as Record<string, unknown>;
  for (const source of sources) {
    for (const [key, value] of Object.entries(source ?? {})) {
      const current = out[key];
      if (isMergeable(value))
        out[key] = deepMerge(isMergeable(current) ? current : Array.isArray(value) ? [] : {}, value);
      else if (value !== undefined) out[key] = value;
    }
  }
  return target;
};
