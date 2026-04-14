import cloneDeep from 'lodash/cloneDeep';
import pickBy from 'lodash/pickBy';

export function deepClone<T>(value: T): T {
  return cloneDeep(value);
}

export function omitEmpty<T extends Record<string, unknown>>(record: T): Partial<T> {
  return pickBy(record, (value) => {
    if (Array.isArray(value)) {
      return value.length > 0;
    }

    return value !== undefined && value !== null && value !== '';
  }) as Partial<T>;
}
