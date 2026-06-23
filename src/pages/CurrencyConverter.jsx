import { useState, useEffect, useCallback } from 'react';
import { ArrowLeftRight, RefreshCw, Clock, AlertCircle } from 'lucide-react';
import { fetchExchangeRates, POPULAR_CURRENCIES } from '../utils/currencyApi';
import ResultActions from '../components/ResultActions';

export default function CurrencyConverter() {
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('INR');
  const [amount, setAmount] = useState(1);
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [timestamp, setTimestamp] = useState(null);

  const loadRates = useCallback(async () => {
    setLoading(true);
    const data = await fetchExchangeRates(from);
    setRates(data.rates);
    setTimestamp(data.timestamp);
    setError(!!data.isFallback);
    setLoading(false);
  }, [from]);

  useEffect(() => { loadRates(); }, [loadRates]);

  const converted = rates ? (amount * (rates[to] || 1)).toFixed(4) : '—';
  const rate = rates ? (rates[to] || 1).toFixed(4) : '—';

  const swap = () => { setFrom(to); setTo(from); };

  const getTextResult = useCallback(() =>
    `Currency Conversion\n${'─'.repeat(30)}\n${amount} ${from} = ${converted} ${to}\nRate: 1 ${from} = ${rate} ${to}`,
    [amount, from, to, converted, rate]);

  const QUICK_PAIRS = [['USD', 'INR'], ['EUR', 'INR'], ['GBP', 'INR'], ['AED', 'INR'], ['USD', 'EUR'], ['USD', 'GBP']];

  return (
    <div className="page-container animate-fade-in">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="page-title">Currency Converter</h1>
          <p className="page-subtitle">Real-time exchange rates for 20+ currencies</p>
        </div>
        <button onClick={loadRates} disabled={loading}
          className="btn-secondary flex items-center gap-1.5 text-sm shrink-0">
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 text-sm mb-4">
          <AlertCircle size={16} />
          Using cached / fallback rates. Connect to internet for live rates.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6 space-y-5">
          {/* Amount */}
          <div>
            <label className="label-text mb-2 block">Amount</label>
            <input type="number" value={amount} onChange={e => setAmount(e.target.value)}
              className="input-field text-lg font-semibold" />
          </div>

          {/* From/To */}
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <label className="label-text mb-2 block">From</label>
              <select value={from} onChange={e => setFrom(e.target.value)} className="input-field">
                {POPULAR_CURRENCIES.map(c => (
                  <option key={c.code} value={c.code}>{c.flag} {c.code} – {c.name}</option>
                ))}
              </select>
            </div>
            <button onClick={swap}
              className="mt-6 p-2.5 rounded-xl bg-brand-100 dark:bg-brand-950/50 text-brand-600 hover:bg-brand-200 dark:hover:bg-brand-900 transition-colors shrink-0">
              <ArrowLeftRight size={18} />
            </button>
            <div className="flex-1">
              <label className="label-text mb-2 block">To</label>
              <select value={to} onChange={e => setTo(e.target.value)} className="input-field">
                {POPULAR_CURRENCIES.map(c => (
                  <option key={c.code} value={c.code}>{c.flag} {c.code} – {c.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick pairs */}
          <div>
            <p className="label-text mb-2">Quick Pairs</p>
            <div className="flex flex-wrap gap-2">
              {QUICK_PAIRS.map(([f, t]) => (
                <button key={`${f}-${t}`} onClick={() => { setFrom(f); setTo(t); }}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-colors font-medium ${from === f && to === t ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-brand-400'}`}>
                  {f}/{t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result */}
        <div className="space-y-4">
          <div className="card p-6">
            {loading ? (
              <div className="flex items-center gap-3 text-slate-400">
                <RefreshCw size={18} className="animate-spin" />
                <span>Fetching rates...</span>
              </div>
            ) : (
              <>
                <p className="label-text mb-2">Converted Amount</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-4xl font-bold font-display text-brand-600 dark:text-brand-400">{converted}</p>
                  <p className="text-xl font-semibold text-slate-500">{to}</p>
                </div>
                <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40 text-sm text-slate-600 dark:text-slate-300">
                  1 {from} = <span className="font-semibold">{rate} {to}</span>
                </div>
                <div className="mt-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40 text-sm text-slate-600 dark:text-slate-300">
                  1 {to} = <span className="font-semibold">{rates ? (1 / rates[to]).toFixed(4) : '—'} {from}</span>
                </div>
              </>
            )}
          </div>

          {/* Rate table */}
          <div className="card p-5">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">1 {from} in popular currencies</p>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {rates && POPULAR_CURRENCIES.filter(c => c.code !== from).slice(0, 10).map(c => (
                <div key={c.code} className="flex items-center justify-between text-sm py-1">
                  <span className="text-slate-500">{c.flag} {c.code}</span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-white">
                    {(rates[c.code] || 0).toFixed(3)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {timestamp && (
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Clock size={12} />
              Rates updated: {new Date(timestamp).toLocaleTimeString()}
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <ResultActions getTextResult={getTextResult} title="Currency Converter" />
      </div>
    </div>
  );
}
