import { useState, useCallback, useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { calcEMI, formatCurrency } from '../utils/financeFormulas';
import { numberToWords, smartLabel, formatIndian } from '../utils/numberUtils';
import ResultActions from '../components/ResultActions';
import AdSlot from '../components/AdSlot';

const COLORS = ['#6366f1', '#f43f5e'];

function calcPrepaymentImpact(principal, annualRate, tenureMonths, prepayType, prepayAmount, prepayMonth) {
  const r = annualRate / 12 / 100;
  const { emi } = calcEMI(principal, annualRate, tenureMonths);
  
  let balance = principal;
  let totalInterest = 0;
  let month = 0;
  const originalEMI = emi;

  // Original totals
  const origTotal = emi * tenureMonths;
  const origInterest = origTotal - principal;

  // With prepayment
  let newBalance = principal;
  let newInterest = 0;
  let newMonths = 0;
  let extraEMI = prepayType === 'extra-emi' ? prepayAmount : 0;
  let lumpSum = (prepayType === 'lump-sum' || prepayType === 'part') ? prepayAmount : 0;
  let lumpSumApplied = false;

  while (newBalance > 0.01 && newMonths < tenureMonths * 2) {
    newMonths++;
    const interest = newBalance * r;
    newInterest += interest;
    let payment = emi + extraEMI;
    
    if (!lumpSumApplied && lumpSum > 0 && newMonths >= prepayMonth) {
      payment += lumpSum;
      lumpSumApplied = true;
    }
    
    newBalance -= (payment - interest);
    if (newBalance < 0) newBalance = 0;
  }

  return {
    originalEMI,
    originalMonths: tenureMonths,
    originalInterest: origInterest,
    originalTotal: origTotal,
    newEMI: emi + extraEMI,
    newMonths,
    newInterest,
    newTotal: newInterest + principal,
    interestSaved: origInterest - newInterest,
    monthsSaved: tenureMonths - newMonths,
  };
}

const PRESETS = [
  ['Home Loan', 5000000, 8.5, 20],
  ['Car Loan', 800000, 10, 5],
  ['Personal', 300000, 14, 3],
  ['Business', 10000000, 12, 7],
];

export default function LoanCalculator() {
  const [form, setForm] = useState({ amount: 2500000, rate: 8.5, years: 20 });
  const [prepay, setPrepay] = useState({ enabled: false, type: 'lump-sum', amount: 100000, month: 12 });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const setP = (k, v) => setPrepay(p => ({ ...p, [k]: v }));

  const tenureMonths = Number(form.years) * 12;
  const result = calcEMI(Number(form.amount), Number(form.rate), tenureMonths);
  
  const prepayResult = useMemo(() => {
    if (!prepay.enabled || !prepay.amount) return null;
    return calcPrepaymentImpact(
      Number(form.amount), Number(form.rate), tenureMonths,
      prepay.type, Number(prepay.amount), Number(prepay.month)
    );
  }, [form, tenureMonths, prepay]);

  const pieData = [
    { name: 'Principal', value: Number(form.amount) },
    { name: 'Total Interest', value: Math.round(result.totalInterest) },
  ];

  // Chart data comparing with/without prepayment
  const chartData = useMemo(() => {
    if (!prepayResult) return [];
    return Array.from({ length: Math.max(prepayResult.originalMonths, prepayResult.newMonths) }, (_, i) => {
      const m = i + 1;
      return {
        month: m,
        'Without Prepayment': m <= prepayResult.originalMonths ? Math.round(prepayResult.originalTotal - (prepayResult.originalEMI * m)) : null,
        'With Prepayment': m <= prepayResult.newMonths ? Math.round(Math.max(0, Number(form.amount) - ((prepayResult.newEMI) * m) + (prepayResult.newInterest / prepayResult.newMonths * m))) : null,
      };
    }).filter((_, i) => i % Math.max(1, Math.floor(Math.max(prepayResult.originalMonths, prepayResult.newMonths) / 20)) === 0);
  }, [prepayResult, form.amount]);

  const getTextResult = useCallback(() => {
    let text = `Loan Calculator Result\n${'─'.repeat(30)}\nLoan Amount: ${formatCurrency(form.amount)}\n(${numberToWords(form.amount)})\nInterest Rate: ${form.rate}% p.a.\nLoan Period: ${form.years} years\n\nMonthly EMI: ${formatCurrency(result.emi)}\nTotal Interest: ${formatCurrency(result.totalInterest)}\nTotal Repayment: ${formatCurrency(result.totalPayment)}`;
    if (prepayResult) {
      text += `\n\nWith Prepayment:\nInterest Saved: ${formatCurrency(prepayResult.interestSaved)}\nTenure Reduced: ${prepayResult.monthsSaved} months`;
    }
    return text;
  }, [form, result, prepayResult]);

  return (
    <div className="page-container animate-fade-in">
      {/* Header Ad */}
      <AdSlot type="banner" className="mb-6" />

      <div className="mb-6">
        <h1 className="page-title">Loan Calculator</h1>
        <p className="page-subtitle">EMI, prepayment analysis, interest savings — all in one place</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: Inputs */}
        <div className="space-y-5">
          <div className="card p-6 space-y-5">
            <h2 className="font-semibold text-slate-900 dark:text-white">Loan Details</h2>

            <div>
              <label className="label-text mb-2 block">Loan Amount</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
                <input type="number" value={form.amount} onChange={e => set('amount', e.target.value)}
                  className="input-field pl-7" placeholder="Enter any amount" />
              </div>
              <p className="text-xs text-brand-600 dark:text-brand-400 mt-1 font-medium">
                {smartLabel(Number(form.amount))} · {numberToWords(Number(form.amount))}
              </p>
              {/* Quick amount buttons */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {[[500000,'5L'],[1000000,'10L'],[2500000,'25L'],[5000000,'50L'],[10000000,'1Cr'],[50000000,'5Cr'],[100000000,'10Cr']].map(([v,l]) => (
                  <button key={l} onClick={() => set('amount', v)}
                    className={`text-xs px-2.5 py-1 rounded-lg border transition-colors ${Number(form.amount) === v ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:border-brand-400'}`}>
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label-text mb-2 block">Annual Interest Rate (%)</label>
              <input type="number" value={form.rate} onChange={e => set('rate', e.target.value)}
                className="input-field" step="0.1" />
              <input type="range" min="1" max="36" step="0.1" value={form.rate}
                onChange={e => set('rate', e.target.value)} className="w-full mt-2 accent-brand-600" />
              <div className="flex justify-between text-xs text-slate-400 mt-1"><span>1%</span><span>36%</span></div>
            </div>

            <div>
              <label className="label-text mb-2 block">Loan Period (Years)</label>
              <input type="number" value={form.years} onChange={e => set('years', e.target.value)}
                className="input-field" />
              <input type="range" min="1" max="30" value={form.years}
                onChange={e => set('years', e.target.value)} className="w-full mt-2 accent-brand-600" />
            </div>

            <div>
              <p className="label-text mb-2">Quick Presets</p>
              <div className="flex flex-wrap gap-2">
                {PRESETS.map(([n, a, r, y]) => (
                  <button key={n} onClick={() => setForm({ amount: a, rate: r, years: y })}
                    className="btn-secondary text-xs py-1.5 px-3">{n}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Prepayment Section */}
          <div className="card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-slate-900 dark:text-white">Prepayment Options</h2>
              <button onClick={() => setP('enabled', !prepay.enabled)}
                className={`relative w-11 h-6 rounded-full transition-colors ${prepay.enabled ? 'bg-brand-600' : 'bg-slate-300 dark:bg-slate-600'}`}>
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${prepay.enabled ? 'translate-x-5' : ''}`} />
              </button>
            </div>

            {prepay.enabled && (
              <div className="space-y-4 animate-fade-in">
                <div>
                  <label className="label-text mb-2 block">Prepayment Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[['lump-sum','Lump Sum'],['part','Part Prepayment'],['extra-emi','Extra EMI'],['regular','Regular Extra']].map(([v,l]) => (
                      <button key={v} onClick={() => setP('type', v)}
                        className={`py-2 px-3 rounded-xl text-xs font-medium border transition-colors ${prepay.type === v ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-brand-400'}`}>
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="label-text mb-2 block">
                    {prepay.type === 'extra-emi' ? 'Extra Monthly EMI (₹)' : 'Prepayment Amount (₹)'}
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
                    <input type="number" value={prepay.amount} onChange={e => setP('amount', e.target.value)}
                      className="input-field pl-7" />
                  </div>
                  <p className="text-xs text-brand-600 dark:text-brand-400 mt-1">{numberToWords(Number(prepay.amount))}</p>
                </div>

                {(prepay.type === 'lump-sum' || prepay.type === 'part') && (
                  <div>
                    <label className="label-text mb-2 block">Prepayment After Month</label>
                    <input type="number" value={prepay.month} onChange={e => setP('month', e.target.value)}
                      className="input-field" min="1" max={tenureMonths} />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Results */}
        <div className="space-y-4">
          <div className="card p-6">
            <p className="label-text mb-1">Monthly EMI</p>
            <p className="highlight-value">{formatCurrency(result.emi)}</p>
            <p className="text-xs text-slate-400 mt-1">{numberToWords(Math.round(result.emi))}</p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="result-card">
                <span className="label-text">Principal</span>
                <span className="result-value text-xl">{smartLabel(Number(form.amount))}</span>
              </div>
              <div className="result-card">
                <span className="label-text">Total Interest</span>
                <span className="result-value text-xl text-rose-500">{smartLabel(result.totalInterest)}</span>
              </div>
              <div className="result-card col-span-2">
                <span className="label-text">Total Repayment</span>
                <span className="result-value">{formatCurrency(result.totalPayment)}</span>
                <span className="text-xs text-slate-400">{numberToWords(Math.round(result.totalPayment))}</span>
              </div>
            </div>
          </div>

          {/* Prepayment Impact */}
          {prepayResult && (
            <div className="card p-6 border-brand-200 dark:border-brand-800 bg-brand-50/50 dark:bg-brand-950/20">
              <p className="font-semibold text-brand-700 dark:text-brand-400 mb-3">💡 Prepayment Impact</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="result-card bg-green-50 dark:bg-green-950/30">
                  <span className="label-text text-green-600">Interest Saved</span>
                  <span className="result-value text-xl text-green-600">{smartLabel(prepayResult.interestSaved)}</span>
                </div>
                <div className="result-card bg-green-50 dark:bg-green-950/30">
                  <span className="label-text text-green-600">Tenure Reduced</span>
                  <span className="result-value text-xl text-green-600">{prepayResult.monthsSaved} mo</span>
                </div>
                <div className="result-card">
                  <span className="label-text">New Tenure</span>
                  <span className="result-value text-xl">{prepayResult.newMonths} mo</span>
                </div>
                <div className="result-card">
                  <span className="label-text">New Total Cost</span>
                  <span className="result-value text-xl">{smartLabel(prepayResult.newTotal)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Pie Chart */}
          <div className="card p-4">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Principal vs Interest</p>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} dataKey="value" paddingAngle={3}>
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

      {/* In-content Ad */}
      <AdSlot type="in-content" className="my-6" />

      {/* Prepayment comparison chart */}
      {prepayResult && chartData.length > 0 && (
        <div className="card p-6 mt-2">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Loan Balance: With vs Without Prepayment</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} label={{ value: 'Month', position: 'insideBottom', offset: -2, fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={v => smartLabel(v).replace('₹','')} />
              <Tooltip formatter={v => formatCurrency(v)} />
              <Legend />
              <Line type="monotone" dataKey="Without Prepayment" stroke="#f43f5e" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="With Prepayment" stroke="#14b8a6" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="mt-4 flex justify-end">
        <ResultActions getTextResult={getTextResult} title="Loan Calculator" />
      </div>
    </div>
  );
}
