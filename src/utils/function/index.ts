import lodashDebounce from 'lodash/debounce';
import lodashThrottle from 'lodash/throttle';
import uniq from 'lodash/uniq';

export const debounce = lodashDebounce;
export const throttle = lodashThrottle;

export function uniqueArray<T>(value: T[]): T[] {
  return uniq(value);
}
