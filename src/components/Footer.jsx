import { Link } from 'react-router-dom';
import { TrendingUp, GitBranch, ExternalLink } from 'lucide-react';

const CALC_LINKS = [
  ['Currency Converter', '/currency'], ['EMI Calculator', '/emi'],
  ['SIP Calculator', '/sip'], ['FD Calculator', '/fd'],
  ['RD Calculator', '/rd'], ['Loan Calculator', '/loan'],
  ['GST Calculator', '/gst'], ['Income Tax', '/income-tax'],
  ['Compound Interest', '/compound-interest'], ['CAGR Calculator', '/cagr'],
  ['Margin Calculator', '/margin'], ['Unit Converter', '/unit-converter'],
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <Link to="/" className="flex items-center gap-2 font-bold text-lg font-display">
              <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center">
                <TrendingUp size={18} className="text-white" />
              </div>
              <span>Fin<span className="text-brand-600">Calc</span></span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">
              Free, fast, and accurate financial calculators for everyone.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-brand-50 dark:hover:bg-brand-950 text-slate-500 hover:text-brand-600 transition-colors">
                <GitBranch size={18} />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-brand-50 dark:hover:bg-brand-950 text-slate-500 hover:text-brand-600 transition-colors">
                <ExternalLink size={18} />
              </a>
            </div>
          </div>

          {/* Calculators */}
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-3 text-sm">Calculators</h3>
            <ul className="space-y-2">
              {CALC_LINKS.slice(0, 6).map(([label, path]) => (
                <li key={path}>
                  <Link to={path} className="text-sm text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-3 text-sm">&nbsp;</h3>
            <ul className="space-y-2 mt-0">
              {CALC_LINKS.slice(6).map(([label, path]) => (
                <li key={path}>
                  <Link to={path} className="text-sm text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-3 text-sm">Company</h3>
            <ul className="space-y-2">
              {[['About', '/about'], ['Contact', '/contact'], ['Privacy Policy', '/privacy']].map(([label, path]) => (
                <li key={path}>
                  <Link to={path} className="text-sm text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                All calculations are for informational purposes only. Not financial advice.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400">© {new Date().getFullYear()} FinCalc Hub. All rights reserved.</p>
          <p className="text-xs text-slate-400">Made with ❤️ for financial clarity</p>
        </div>
      </div>
    </footer>
  );
}

// Mobile sticky ad — imported separately where needed
