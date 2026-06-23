import { useState, useCallback } from 'react';
import { calcCAGR, formatNumber } from '../utils/financeFormulas';
import ResultActions from '../components/ResultActions';

export default function CAGRCalculator() {
  const [form, setForm] = useState({ initial: 100000, final: 250000, years: 5 });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const result = calcCAGR(Number(form.initial), Number(form.final), Number(form.years));
  const totalReturn = (((Number(form.final) - Number(form.initial)) / Number(form.initial)) * 100).toFixed(2);

  const getTextResult = useCallback(() =>
    `CAGR Calculator Result\n${'─'.repeat(30)}\nInitial Value: ₹${form.initial}\nFinal Value: ₹${form.final}\nYears: ${form.years}\n\nCAGR: ${formatNumber(result.cagr, 2)}%\nTotal Return: ${totalReturn}%`,
    [form, result, totalReturn]);

  return (
    <div className="page-container animate-fade-in">
      <div className="mb-6">
        <h1 className="page-title">CAGR Calculator</h1>
        <p className="page-subtitle">Calculate the Compound Annual Growth Rate of any investment</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-slate-900 dark:text-white">Investment Details</h2>

          <div>
            <label className="label-text mb-2 block">Initial Value (₹)</label>
            <input type="number" value={form.initial} onChange={e => set('initial', e.target.value)} className="input-field" />
          </div>

          <div>
            <label className="label-text mb-2 block">Final Value (₹)</label>
            <input type="number" value={form.final} onChange={e => set('final', e.target.value)} className="input-field" />
          </div>

          <div>
            <label className="label-text mb-2 block">Number of Years</label>
            <input type="number" value={form.years} onChange={e => set('years', e.target.value)} className="input-field" />
            <input type="range" min="1" max="30" value={form.years}
              onChange={e => set('years', e.target.value)} className="w-full mt-2 accent-brand-600" />
          </div>

          <div className="rounded-xl bg-brand-50 dark:bg-brand-950/40 p-4 text-sm">
            <p className="font-semibold text-brand-700 dark:text-brand-400 mb-1">CAGR Formula</p>
            <p className="font-mono text-brand-600/80 dark:text-brand-300/70 text-xs">
              CAGR = (Final / Initial)^(1/n) - 1
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-6 text-center">
            <p className="label-text mb-2">CAGR</p>
            <p className="text-6xl font-bold font-display text-brand-600 dark:text-brand-400">
              {formatNumber(result.cagr, 2)}
              <span className="text-3xl">%</span>
            </p>
            <p className="text-sm text-slate-400 mt-2">per year</p>
          </div>

          <div className="card p-5 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Initial Investment</span>
              <span className="font-semibold">₹{Number(form.initial).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Final Value</span>
              <span className="font-semibold">₹{Number(form.final).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Absolute Return</span>
              <span className={`font-bold ${Number(form.final) >= Number(form.initial) ? 'text-green-600' : 'text-red-500'}`}>
                {Number(form.final) >= Number(form.initial) ? '+' : ''}{totalReturn}%
              </span>
            </div>
            <div className="flex justify-between text-sm border-t border-slate-100 dark:border-slate-700 pt-2">
              <span className="text-slate-500">Gain / Loss</span>
              <span className={`font-bold ${Number(form.final) >= Number(form.initial) ? 'text-green-600' : 'text-red-500'}`}>
                ₹{Math.abs(Number(form.final) - Number(form.initial)).toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <ResultActions getTextResult={getTextResult} title="CAGR Calculator" />
      </div>
    </div>
  );
}
