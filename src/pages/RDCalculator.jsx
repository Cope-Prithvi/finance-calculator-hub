import AdSlot from '../components/AdSlot';
import { numberToWords } from '../utils/numberUtils';
import { useState, useCallback } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { calcRD, formatCurrency } from '../utils/financeFormulas';
import ResultActions from '../components/ResultActions';

export default function RDCalculator() {
  const [form, setForm] = useState({ monthly: 5000, rate: 6.5, months: 60 });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const result = calcRD(Number(form.monthly), Number(form.rate), Number(form.months));

  const chartData = Array.from({ length: Math.min(Number(form.months), 60) }, (_, i) => {
    const r = calcRD(Number(form.monthly), Number(form.rate), i + 1);
    return { month: i + 1, Deposits: Math.round(r.totalDeposits), Maturity: Math.round(r.maturity) };
  });

  const getTextResult = useCallback(() =>
    `RD Calculator Result\n${'─'.repeat(30)}\nMonthly Deposit: ${formatCurrency(form.monthly)}\nRate: ${form.rate}% p.a.\nTenure: ${form.months} months\n\nTotal Deposits: ${formatCurrency(result.totalDeposits)}\nInterest Earned: ${formatCurrency(result.interest)}\nMaturity Value: ${formatCurrency(result.maturity)}`,
    [form, result]);

  return (
    <div className="page-container animate-fade-in">
      <AdSlot type="banner" className="mb-6" />
      <div className="mb-6">
        <h1 className="page-title">RD Calculator</h1>
        <p className="page-subtitle">Calculate Recurring Deposit maturity value and interest</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-slate-900 dark:text-white">RD Details</h2>

          <div>
            <label className="label-text mb-2 block">Monthly Deposit</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
              <input type="number" value={form.monthly} onChange={e => set('monthly', e.target.value)} className="input-field pl-7" />
            </div>
            <input type="range" min="100" max="100000" step="100" value={form.monthly}
              onChange={e => set('monthly', e.target.value)} className="w-full mt-2 accent-brand-600" />
          </div>

          <div>
            <label className="label-text mb-2 block">Annual Interest Rate (%)</label>
            <input type="number" value={form.rate} onChange={e => set('rate', e.target.value)} className="input-field" step="0.1" />
            <input type="range" min="3" max="12" step="0.1" value={form.rate}
              onChange={e => set('rate', e.target.value)} className="w-full mt-2 accent-brand-600" />
          </div>

          <div>
            <label className="label-text mb-2 block">Tenure (Months)</label>
            <input type="number" value={form.months} onChange={e => set('months', e.target.value)} className="input-field" />
            <input type="range" min="6" max="120" value={form.months}
              onChange={e => set('months', e.target.value)} className="w-full mt-2 accent-brand-600" />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>6 mo</span><span>10 yrs</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-6">
            <p className="label-text mb-1">Maturity Value</p>
            <p className="highlight-value">{formatCurrency(result.maturity)}</p>
          <p className="text-xs text-slate-400 mt-1">{numberToWords(Math.round(result.maturity))}</p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="result-card">
                <span className="label-text">Total Deposits</span>
                <span className="result-value text-xl">{formatCurrency(result.totalDeposits)}</span>
              </div>
              <div className="result-card">
                <span className="label-text">Interest Earned</span>
                <span className="result-value text-xl text-orange-500">{formatCurrency(result.interest)}</span>
              </div>
            </div>
          </div>

          <div className="card p-5 space-y-3">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Summary</p>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Monthly Deposit</span>
              <span className="font-semibold">{formatCurrency(form.monthly)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Duration</span>
              <span className="font-semibold">{form.months} months ({(form.months / 12).toFixed(1)} yrs)</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Return on Investment</span>
              <span className="font-semibold text-brand-600">{((result.interest / result.totalDeposits) * 100).toFixed(2)}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="card p-6 mt-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Growth Over Time</h3>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} label={{ value: 'Month', position: 'insideBottom', offset: -2, fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
            <Tooltip formatter={v => formatCurrency(v)} />
            <Area type="monotone" dataKey="Deposits" stroke="#f97316" fill="#fed7aa44" strokeWidth={2} />
            <Area type="monotone" dataKey="Maturity" stroke="#14b8a6" fill="#99f6e044" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex justify-end">
        <ResultActions getTextResult={getTextResult} title="RD Calculator" />
      </div>
    </div>
  );
}
