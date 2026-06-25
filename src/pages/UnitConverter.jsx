import { useState } from 'react';
import { ArrowLeftRight, Copy, Check } from 'lucide-react';
import { numberToWords, toIndianUnits, toIntlUnits } from '../utils/numberUtils';
import AdSlot from '../components/AdSlot';

function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={copy} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-brand-600 transition-colors">
      {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
    </button>
  );
}

const EXAMPLES = [
  [100000, '1 Lakh'],
  [1000000, '10 Lakh = 1 Million'],
  [10000000, '1 Crore'],
  [1000000000, '100 Crore = 1 Billion'],
];

export default function UnitConverter() {
  const [indianInput, setIndianInput] = useState('');
  const [intlInput, setIntlInput] = useState('');
  const [indianUnit, setIndianUnit] = useState('lakh');
  const [intlUnit, setIntlUnit] = useState('million');

  const INDIAN_UNITS = { thousand: 1e3, lakh: 1e5, crore: 1e7 };
  const INTL_UNITS = { thousand: 1e3, million: 1e6, billion: 1e9 };

  // Indian → International
  const rawFromIndian = Number(indianInput) * (INDIAN_UNITS[indianUnit] || 1);
  const intlResult = rawFromIndian ? toIntlUnits(rawFromIndian) : null;

  // International → Indian
  const rawFromIntl = Number(intlInput) * (INTL_UNITS[intlUnit] || 1);
  const indianResult = rawFromIntl ? toIndianUnits(rawFromIntl) : null;

  const QUICK_CONVERSIONS = [
    { indian: '1 Lakh', intl: '0.1 Million', raw: 100000 },
    { indian: '10 Lakh', intl: '1 Million', raw: 1000000 },
    { indian: '1 Crore', intl: '10 Million', raw: 10000000 },
    { indian: '10 Crore', intl: '100 Million', raw: 100000000 },
    { indian: '100 Crore', intl: '1 Billion', raw: 1000000000 },
  ];

  return (
    <div className="page-container animate-fade-in">
      <AdSlot type="banner" className="mb-6" />

      <div className="mb-6">
        <h1 className="page-title">Lakhs / Crores ↔ Million / Billion</h1>
        <p className="page-subtitle">Instant two-way converter between Indian and International number systems</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Indian → International */}
        <div className="card p-6 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🇮🇳</span>
            <h2 className="font-semibold text-slate-900 dark:text-white">Indian → International</h2>
          </div>

          <div className="flex gap-2">
            <input type="number" value={indianInput} onChange={e => setIndianInput(e.target.value)}
              className="input-field flex-1" placeholder="Enter value" />
            <select value={indianUnit} onChange={e => setIndianUnit(e.target.value)} className="input-field w-32">
              <option value="thousand">Thousand</option>
              <option value="lakh">Lakh</option>
              <option value="crore">Crore</option>
            </select>
          </div>

          {indianInput && rawFromIndian > 0 && (
            <div className="space-y-2 animate-fade-in">
              <div className="p-4 rounded-xl bg-brand-50 dark:bg-brand-950/40">
                <p className="text-xs text-slate-400 mb-1">Equals</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold font-display text-brand-600 dark:text-brand-400">
                      {intlResult?.display}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      = {rawFromIndian.toLocaleString('en-US')} (raw)
                    </p>
                  </div>
                  <CopyBtn text={`${indianInput} ${indianUnit} = ${intlResult?.display}`} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                {[['Million', rawFromIndian / 1e6], ['Billion', rawFromIndian / 1e9], ['Trillion', rawFromIndian / 1e12]].map(([u, v]) => (
                  <div key={u} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-700/40">
                    <p className="text-xs text-slate-400">{u}</p>
                    <p className="font-bold text-sm">{Number(v).toFixed(v >= 1 ? 3 : 6).replace(/\.?0+$/, '')}</p>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40">
                <p className="text-xs text-slate-400 mb-0.5">Amount in words</p>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{numberToWords(Math.round(rawFromIndian))}</p>
              </div>
            </div>
          )}
        </div>

        {/* International → Indian */}
        <div className="card p-6 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌍</span>
            <h2 className="font-semibold text-slate-900 dark:text-white">International → Indian</h2>
          </div>

          <div className="flex gap-2">
            <input type="number" value={intlInput} onChange={e => setIntlInput(e.target.value)}
              className="input-field flex-1" placeholder="Enter value" />
            <select value={intlUnit} onChange={e => setIntlUnit(e.target.value)} className="input-field w-32">
              <option value="thousand">Thousand</option>
              <option value="million">Million</option>
              <option value="billion">Billion</option>
            </select>
          </div>

          {intlInput && rawFromIntl > 0 && (
            <div className="space-y-2 animate-fade-in">
              <div className="p-4 rounded-xl bg-green-50 dark:bg-green-950/30">
                <p className="text-xs text-slate-400 mb-1">Equals</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold font-display text-green-600 dark:text-green-400">
                      {indianResult?.display}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      = ₹{rawFromIntl.toLocaleString('en-IN')} (raw)
                    </p>
                  </div>
                  <CopyBtn text={`${intlInput} ${intlUnit} = ${indianResult?.display}`} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                {[['Thousand', rawFromIntl / 1e3], ['Lakh', rawFromIntl / 1e5], ['Crore', rawFromIntl / 1e7]].map(([u, v]) => (
                  <div key={u} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-700/40">
                    <p className="text-xs text-slate-400">{u}</p>
                    <p className="font-bold text-sm">{Number(v).toFixed(v >= 1 ? 3 : 6).replace(/\.?0+$/, '')}</p>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40">
                <p className="text-xs text-slate-400 mb-0.5">Amount in words</p>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{numberToWords(Math.round(rawFromIntl))}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick reference table */}
      <div className="card p-6 mt-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Quick Reference Table</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-2 pr-4 label-text">Indian</th>
                <th className="text-left py-2 pr-4 label-text">International</th>
                <th className="text-left py-2 label-text">Raw Number</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {[
                ['1 Thousand', '1 Thousand', '1,000'],
                ['1 Lakh', '0.1 Million', '1,00,000'],
                ['10 Lakh', '1 Million', '10,00,000'],
                ['1 Crore', '10 Million', '1,00,00,000'],
                ['10 Crore', '100 Million', '10,00,00,000'],
                ['100 Crore', '1 Billion', '1,00,00,00,000'],
                ['1,000 Crore', '10 Billion', '10,00,00,00,000'],
                ['10,000 Crore', '100 Billion', '1,00,00,00,00,000'],
                ['1 Lakh Crore', '1 Trillion', '10,00,00,00,00,000'],
              ].map(([ind, intl, raw]) => (
                <tr key={raw} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-2.5 pr-4 font-medium text-brand-600 dark:text-brand-400">{ind}</td>
                  <td className="py-2.5 pr-4 font-medium text-green-600 dark:text-green-400">{intl}</td>
                  <td className="py-2.5 text-slate-500 font-mono text-xs">{raw}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AdSlot type="in-content" className="mt-6" />
    </div>
  );
}
