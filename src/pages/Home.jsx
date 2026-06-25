import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, TrendingUp, Shield, Zap, Globe } from 'lucide-react';
import CalculatorCard from '../components/CalculatorCard';

const CALCULATORS = [
  { emoji: '💱', title: 'Currency Converter', description: 'Real-time exchange rates for 20+ currencies', path: '/currency', color: 'blue' },
  { emoji: '🏦', title: 'EMI Calculator', description: 'Calculate loan EMI, interest & payment schedule', path: '/emi', color: 'brand' },
  { emoji: '📈', title: 'SIP Calculator', description: 'Plan your systematic investment returns', path: '/sip', color: 'green' },
  { emoji: '🏛️', title: 'FD Calculator', description: 'Fixed deposit maturity & interest earned', path: '/fd', color: 'purple' },
  { emoji: '💰', title: 'RD Calculator', description: 'Recurring deposit maturity calculator', path: '/rd', color: 'orange' },
  { emoji: '🤝', title: 'Loan Calculator', description: 'EMI, prepayment analysis & interest savings', path: '/loan', color: 'rose' },
  { emoji: '🔄', title: 'Unit Converter', description: 'Lakhs/Crores ↔ Million/Billion two-way converter', path: '/unit-converter', color: 'blue' },
  { emoji: '🧾', title: 'GST Calculator', description: 'Calculate GST inclusive & exclusive amounts', path: '/gst', color: 'orange' },
  { emoji: '📋', title: 'Income Tax', description: 'Estimate your income tax (India FY 2024-25)', path: '/income-tax', color: 'purple' },
  { emoji: '📊', title: 'Compound Interest', description: 'Watch your money grow over time', path: '/compound-interest', color: 'green' },
  { emoji: '🚀', title: 'CAGR Calculator', description: 'Compound annual growth rate calculator', path: '/cagr', color: 'brand' },
  { emoji: '💹', title: 'Margin Calculator', description: 'Profit margin and markup percentages', path: '/margin', color: 'blue' },
];

const FEATURES = [
  { icon: <Zap size={20} />, title: 'Instant Results', desc: 'All calculations happen locally — no waiting, no server calls.' },
  { icon: <Shield size={20} />, title: 'Privacy First', desc: 'Your data never leaves your device. Zero tracking.' },
  { icon: <Globe size={20} />, title: 'Works Offline', desc: 'Cached rates and local computation work even without internet.' },
  { icon: <TrendingUp size={20} />, title: 'Visual Charts', desc: 'Interactive charts help you understand growth trajectories.' },
];

const FAQS = [
  { q: 'Are these calculators free?', a: 'Yes, completely free. No signup, no premium plans, no hidden costs.' },
  { q: 'How accurate are the calculations?', a: 'All formulas follow standard financial mathematics. For EMI we use the standard reducing balance method. Tax calculations follow India\'s FY 2024-25 new regime.' },
  { q: 'Are exchange rates real-time?', a: 'Rates are fetched from a live API and cached for 1 hour to minimize unnecessary requests. A fallback is used if the API is unavailable.' },
  { q: 'Can I use these on mobile?', a: 'Absolutely. The entire site is mobile-first and works perfectly on any screen size.' },
  { q: 'Can I share my calculation?', a: 'Yes — use the Share button on any calculator to share results via your device\'s native share sheet.' },
];

export default function Home() {
  const [search, setSearch] = useState('');
  const filtered = search.length > 1
    ? CALCULATORS.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase()))
    : CALCULATORS;

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-brand-950 to-slate-900 dark:from-[#0a0f1e] dark:via-[#0d1f1e] dark:to-[#0a0f1e] text-white py-20 px-4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-1/4 w-72 h-72 bg-brand-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-400/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-brand-500/20 border border-brand-500/30 px-4 py-1.5 rounded-full text-sm text-brand-300 mb-6">
            <TrendingUp size={14} />
            11 Free Financial Calculators
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display leading-tight">
            Smart finance tools,<br />
            <span className="text-brand-400">zero complexity</span>
          </h1>
          <p className="text-lg text-slate-300 mt-5 max-w-2xl mx-auto leading-relaxed">
            EMI, SIP, FD, RD, GST, Income Tax and more — all in one place.
            No ads, no sign-up, no nonsense.
          </p>

          {/* Search */}
          <div className="relative max-w-md mx-auto mt-8">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search calculators..."
              className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white/15 transition-all text-base"
            />
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-8 mt-10">
            {[['11+', 'Calculators'], ['100%', 'Free'], ['Real-time', 'Exchange Rates'], ['0', 'Sign-ups Required']].map(([val, label]) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-bold font-display text-brand-400">{val}</div>
                <div className="text-xs text-slate-400 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator Grid */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
              {search ? `Results for "${search}"` : 'All Calculators'}
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">{filtered.length} calculator{filtered.length !== 1 ? 's' : ''}</p>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <Search size={40} className="mx-auto mb-3 opacity-40" />
            <p>No calculators found for "{search}"</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(calc => <CalculatorCard key={calc.path} {...calc} />)}
          </div>
        )}
      </section>

      {/* Features */}
      <section className="bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800 py-14">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold font-display text-center text-slate-900 dark:text-white mb-10">Why FinCalc Hub?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {FEATURES.map(f => (
              <div key={f.title} className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-brand-100 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-3">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white text-sm">{f.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold font-display text-center text-slate-900 dark:text-white mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {FAQS.map(({ q, a }) => (
            <details key={q} className="group card p-5 cursor-pointer">
              <summary className="flex items-center justify-between font-semibold text-slate-900 dark:text-white text-sm list-none">
                {q}
                <ArrowRight size={16} className="text-slate-400 group-open:rotate-90 transition-transform shrink-0 ml-3" />
              </summary>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
