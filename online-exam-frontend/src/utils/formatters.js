export const formatDate = (value, options = {}) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat('en', {
    month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', ...options,
  }).format(date);
};

export const formatNumber = (value, fallback = '0') =>
  value === null || value === undefined ? fallback : new Intl.NumberFormat('en').format(value);

export const formatPercent = (value) => `${Number(value || 0).toFixed(1)}%`;

export const toDateTimeInput = (value) => {
  if (!value) return '';
  const date = new Date(value);
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date - offset).toISOString().slice(0, 16);
};
