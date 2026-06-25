import { useState, useCallback } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatNumber } from '../utils/financeFormulas';
import { numberToWords, smartLabel } from '../utils/numberUtils';
import ResultActions from '../components/ResultActions';
import AdSlot from '../components/AdSlot';

export default function CAGRCalculator() {
  const [form, setForm] = useState({ initial: 100000, final: 250000, years: 5 });
  const [customRate, setCustomRate] = useState('');
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const initial = Number(form.initial);
  const final = Number(form.final);
  const years = Number(form.years);

  const cagr = initial > 0 && years > 0 ? (Math.pow(final / initial, 1 / years) - 1) * 100 : 0;
  const totalReturn = initial > 0 ? (((final - initial) / initial) * 100).toFixed(2) : '0';
  const isGain = final >= initial;

  // If user enters a custom CAGR %, calculate what final value would be
  const customFinal = customRate !== '' && initial > 0
    ? initial * Math.pow(1 + Number(customRate) / 100, years)
    : null;

  // Growth chart data
  const chartData = Array.from({ length: years + 1 }, (_, i) => {
    const point = { year: `Yr ${i}` };
    point['Actual Growth'] = Math.round(initial * Math.pow(final / initial, i / years));
    if (customRate !== '') point['Custom Rate'] = Math.round(initial * Math.pow(1 + Number(customRate) / 100, i));
    return point;
  });

  const getTextResult = useCallback(() =>
    `CAGR Calculator Result\n${'─'.repeat(30)}\nInitial Value: ₹${formatNumber(initial, 0)}\n(${numberToWords(initial)})\nFinal Value: ₹${formatNumber(final, 0)}\n(${numberToWords(final)})\nYears: ${years}\n\nCAGR: ${formatNumber(cagr, 2)}%\nTotal Return: ${totalReturn}%\nGain/Loss: ${isGain ? '+' : ''}₹${formatNumber(final - initial, 0)}`,
    [form, cagr, totalReturn, isGain, initial, final, years]);

  return (
    <div className="page-container animate-fade-in">
      <AdSlot type="banner" className="mb-6" />

      <div className="mb-6">
        <h1 className="page-title">CAGR Calculator</h1>
        <p className="page-subtitle">Calculate Compound Annual Growth Rate — or simulate growth at any custom rate</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-slate-900 dark:text-white">Investment Details</h2>

          <div>
            <label className="label-text mb-2 block">Initial Value (₹)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
              <input type="number" value={form.initial} onChange={e => set('initial', e.target.value)}
                className="input-field pl-7" placeholder="e.g. 100000" />
            </div>
            <p className="text-xs text-brand-600 dark:text-brand-400 mt-1">{numberToWords(initial)}</p>
          </div>

          <div>
            <label className="label-text mb-2 block">Final Value (₹)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
              <input type="number" value={form.final} onChange={e => set('final', e.target.value)}
                className="input-field pl-7" placeholder="e.g. 250000" />
            </div>
            <p className="text-xs text-brand-600 dark:text-brand-400 mt-1">{numberToWords(final)}</p>
          </div>

          <div>
            <label className="label-text mb-2 block">Number of Years</label>
            <input type="number" value={form.years} onChange={e => set('years', e.target.value)}
              className="input-field" min="1" step="0.5" />
            <input type="range" min="1" max="30" value={form.years}
              onChange={e => set('years', e.target.value)} className="w-full mt-2 accent-brand-600" />
          </div>

          {/* Custom rate simulator */}
          <div className="border-t border-slate-100 dark:border-slate-700 pt-4">
            <label className="label-text mb-2 block">Simulate at Custom CAGR % (optional)</label>
            <div className="relative">
              <input type="number" value={customRate} onChange={e => setCustomRate(e.target.value)}
                className="input-field pr-8" placeholder="e.g. 8.5, 12.75, 18.2" step="0.01" />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium">%</span>
            </div>
            {customRate !== '' && (
              <div className="mt-2 p-3 rounded-xl bg-brand-50 dark:bg-brand-950/40 text-sm">
                <span className="text-slate-500">At {customRate}% CAGR over {years} yrs: </span>
                <span className="font-bold text-brand-600 dark:text-brand-400">{smartLabel(customFinal)}</span>
                <p className="text-xs text-slate-400 mt-0.5">{numberToWords(Math.round(customFinal))}</p>
              </div>
            )}
            {customRate === '' && (
              <p className="text-xs text-slate-400 mt-1">Enter any decimal rate like 8.5%, 12.75%, 18.2%</p>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          <div className="card p-6 text-center">
            <p className="label-text mb-2">CAGR</p>
            <p className={`text-6xl font-bold font-display ${isGain ? 'text-brand-600 dark:text-brand-400' : 'text-red-500'}`}>
              {formatNumber(cagr, 2)}<span className="text-3xl">%</span>
            </p>
            <p className="text-sm text-slate-400 mt-1">per year</p>
          </div>

          <div className="card p-5 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Initial Investment</span>
              <span className="font-semibold">{smartLabel(initial)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Final Value</span>
              <span className="font-semibold">{smartLabel(final)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Absolute Return</span>
              <span className={`font-bold ${isGain ? 'text-green-600' : 'text-red-500'}`}>
                {isGain ? '+' : ''}{totalReturn}%
              </span>
            </div>
            <div className="flex justify-between text-sm border-t border-slate-100 dark:border-slate-700 pt-2">
              <span className="text-slate-500">Gain / Loss</span>
              <span className={`font-bold ${isGain ? 'text-green-600' : 'text-red-500'}`}>
                {isGain ? '+' : ''}{smartLabel(Math.abs(final - initial))}
              </span>
            </div>
          </div>

          <AdSlot type="sidebar" className="hidden md:flex" />
        </div>
      </div>

      {/* Growth Chart */}
      <div className="card p-6 mt-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">
          Growth Chart{customRate !== '' ? ` — Actual vs ${customRate}% Rate` : ''}
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={v => smartLabel(v).replace('₹', '')} />
            <Tooltip formatter={(v, n) => [smartLabel(v), n]} />
            <Line type="monotone" dataKey="Actual Growth" stroke="#14b8a6" strokeWidth={2.5} dot={false} />
            {customRate !== '' && (
              <Line type="monotone" dataKey="Custom Rate" stroke="#f97316" strokeWidth={2} dot={false} strokeDasharray="5 5" />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <AdSlot type="in-content" className="mt-6" />

      <div className="mt-4 flex justify-end">
        <ResultActions getTextResult={getTextResult} title="CAGR Calculator" />
      </div>
    </div>
  );
}
