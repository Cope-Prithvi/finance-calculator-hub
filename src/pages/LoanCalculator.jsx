import { useState, useCallback } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { calcEMI, formatCurrency } from '../utils/financeFormulas';
import ResultActions from '../components/ResultActions';

const COLORS = ['#6366f1', '#f43f5e'];

export default function LoanCalculator() {
  const [form, setForm] = useState({ amount: 500000, rate: 10.5, years: 5 });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const tenureMonths = Number(form.years) * 12;
  const result = calcEMI(Number(form.amount), Number(form.rate), tenureMonths);
  const pieData = [
    { name: 'Principal', value: Number(form.amount) },
    { name: 'Interest', value: Math.round(result.totalInterest) },
  ];

  const getTextResult = useCallback(() =>
    `Loan Calculator Result\n${'─'.repeat(30)}\nLoan Amount: ${formatCurrency(form.amount)}\nInterest Rate: ${form.rate}% p.a.\nLoan Period: ${form.years} years\n\nMonthly Payment: ${formatCurrency(result.emi)}\nTotal Interest: ${formatCurrency(result.totalInterest)}\nTotal Repayment: ${formatCurrency(result.totalPayment)}`,
    [form, result]);

  return (
    <div className="page-container animate-fade-in">
      <div className="mb-6">
        <h1 className="page-title">Loan Calculator</h1>
        <p className="page-subtitle">Calculate monthly payments and total cost of any loan</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-slate-900 dark:text-white">Loan Details</h2>

          <div>
            <label className="label-text mb-2 block">Loan Amount</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
              <input type="number" value={form.amount} onChange={e => set('amount', e.target.value)} className="input-field pl-7" />
            </div>
            <input type="range" min="10000" max="10000000" step="10000" value={form.amount}
              onChange={e => set('amount', e.target.value)} className="w-full mt-2 accent-brand-600" />
          </div>

          <div>
            <label className="label-text mb-2 block">Annual Interest Rate (%)</label>
            <input type="number" value={form.rate} onChange={e => set('rate', e.target.value)} className="input-field" step="0.1" />
            <input type="range" min="1" max="36" step="0.1" value={form.rate}
              onChange={e => set('rate', e.target.value)} className="w-full mt-2 accent-brand-600" />
          </div>

          <div>
            <label className="label-text mb-2 block">Loan Period (Years)</label>
            <input type="number" value={form.years} onChange={e => set('years', e.target.value)} className="input-field" />
            <input type="range" min="1" max="30" value={form.years}
              onChange={e => set('years', e.target.value)} className="w-full mt-2 accent-brand-600" />
          </div>

          {/* Quick loan types */}
          <div>
            <p className="label-text mb-2">Quick Presets</p>
            <div className="flex flex-wrap gap-2">
              {[['Home Loan', 3000000, 8.5, 20], ['Car Loan', 800000, 10, 5], ['Personal', 300000, 14, 3]].map(([n, a, r, y]) => (
                <button key={n} onClick={() => setForm({ amount: a, rate: r, years: y })}
                  className="btn-secondary text-xs py-1.5 px-3">{n}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-6">
            <p className="label-text mb-1">Monthly Payment</p>
            <p className="highlight-value">{formatCurrency(result.emi)}</p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="result-card">
                <span className="label-text">Total Interest</span>
                <span className="result-value text-xl text-rose-500">{formatCurrency(result.totalInterest)}</span>
              </div>
              <div className="result-card">
                <span className="label-text">Total Repayment</span>
                <span className="result-value text-xl">{formatCurrency(result.totalPayment)}</span>
              </div>
            </div>
          </div>

          <div className="card p-4">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Principal vs Interest</p>
            <ResponsiveContainer width="100%" height={190}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip formatter={v => formatCurrency(v)} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6">
              {pieData.map((d, i) => (
                <div key={d.name} className="flex items-center gap-1.5 text-xs">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} />
                  <span className="text-slate-600 dark:text-slate-300">{d.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <ResultActions getTextResult={getTextResult} title="Loan Calculator" />
      </div>
    </div>
  );
}
