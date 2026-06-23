import { useState, useCallback } from 'react';
import { calcMargin, formatCurrency, formatNumber } from '../utils/financeFormulas';
import ResultActions from '../components/ResultActions';

export default function MarginCalculator() {
  const [form, setForm] = useState({ cost: 500, selling: 750 });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const result = calcMargin(Number(form.cost), Number(form.selling));
  const isProfit = result.profit >= 0;

  const getTextResult = useCallback(() =>
    `Margin Calculator Result\n${'─'.repeat(30)}\nCost Price: ₹${form.cost}\nSelling Price: ₹${form.selling}\n\nProfit/Loss: ₹${result.profit.toFixed(2)}\nProfit Margin: ${formatNumber(result.margin, 2)}%\nMarkup: ${formatNumber(result.markup, 2)}%`,
    [form, result]);

  return (
    <div className="page-container animate-fade-in">
      <div className="mb-6">
        <h1 className="page-title">Margin Calculator</h1>
        <p className="page-subtitle">Calculate profit margin, markup and net profit</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-slate-900 dark:text-white">Price Details</h2>

          <div>
            <label className="label-text mb-2 block">Cost Price (₹)</label>
            <input type="number" value={form.cost} onChange={e => set('cost', e.target.value)} className="input-field" />
          </div>

          <div>
            <label className="label-text mb-2 block">Selling Price (₹)</label>
            <input type="number" value={form.selling} onChange={e => set('selling', e.target.value)} className="input-field" />
          </div>

          {/* Quick margin presets */}
          <div>
            <p className="label-text mb-2">Set Selling Price by Target Margin</p>
            <div className="flex flex-wrap gap-2">
              {[10, 20, 30, 50].map(m => (
                <button key={m} onClick={() => set('selling', (Number(form.cost) / (1 - m / 100)).toFixed(2))}
                  className="btn-secondary text-xs py-1.5 px-3">{m}% margin</button>
              ))}
            </div>
          </div>

          <div className={`rounded-xl p-4 ${isProfit ? 'bg-green-50 dark:bg-green-950/30' : 'bg-red-50 dark:bg-red-950/30'}`}>
            <p className={`text-sm font-semibold ${isProfit ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
              {isProfit ? '✅ Profitable' : '❌ At a Loss'}
            </p>
            <p className={`text-xs mt-1 ${isProfit ? 'text-green-600/70 dark:text-green-300/60' : 'text-red-600/70 dark:text-red-300/60'}`}>
              {isProfit
                ? `You earn ₹${result.profit.toFixed(2)} for every sale.`
                : `You lose ₹${Math.abs(result.profit).toFixed(2)} for every sale.`}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-6">
            <p className="label-text mb-1">Profit Margin</p>
            <p className={`text-5xl font-bold font-display ${isProfit ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
              {formatNumber(result.margin, 1)}<span className="text-3xl">%</span>
            </p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="result-card">
                <span className="label-text">Profit / Loss</span>
                <span className={`result-value text-xl ${isProfit ? 'text-green-600' : 'text-red-500'}`}>
                  {isProfit ? '+' : ''}₹{result.profit.toFixed(2)}
                </span>
              </div>
              <div className="result-card">
                <span className="label-text">Markup</span>
                <span className="result-value text-xl">{formatNumber(result.markup, 1)}%</span>
              </div>
            </div>
          </div>

          <div className="card p-5 space-y-3">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Key Differences</p>
            <div className="text-xs text-slate-500 dark:text-slate-400 space-y-2">
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-700/40">
                <span className="font-semibold text-slate-700 dark:text-slate-200">Margin</span> = (Profit / Selling Price) × 100
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-700/40">
                <span className="font-semibold text-slate-700 dark:text-slate-200">Markup</span> = (Profit / Cost Price) × 100
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <ResultActions getTextResult={getTextResult} title="Margin Calculator" />
      </div>
    </div>
  );
}
