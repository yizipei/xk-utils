import moment, { MomentInput } from 'moment';

export type DateInput = MomentInput | null | undefined;

export interface DateRangeFormatOptions {
  pattern?: string;
  separator?: string;
  emptyText?: string;
}

const DEFAULT_DATE_TIME_PATTERN = 'YYYY-MM-DD HH:mm:ss';

export function formatDate(date: DateInput, pattern = DEFAULT_DATE_TIME_PATTERN): string {
  if (!date) {
    return '';
  }

  const parsed = moment(date);
  return parsed.isValid() ? parsed.format(pattern) : '';
}

export function formatDateRange(
  range: [DateInput, DateInput] | DateInput[],
  options: DateRangeFormatOptions = {}
): string {
  const { pattern = 'YYYY-MM-DD', separator = ' ~ ', emptyText = '' } = options;
  const [start, end] = range;

  if (!start || !end) {
    return emptyText;
  }

  const startText = formatDate(start, pattern);
  const endText = formatDate(end, pattern);

  if (!startText || !endText) {
    return emptyText;
  }

  return `${startText}${separator}${endText}`;
}

export function fromNow(date: DateInput): string {
  if (!date) {
    return '';
  }

  const parsed = moment(date);
  return parsed.isValid() ? parsed.fromNow() : '';
}

export function startOfDay(date: DateInput): string {
  if (!date) {
    return '';
  }

  const parsed = moment(date);
  return parsed.isValid() ? parsed.startOf('day').format(DEFAULT_DATE_TIME_PATTERN) : '';
}

export function endOfDay(date: DateInput): string {
  if (!date) {
    return '';
  }

  const parsed = moment(date);
  return parsed.isValid() ? parsed.endOf('day').format(DEFAULT_DATE_TIME_PATTERN) : '';
}
