/**
 * AdSlot – placeholder component for Google AdSense.
 * Replace the inner div content with actual AdSense <ins> tag when approved.
 * 
 * Usage:
 *   <AdSlot type="banner" />        728×90 leaderboard
 *   <AdSlot type="sidebar" />       300×250 rectangle
 *   <AdSlot type="in-content" />    468×60 in-article
 *   <AdSlot type="mobile-banner" /> 320×50 mobile
 *   <AdSlot type="sticky" />        sticky footer mobile
 */

const SLOT_STYLES = {
  banner:         { height: 'h-24',   label: 'Header Banner Ad · 728×90',      show: 'hidden md:flex' },
  sidebar:        { height: 'h-64',   label: 'Sidebar Ad · 300×250',           show: 'flex' },
  'in-content':   { height: 'h-20',   label: 'In-Content Ad · 468×60',         show: 'flex' },
  'mobile-banner':{ height: 'h-14',   label: 'Mobile Banner · 320×50',         show: 'flex md:hidden' },
  sticky:         { height: 'h-14',   label: 'Mobile Sticky Footer · 320×50',  show: 'flex md:hidden' },
};

export default function AdSlot({ type = 'in-content', className = '' }) {
  const s = SLOT_STYLES[type] || SLOT_STYLES['in-content'];

  // In production, set VITE_SHOW_AD_PLACEHOLDERS=false in Vercel env vars to hide outlines
  const showPlaceholder = import.meta.env.DEV || import.meta.env.VITE_SHOW_AD_PLACEHOLDERS === 'true';

  if (!showPlaceholder) {
    // Still render the container so layout doesn't shift when ads load
    return (
      <div className={`adsense-slot ${s.height} w-full overflow-hidden ${className}`}>
        {/* AdSense code goes here */}
      </div>
    );
  }

  return (
    <div className={`adsense-slot ${s.height} w-full ${s.show} items-center justify-center
      border-2 border-dashed border-slate-300 dark:border-slate-700
      bg-slate-50 dark:bg-slate-800/40 rounded-xl overflow-hidden ${className}`}>
      <div className="text-center">
        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Advertisement</p>
        <p className="text-xs text-slate-300 dark:text-slate-600 mt-0.5">{s.label}</p>
      </div>
    </div>
  );
}
