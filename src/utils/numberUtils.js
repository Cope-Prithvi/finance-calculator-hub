// ── Indian number formatting ──────────────────────────────────────────────────
export function formatIndian(num) {
  if (!num && num !== 0) return '—';
  const n = Math.abs(Math.round(num));
  const sign = num < 0 ? '-' : '';
  const s = n.toString();
  if (s.length <= 3) return sign + s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  return sign + rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3;
}

export function formatCurrencyIndian(num, symbol = '₹') {
  if (isNaN(num)) return '—';
  return symbol + formatIndian(num);
}

// ── Amount in Words (Indian system) ──────────────────────────────────────────
const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
  'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
  'Seventeen', 'Eighteen', 'Nineteen'];
const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function twoDigits(n) {
  if (n < 20) return ones[n];
  return tens[Math.floor(n / 10)] + (n % 10 ? ' ' + ones[n % 10] : '');
}

function threeDigits(n) {
  if (n === 0) return '';
  if (n < 100) return twoDigits(n);
  return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + twoDigits(n % 100) : '');
}

export function numberToWords(num) {
  const n = Math.floor(Math.abs(num));
  if (n === 0) return 'Zero';
  
  const crore = Math.floor(n / 10000000);
  const lakh = Math.floor((n % 10000000) / 100000);
  const thousand = Math.floor((n % 100000) / 1000);
  const remainder = n % 1000;

  let words = '';
  if (crore) words += threeDigits(crore) + ' Crore ';
  if (lakh) words += twoDigits(lakh) + ' Lakh ';
  if (thousand) words += twoDigits(thousand) + ' Thousand ';
  if (remainder) words += threeDigits(remainder);

  return words.trim() + ' Rupees' + (num < 0 ? ' (Negative)' : '');
}

// ── Indian ↔ International conversion ────────────────────────────────────────
export function toIndianUnits(num) {
  const n = Math.abs(num);
  if (n >= 1e7) return { value: (n / 1e7).toFixed(4), unit: 'Crore', display: `${+(n / 1e7).toFixed(2)} Crore` };
  if (n >= 1e5) return { value: (n / 1e5).toFixed(4), unit: 'Lakh', display: `${+(n / 1e5).toFixed(2)} Lakh` };
  if (n >= 1e3) return { value: (n / 1e3).toFixed(4), unit: 'Thousand', display: `${+(n / 1e3).toFixed(2)} Thousand` };
  return { value: n.toFixed(4), unit: '', display: n.toString() };
}

export function toIntlUnits(num) {
  const n = Math.abs(num);
  if (n >= 1e9) return { value: (n / 1e9).toFixed(4), unit: 'Billion', display: `${+(n / 1e9).toFixed(2)} Billion` };
  if (n >= 1e6) return { value: (n / 1e6).toFixed(4), unit: 'Million', display: `${+(n / 1e6).toFixed(2)} Million` };
  if (n >= 1e3) return { value: (n / 1e3).toFixed(4), unit: 'Thousand', display: `${+(n / 1e3).toFixed(2)} Thousand` };
  return { value: n.toFixed(4), unit: '', display: n.toString() };
}

// Smart label for a raw number
export function smartLabel(num) {
  const n = Math.abs(num);
  if (n >= 1e7) return `₹${+(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${+(n / 1e5).toFixed(2)} L`;
  return `₹${formatIndian(n)}`;
}
