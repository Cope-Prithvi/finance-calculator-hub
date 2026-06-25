import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sun, Moon, Search, Menu, X, TrendingUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const CALCULATORS = [
  { name: 'Currency Converter', path: '/currency', emoji: '💱' },
  { name: 'EMI Calculator', path: '/emi', emoji: '🏦' },
  { name: 'SIP Calculator', path: '/sip', emoji: '📈' },
  { name: 'FD Calculator', path: '/fd', emoji: '🏛️' },
  { name: 'RD Calculator', path: '/rd', emoji: '💰' },
  { name: 'Loan Calculator', path: '/loan', emoji: '🤝' },
  { name: 'GST Calculator', path: '/gst', emoji: '🧾' },
  { name: 'Income Tax Calculator', path: '/income-tax', emoji: '📋' },
  { name: 'Compound Interest', path: '/compound-interest', emoji: '📊' },
  { name: 'CAGR Calculator', path: '/cagr', emoji: '🚀' },
  { name: 'Margin Calculator', path: '/margin', emoji: '💹' },
  { name: 'Unit Converter', path: '/unit-converter', emoji: '🔄' },
];

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const filtered = search.length > 1
    ? CALCULATORS.filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
    : [];

  useEffect(() => {
    if (showSearch) searchRef.current?.focus();
  }, [showSearch]);

  useEffect(() => {
    setMobileOpen(false);
    setShowSearch(false);
    setSearch('');
  }, [location]);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-[#0a0f1e]/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-lg font-display shrink-0">
          <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center">
            <TrendingUp size={18} className="text-white" />
          </div>
          <span className="text-slate-900 dark:text-white hidden sm:block">
            Fin<span className="text-brand-600">Calc</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1 ml-4">
          {NAV_LINKS.map(l => (
            <Link key={l.path} to={l.path}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${location.pathname === l.path ? 'bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-400' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex-1" />

        {/* Search */}
        <div className="relative">
          {showSearch ? (
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  ref={searchRef}
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search calculators..."
                  className="w-56 pl-9 pr-4 py-2 text-sm input-field"
                  onBlur={() => { if (!search) setShowSearch(false); }}
                />
                {filtered.length > 0 && (
                  <div className="absolute top-full mt-1 w-full card shadow-xl overflow-hidden z-50">
                    {filtered.map(c => (
                      <button key={c.path} onMouseDown={() => navigate(c.path)}
                        className="w-full flex items-center gap-2 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm text-left transition-colors">
                        <span>{c.emoji}</span>
                        <span className="text-slate-700 dark:text-slate-200">{c.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button onClick={() => { setShowSearch(false); setSearch(''); }}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">
                <X size={18} />
              </button>
            </div>
          ) : (
            <button onClick={() => setShowSearch(true)}
              className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors">
              <Search size={20} />
            </button>
          )}
        </div>

        {/* Theme toggle */}
        <button onClick={toggle}
          className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors">
          {dark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Mobile menu */}
        <button onClick={() => setMobileOpen(o => !o)}
          className="md:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400">
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a0f1e] px-4 py-4 space-y-1 animate-slide-up">
          {NAV_LINKS.map(l => (
            <Link key={l.path} to={l.path}
              className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
              {l.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-3 pb-2">Calculators</p>
            {CALCULATORS.map(c => (
              <Link key={c.path} to={c.path}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
                <span>{c.emoji}</span> {c.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
