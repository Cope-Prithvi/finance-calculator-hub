import AdSlot from '../components/AdSlot';
import { numberToWords } from '../utils/numberUtils';
import { useCallback } from 'react';
import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { calcSIP, formatCurrency, generateSIPGrowth } from '../utils/financeFormulas';
import ResultActions from '../components/ResultActions';

export default function SipCalculator() {
  const [form, setForm] = useState({ monthly: 5000, rate: 12, years: 10 });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const result = calcSIP(Number(form.monthly), Number(form.rate), Number(form.years));
  const chartData = generateSIPGrowth(Number(form.monthly), Number(form.rate), Number(form.years));
  const wealthRatio = ((result.total / result.invested) * 100 - 100).toFixed(1);

  const getTextResult = useCallback(() =>
    `SIP Calculator Result\n${'─'.repeat(30)}\nMonthly Investment: ${formatCurrency(form.monthly)}\nExpected Return: ${form.rate}% p.a.\nPeriod: ${form.years} years\n\nTotal Invested: ${formatCurrency(result.invested)}\nEstimated Returns: ${formatCurrency(result.returns)}\nTotal Value: ${formatCurrency(result.total)}\nWealth Gain: ${wealthRatio}%`,
    [form, result, wealthRatio]);

  return (
    <div className="page-container animate-fade-in">
      <AdSlot type="banner" className="mb-6" />
      <div className="mb-6">
        <h1 className="page-title">SIP Calculator</h1>
        <p className="page-subtitle">Plan your systematic investment and see how wealth grows</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-slate-900 dark:text-white">Investment Details</h2>

          <div>
            <label className="label-text mb-2 block">Monthly Investment</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
              <input type="number" value={form.monthly} onChange={e => set('monthly', e.target.value)}
                className="input-field pl-7" />
            </div>
            <input type="range" min="500" max="100000" step="500" value={form.monthly}
              onChange={e => set('monthly', e.target.value)} className="w-full mt-2 accent-brand-600" />
            <div className="flex justify-between text-xs text-slate-400 mt-1"><span>₹500</span><span>₹1L</span></div>
          </div>

          <div>
            <label className="label-text mb-2 block">Expected Annual Return (%)</label>
            <input type="number" value={form.rate} onChange={e => set('rate', e.target.value)}
              className="input-field" step="0.5" />
            <input type="range" min="1" max="30" step="0.5" value={form.rate}
              onChange={e => set('rate', e.target.value)} className="w-full mt-2 accent-brand-600" />
            <div className="flex justify-between text-xs text-slate-400 mt-1"><span>1%</span><span>30%</span></div>
          </div>

          <div>
            <label className="label-text mb-2 block">Investment Period (Years)</label>
            <input type="number" value={form.years} onChange={e => set('years', e.target.value)}
              className="input-field" />
            <input type="range" min="1" max="40" value={form.years}
              onChange={e => set('years', e.target.value)} className="w-full mt-2 accent-brand-600" />
            <div className="flex justify-between text-xs text-slate-400 mt-1"><span>1 yr</span><span>40 yrs</span></div>
          </div>

          {/* Wealth ratio badge */}
          <div className="bg-brand-50 dark:bg-brand-950/40 rounded-xl p-4 flex items-center justify-between">
            <span className="text-sm text-slate-600 dark:text-slate-300">Wealth Gain</span>
            <span className="text-lg font-bold text-brand-600 dark:text-brand-400">+{wealthRatio}%</span>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          <div className="card p-6">
            <p className="label-text mb-1">Total Corpus Value</p>
            <p className="highlight-value">{formatCurrency(result.total)}</p>
            <p className="text-xs text-slate-400 mt-1">{numberToWords(Math.round(result.total))}</p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="result-card">
                <span className="label-text">Invested</span>
                <span className="result-value text-xl">{formatCurrency(result.invested)}</span>
              </div>
              <div className="result-card">
                <span className="label-text">Returns</span>
                <span className="result-value text-xl text-green-600">{formatCurrency(result.returns)}</span>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="card p-5">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Investment vs Returns</p>
            <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden flex">
              <div className="bg-brand-500 h-full transition-all duration-700 rounded-l-full"
                style={{ width: `${(result.invested / result.total) * 100}%` }} />
              <div className="bg-green-500 h-full flex-1 rounded-r-full" />
            </div>
            <div className="flex justify-between text-xs text-slate-400 mt-2">
              <span>Invested {((result.invested / result.total) * 100).toFixed(0)}%</span>
              <span>Returns {((result.returns / result.total) * 100).toFixed(0)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Growth chart */}
      <div className="card p-6 mt-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Wealth Growth Over Time</h3>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={chartData} margin={{ top: 10, right: 10, bottom: 5, left: 10 }}>
            <defs>
              <linearGradient id="invested" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="returns" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `₹${(v / 100000).toFixed(0)}L`} />
            <Tooltip formatter={v => formatCurrency(v)} />
            <Legend />
            <Area type="monotone" dataKey="invested" name="Invested" stroke="#14b8a6" fill="url(#invested)" strokeWidth={2} />
            <Area type="monotone" dataKey="total" name="Total Value" stroke="#22c55e" fill="url(#returns)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex justify-end">
        <ResultActions getTextResult={getTextResult} title="SIP Calculator" />
      </div>
    </div>
  );
}
