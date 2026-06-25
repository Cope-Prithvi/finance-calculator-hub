import AdSlot from '../components/AdSlot';
import { useState, useCallback } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { calcIncomeTax, formatCurrency, formatNumber } from '../utils/financeFormulas';
import ResultActions from '../components/ResultActions';

export default function IncomeTaxCalculator() {
  const [form, setForm] = useState({ income: 1000000, deductions: 150000, regime: 'new' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const result = calcIncomeTax(Number(form.income), form.regime === 'old' ? Number(form.deductions) : 0);

  const chartData = result.breakup.map(b => ({
    slab: `${b.rate}%`,
    Tax: Math.round(b.tax),
  }));

  const getTextResult = useCallback(() =>
    `Income Tax Calculator Result\n${'─'.repeat(30)}\nGross Income: ${formatCurrency(form.income)}\nDeductions: ${formatCurrency(form.deductions)}\nRegime: ${form.regime === 'new' ? 'New Tax Regime' : 'Old Tax Regime'}\n\nTaxable Income: ${formatCurrency(result.taxableIncome)}\nIncome Tax: ${formatCurrency(result.tax)}\nHealth & Ed. Cess (4%): ${formatCurrency(result.cess)}\nTotal Tax Payable: ${formatCurrency(result.total)}\nEffective Rate: ${formatNumber(result.effectiveRate, 2)}%`,
    [form, result]);

  return (
    <div className="page-container animate-fade-in">
      <AdSlot type="banner" className="mb-6" />
      <div className="mb-6">
        <h1 className="page-title">Income Tax Calculator</h1>
        <p className="page-subtitle">Estimate your income tax as per India's FY 2024-25 tax slabs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-slate-900 dark:text-white">Tax Details</h2>
            <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 text-xs">
              {['new', 'old'].map(r => (
                <button key={r} onClick={() => set('regime', r)}
                  className={`px-3 py-1.5 font-medium capitalize transition-colors ${form.regime === r ? 'bg-brand-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'}`}>
                  {r} Regime
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="label-text mb-2 block">Annual Gross Income</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
              <input type="number" value={form.income} onChange={e => set('income', e.target.value)} className="input-field pl-7" />
            </div>
            <input type="range" min="0" max="10000000" step="50000" value={form.income}
              onChange={e => set('income', e.target.value)} className="w-full mt-2 accent-brand-600" />
            <div className="flex justify-between text-xs text-slate-400 mt-1"><span>₹0</span><span>₹1Cr</span></div>
          </div>

          {form.regime === 'old' && (
            <div>
              <label className="label-text mb-2 block">Total Deductions (80C, HRA etc.)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
                <input type="number" value={form.deductions} onChange={e => set('deductions', e.target.value)} className="input-field pl-7" />
              </div>
              <input type="range" min="0" max="500000" step="5000" value={form.deductions}
                onChange={e => set('deductions', e.target.value)} className="w-full mt-2 accent-brand-600" />
            </div>
          )}

          {/* Tax slab info */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-700/40 p-4">
            <p className="text-xs font-semibold text-slate-500 mb-2">NEW REGIME SLABS (FY 2024-25)</p>
            <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
              {[['Up to ₹3L', 'Nil'], ['₹3L – ₹6L', '5%'], ['₹6L – ₹9L', '10%'], ['₹9L – ₹12L', '15%'], ['₹12L – ₹15L', '20%'], ['Above ₹15L', '30%']].map(([s, r]) => (
                <div key={s} className="flex justify-between"><span>{s}</span><span className="font-medium">{r}</span></div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-6">
            <p className="label-text mb-1">Total Tax Payable</p>
            <p className="highlight-value text-purple-600 dark:text-purple-400">{formatCurrency(result.total)}</p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="result-card">
                <span className="label-text">Taxable Income</span>
                <span className="result-value text-xl">{formatCurrency(result.taxableIncome)}</span>
              </div>
              <div className="result-card">
                <span className="label-text">Effective Rate</span>
                <span className="result-value text-xl">{formatNumber(result.effectiveRate, 2)}%</span>
              </div>
              <div className="result-card">
                <span className="label-text">Income Tax</span>
                <span className="result-value text-xl">{formatCurrency(result.tax)}</span>
              </div>
              <div className="result-card">
                <span className="label-text">Cess (4%)</span>
                <span className="result-value text-xl">{formatCurrency(result.cess)}</span>
              </div>
            </div>
          </div>

          <div className="card p-4">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Monthly Take-Home</p>
            <p className="text-2xl font-bold text-green-600">{formatCurrency((Number(form.income) - result.total) / 12)}</p>
            <p className="text-xs text-slate-400 mt-0.5">Estimated (before PF, professional tax etc.)</p>
          </div>
        </div>
      </div>

      {chartData.length > 0 && (
        <div className="card p-6 mt-6">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Tax Slab Breakdown</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
              <XAxis dataKey="slab" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
              <Tooltip formatter={v => formatCurrency(v)} />
              <Bar dataKey="Tax" radius={[4, 4, 0, 0]}>
                {chartData.map((_, i) => <Cell key={i} fill={`hsl(${260 + i * 20}, 70%, 55%)`} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="mt-4 flex justify-end">
        <ResultActions getTextResult={getTextResult} title="Income Tax Calculator" />
      </div>
    </div>
  );
}
