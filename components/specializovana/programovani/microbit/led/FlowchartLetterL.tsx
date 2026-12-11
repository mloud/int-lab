"use client";

import React from 'react';

/**
 * Dva srovnávací vývojové diagramy vedle sebe (vykreslení téhož tajného tvaru na 5×5 LED):
 * - Diagram A: dva cykly za sebou s jednou proměnnou i
 * - Diagram B: jediný cyklus s oběma příkazy rozsviť uvnitř
 * Záměrně neobsahuje žádný text prozrazující výsledný tvar.
 */
export const FlowchartLetterL = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-4xl mx-auto items-start">
      {/* === DIAGRAM A (2 cykly) === */}
      <div className="p-4 sm:p-5 bg-white rounded-3xl border-2 border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <span className="text-xs font-black uppercase tracking-wider text-slate-800">
            Diagram A
          </span>
          <span className="text-[11px] font-bold text-slate-400">2 cykly</span>
        </div>

        <svg
          viewBox="0 0 440 684"
          className="w-full h-auto max-w-[380px] mx-auto block select-none"
          role="img"
          aria-label="Diagram A: algoritmus se dvěma cykly pro vykreslení tvaru na LED displeji"
        >
          <defs>
            <marker
              id="fc-arrow-a"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
            </marker>
          </defs>

          {/* Spojovací šipky */}
          <line x1="210" y1="48" x2="210" y2="70" stroke="#475569" strokeWidth="2" markerEnd="url(#fc-arrow-a)" />
          <line x1="210" y1="106" x2="210" y2="132" stroke="#475569" strokeWidth="2" markerEnd="url(#fc-arrow-a)" />
          <line x1="210" y1="190" x2="210" y2="212" stroke="#475569" strokeWidth="2" markerEnd="url(#fc-arrow-a)" />
          <line x1="210" y1="250" x2="210" y2="270" stroke="#475569" strokeWidth="2" markerEnd="url(#fc-arrow-a)" />
          <polyline
            points="210,306 210,322 62,322 62,120 207,120"
            fill="none"
            stroke="#475569"
            strokeWidth="2"
            markerEnd="url(#fc-arrow-a)"
          />
          <polyline
            points="282,162 385,162 385,342 210,342 210,354"
            fill="none"
            stroke="#475569"
            strokeWidth="2"
            markerEnd="url(#fc-arrow-a)"
          />

          <line x1="210" y1="390" x2="210" y2="416" stroke="#475569" strokeWidth="2" markerEnd="url(#fc-arrow-a)" />
          <line x1="210" y1="474" x2="210" y2="496" stroke="#475569" strokeWidth="2" markerEnd="url(#fc-arrow-a)" />
          <line x1="210" y1="534" x2="210" y2="554" stroke="#475569" strokeWidth="2" markerEnd="url(#fc-arrow-a)" />
          <polyline
            points="210,590 210,606 62,606 62,404 207,404"
            fill="none"
            stroke="#475569"
            strokeWidth="2"
            markerEnd="url(#fc-arrow-a)"
          />
          <polyline
            points="282,446 385,446 385,620 210,620 210,632"
            fill="none"
            stroke="#475569"
            strokeWidth="2"
            markerEnd="url(#fc-arrow-a)"
          />

          {/* Popisky větví */}
          <text x="220" y="205" fontSize="11" fontWeight="800" fill="#059669" fontFamily="sans-serif">ANO</text>
          <text x="292" y="155" fontSize="11" fontWeight="800" fill="#e11d48" fontFamily="sans-serif">NE</text>
          <text x="220" y="489" fontSize="11" fontWeight="800" fill="#059669" fontFamily="sans-serif">ANO</text>
          <text x="292" y="439" fontSize="11" fontWeight="800" fill="#e11d48" fontFamily="sans-serif">NE</text>

          {/* Značky */}
          <rect x="150" y="14" width="120" height="34" rx="17" fill="#1e293b" />
          <text x="210" y="36" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff" fontFamily="sans-serif">START</text>

          <rect x="145" y="72" width="130" height="34" rx="4" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
          <text x="210" y="94" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e3a8a" fontFamily="monospace">i = 0</text>

          <polygon points="210,134 282,162 210,190 138,162" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2" />
          <text x="210" y="167" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e" fontFamily="monospace">i &lt;= 4 ?</text>

          <polygon points="138,214 296,214 282,250 124,250" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
          <text x="210" y="237" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065f46" fontFamily="monospace">rozsviť (0, i)</text>

          <rect x="145" y="272" width="130" height="34" rx="4" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
          <text x="210" y="294" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e3a8a" fontFamily="monospace">i = i + 1</text>

          <rect x="145" y="356" width="130" height="34" rx="4" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
          <text x="210" y="378" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e3a8a" fontFamily="monospace">i = 0</text>

          <polygon points="210,418 282,446 210,474 138,446" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2" />
          <text x="210" y="451" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e" fontFamily="monospace">i &lt;= 4 ?</text>

          <polygon points="138,498 296,498 282,534 124,534" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
          <text x="210" y="521" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065f46" fontFamily="monospace">rozsviť (i, 4)</text>

          <rect x="145" y="556" width="130" height="34" rx="4" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
          <text x="210" y="578" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e3a8a" fontFamily="monospace">i = i + 1</text>

          <rect x="150" y="634" width="120" height="34" rx="17" fill="#1e293b" />
          <text x="210" y="656" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff" fontFamily="sans-serif">KONEC</text>
        </svg>
      </div>

      {/* === DIAGRAM B (1 cyklus) === */}
      <div className="p-4 sm:p-5 bg-white rounded-3xl border-2 border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <span className="text-xs font-black uppercase tracking-wider text-slate-800">
            Diagram B
          </span>
          <span className="text-[11px] font-bold text-slate-400">1 cyklus</span>
        </div>

        <svg
          viewBox="0 0 440 452"
          className="w-full h-auto max-w-[380px] mx-auto block select-none"
          role="img"
          aria-label="Diagram B: algoritmus s jedním cyklem pro vykreslení tvaru na LED displeji"
        >
          <defs>
            <marker
              id="fc-arrow-b"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
            </marker>
          </defs>

          {/* Spojovací šipky */}
          <line x1="210" y1="48" x2="210" y2="70" stroke="#475569" strokeWidth="2" markerEnd="url(#fc-arrow-b)" />
          <line x1="210" y1="106" x2="210" y2="132" stroke="#475569" strokeWidth="2" markerEnd="url(#fc-arrow-b)" />
          <line x1="210" y1="190" x2="210" y2="212" stroke="#475569" strokeWidth="2" markerEnd="url(#fc-arrow-b)" />
          <line x1="210" y1="250" x2="210" y2="268" stroke="#475569" strokeWidth="2" markerEnd="url(#fc-arrow-b)" />
          <line x1="210" y1="306" x2="210" y2="324" stroke="#475569" strokeWidth="2" markerEnd="url(#fc-arrow-b)" />
          <polyline
            points="210,360 210,374 62,374 62,120 207,120"
            fill="none"
            stroke="#475569"
            strokeWidth="2"
            markerEnd="url(#fc-arrow-b)"
          />
          <polyline
            points="282,162 385,162 385,392 210,392 210,402"
            fill="none"
            stroke="#475569"
            strokeWidth="2"
            markerEnd="url(#fc-arrow-b)"
          />

          {/* Popisky větví */}
          <text x="220" y="205" fontSize="11" fontWeight="800" fill="#059669" fontFamily="sans-serif">ANO</text>
          <text x="292" y="155" fontSize="11" fontWeight="800" fill="#e11d48" fontFamily="sans-serif">NE</text>

          {/* Značky */}
          <rect x="150" y="14" width="120" height="34" rx="17" fill="#1e293b" />
          <text x="210" y="36" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff" fontFamily="sans-serif">START</text>

          <rect x="145" y="72" width="130" height="34" rx="4" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
          <text x="210" y="94" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e3a8a" fontFamily="monospace">i = 0</text>

          <polygon points="210,134 282,162 210,190 138,162" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2" />
          <text x="210" y="167" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e" fontFamily="monospace">i &lt;= 4 ?</text>

          <polygon points="138,214 296,214 282,250 124,250" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
          <text x="210" y="237" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065f46" fontFamily="monospace">rozsviť (0, i)</text>

          <polygon points="138,270 296,270 282,306 124,306" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
          <text x="210" y="293" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065f46" fontFamily="monospace">rozsviť (i, 4)</text>

          <rect x="145" y="326" width="130" height="34" rx="4" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
          <text x="210" y="348" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e3a8a" fontFamily="monospace">i = i + 1</text>

          <rect x="150" y="404" width="120" height="34" rx="17" fill="#1e293b" />
          <text x="210" y="426" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff" fontFamily="sans-serif">KONEC</text>
        </svg>
      </div>
    </div>
  );
};
