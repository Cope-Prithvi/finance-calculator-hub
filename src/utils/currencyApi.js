const CACHE_KEY = 'currency_rates_cache';
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour

export const POPULAR_CURRENCIES = [
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', flag: '🇬🇧' },
  { code: 'INR', name: 'Indian Rupee', flag: '🇮🇳' },
  { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵' },
  { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺' },
  { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦' },
  { code: 'CHF', name: 'Swiss Franc', flag: '🇨🇭' },
  { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳' },
  { code: 'SGD', name: 'Singapore Dollar', flag: '🇸🇬' },
  { code: 'AED', name: 'UAE Dirham', flag: '🇦🇪' },
  { code: 'HKD', name: 'Hong Kong Dollar', flag: '🇭🇰' },
  { code: 'KRW', name: 'South Korean Won', flag: '🇰🇷' },
  { code: 'MYR', name: 'Malaysian Ringgit', flag: '🇲🇾' },
  { code: 'THB', name: 'Thai Baht', flag: '🇹🇭' },
  { code: 'NZD', name: 'New Zealand Dollar', flag: '🇳🇿' },
  { code: 'SEK', name: 'Swedish Krona', flag: '🇸🇪' },
  { code: 'NOK', name: 'Norwegian Krone', flag: '🇳🇴' },
  { code: 'BRL', name: 'Brazilian Real', flag: '🇧🇷' },
  { code: 'ZAR', name: 'South African Rand', flag: '🇿🇦' },
];

export async function fetchExchangeRates(base = 'USD') {
  const cached = getCachedRates(base);
  if (cached) return cached;

  try {
    const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${base}`);
    if (!res.ok) throw new Error('API error');
    const data = await res.json();
    const result = { rates: data.rates, timestamp: Date.now(), base };
    setCachedRates(base, result);
    return result;
  } catch {
    // Fallback static rates relative to USD
    const fallback = getFallbackRates(base);
    return { rates: fallback, timestamp: Date.now(), base, isFallback: true };
  }
}

function getCachedRates(base) {
  try {
    const raw = localStorage.getItem(`${CACHE_KEY}_${base}`);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (Date.now() - data.timestamp > CACHE_DURATION) return null;
    return data;
  } catch { return null; }
}

function setCachedRates(base, data) {
  try { localStorage.setItem(`${CACHE_KEY}_${base}`, JSON.stringify(data)); } catch {}
}

function getFallbackRates(base) {
  const usdRates = {
    USD: 1, EUR: 0.93, GBP: 0.79, INR: 83.5, JPY: 149.5,
    AUD: 1.53, CAD: 1.36, CHF: 0.90, CNY: 7.24, SGD: 1.34,
    AED: 3.67, HKD: 7.82, KRW: 1325, MYR: 4.72, THB: 35.6,
    NZD: 1.63, SEK: 10.4, NOK: 10.6, BRL: 5.0, ZAR: 18.6,
  };
  if (base === 'USD') return usdRates;
  const baseRate = usdRates[base] || 1;
  const result = {};
  for (const [code, rate] of Object.entries(usdRates)) {
    result[code] = rate / baseRate;
  }
  return result;
}

export function saveToRecent(key, data) {
  try {
    const recent = JSON.parse(localStorage.getItem('recent_calcs') || '[]');
    const entry = { key, data, timestamp: Date.now() };
    const filtered = recent.filter(r => r.key !== key);
    filtered.unshift(entry);
    localStorage.setItem('recent_calcs', JSON.stringify(filtered.slice(0, 20)));
  } catch {}
}

export function getRecentCalcs() {
  try { return JSON.parse(localStorage.getItem('recent_calcs') || '[]'); } catch { return []; }
}
