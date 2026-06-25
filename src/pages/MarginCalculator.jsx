import { useState, useCallback } from 'react';
import { calcMargin, formatNumber } from '../utils/financeFormulas';
import { numberToWords } from '../utils/numberUtils';
import ResultActions from '../components/ResultActions';
import AdSlot from '../components/AdSlot';

export default function MarginCalculator() {
  const [mode, setMode] = useState('cost-selling'); // cost-selling | cost-margin | selling-margin
  const [form, setForm] = useState({ cost: 500, selling: 750, margin: 33.33 });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  // Derive the third value based on mode
  let cost = Number(form.cost);
  let selling = Number(form.selling);
  let targetMargin = Number(form.margin);

  if (mode === 'cost-margin') {
    selling = targetMargin < 100 ? cost / (1 - targetMargin / 100) : 0;
  } else if (mode === 'selling-margin') {
    cost = selling * (1 - targetMargin / 100);
  }

  const result = selling > 0 ? calcMargin(cost, selling) : { profit: 0, margin: 0, markup: 0 };
  const isProfit = result.profit >= 0;

  const getTextResult = useCallback(() =>
    `Margin Calculator Result\n${'─'.repeat(30)}\nCost Price: ₹${cost.toFixed(2)}\nSelling Price: ₹${selling.toFixed(2)}\n\nProfit: ₹${result.profit.toFixed(2)}\nMargin: ${formatNumber(result.margin, 2)}%\nMarkup: ${formatNumber(result.markup, 2)}%`,
    [cost, selling, result]);

  return (
    <div className="page-container animate-fade-in">
      <AdSlot type="banner" className="mb-6" />

      <div className="mb-6">
        <h1 className="page-title">Margin Calculator</h1>
        <p className="page-subtitle">Calculate profit margin, markup — enter any two values to find the third</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="card p-6 space-y-5">
          <div>
            <p className="label-text mb-2">Calculation Mode</p>
            <div className="space-y-2">
              {[
                ['cost-selling',  'Cost + Selling Price → Margin'],
                ['cost-margin',   'Cost + Target Margin % → Selling Price'],
                ['selling-margin','Selling Price + Margin % → Cost'],
              ].map(([v, l]) => (
                <button key={v} onClick={() => setMode(v)}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${mode === v ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-brand-400'}`}>
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* Cost input */}
          {(mode === 'cost-selling' || mode === 'cost-margin') && (
            <div>
              <label className="label-text mb-2 block">Cost Price (₹)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
                <input type="number" value={form.cost} onChange={e => set('cost', e.target.value)}
                  className="input-field pl-7" step="0.01" />
              </div>
            </div>
          )}

          {/* Selling price input */}
          {(mode === 'cost-selling' || mode === 'selling-margin') && (
            <div>
              <label className="label-text mb-2 block">Selling Price (₹)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
                <input type="number" value={form.selling} onChange={e => set('selling', e.target.value)}
                  className="input-field pl-7" step="0.01" />
              </div>
            </div>
          )}

          {/* Margin % input */}
          {(mode === 'cost-margin' || mode === 'selling-margin') && (
            <div>
              <label className="label-text mb-2 block">Target Margin (%)</label>
              <div className="relative">
                <input type="number" value={form.margin} onChange={e => set('margin', e.target.value)}
                  className="input-field pr-8" step="0.01" placeholder="e.g. 25, 33.5, 40.75" />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium">%</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">Supports decimals: 8.5%, 12.75%, 33.33%</p>
            </div>
          )}

          {/* Selling cost in mode cost-selling: show derived */}
          {mode === 'cost-selling' && (
            <div className={`rounded-xl p-4 ${isProfit ? 'bg-green-50 dark:bg-green-950/30' : 'bg-red-50 dark:bg-red-950/30'}`}>
              <p className={`text-sm font-semibold ${isProfit ? 'text-green-700 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {isProfit ? '✅ Profitable' : '❌ At a Loss'}
              </p>
              <p className={`text-xs mt-1 ${isProfit ? 'text-green-600/70' : 'text-red-600/70'}`}>
                {isProfit
                  ? `You earn ₹${result.profit.toFixed(2)} per unit`
                  : `You lose ₹${Math.abs(result.profit).toFixed(2)} per unit`}
              </p>
            </div>
          )}

          {/* Quick margin presets */}
          <div>
            <p className="label-text mb-2">Quick Margin Presets</p>
            <div className="flex flex-wrap gap-2">
              {[10, 15, 20, 25, 30, 33.33, 40, 50].map(m => (
                <button key={m} onClick={() => {
                  set('margin', m);
                  if (mode === 'cost-selling') set('selling', (Number(form.cost) / (1 - m / 100)).toFixed(2));
                }}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-colors font-medium ${Number(form.margin) === m ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:border-brand-400'}`}>
                  {m}%
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          <div className="card p-6">
            <p className="label-text mb-1">Profit Margin</p>
            <p className={`text-5xl font-bold font-display ${isProfit ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
              {formatNumber(result.margin, 2)}<span className="text-3xl">%</span>
            </p>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="result-card">
                <span className="label-text">Cost Price</span>
                <span className="result-value text-xl">₹{cost.toFixed(2)}</span>
              </div>
              <div className="result-card">
                <span className="label-text">Selling Price</span>
                <span className="result-value text-xl">₹{selling.toFixed(2)}</span>
              </div>
              <div className="result-card">
                <span className="label-text">Profit / Loss</span>
                <span className={`result-value text-xl ${isProfit ? 'text-green-600' : 'text-red-500'}`}>
                  {isProfit ? '+' : ''}₹{result.profit.toFixed(2)}
                </span>
              </div>
              <div className="result-card">
                <span className="label-text">Markup</span>
                <span className="result-value text-xl">{formatNumber(result.markup, 2)}%</span>
              </div>
            </div>
          </div>

          {/* Margin vs Markup explainer */}
          <div className="card p-5 space-y-3">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Margin vs Markup</p>
            <div className="text-xs text-slate-500 dark:text-slate-400 space-y-2">
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-700/40">
                <span className="font-semibold text-slate-700 dark:text-slate-200">Margin</span>
                {' = (Profit ÷ Selling Price) × 100'}
                <span className="ml-2 text-brand-600 font-bold">= {formatNumber(result.margin, 2)}%</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-700/40">
                <span className="font-semibold text-slate-700 dark:text-slate-200">Markup</span>
                {' = (Profit ÷ Cost Price) × 100'}
                <span className="ml-2 text-brand-600 font-bold">= {formatNumber(result.markup, 2)}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AdSlot type="in-content" className="mt-6" />

      <div className="mt-4 flex justify-end">
        <ResultActions getTextResult={getTextResult} title="Margin Calculator" />
      </div>
    </div>
  );
}
