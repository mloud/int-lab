import Link from 'next/link';
import { Compass, Home, Cpu, Binary, Workflow } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen w-full bg-slate-50 relative overflow-hidden flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-50 pointer-events-none" />

      <div className="relative z-10 w-full max-w-2xl bg-white/85 backdrop-blur-xl rounded-[3rem] border-4 border-white shadow-2xl p-8 sm:p-12 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-200 mb-6">
          <Compass className="w-10 h-10" />
        </div>

        <div className="font-mono text-xs font-black uppercase tracking-[0.25em] text-indigo-600 mb-2">
          Chyba 404
        </div>
        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter text-slate-900 mb-3">
          Stránka nebyla nalezena
        </h1>
        <p className="text-sm sm:text-base text-slate-500 font-medium max-w-md mx-auto leading-relaxed mb-8">
          Hledaná adresa na portálu IntLab neexistuje nebo se kapitola přesunula. Vyberte si níže, kam chcete pokračovat.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all"
          >
            <Home className="w-4 h-4" />
            Zpět na hlavní stránku
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-slate-100">
          <Link
            href="/informatika"
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-200/80 hover:border-blue-200 text-slate-700 hover:text-blue-700 text-xs font-bold transition-all"
          >
            <Binary className="w-4 h-4" />
            Základní škola
          </Link>
          <Link
            href="/specializovana"
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-slate-50 hover:bg-purple-50 border border-slate-200/80 hover:border-purple-200 text-slate-700 hover:text-purple-700 text-xs font-bold transition-all"
          >
            <Cpu className="w-4 h-4" />
            Specializovaná IT
          </Link>
          <Link
            href="/nastroje/vyvojove-diagramy"
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-slate-50 hover:bg-indigo-50 border border-slate-200/80 hover:border-indigo-200 text-slate-700 hover:text-indigo-700 text-xs font-bold transition-all"
          >
            <Workflow className="w-4 h-4" />
            Vývojové diagramy
          </Link>
        </div>
      </div>
    </div>
  );
}
