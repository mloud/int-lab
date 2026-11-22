'use client';
import React from 'react';
import { TeacherChartSpec, TeacherTableData } from './practiceTypes';

interface PracticeTeacherPreviewProps {
  tables: TeacherTableData[];
  charts: TeacherChartSpec[];
  answers?: string[];
  note?: string;
}

const PIE_COLORS = ['#0f172a', '#2563eb', '#10b981', '#f59e0b', '#8b5cf6', '#94a3b8'];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeSlice(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

const MiniChartSvg: React.FC<{ spec: TeacherChartSpec }> = ({ spec }) => {
  const W = 280;
  const H = 150;
  const padL = 38;
  const padR = 14;
  const padT = 22;
  const padB = 26;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;

  if (spec.kind === 'bar') {
    const maxVal = Math.max(...spec.items.map((i) => i.value), 1) * 1.15;
    const maxRaw = Math.max(...spec.items.map((i) => i.value));
    const slotW = chartW / spec.items.length;
    const barW = Math.min(24, slotW * 0.62);

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-w-[280px]">
        <text x={W / 2} y={13} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#0f172a">
          {spec.title}
        </text>
        <line x1={padL} y1={padT} x2={padL} y2={padT + chartH} stroke="#334155" strokeWidth="1" />
        <line x1={padL} y1={padT + chartH} x2={W - padR} y2={padT + chartH} stroke="#334155" strokeWidth="1" />
        <text x={padL - 4} y={padT + 4} textAnchor="end" fontSize="7.5" fill="#64748b">
          {Math.round(maxVal)}
        </text>
        <text x={padL - 4} y={padT + chartH} textAnchor="end" fontSize="7.5" fill="#64748b">
          0
        </text>
        {spec.items.map((item, idx) => {
          const h = (item.value / maxVal) * chartH;
          const x = padL + idx * slotW + (slotW - barW) / 2;
          const y = padT + chartH - h;
          const isWinner = spec.highlightMax && item.value === maxRaw;
          return (
            <g key={item.label}>
              <rect
                x={x}
                y={y}
                width={barW}
                height={h}
                rx="2"
                fill={isWinner ? '#0f172a' : '#64748b'}
              />
              <text x={x + barW / 2} y={y - 3} textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#0f172a">
                {item.value}
              </text>
              <text x={x + barW / 2} y={padT + chartH + 11} textAnchor="middle" fontSize="8" fill="#334155">
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (spec.kind === 'grouped-bar') {
    const maxVal =
      Math.max(...spec.items.flatMap((i) => i.values), 1) * 1.15;
    const slotW = chartW / spec.items.length;
    const barW = Math.min(12, slotW * 0.34);

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-w-[280px]">
        <text x={W / 2} y={13} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#0f172a">
          {spec.title}
        </text>
        <line x1={padL} y1={padT} x2={padL} y2={padT + chartH} stroke="#334155" strokeWidth="1" />
        <line x1={padL} y1={padT + chartH} x2={W - padR} y2={padT + chartH} stroke="#334155" strokeWidth="1" />
        <text x={padL - 4} y={padT + 4} textAnchor="end" fontSize="7.5" fill="#64748b">
          {Math.round(maxVal)}
        </text>
        <text x={padL - 4} y={padT + chartH} textAnchor="end" fontSize="7.5" fill="#64748b">
          0
        </text>
        {spec.items.map((item, idx) => {
          const cx = padL + idx * slotW + slotW / 2;
          const h0 = (item.values[0] / maxVal) * chartH;
          const h1 = (item.values[1] / maxVal) * chartH;
          return (
            <g key={item.label}>
              <rect x={cx - barW - 1} y={padT + chartH - h0} width={barW} height={h0} fill="#0f172a" />
              <rect x={cx + 1} y={padT + chartH - h1} width={barW} height={h1} fill="#94a3b8" />
              <text x={cx} y={padT + chartH + 10} textAnchor="middle" fontSize="7.5" fill="#334155">
                {item.label}
              </text>
            </g>
          );
        })}
        {/* Legenda */}
        <rect x={padL + 10} y={H - 10} width="7" height="7" fill="#0f172a" />
        <text x={padL + 20} y={H - 4} fontSize="7.5" fill="#334155">{spec.seriesNames[0]}</text>
        <rect x={padL + 80} y={H - 10} width="7" height="7" fill="#94a3b8" />
        <text x={padL + 90} y={H - 4} fontSize="7.5" fill="#334155">{spec.seriesNames[1]}</text>
      </svg>
    );
  }

  if (spec.kind === 'stacked-bar') {
    const totals = spec.items.map((i) => i.values.reduce((a, b) => a + b, 0));
    const maxVal = Math.max(...totals, 1) * 1.15;
    const slotW = chartW / spec.items.length;
    const barW = Math.min(28, slotW * 0.55);
    const segColors = ['#0f172a', '#475569', '#94a3b8'];

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-w-[280px]">
        <text x={W / 2} y={13} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#0f172a">
          {spec.title}
        </text>
        <line x1={padL} y1={padT} x2={padL} y2={padT + chartH} stroke="#334155" strokeWidth="1" />
        <line x1={padL} y1={padT + chartH} x2={W - padR} y2={padT + chartH} stroke="#334155" strokeWidth="1" />
        <text x={padL - 4} y={padT + 4} textAnchor="end" fontSize="7.5" fill="#64748b">
          {Math.round(maxVal)}
        </text>
        <text x={padL - 4} y={padT + chartH} textAnchor="end" fontSize="7.5" fill="#64748b">
          0
        </text>
        {spec.items.map((item, idx) => {
          const x = padL + idx * slotW + (slotW - barW) / 2;
          let accY = padT + chartH;
          return (
            <g key={item.label}>
              {item.values.map((v, sIdx) => {
                const h = (v / maxVal) * chartH;
                accY -= h;
                return (
                  <g key={sIdx}>
                    <rect x={x} y={accY} width={barW} height={h} fill={segColors[sIdx % segColors.length]} stroke="#fff" strokeWidth="0.6" />
                    <text x={x + barW / 2} y={accY + h / 2 + 2.5} textAnchor="middle" fontSize="7" fontWeight="bold" fill="#ffffff">
                      {v}
                    </text>
                  </g>
                );
              })}
              <text x={x + barW / 2} y={padT + chartH + 10} textAnchor="middle" fontSize="8" fill="#334155">
                {item.label}
              </text>
            </g>
          );
        })}
        {spec.seriesNames.map((name, i) => (
          <g key={name} transform={`translate(${padL + i * 74}, ${H - 10})`}>
            <rect width="7" height="7" fill={segColors[i % segColors.length]} />
            <text x="10" y="6" fontSize="7" fill="#334155">{name}</text>
          </g>
        ))}
      </svg>
    );
  }

  if (spec.kind === 'line') {
    const maxVal = spec.yMax ?? Math.max(...spec.items.map((i) => i.value), 1) * 1.15;
    const getX = (idx: number) =>
      padL + (idx / Math.max(spec.items.length - 1, 1)) * chartW;
    const getY = (val: number) => padT + chartH - (val / maxVal) * chartH;
    const d = spec.items
      .map((item, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx)} ${getY(item.value)}`)
      .join(' ');

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-w-[280px]">
        <text x={W / 2} y={13} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#0f172a">
          {spec.title}
        </text>
        <line x1={padL} y1={padT} x2={padL} y2={padT + chartH} stroke="#334155" strokeWidth="1" />
        <line x1={padL} y1={padT + chartH} x2={W - padR} y2={padT + chartH} stroke="#334155" strokeWidth="1" />
        <text x={padL - 4} y={padT + 4} textAnchor="end" fontSize="7.5" fill="#64748b">{maxVal}</text>
        <text x={padL - 4} y={padT + chartH} textAnchor="end" fontSize="7.5" fill="#64748b">0</text>
        <path d={d} fill="none" stroke="#0f172a" strokeWidth="1.8" />
        {spec.items.map((item, idx) => (
          <g key={item.label}>
            <circle cx={getX(idx)} cy={getY(item.value)} r="2.6" fill="#0f172a" />
            <text x={getX(idx)} y={padT + chartH + 11} textAnchor="middle" fontSize="7.5" fill="#334155">
              {item.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (spec.kind === 'multi-line') {
    const maxVal =
      spec.yMax ?? Math.max(...spec.items.flatMap((i) => i.values), 1) * 1.1;
    const getX = (idx: number) =>
      padL + (idx / Math.max(spec.items.length - 1, 1)) * chartW;
    const getY = (val: number) => padT + chartH - (val / maxVal) * chartH;
    const d0 = spec.items
      .map((item, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx)} ${getY(item.values[0])}`)
      .join(' ');
    const d1 = spec.items
      .map((item, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx)} ${getY(item.values[1])}`)
      .join(' ');

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-w-[280px]">
        <text x={W / 2} y={13} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#0f172a">
          {spec.title}
        </text>
        <line x1={padL} y1={padT} x2={padL} y2={padT + chartH} stroke="#334155" strokeWidth="1" />
        <line x1={padL} y1={padT + chartH} x2={W - padR} y2={padT + chartH} stroke="#334155" strokeWidth="1" />
        <text x={padL - 4} y={padT + 4} textAnchor="end" fontSize="7.5" fill="#64748b">{maxVal}</text>
        <text x={padL - 4} y={padT + chartH} textAnchor="end" fontSize="7.5" fill="#64748b">0</text>
        <path d={d0} fill="none" stroke="#0f172a" strokeWidth="1.8" />
        <path d={d1} fill="none" stroke="#2563eb" strokeWidth="1.8" strokeDasharray="4 2" />
        {spec.items.map((item, idx) => (
          <g key={item.label}>
            <circle cx={getX(idx)} cy={getY(item.values[0])} r="2.3" fill="#0f172a" />
            <rect x={getX(idx) - 2} y={getY(item.values[1]) - 2} width="4" height="4" fill="#2563eb" />
            <text x={getX(idx)} y={padT + chartH + 10} textAnchor="middle" fontSize="7.5" fill="#334155">
              {item.label}
            </text>
          </g>
        ))}
        <line x1={padL + 8} y1={H - 6} x2={padL + 22} y2={H - 6} stroke="#0f172a" strokeWidth="1.8" />
        <text x={padL + 26} y={H - 3.5} fontSize="7.5" fill="#334155">{spec.seriesNames[0]}</text>
        <line x1={padL + 100} y1={H - 6} x2={padL + 114} y2={H - 6} stroke="#2563eb" strokeWidth="1.8" strokeDasharray="4 2" />
        <text x={padL + 118} y={H - 3.5} fontSize="7.5" fill="#334155">{spec.seriesNames[1]}</text>
      </svg>
    );
  }

  // pie or donut
  const total = spec.items.reduce((acc, i) => acc + i.value, 0) || 1;
  const cx = 82;
  const cy = 84;
  const r = 52;
  let angle = 0;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-w-[280px]">
      <text x={W / 2} y={13} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#0f172a">
        {spec.title}
      </text>
      {spec.items.map((item, idx) => {
        const sweep = (item.value / total) * 360;
        const startA = angle;
        const endA = angle + sweep;
        angle = endA;
        const fill = item.isOther ? '#cbd5e1' : PIE_COLORS[idx % PIE_COLORS.length];
        const pct = Math.round((item.value / total) * 100);
        return (
          <g key={item.label}>
            <path d={describeSlice(cx, cy, r, startA, endA)} fill={fill} stroke="#ffffff" strokeWidth="1.2" />
            {/* Legenda vpravo */}
            <rect x={152} y={32 + idx * 17} width="8" height="8" rx="1.5" fill={fill} stroke="#475569" strokeWidth="0.4" />
            <text x={164} y={39 + idx * 17} fontSize="8" fill="#1e293b">
              {item.label} ({pct} %)
            </text>
          </g>
        );
      })}
      {spec.kind === 'donut' && <circle cx={cx} cy={cy} r={24} fill="#ffffff" />}
    </svg>
  );
};

export const PracticeTeacherPreview: React.FC<PracticeTeacherPreviewProps> = ({
  tables,
  charts,
  answers,
  note,
}) => {
  return (
    <div className="mt-3 pt-3 border-t-2 border-dashed border-amber-400 bg-amber-50/40 p-3 rounded-lg">
      <div className="text-[9pt] font-bold uppercase tracking-wider text-amber-900 mb-2">
        Vzorové řešení pro učitele (tabulka + náhled grafu)
      </div>

      <div className="space-y-3">
        {tables.map((tbl, idx) => (
          <div
            key={tbl.title}
            className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3 items-center bg-white p-2.5 rounded border border-amber-200"
          >
            {/* Vzorová tabulka */}
            <div>
              <div className="text-[8.5pt] font-bold text-slate-700 mb-1">{tbl.title}</div>
              <table className="w-full border-collapse text-[8.5pt]">
                <thead>
                  <tr className="bg-slate-100">
                    {tbl.headers.map((h) => (
                      <th
                        key={h}
                        className="border border-slate-400 px-2 py-0.5 font-bold text-slate-900 text-center"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tbl.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`border border-slate-300 px-2 py-0.5 ${
                            cIdx === 0 ? 'text-left font-medium' : 'text-right font-mono'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* SVG náhled grafu */}
            {charts[idx] && (
              <div className="flex justify-center">
                <MiniChartSvg spec={charts[idx]} />
              </div>
            )}
          </div>
        ))}
      </div>

      {answers && answers.length > 0 && (
        <div className="mt-2.5 bg-white p-2 rounded border border-amber-200 text-[8.5pt] text-slate-800">
          <div className="font-bold text-amber-900 mb-1">
            Správné odpovědi na interpretační otázky:
          </div>
          <ol className="list-decimal pl-4 space-y-0.5">
            {answers.map((ans, idx) => (
              <li key={idx}>{ans}</li>
            ))}
          </ol>
        </div>
      )}

      {note && (
        <p className="mt-2 text-[8.5pt] text-amber-950 font-medium">
          <strong>Metodická poznámka:</strong> {note}
        </p>
      )}
    </div>
  );
};
