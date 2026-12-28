import { I18N } from '~/config';

const formatter = new Intl.DateTimeFormat(I18N.language, {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

export const getFormattedDate = (date: Date): string => formatter.format(date);

export const pagedTitle = (title: string, page: number) => (page > 1 ? `${title} – ${page}. oldal` : title);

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
