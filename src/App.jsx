import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AdSlot from './components/AdSlot';

const Home = lazy(() => import('./pages/Home'));
const CurrencyConverter = lazy(() => import('./pages/CurrencyConverter'));
const EmiCalculator = lazy(() => import('./pages/EmiCalculator'));
const SipCalculator = lazy(() => import('./pages/SipCalculator'));
const FDCalculator = lazy(() => import('./pages/FDCalculator'));
const RDCalculator = lazy(() => import('./pages/RDCalculator'));
const LoanCalculator = lazy(() => import('./pages/LoanCalculator'));
const GSTCalculator = lazy(() => import('./pages/GSTCalculator'));
const IncomeTaxCalculator = lazy(() => import('./pages/IncomeTaxCalculator'));
const CompoundInterestCalculator = lazy(() => import('./pages/CompoundInterestCalculator'));
const CAGRCalculator = lazy(() => import('./pages/CAGRCalculator'));
const MarginCalculator = lazy(() => import('./pages/MarginCalculator'));
const UnitConverter = lazy(() => import('./pages/UnitConverter'));
const AboutLazy = lazy(() => import('./pages/StaticPages').then(m => ({ default: m.AboutPage })));
const ContactLazy = lazy(() => import('./pages/StaticPages').then(m => ({ default: m.ContactPage })));
const PrivacyLazy = lazy(() => import('./pages/StaticPages').then(m => ({ default: m.PrivacyPage })));

function Loader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 rounded-full border-4 border-brand-500 border-t-transparent animate-spin" />
        <p className="text-sm text-slate-400">Loading...</p>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="page-container text-center py-24">
      <p className="text-6xl mb-4">🔍</p>
      <h1 className="text-3xl font-bold font-display text-slate-900 dark:text-white mb-2">Page Not Found</h1>
      <p className="text-slate-500 mb-6">The page you are looking for does not exist.</p>
      <a href="/" className="btn-primary inline-block">Go Home</a>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<Loader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/currency" element={<CurrencyConverter />} />
              <Route path="/emi" element={<EmiCalculator />} />
              <Route path="/sip" element={<SipCalculator />} />
              <Route path="/fd" element={<FDCalculator />} />
              <Route path="/rd" element={<RDCalculator />} />
              <Route path="/loan" element={<LoanCalculator />} />
              <Route path="/gst" element={<GSTCalculator />} />
              <Route path="/income-tax" element={<IncomeTaxCalculator />} />
              <Route path="/compound-interest" element={<CompoundInterestCalculator />} />
              <Route path="/cagr" element={<CAGRCalculator />} />
              <Route path="/margin" element={<MarginCalculator />} />
              <Route path="/unit-converter" element={<UnitConverter />} />
              <Route path="/about" element={<AboutLazy />} />
              <Route path="/contact" element={<ContactLazy />} />
              <Route path="/privacy" element={<PrivacyLazy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <AdSlot type="sticky" className="fixed bottom-0 left-0 right-0 z-40 md:hidden" />
        <Footer />
      </div>
    </ThemeProvider>
  );
}
