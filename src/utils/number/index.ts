export interface FormatMoneyOptions {
  precision?: number;
  prefix?: string;
  thousandSeparator?: string;
  decimalSeparator?: string;
  fallback?: string;
}

function normalizeNumber(value: string | number | null | undefined): number | null {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  const result = Number(value);
  return Number.isFinite(result) ? result : null;
}

export function formatMoney(
  value: string | number | null | undefined,
  options: FormatMoneyOptions = {}
): string {
  const {
    precision = 2,
    prefix = '',
    thousandSeparator = ',',
    decimalSeparator = '.',
    fallback = '--'
  } = options;
  const amount = normalizeNumber(value);

  if (amount === null) {
    return fallback;
  }

  const sign = amount < 0 ? '-' : '';
  const [integer, decimal = ''] = Math.abs(amount).toFixed(precision).split('.');
  const groupedInteger = integer.replace(/\B(?=(\d{3})+(?!\d))/g, thousandSeparator);
  const decimalText = precision > 0 ? `${decimalSeparator}${decimal}` : '';

  return `${sign}${prefix}${groupedInteger}${decimalText}`;
}

export function formatPercent(
  value: string | number | null | undefined,
  precision = 2,
  fallback = '--'
): string {
  const amount = normalizeNumber(value);

  if (amount === null) {
    return fallback;
  }

  return `${(amount * 100).toFixed(precision)}%`;
}
