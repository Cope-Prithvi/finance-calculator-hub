import { Mail, GitBranch, ExternalLink, TrendingUp, Target, Shield, Zap } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="page-container animate-fade-in max-w-3xl">
      <div className="mb-8">
        <h1 className="page-title">About FinCalc Hub</h1>
        <p className="page-subtitle">Built for clarity, speed, and financial empowerment</p>
      </div>

      <div className="card p-6 mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-600 flex items-center justify-center">
            <TrendingUp className="text-white" size={24} />
          </div>
          <div>
            <h2 className="font-bold text-lg font-display text-slate-900 dark:text-white">Our Mission</h2>
            <p className="text-sm text-slate-500">Make financial tools accessible to everyone</p>
          </div>
        </div>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
          FinCalc Hub was built out of frustration with cluttered, ad-heavy finance sites. We believe that financial clarity shouldn't require a subscription or tolerating popups. Every calculator here is free, fast, and private — your data stays in your browser.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          { icon: <Target size={20} />, title: 'Accuracy', desc: 'Standard financial formulas. India-specific tax slabs.' },
          { icon: <Shield size={20} />, title: 'Privacy', desc: 'Zero tracking. Nothing sent to any server.' },
          { icon: <Zap size={20} />, title: 'Speed', desc: 'All calculations happen instantly in your browser.' },
        ].map(f => (
          <div key={f.title} className="card p-5">
            <div className="w-9 h-9 rounded-xl bg-brand-100 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-3">
              {f.icon}
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-1">{f.title}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="card p-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Tech Stack</h3>
        <div className="flex flex-wrap gap-2">
          {['React', 'Vite', 'Tailwind CSS', 'Recharts', 'React Router', 'JavaScript'].map(t => (
            <span key={t} className="px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 text-xs font-medium">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  return (
    <div className="page-container animate-fade-in max-w-2xl">
      <div className="mb-8">
        <h1 className="page-title">Contact Us</h1>
        <p className="page-subtitle">Questions, feedback, or bug reports? We'd love to hear.</p>
      </div>

      <div className="card p-6 mb-6">
        <h2 className="font-semibold text-slate-900 dark:text-white mb-4">Get in Touch</h2>
        <div className="space-y-3">
          {[
            { icon: <Mail size={18} />, label: 'Email', value: 'hello@fincalchub.com', href: 'mailto:hello@fincalchub.com' },
            { icon: <GitBranch size={18} />, label: 'GitHub', value: 'github.com/fincalchub', href: '#' },
            { icon: <ExternalLink size={18} />, label: 'LinkedIn', value: 'linkedin.com/company/fincalchub', href: '#' },
          ].map(c => (
            <a key={c.label} href={c.href}
              className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-700/40 hover:bg-brand-50 dark:hover:bg-brand-950/30 transition-colors group">
              <span className="text-slate-400 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{c.icon}</span>
              <div>
                <p className="text-xs text-slate-400">{c.label}</p>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{c.value}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="card p-6">
        <h2 className="font-semibold text-slate-900 dark:text-white mb-4">Send a Message</h2>
        <div className="space-y-4">
          <div>
            <label className="label-text mb-2 block">Name</label>
            <input type="text" placeholder="Your name" className="input-field" />
          </div>
          <div>
            <label className="label-text mb-2 block">Email</label>
            <input type="email" placeholder="your@email.com" className="input-field" />
          </div>
          <div>
            <label className="label-text mb-2 block">Message</label>
            <textarea placeholder="Tell us what's on your mind..." rows={4} className="input-field resize-none" />
          </div>
          <button className="btn-primary w-full">Send Message</button>
        </div>
      </div>
    </div>
  );
}

export function PrivacyPage() {
  const sections = [
    { title: 'Data Collection', content: 'FinCalc Hub does not collect any personal data. All calculations are performed locally in your browser. No data is sent to our servers.' },
    { title: 'Local Storage', content: 'We use browser Local Storage only to cache currency exchange rates (to minimize API calls) and save your recent calculations for convenience. This data never leaves your device.' },
    { title: 'Third-party APIs', content: 'The Currency Converter uses the ExchangeRate-API to fetch live rates. This request does not include any personal identifying information.' },
    { title: 'Cookies', content: 'We do not use cookies for tracking or advertising. A single cookie may be used to remember your theme preference (dark/light mode).' },
    { title: 'Analytics', content: 'We may use privacy-respecting, cookieless analytics to understand aggregate usage patterns (e.g., which calculators are most popular). No individual users are tracked.' },
    { title: 'Changes', content: 'We may update this policy from time to time. Continued use of the site constitutes acceptance of the updated policy.' },
  ];

  return (
    <div className="page-container animate-fade-in max-w-3xl">
      <div className="mb-8">
        <h1 className="page-title">Privacy Policy</h1>
        <p className="page-subtitle">Last updated: January 2025 · We take privacy seriously.</p>
      </div>

      <div className="card p-6 bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900/30 mb-6">
        <p className="text-sm font-semibold text-green-700 dark:text-green-400 mb-1">🔒 Short version</p>
        <p className="text-sm text-green-600/80 dark:text-green-300/70">
          We don't track you, we don't sell your data, and we don't collect personal information. Your calculations stay in your browser.
        </p>
      </div>

      <div className="space-y-4">
        {sections.map(s => (
          <div key={s.title} className="card p-5">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{s.title}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{s.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
