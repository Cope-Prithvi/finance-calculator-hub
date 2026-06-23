import { useState } from 'react';
import { Copy, Share2, Download, Check } from 'lucide-react';

export default function ResultActions({ getTextResult, title = 'Calculation Result' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = getTextResult();
    await navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    const text = getTextResult();
    if (navigator.share) {
      await navigator.share({ title, text, url: window.location.href }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
  };

  const handleDownload = () => {
    const text = getTextResult();
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/\s+/g, '-').toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex items-center gap-2">
      <button onClick={handleCopy}
        className="btn-secondary flex items-center gap-1.5 text-sm py-2 px-3">
        {copied ? <Check size={15} className="text-green-500" /> : <Copy size={15} />}
        {copied ? 'Copied!' : 'Copy'}
      </button>
      <button onClick={handleShare}
        className="btn-secondary flex items-center gap-1.5 text-sm py-2 px-3">
        <Share2 size={15} />
        Share
      </button>
      <button onClick={handleDownload}
        className="btn-secondary flex items-center gap-1.5 text-sm py-2 px-3">
        <Download size={15} />
        Save
      </button>
    </div>
  );
}
