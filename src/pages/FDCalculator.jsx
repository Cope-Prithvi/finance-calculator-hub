import AdSlot from '../components/AdSlot';
import { numberToWords } from '../utils/numberUtils';
import { useState, useCallback } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { calcFD, formatCurrency } from '../utils/financeFormulas';
import ResultActions from '../components/ResultActions';

export default function FDCalculator() {
  const [form, setForm] = useState({ principal: 100000, rate: 7, years: 5, freq: '4' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const result = calcFD(Number(form.principal), Number(form.rate), Number(form.years), Number(form.freq));

  const chartData = Array.from({ length: Number(form.years) }, (_, i) => {
    const r = calcFD(Number(form.principal), Number(form.rate), i + 1, Number(form.freq));
    return { year: `Yr ${i + 1}`, Principal: Number(form.principal), Interest: Math.round(r.interest) };
  });

  const FREQ_LABELS = { '1': 'Annually', '2': 'Half-yearly', '4': 'Quarterly', '12': 'Monthly' };

  const getTextResult = useCallback(() =>
    `FD Calculator Result\n${'─'.repeat(30)}\nPrincipal: ${formatCurrency(form.principal)}\nInterest Rate: ${form.rate}% p.a.\nPeriod: ${form.years} years\nCompounding: ${FREQ_LABELS[form.freq]}\n\nMaturity Amount: ${formatCurrency(result.maturity)}\nInterest Earned: ${formatCurrency(result.interest)}`,
    [form, result]);

  return (
    <div className="page-container animate-fade-in">
      <AdSlot type="banner" className="mb-6" />
      <div className="mb-6">
        <h1 className="page-title">FD Calculator</h1>
        <p className="page-subtitle">Calculate Fixed Deposit maturity amount and interest earned</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-slate-900 dark:text-white">FD Details</h2>

          <div>
            <label className="label-text mb-2 block">Principal Amount</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
              <input type="number" value={form.principal} onChange={e => set('principal', e.target.value)} className="input-field pl-7" />
            </div>
            <input type="range" min="1000" max="10000000" step="1000" value={form.principal}
              onChange={e => set('principal', e.target.value)} className="w-full mt-2 accent-brand-600" />
          </div>

          <div>
            <label className="label-text mb-2 block">Annual Interest Rate (%)</label>
            <input type="number" value={form.rate} onChange={e => set('rate', e.target.value)} className="input-field" step="0.1" />
            <input type="range" min="3" max="15" step="0.1" value={form.rate}
              onChange={e => set('rate', e.target.value)} className="w-full mt-2 accent-brand-600" />
          </div>

          <div>
            <label className="label-text mb-2 block">Time Period (Years)</label>
            <input type="number" value={form.years} onChange={e => set('years', e.target.value)} className="input-field" />
            <input type="range" min="1" max="30" value={form.years}
              onChange={e => set('years', e.target.value)} className="w-full mt-2 accent-brand-600" />
          </div>

          <div>
            <label className="label-text mb-2 block">Compounding Frequency</label>
            <select value={form.freq} onChange={e => set('freq', e.target.value)} className="input-field">
              <option value="1">Annually</option>
              <option value="2">Half-yearly</option>
              <option value="4">Quarterly</option>
              <option value="12">Monthly</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-6">
            <p className="label-text mb-1">Maturity Amount</p>
            <p className="highlight-value">{formatCurrency(result.maturity)}</p>
            <p className="text-xs text-slate-400 mt-1">{numberToWords(Math.round(result.maturity))}</p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="result-card">
                <span className="label-text">Principal</span>
                <span className="result-value text-xl">{formatCurrency(form.principal)}</span>
              </div>
              <div className="result-card">
                <span className="label-text">Interest Earned</span>
                <span className="result-value text-xl text-purple-600">{formatCurrency(result.interest)}</span>
              </div>
            </div>
          </div>

          <div className="card p-5">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Growth Summary</p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Effective Return</span>
                <span className="font-semibold text-brand-600">{((result.interest / Number(form.principal)) * 100).toFixed(2)}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Per Year Interest</span>
                <span className="font-semibold">{formatCurrency(result.interest / Number(form.years))}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Compounding</span>
                <span className="font-semibold">{FREQ_LABELS[form.freq]}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card p-6 mt-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Year-by-Year Growth</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
            <Tooltip formatter={v => formatCurrency(v)} />
            <Bar dataKey="Principal" fill="#a78bfa" stackId="a" />
            <Bar dataKey="Interest" fill="#14b8a6" stackId="a" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex justify-end">
        <ResultActions getTextResult={getTextResult} title="FD Calculator" />
      </div>
    </div>
  );
}
