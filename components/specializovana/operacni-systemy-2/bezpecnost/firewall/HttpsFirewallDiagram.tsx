'use client';

import React from 'react';

interface HttpsFirewallDiagramProps {
  /** Index kroku 0..4 odpovídající HTTPS_SIM_STEPS */
  stepIndex: number;
}

/**
 * Interaktivní krokovatelné SVG schéma HTTPS komunikace z pohledu klienta.
 * Navazuje vizuálně na schémata z teorie (Počítač/OS s IP, Firewall uvnitř OS, Server).
 */
export function HttpsFirewallDiagram({ stepIndex }: HttpsFirewallDiagramProps) {
  const isPrep = stepIndex === 0;
  const isOutbound = stepIndex === 1;
  const isServer = stepIndex === 2;
  const isReplyOk = stepIndex === 3;
  const isBlocked = stepIndex === 4;

  const clientHighlight = isPrep || isReplyOk;
  const serverHighlight = isServer || isOutbound;
  const firewallActive = isOutbound || isReplyOk || isBlocked;

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-5 bg-slate-50 rounded-3xl border-2 border-slate-200">
      <svg
        viewBox="0 0 640 236"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Krokovatelné schéma HTTPS komunikace mezi klientem, stavovým firewallem a webovým serverem"
      >
        <defs>
          <marker id="sim-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
          </marker>
          <marker id="sim-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
          </marker>
          <marker id="sim-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
          </marker>
          <marker id="sim-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8" />
          </marker>
        </defs>

        {/* Vnější rámec: POČÍTAČ (Operační systém) */}
        <rect x="12" y="10" width="376" height="216" rx="20" fill="#ffffff" stroke="#64748b" strokeWidth="2.2" />
        <text x="28" y="32" fontSize="11" fontWeight="900" fill="#334155" fontFamily="sans-serif">
          POČÍTAČ (Operační systém)
        </text>
        <rect x="242" y="17" width="134" height="22" rx="8" fill="#e0e7ff" stroke="#6366f1" strokeWidth="1.5" />
        <text x="309" y="32" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#312e81" fontFamily="monospace">
          IP: 192.168.1.25
        </text>

        {/* Klient uvnitř OS: Webový prohlížeč + dočasný port :54321 */}
        <rect
          x="26"
          y="54"
          width="176"
          height="106"
          rx="14"
          fill={isReplyOk ? '#ecfdf5' : clientHighlight ? '#eff6ff' : '#f8fafc'}
          stroke={isReplyOk ? '#10b981' : clientHighlight ? '#2563eb' : '#cbd5e1'}
          strokeWidth={clientHighlight ? '2.4' : '1.8'}
        />
        <text x="114" y="76" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#1e293b" fontFamily="sans-serif">
          Webový prohlížeč
        </text>
        <text x="114" y="91" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748b" fontFamily="sans-serif">
          (Klient)
        </text>

        {/* Dočasný port uvnitř prohlížeče */}
        <rect
          x="44"
          y="104"
          width="140"
          height="42"
          rx="10"
          fill={isReplyOk ? '#d1fae5' : isPrep ? '#dbeafe' : '#eef2ff'}
          stroke={isReplyOk ? '#059669' : isPrep ? '#2563eb' : '#6366f1'}
          strokeWidth={isPrep || isReplyOk ? '2' : '1.5'}
        />
        <text
          x="114"
          y="119"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="800"
          fill={isReplyOk ? '#065f46' : '#3730a3'}
          fontFamily="sans-serif"
        >
          DOČASNÝ PORT
        </text>
        <text
          x="114"
          y="137"
          textAnchor="middle"
          fontSize="13.5"
          fontWeight="900"
          fill={isReplyOk ? '#047857' : '#1e3a8a'}
          fontFamily="monospace"
        >
          :54321
        </text>

        {/* Spodní služba uvnitř OS: Vzdálená plocha :3389 (pro kontrast v kroku 5) */}
        <rect
          x="26"
          y="174"
          width="176"
          height="36"
          rx="10"
          fill="#f8fafc"
          stroke={isBlocked ? '#94a3b8' : '#e2e8f0'}
          strokeWidth="1.6"
          opacity={isBlocked ? 1 : 0.65}
        />
        <text x="36" y="196" fontSize="10" fontWeight="800" fill="#475569" fontFamily="sans-serif">
          Vzdálená plocha
        </text>
        <rect x="148" y="181" width="46" height="22" rx="6" fill="#64748b" />
        <text x="171" y="196" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff" fontFamily="monospace">
          :3389
        </text>

        {/* FIREWALL uvnitř OS na pravé hranici počítače */}
        <rect
          x="294"
          y="54"
          width="80"
          height="156"
          rx="14"
          fill="#fff1f2"
          stroke="#e11d48"
          strokeWidth={firewallActive ? '2.6' : '2'}
        />
        <text x="334" y="72" textAnchor="middle" fontSize="10" fontWeight="900" fill="#9f1239" fontFamily="sans-serif">
          FIREWALL
        </text>
        <text x="334" y="83" textAnchor="middle" fontSize="8" fontWeight="700" fill="#be123c" fontFamily="sans-serif">
          (součást OS)
        </text>

        {/* Klidový štít uvnitř firewallu (v kroku 1 a 3) */}
        {(isPrep || isServer) && (
          <path
            d="M334 114 L348 120 V132 C348 141 342 147 334 150 C326 147 320 141 320 132 V120 Z"
            fill="#e11d48"
            opacity="0.16"
            stroke="#e11d48"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}

        {/* PRAVÁ STRANA: WEBOVÝ SERVER (seznam.cz :443) */}
        <rect
          x="488"
          y="54"
          width="140"
          height="106"
          rx="14"
          fill={isServer ? '#ecfdf5' : '#ffffff'}
          stroke={serverHighlight ? '#059669' : '#94a3b8'}
          strokeWidth={serverHighlight ? '2.4' : '1.8'}
        />
        <text x="558" y="75" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#1e293b" fontFamily="sans-serif">
          WEBOVÝ SERVER
        </text>
        <text x="558" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569" fontFamily="monospace">
          77.75.79.222
        </text>
        <rect
          x="506"
          y="104"
          width="104"
          height="42"
          rx="10"
          fill={isServer ? '#059669' : '#ecfdf5'}
          stroke="#10b981"
          strokeWidth="1.8"
        />
        <text
          x="558"
          y="119"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="800"
          fill={isServer ? '#d1fae5' : '#065f46'}
          fontFamily="sans-serif"
        >
          SLUŽBA HTTPS
        </text>
        <text
          x="558"
          y="137"
          textAnchor="middle"
          fontSize="13.5"
          fontWeight="900"
          fill={isServer ? '#ffffff' : '#047857'}
          fontFamily="monospace"
        >
          :443
        </text>

        {/* PRAVÁ STRANA DOLE: Cizí počítač (pro krok 5) */}
        <rect
          x="488"
          y="174"
          width="140"
          height="36"
          rx="10"
          fill={isBlocked ? '#fff1f2' : '#f8fafc'}
          stroke={isBlocked ? '#e11d48' : '#cbd5e1'}
          strokeWidth={isBlocked ? '2.2' : '1.5'}
          opacity={isBlocked ? 1 : 0.45}
        />
        <text
          x="558"
          y="190"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="900"
          fill={isBlocked ? '#9f1239' : '#64748b'}
          fontFamily="sans-serif"
        >
          Cizí počítač
        </text>
        <text
          x="558"
          y="203"
          textAnchor="middle"
          fontSize="8.8"
          fontWeight="700"
          fill={isBlocked ? '#be123c' : '#94a3b8'}
          fontFamily="monospace"
        >
          185.12.44.9
        </text>

        {/* === KROK 1: Připravený paket u prohlížeče === */}
        {isPrep && (
          <g>
            <line x1="204" y1="106" x2="286" y2="106" stroke="#2563eb" strokeWidth="2.4" strokeDasharray="5 4" markerEnd="url(#sim-arr-blue)" />
            <rect x="214" y="84" width="66" height="20" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.4" />
            <text x="247" y="98" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1d4ed8" fontFamily="monospace">
              ➔ :443
            </text>
          </g>
        )}

        {/* === KROK 2 (a ztlumeně Krok 3): Odchozí paket :54321 -> :443 === */}
        {(isOutbound || isServer) && (
          <g opacity={isOutbound ? 1 : 0.35}>
            <line
              x1="204"
              y1="106"
              x2="482"
              y2="106"
              stroke={isOutbound ? '#2563eb' : '#94a3b8'}
              strokeWidth="2.6"
              markerEnd={isOutbound ? 'url(#sim-arr-blue)' : 'url(#sim-arr-muted)'}
            />
            <rect x="404" y="94" width="68" height="24" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
            <text x="438" y="110" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#1d4ed8" fontFamily="monospace">
              ➔ :443
            </text>
            {isOutbound && (
              <>
                <circle cx="334" cy="106" r="11" fill="#10b981" />
                <path d="M329 106 L332.5 109.5 L339.5 102.5" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <text x="248" y="98" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1d4ed8" fontFamily="sans-serif">
                  odchozí ven
                </text>
              </>
            )}
          </g>
        )}

        {/* === KROK 3: Server chystá odpověď zpět na :54321 === */}
        {isServer && (
          <g>
            <line x1="486" y1="144" x2="404" y2="144" stroke="#059669" strokeWidth="2.4" strokeDasharray="5 4" markerEnd="url(#sim-arr-green)" />
            <rect x="406" y="150" width="72" height="20" rx="6" fill="#d1fae5" stroke="#059669" strokeWidth="1.4" />
            <text x="442" y="164" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#065f46" fontFamily="monospace">
              ← :54321
            </text>
          </g>
        )}

        {/* === KROK 4: Příchozí odpověď puštěna stavovým firewallem === */}
        {isReplyOk && (
          <g>
            <line x1="486" y1="144" x2="208" y2="144" stroke="#059669" strokeWidth="2.6" markerEnd="url(#sim-arr-green)" />
            <rect x="402" y="132" width="72" height="24" rx="6" fill="#d1fae5" stroke="#059669" strokeWidth="1.6" />
            <text x="438" y="148" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#065f46" fontFamily="monospace">
              ← :54321
            </text>
            <circle cx="334" cy="144" r="11" fill="#10b981" />
            <path d="M329 144 L332.5 147.5 L339.5 140.5" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <text x="248" y="136" textAnchor="middle" fontSize="9" fontWeight="800" fill="#047857" fontFamily="sans-serif">
              odpověď zpět
            </text>
          </g>
        )}

        {/* === KROK 5: Nevyžádaný cizí paket blokován === */}
        {isBlocked && (
          <g>
            <line x1="486" y1="192" x2="350" y2="192" stroke="#e11d48" strokeWidth="2.6" markerEnd="url(#sim-arr-red)" />
            <line x1="318" y1="192" x2="206" y2="192" stroke="#cbd5e1" strokeWidth="1.8" strokeDasharray="4 4" />
            <rect x="404" y="180" width="68" height="24" rx="6" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.6" />
            <text x="438" y="196" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#9f1239" fontFamily="monospace">
              :3389
            </text>
            <circle cx="334" cy="192" r="11" fill="#e11d48" />
            <path d="M330 188 L338 196 M338 188 L330 196" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
}
