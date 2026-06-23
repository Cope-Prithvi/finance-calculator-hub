import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CalculatorCard({ emoji, title, description, path, color = 'brand' }) {
  const colorMap = {
    brand: 'bg-brand-50 dark:bg-brand-950/40 border-brand-100 dark:border-brand-900/50 text-brand-600 dark:text-brand-400 hover:border-brand-300 dark:hover:border-brand-700',
    orange: 'bg-orange-50 dark:bg-orange-950/30 border-orange-100 dark:border-orange-900/50 text-orange-600 dark:text-orange-400 hover:border-orange-300',
    purple: 'bg-purple-50 dark:bg-purple-950/30 border-purple-100 dark:border-purple-900/50 text-purple-600 dark:text-purple-400 hover:border-purple-300',
    blue: 'bg-blue-50 dark:bg-blue-950/30 border-blue-100 dark:border-blue-900/50 text-blue-600 dark:text-blue-400 hover:border-blue-300',
    green: 'bg-green-50 dark:bg-green-950/30 border-green-100 dark:border-green-900/50 text-green-600 dark:text-green-400 hover:border-green-300',
    rose: 'bg-rose-50 dark:bg-rose-950/30 border-rose-100 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 hover:border-rose-300',
  };
  return (
    <Link to={path}
      className={`group card p-5 flex items-start gap-4 border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 ${colorMap[color]}`}>
      <div className="text-3xl shrink-0">{emoji}</div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold font-display text-slate-900 dark:text-white text-sm">{title}</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{description}</p>
      </div>
      <ArrowRight size={16} className="text-slate-300 dark:text-slate-600 group-hover:text-brand-500 transition-colors shrink-0 mt-0.5" />
    </Link>
  );
}
