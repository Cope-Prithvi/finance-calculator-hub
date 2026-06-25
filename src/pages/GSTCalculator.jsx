import AdSlot from '../components/AdSlot';
import { useState, useCallback } from 'react';
import { calcGST, formatCurrency, formatNumber } from '../utils/financeFormulas';
import ResultActions from '../components/ResultActions';

const GST_RATES = [3, 5, 12, 18, 28];

export default function GSTCalculator() {
  const [form, setForm] = useState({ amount: 10000, rate: 18 });
  const [mode, setMode] = useState('exclusive'); // exclusive = add GST, inclusive = extract GST
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const result = calcGST(Number(form.amount), Number(form.rate), mode === 'inclusive');
  const cgst = result.gst / 2;
  const sgst = result.gst / 2;

  const getTextResult = useCallback(() =>
    `GST Calculator Result\n${'─'.repeat(30)}\nAmount: ${formatCurrency(form.amount)}\nGST Rate: ${form.rate}%\nMode: ${mode === 'exclusive' ? 'GST Exclusive' : 'GST Inclusive'}\n\nBase Amount: ${formatCurrency(result.base)}\nCGST (${form.rate / 2}%): ${formatCurrency(cgst)}\nSGST (${form.rate / 2}%): ${formatCurrency(sgst)}\nTotal GST: ${formatCurrency(result.gst)}\nTotal Amount: ${formatCurrency(result.total)}`,
    [form, result, mode, cgst, sgst]);

  return (
    <div className="page-container animate-fade-in">
      <AdSlot type="banner" className="mb-6" />
      <div className="mb-6">
        <h1 className="page-title">GST Calculator</h1>
        <p className="page-subtitle">Calculate GST amount, CGST, SGST and total value</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-slate-900 dark:text-white">GST Details</h2>

          {/* Mode toggle */}
          <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
            {['exclusive', 'inclusive'].map(m => (
              <button key={m} onClick={() => setMode(m)}
                className={`flex-1 py-2.5 text-sm font-medium transition-colors ${mode === m ? 'bg-brand-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'}`}>
                {m === 'exclusive' ? 'Add GST' : 'Extract GST'}
              </button>
            ))}
          </div>

          <div>
            <label className="label-text mb-2 block">
              {mode === 'exclusive' ? 'Original Amount (before GST)' : 'Total Amount (with GST)'}
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
              <input type="number" value={form.amount} onChange={e => set('amount', e.target.value)} className="input-field pl-7" />
            </div>
          </div>

          <div>
            <label className="label-text mb-2 block">GST Rate (%)</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {GST_RATES.map(r => (
                <button key={r} onClick={() => set('rate', r)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${Number(form.rate) === r ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-brand-400'}`}>
                  {r}%
                </button>
              ))}
            </div>
            <input type="number" value={form.rate} onChange={e => set('rate', e.target.value)} className="input-field" step="0.5" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-6">
            <p className="label-text mb-1">Total GST Amount</p>
            <p className="highlight-value text-orange-500">{formatCurrency(result.gst)}</p>
            <div className="mt-4 space-y-3 divide-y divide-slate-100 dark:divide-slate-700">
              {[
                ['Base Amount', result.base, 'slate'],
                [`CGST @ ${formatNumber(Number(form.rate) / 2, 1)}%`, cgst, 'brand'],
                [`SGST @ ${formatNumber(Number(form.rate) / 2, 1)}%`, sgst, 'brand'],
                ['Total Amount', result.total, 'green'],
              ].map(([label, value, color]) => (
                <div key={label} className="flex justify-between py-2 text-sm">
                  <span className="text-slate-500">{label}</span>
                  <span className={`font-semibold ${color === 'brand' ? 'text-brand-600 dark:text-brand-400' : color === 'green' ? 'text-green-600' : 'text-slate-900 dark:text-white'}`}>
                    {formatCurrency(value)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Info card */}
          <div className="card p-5 bg-orange-50 dark:bg-orange-950/20 border-orange-100 dark:border-orange-900/30">
            <p className="text-sm font-semibold text-orange-700 dark:text-orange-400 mb-2">How GST Works</p>
            <p className="text-xs text-orange-600/80 dark:text-orange-300/70 leading-relaxed">
              GST (Goods and Services Tax) is split equally into CGST (Central) and SGST (State) for intra-state transactions, or IGST for inter-state.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <ResultActions getTextResult={getTextResult} title="GST Calculator" />
      </div>
    </div>
  );
}
