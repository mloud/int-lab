'use client';
import React, { useState, useEffect } from 'react';
import { Mail, Copy, Check, Sparkles, Info } from 'lucide-react';

interface LandingFooterProps {
  onOpenTechStack?: () => void;
  onOpenVersion?: () => void;
}

export const LandingFooter: React.FC<LandingFooterProps> = ({
  onOpenTechStack,
  onOpenVersion,
}) => {
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [emailAddress, setEmailAddress] = useState<string>('');

  // Ochrana před scrapery: e-mail se sestavuje až na klientu z Base64
  useEffect(() => {
    setMounted(true);
    const u = atob('Z21sb3Vk');
    const d = atob('Z21haWwuY29t');
    setEmailAddress(`${u}@${d}`);
  }, []);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!emailAddress) return;
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleMailTo = () => {
    if (!emailAddress) return;
    window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent('IntLab — zpráva od návštěvníka')}`;
  };

  return (
    <footer className="w-full relative z-20 mt-8 mb-5 px-4">
      <div className="max-w-5xl mx-auto px-4 py-2.5 rounded-2xl bg-white/75 backdrop-blur-md border border-slate-200/80 shadow-sm flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-slate-500">
        {/* Vlevo: Mini značka + autor */}
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-md bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 flex items-center justify-center text-white shrink-0">
            <Sparkles className="w-3 h-3" />
          </span>
          <span className="font-black text-slate-800 tracking-tight">
            Int<span className="text-indigo-600">Lab</span>
          </span>
          <span className="text-slate-300">•</span>
          <span className="font-semibold text-slate-600">
            © {new Date().getFullYear()} Michal Louda
          </span>
        </div>

        {/* Vpravo: Kompaktní kontakt + odkazy */}
        <div className="flex items-center flex-wrap gap-2 sm:gap-3">
          <div className="inline-flex items-center rounded-xl bg-slate-100/80 border border-slate-200/80 overflow-hidden">
            <button
              type="button"
              onClick={handleMailTo}
              title="Poslat e-mail autorovi (adresa chráněna proti spamu)"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-slate-700 hover:text-indigo-700 hover:bg-indigo-50/80 transition-colors font-mono text-[11.5px] font-semibold"
            >
              <Mail className="w-3 h-3 text-slate-400" />
              <span>{mounted && emailAddress ? emailAddress : 'kontakt…'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              title={copied ? 'Zkopírováno' : 'Zkopírovat e-mail'}
              className={`px-2 py-1 border-l border-slate-200/80 transition-colors ${
                copied
                  ? 'bg-emerald-50 text-emerald-600'
                  : 'text-slate-400 hover:text-slate-700 hover:bg-white'
              }`}
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            </button>
          </div>

          {onOpenTechStack && (
            <button
              type="button"
              onClick={onOpenTechStack}
              className="inline-flex items-center gap-1 font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
            >
              <Info className="w-3.5 h-3.5 text-slate-400" />
              <span>Jak web funguje</span>
            </button>
          )}

          {onOpenVersion && (
            <button
              type="button"
              onClick={onOpenVersion}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-500 hover:text-blue-600 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Verze</span>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
