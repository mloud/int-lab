'use client';

import React from 'react';

/**
 * Obecné úvodní schéma: Koncový firewall jako součást operačního systému uvnitř počítače
 * a obousměrný tok paketů mezi programy a sítí / internetem.
 */
export function FirewallIntroDiagram() {
  return (
    <div className="max-w-xl mx-auto bg-white/95 rounded-2xl border-2 border-indigo-200/80 p-4 shadow-xs">
      <svg
        viewBox="0 0 540 172"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Obecné schéma: Koncový firewall jako součást operačního systému uvnitř počítače a pakety putující do sítě a ze sítě"
      >
        <defs>
          <marker id="fw-intro-arr-out" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
          </marker>
          <marker id="fw-intro-arr-in" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5" />
          </marker>
        </defs>

        {/* Vnější rámec: POČÍTAČ (Operační systém) */}
        <rect x="14" y="12" width="302" height="148" rx="20" fill="#f8fafc" stroke="#64748b" strokeWidth="2.2" />
        <text x="30" y="32" fontSize="11" fontWeight="900" fill="#334155" fontFamily="sans-serif">
          POČÍTAČ (Operační systém)
        </text>

        {/* Vlevo uvnitř OS: Programy / Procesy */}
        <rect x="28" y="44" width="116" height="102" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />
        <rect x="58" y="60" width="56" height="34" rx="4" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2" />
        <line x1="72" y1="102" x2="100" y2="102" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="86" y1="94" x2="86" y2="102" stroke="#4f46e5" strokeWidth="2.5" />
        <text x="86" y="124" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e293b" fontFamily="sans-serif">
          Programy
        </text>
        <text x="86" y="137" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#64748b" fontFamily="sans-serif">
          (procesy v RAM)
        </text>

        {/* Síť / Internet (vpravo mimo počítač) */}
        <rect x="418" y="44" width="108" height="102" rx="16" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
        <circle cx="472" cy="80" r="18" fill="#ecfeff" stroke="#0891b2" strokeWidth="2" />
        <ellipse cx="472" cy="80" rx="8" ry="18" fill="none" stroke="#0891b2" strokeWidth="1.5" />
        <line x1="454" y1="80" x2="490" y2="80" stroke="#0891b2" strokeWidth="1.5" />
        <text x="472" y="124" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e293b" fontFamily="sans-serif">
          Síť / Internet
        </text>

        {/* Horní šipka: pakety ven (z programů přes Firewall uvnitř OS do sítě) */}
        <line x1="146" y1="74" x2="412" y2="74" stroke="#2563eb" strokeWidth="2.5" markerEnd="url(#fw-intro-arr-out)" />
        <text x="366" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1d4ed8" fontFamily="sans-serif">
          pakety ven
        </text>
        <rect x="166" y="66" width="20" height="16" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />
        <rect x="194" y="66" width="20" height="16" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />
        <rect x="336" y="66" width="20" height="16" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />
        <rect x="368" y="66" width="20" height="16" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />

        {/* Dolní šipka: pakety dovnitř (ze sítě přes Firewall uvnitř OS do programů) */}
        <line x1="416" y1="116" x2="150" y2="116" stroke="#4f46e5" strokeWidth="2.5" markerEnd="url(#fw-intro-arr-in)" />
        <text x="366" y="142" textAnchor="middle" fontSize="10" fontWeight="700" fill="#4338ca" fontFamily="sans-serif">
          pakety dovnitř
        </text>
        <rect x="336" y="108" width="20" height="16" rx="4" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.8" />
        <rect x="368" y="108" width="20" height="16" rx="4" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.8" />
        <rect x="166" y="108" width="20" height="16" rx="4" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.8" />
        <rect x="194" y="108" width="20" height="16" rx="4" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.8" />

        {/* Firewall přímo UVNITŘ OS na pravé hranici počítače */}
        <rect x="228" y="42" width="76" height="106" rx="14" fill="#fff1f2" stroke="#e11d48" strokeWidth="2.5" />
        <path
          d="M266 64 L282 71 V85 C282 95 275 102 266 106 C257 102 250 95 250 85 V71 Z"
          fill="#e11d48"
          opacity="0.16"
          stroke="#e11d48"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <text x="266" y="126" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#9f1239" fontFamily="sans-serif">
          FIREWALL
        </text>
        <text x="266" y="139" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#be123c" fontFamily="sans-serif">
          (součást OS)
        </text>
      </svg>
    </div>
  );
}

/**
 * Detailní schéma třídění paketů dle čísla portu:
 * Počítač s IP adresou, Firewall na hranici OS a směrování povolených paketů ke správným službám.
 */
export function FirewallPortFilteringDiagram() {
  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-5 bg-slate-50 rounded-3xl border-2 border-slate-200 space-y-3">
      <svg
        viewBox="0 0 600 290"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Schéma třídění paketů firewallem podle čísla portu k jednotlivým službám v počítači s IP 192.168.1.25"
      >
        <defs>
          <marker id="fw-port-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
          </marker>
          <marker id="fw-port-blk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
          </marker>
        </defs>

        {/* Vnější rámec: POČÍTAČ s IP adresou */}
        <rect x="12" y="8" width="372" height="274" rx="20" fill="#ffffff" stroke="#64748b" strokeWidth="2.2" />
        <text x="28" y="30" fontSize="11" fontWeight="900" fill="#334155" fontFamily="sans-serif">
          POČÍTAČ (Operační systém)
        </text>
        <rect x="238" y="15" width="134" height="22" rx="8" fill="#e0e7ff" stroke="#6366f1" strokeWidth="1.5" />
        <text x="305" y="30" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#312e81" fontFamily="monospace">
          IP: 192.168.1.25
        </text>

        {/* Firewall uvnitř OS na pravé hranici počítače */}
        <rect x="298" y="48" width="74" height="224" rx="14" fill="#fff1f2" stroke="#e11d48" strokeWidth="2.2" />
        <text x="335" y="66" textAnchor="middle" fontSize="10" fontWeight="900" fill="#9f1239" fontFamily="sans-serif">
          FIREWALL
        </text>

        {/* 4 služby uvnitř počítače (vlevo) */}
        {/* 1: Web HTTPS :443 */}
        <rect x="26" y="77" width="194" height="38" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.8" />
        <text x="38" y="100" fontSize="11" fontWeight="800" fill="#065f46" fontFamily="sans-serif">
          Web (HTTPS)
        </text>
        <rect x="168" y="85" width="44" height="22" rx="6" fill="#059669" />
        <text x="190" y="100" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff" fontFamily="monospace">
          :443
        </text>

        {/* 2: SSH :22 */}
        <rect x="26" y="127" width="194" height="38" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.8" />
        <text x="38" y="150" fontSize="11" fontWeight="800" fill="#065f46" fontFamily="sans-serif">
          SSH (konzole)
        </text>
        <rect x="168" y="135" width="44" height="22" rx="6" fill="#059669" />
        <text x="190" y="150" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff" fontFamily="monospace">
          :22
        </text>

        {/* 3: RDP :3389 */}
        <rect x="26" y="177" width="194" height="38" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
        <text x="38" y="200" fontSize="10.5" fontWeight="800" fill="#475569" fontFamily="sans-serif">
          Vzdálená plocha
        </text>
        <rect x="168" y="185" width="44" height="22" rx="6" fill="#64748b" />
        <text x="190" y="200" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff" fontFamily="monospace">
          :3389
        </text>

        {/* 4: SMB :445 */}
        <rect x="26" y="227" width="194" height="38" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
        <text x="38" y="250" fontSize="10.5" fontWeight="800" fill="#475569" fontFamily="sans-serif">
          Sdílení souborů
        </text>
        <rect x="168" y="235" width="44" height="22" rx="6" fill="#64748b" />
        <text x="190" y="250" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff" fontFamily="monospace">
          :445
        </text>

        {/* Síť / Internet (vpravo) */}
        <rect x="504" y="77" width="84" height="188" rx="16" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
        <circle cx="546" cy="146" r="18" fill="#ecfeff" stroke="#0891b2" strokeWidth="2" />
        <ellipse cx="546" cy="146" rx="8" ry="18" fill="none" stroke="#0891b2" strokeWidth="1.5" />
        <line x1="528" y1="146" x2="564" y2="146" stroke="#0891b2" strokeWidth="1.5" />
        <text x="546" y="184" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e293b" fontFamily="sans-serif">
          Síť /
        </text>
        <text x="546" y="198" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e293b" fontFamily="sans-serif">
          Internet
        </text>

        {/* Trasa 1: :443 POVOLENO -> Web HTTPS */}
        <line x1="502" y1="96" x2="224" y2="96" stroke="#059669" strokeWidth="2.4" markerEnd="url(#fw-port-ok)" />
        <rect x="418" y="84" width="52" height="24" rx="6" fill="#d1fae5" stroke="#059669" strokeWidth="1.6" />
        <text x="444" y="100" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46" fontFamily="monospace">
          :443
        </text>
        <circle cx="335" cy="96" r="11" fill="#10b981" />
        <path d="M330 96 L333.5 99.5 L340.5 92.5" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

        {/* Trasa 2: :22 POVOLENO -> SSH */}
        <line x1="502" y1="146" x2="224" y2="146" stroke="#059669" strokeWidth="2.4" markerEnd="url(#fw-port-ok)" />
        <rect x="418" y="134" width="52" height="24" rx="6" fill="#d1fae5" stroke="#059669" strokeWidth="1.6" />
        <text x="444" y="150" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#065f46" fontFamily="monospace">
          :22
        </text>
        <circle cx="335" cy="146" r="11" fill="#10b981" />
        <path d="M330 146 L333.5 149.5 L340.5 142.5" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

        {/* Trasa 3: :3389 BLOKOVÁNO */}
        <line x1="502" y1="196" x2="351" y2="196" stroke="#e11d48" strokeWidth="2.4" markerEnd="url(#fw-port-blk)" />
        <line x1="320" y1="196" x2="224" y2="196" stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray="4 4" />
        <rect x="418" y="184" width="52" height="24" rx="6" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.6" />
        <text x="444" y="200" textAnchor="middle" fontSize="10" fontWeight="800" fill="#9f1239" fontFamily="monospace">
          :3389
        </text>
        <circle cx="335" cy="196" r="11" fill="#e11d48" />
        <path d="M331 192 L339 200 M339 192 L331 200" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />

        {/* Trasa 4: :445 BLOKOVÁNO */}
        <line x1="502" y1="246" x2="351" y2="246" stroke="#e11d48" strokeWidth="2.4" markerEnd="url(#fw-port-blk)" />
        <line x1="320" y1="246" x2="224" y2="246" stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray="4 4" />
        <rect x="418" y="234" width="52" height="24" rx="6" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.6" />
        <text x="444" y="250" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#9f1239" fontFamily="monospace">
          :445
        </text>
        <circle cx="335" cy="246" r="11" fill="#e11d48" />
        <path d="M331 242 L339 250 M339 242 L331 250" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      </svg>

      <div className="flex flex-wrap justify-center gap-4 text-xs text-slate-600 pt-1 border-t border-slate-200/80">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          Povoleno — paket projde na správný port ke službě
        </span>
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-600" />
          Blokováno — firewall paket zastaví a zahodí
        </span>
      </div>
    </div>
  );
}
