import { useState, useCallback } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { calcEMI, formatCurrency, generateAmortization, formatNumber } from '../utils/financeFormulas';
import ResultActions from '../components/ResultActions';

const COLORS = ['#14b8a6', '#f97316'];

export default function EmiCalculator() {
  const [form, setForm] = useState({ principal: 1000000, rate: 8.5, tenure: 240 });
  const [tenureType, setTenureType] = useState('months');

  const tenureMonths = tenureType === 'years' ? form.tenure * 12 : form.tenure;
  const result = calcEMI(Number(form.principal), Number(form.rate), tenureMonths);
  const schedule = generateAmortization(Number(form.principal), Number(form.rate), tenureMonths);

  const pieData = [
    { name: 'Principal', value: Number(form.principal) },
    { name: 'Total Interest', value: Math.round(result.totalInterest) },
  ];

  const chartData = schedule.filter((_, i) => i % Math.max(1, Math.floor(schedule.length / 24)) === 0).map(r => ({
    month: r.month,
    Principal: Math.round(r.principal),
    Interest: Math.round(r.interest),
  }));

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const getTextResult = useCallback(() =>
    `EMI Calculator Result\n${'─'.repeat(30)}\nLoan Amount: ${formatCurrency(form.principal)}\nInterest Rate: ${form.rate}%\nTenure: ${tenureMonths} months\n\nMonthly EMI: ${formatCurrency(result.emi)}\nTotal Interest: ${formatCurrency(result.totalInterest)}\nTotal Payment: ${formatCurrency(result.totalPayment)}`,
    [form, result, tenureMonths]);

  return (
    <div className="page-container animate-fade-in">
      <div className="mb-6">
        <h1 className="page-title">EMI Calculator</h1>
        <p className="page-subtitle">Calculate your Equated Monthly Installment for any loan</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-slate-900 dark:text-white">Loan Details</h2>

          <div>
            <label className="label-text mb-2 block">Loan Amount</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-mono">₹</span>
              <input type="number" value={form.principal} onChange={e => set('principal', e.target.value)}
                className="input-field pl-7" placeholder="1000000" />
            </div>
            <input type="range" min="50000" max="10000000" step="50000" value={form.principal}
              onChange={e => set('principal', e.target.value)}
              className="w-full mt-2 accent-brand-600" />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>₹50K</span><span>₹1Cr</span>
            </div>
          </div>

          <div>
            <label className="label-text mb-2 block">Annual Interest Rate (%)</label>
            <input type="number" value={form.rate} onChange={e => set('rate', e.target.value)}
              className="input-field" step="0.1" placeholder="8.5" />
            <input type="range" min="1" max="30" step="0.1" value={form.rate}
              onChange={e => set('rate', e.target.value)}
              className="w-full mt-2 accent-brand-600" />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>1%</span><span>30%</span>
            </div>
          </div>

          <div>
            <label className="label-text mb-2 block">Loan Tenure</label>
            <div className="flex gap-2">
              <input type="number" value={form.tenure} onChange={e => set('tenure', e.target.value)}
                className="input-field flex-1" placeholder="240" />
              <select value={tenureType} onChange={e => setTenureType(e.target.value)}
                className="input-field w-28">
                <option value="months">Months</option>
                <option value="years">Years</option>
              </select>
            </div>
            <input type="range" min={tenureType === 'years' ? 1 : 12} max={tenureType === 'years' ? 30 : 360}
              value={form.tenure} onChange={e => set('tenure', e.target.value)}
              className="w-full mt-2 accent-brand-600" />
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          <div className="card p-6">
            <div className="text-center mb-4">
              <p className="label-text">Monthly EMI</p>
              <p className="highlight-value mt-1">{formatCurrency(result.emi)}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="result-card">
                <span className="label-text">Principal</span>
                <span className="result-value text-xl">{formatCurrency(form.principal)}</span>
              </div>
              <div className="result-card">
                <span className="label-text">Total Interest</span>
                <span className="result-value text-xl text-orange-500">{formatCurrency(result.totalInterest)}</span>
              </div>
              <div className="result-card col-span-2">
                <span className="label-text">Total Payment</span>
                <span className="result-value">{formatCurrency(result.totalPayment)}</span>
              </div>
            </div>
          </div>

          {/* Pie chart */}
          <div className="card p-4">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={3}>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip formatter={v => formatCurrency(v)} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-2">
              {pieData.map((d, i) => (
                <div key={d.name} className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: COLORS[i] }} />
                  {d.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Amortization Chart */}
      <div className="card p-6 mt-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Payment Breakdown Over Time</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={chartData} margin={{ top: 5, right: 10, bottom: 5, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} label={{ value: 'Month', position: 'insideBottom', offset: -2, fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
            <Tooltip formatter={(v, n) => [formatCurrency(v), n]} />
            <Bar dataKey="Principal" fill="#14b8a6" stackId="a" />
            <Bar dataKey="Interest" fill="#f97316" stackId="a" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex justify-end">
        <ResultActions getTextResult={getTextResult} title="EMI Calculator" />
      </div>
    </div>
  );
}
