import AdSlot from '../components/AdSlot';
import { useState, useCallback } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { calcCI, formatCurrency } from '../utils/financeFormulas';
import ResultActions from '../components/ResultActions';

const FREQ_OPTS = [
  { value: '1', label: 'Annually' },
  { value: '2', label: 'Semi-annually' },
  { value: '4', label: 'Quarterly' },
  { value: '12', label: 'Monthly' },
  { value: '365', label: 'Daily' },
];

export default function CompoundInterestCalculator() {
  const [form, setForm] = useState({ principal: 100000, rate: 10, time: 10, freq: '12' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const result = calcCI(Number(form.principal), Number(form.rate), Number(form.time), Number(form.freq));

  const simpleInterest = (Number(form.principal) * Number(form.rate) * Number(form.time)) / 100;

  const chartData = Array.from({ length: Number(form.time) }, (_, i) => {
    const ci = calcCI(Number(form.principal), Number(form.rate), i + 1, Number(form.freq));
    return {
      year: `Yr ${i + 1}`,
      'Compound Interest': Math.round(ci.amount),
      'Simple Interest': Math.round(Number(form.principal) + (Number(form.principal) * Number(form.rate) * (i + 1)) / 100),
    };
  });

  const getTextResult = useCallback(() =>
    `Compound Interest Result\n${'─'.repeat(30)}\nPrincipal: ${formatCurrency(form.principal)}\nRate: ${form.rate}% p.a.\nTime: ${form.time} years\nCompounding: ${FREQ_OPTS.find(o => o.value === form.freq)?.label}\n\nFinal Amount: ${formatCurrency(result.amount)}\nInterest Earned: ${formatCurrency(result.interest)}\nVs Simple Interest: ${formatCurrency(simpleInterest)}`,
    [form, result, simpleInterest]);

  return (
    <div className="page-container animate-fade-in">
      <AdSlot type="banner" className="mb-6" />
      <div className="mb-6">
        <h1 className="page-title">Compound Interest Calculator</h1>
        <p className="page-subtitle">See the power of compounding over time</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-slate-900 dark:text-white">Investment Details</h2>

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
            <input type="range" min="1" max="30" step="0.1" value={form.rate}
              onChange={e => set('rate', e.target.value)} className="w-full mt-2 accent-brand-600" />
          </div>

          <div>
            <label className="label-text mb-2 block">Time Period (Years)</label>
            <input type="number" value={form.time} onChange={e => set('time', e.target.value)} className="input-field" />
            <input type="range" min="1" max="50" value={form.time}
              onChange={e => set('time', e.target.value)} className="w-full mt-2 accent-brand-600" />
          </div>

          <div>
            <label className="label-text mb-2 block">Compounding Frequency</label>
            <select value={form.freq} onChange={e => set('freq', e.target.value)} className="input-field">
              {FREQ_OPTS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-6">
            <p className="label-text mb-1">Final Amount (CI)</p>
            <p className="highlight-value">{formatCurrency(result.amount)}</p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="result-card">
                <span className="label-text">Interest Earned</span>
                <span className="result-value text-xl text-green-600">{formatCurrency(result.interest)}</span>
              </div>
              <div className="result-card">
                <span className="label-text">Principal</span>
                <span className="result-value text-xl">{formatCurrency(form.principal)}</span>
              </div>
            </div>
          </div>

          <div className="card p-5">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">CI vs Simple Interest</p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Simple Interest</span>
                <span className="font-semibold">{formatCurrency(simpleInterest)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Compound Interest</span>
                <span className="font-semibold text-green-600">{formatCurrency(result.interest)}</span>
              </div>
              <div className="flex justify-between text-sm border-t border-slate-100 dark:border-slate-700 pt-2">
                <span className="text-slate-500">Extra Gain (CI)</span>
                <span className="font-bold text-brand-600">+{formatCurrency(result.interest - simpleInterest)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card p-6 mt-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Compound vs Simple Interest Growth</h3>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={chartData} margin={{ top: 10, right: 10, bottom: 5, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `₹${(v / 100000).toFixed(1)}L`} />
            <Tooltip formatter={v => formatCurrency(v)} />
            <Legend />
            <Line type="monotone" dataKey="Compound Interest" stroke="#14b8a6" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="Simple Interest" stroke="#94a3b8" strokeWidth={2} dot={false} strokeDasharray="5 5" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex justify-end">
        <ResultActions getTextResult={getTextResult} title="Compound Interest Calculator" />
      </div>
    </div>
  );
}
