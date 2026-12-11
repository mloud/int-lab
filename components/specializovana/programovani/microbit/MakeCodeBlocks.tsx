"use client";

import React from 'react';

export type MakeCodeCategory =
  | 'basic'
  | 'input'
  | 'music'
  | 'led'
  | 'radio'
  | 'loops'
  | 'logic'
  | 'variables'
  | 'math'
  | 'functions'
  | 'arrays'
  | 'text';

const CATEGORY_STYLES: Record<MakeCodeCategory, { bg: string; border: string; hexBg: string; hexBorder: string }> = {
  basic: { bg: 'bg-[#1E90FF]', border: 'border-[#156EC4]', hexBg: 'bg-[#1E90FF]', hexBorder: 'bg-[#156EC4]' },
  input: { bg: 'bg-[#D400D4]', border: 'border-[#A600A6]', hexBg: 'bg-[#D400D4]', hexBorder: 'bg-[#A600A6]' },
  music: { bg: 'bg-[#E63022]', border: 'border-[#B82216]', hexBg: 'bg-[#E63022]', hexBorder: 'bg-[#B82216]' },
  led: { bg: 'bg-[#5C2D91]', border: 'border-[#44206D]', hexBg: 'bg-[#5C2D91]', hexBorder: 'bg-[#44206D]' },
  radio: { bg: 'bg-[#E3008C]', border: 'border-[#B3006E]', hexBg: 'bg-[#E3008C]', hexBorder: 'bg-[#B3006E]' },
  loops: { bg: 'bg-[#20A049]', border: 'border-[#177A37]', hexBg: 'bg-[#20A049]', hexBorder: 'bg-[#177A37]' },
  logic: { bg: 'bg-[#00A4A6]', border: 'border-[#007C7D]', hexBg: 'bg-[#00A4A6]', hexBorder: 'bg-[#007C7D]' },
  variables: { bg: 'bg-[#DC143C]', border: 'border-[#AD0E2E]', hexBg: 'bg-[#DC143C]', hexBorder: 'bg-[#AD0E2E]' },
  math: { bg: 'bg-[#9400D3]', border: 'border-[#6F009E]', hexBg: 'bg-[#9400D3]', hexBorder: 'bg-[#6F009E]' },
  functions: { bg: 'bg-[#3455DB]', border: 'border-[#253FA8]', hexBg: 'bg-[#3455DB]', hexBorder: 'bg-[#253FA8]' },
  arrays: { bg: 'bg-[#E65722]', border: 'border-[#B54217]', hexBg: 'bg-[#E65722]', hexBorder: 'bg-[#B54217]' },
  text: { bg: 'bg-[#B8860B]', border: 'border-[#8C6507]', hexBg: 'bg-[#B8860B]', hexBorder: 'bg-[#8C6507]' },
};

export const MakeCodeBlock = ({
  category,
  children,
  className = '',
}: {
  category: MakeCodeCategory;
  children: React.ReactNode;
  className?: string;
}) => {
  const s = CATEGORY_STYLES[category];
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1.5 m-0.5 rounded-md text-white font-bold text-xs sm:text-sm border-b-2 shadow-sm leading-none whitespace-nowrap select-none ${s.bg} ${s.border} ${className}`}
    >
      {children}
    </span>
  );
};

export const MakeCodeReporter = ({
  category = 'variables',
  children,
  className = '',
}: {
  category?: MakeCodeCategory;
  children: React.ReactNode;
  className?: string;
}) => {
  const s = CATEGORY_STYLES[category];
  return (
    <span
      className={`inline-flex items-center px-3 py-1.5 m-0.5 rounded-full text-white font-bold text-xs sm:text-sm border-b-2 shadow-sm leading-none whitespace-nowrap select-none ${s.bg} ${s.border} ${className}`}
    >
      {children}
    </span>
  );
};

export const MakeCodeInput = ({
  children,
  type = 'number',
  className = '',
}: {
  children?: React.ReactNode;
  type?: 'number' | 'text' | 'dropdown' | 'empty';
  className?: string;
}) => {
  if (type === 'empty') {
    return (
      <span
        className={`inline-flex items-center justify-center min-w-[26px] h-[22px] px-1.5 mx-1 rounded-full bg-white/95 border border-black/20 shadow-inner ${className}`}
      />
    );
  }

  let roundedClass = 'rounded-full';
  if (type === 'text') roundedClass = 'rounded';
  if (type === 'dropdown') roundedClass = 'rounded-md pr-4 relative bg-black/15 text-white border-white/25';

  const isDropdown = type === 'dropdown';

  return (
    <span
      className={`inline-flex items-center justify-center mx-1 min-w-[22px] h-[22px] px-2 text-xs sm:text-sm font-mono font-bold shadow-inner border ${
        isDropdown
          ? 'bg-black/20 text-white border-white/25 rounded-md pr-4 relative'
          : `bg-white text-slate-800 border-black/20 ${roundedClass}`
      } ${className}`}
    >
      {children}
      {isDropdown && (
        <span className="absolute right-1.5 top-1/2 -translate-y-1/2 w-0 h-0 border-l-[3px] border-r-[3px] border-t-[4px] border-transparent border-t-white" />
      )}
    </span>
  );
};

export const MakeCodeHexagon = ({
  category = 'logic',
  children,
  isSlot = false,
  className = '',
}: {
  category?: MakeCodeCategory;
  children?: React.ReactNode;
  isSlot?: boolean;
  className?: string;
}) => {
  const s = CATEGORY_STYLES[category];
  return (
    <div
      className={`inline-flex self-start w-fit items-center shrink-0 ${s.hexBorder} p-[1.5px] mx-1 drop-shadow-sm ${className}`}
      style={{ clipPath: 'polygon(10px 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0 50%)' }}
    >
      <span
        className={`inline-flex items-center justify-center px-3 py-1 min-w-[26px] min-h-[26px] text-white font-bold text-xs sm:text-sm leading-none whitespace-nowrap ${
          isSlot ? s.hexBorder : s.hexBg
        }`}
        style={{ clipPath: 'polygon(9px 0, calc(100% - 9px) 0, 100% 50%, calc(100% - 9px) 100%, 9px 100%, 0 50%)' }}
      >
        {children}
      </span>
    </div>
  );
};

export const MakeCodeCBlock = ({
  category,
  topLabel,
  children,
  isLoop = false,
  isHat = false,
}: {
  category: MakeCodeCategory;
  topLabel?: React.ReactNode;
  children?: React.ReactNode;
  isLoop?: boolean;
  isHat?: boolean;
}) => {
  const s = CATEGORY_STYLES[category];
  return (
    <div className="inline-flex flex-col m-1 text-white font-bold text-xs sm:text-sm leading-none align-middle drop-shadow-sm select-none">
      <div
        className={`flex items-center px-2.5 py-1.5 ${
          isHat ? 'rounded-t-2xl rounded-br-lg' : 'rounded-t-lg rounded-br-lg'
        } ${s.bg}`}
      >
        {topLabel ? topLabel : children}
      </div>
      <div className="flex">
        <div className={`w-4 ${s.bg}`} />
        <div className="bg-transparent min-h-[1.5rem] p-1 flex-1 flex flex-col items-start gap-0.5">
          {topLabel ? children : <div className="h-4 w-16" />}
        </div>
      </div>
      <div className={`h-5 rounded-b-lg rounded-tr-lg border-b-2 flex items-center justify-end pr-2 ${s.bg} ${s.border}`}>
        {isLoop && (
          <svg
            className="w-3 h-3 text-white opacity-85"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 16v-4a4 4 0 0 0-4-4H5" />
            <path d="M9 4L5 8l4 4" />
          </svg>
        )}
      </div>
    </div>
  );
};

export const MakeCodeCElseBlock = ({
  category = 'logic',
  topLabel = 'když',
  bottomLabel = 'pak',
  midLabel = 'jinak',
  condition,
  children,
  elseChildren,
}: {
  category?: MakeCodeCategory;
  topLabel?: React.ReactNode;
  bottomLabel?: React.ReactNode;
  midLabel?: React.ReactNode;
  condition?: React.ReactNode;
  children?: React.ReactNode;
  elseChildren?: React.ReactNode;
}) => {
  const s = CATEGORY_STYLES[category];
  return (
    <div className="inline-flex flex-col m-1 text-white font-bold text-xs sm:text-sm leading-none align-middle drop-shadow-sm select-none">
      <div className={`flex items-center px-2.5 py-1.5 rounded-t-lg rounded-br-lg ${s.bg}`}>
        <span className="mr-1">{topLabel}</span>
        {condition !== undefined ? condition : <MakeCodeHexagon isSlot category={category} />}
        <span className="ml-1">{bottomLabel}</span>
      </div>
      <div className="flex">
        <div className={`w-4 ${s.bg}`} />
        <div className="bg-transparent min-h-[1.5rem] p-1 flex-1 flex flex-col items-start gap-0.5">{children}</div>
      </div>
      <div className={`flex items-center px-2.5 py-1.5 rounded-r-lg ${s.bg}`}>{midLabel}</div>
      <div className="flex">
        <div className={`w-4 ${s.bg}`} />
        <div className="bg-transparent min-h-[1.5rem] p-1 flex-1 flex flex-col items-start gap-0.5">{elseChildren}</div>
      </div>
      <div className={`h-5 rounded-b-lg rounded-tr-lg border-b-2 ${s.bg} ${s.border}`} />
    </div>
  );
};

export const MakeCodeLedGrid = ({ pattern }: { pattern: number[][] }) => {
  return (
    <div className="inline-grid grid-cols-5 gap-1 p-1.5 rounded-lg bg-[#156EC4] ml-2">
      {pattern.flat().map((on, idx) => (
        <span
          key={idx}
          className={`w-2.5 h-2.5 rounded-[2px] ${on ? 'bg-white shadow-[0_0_4px_#fff]' : 'bg-[#1E90FF]/60'}`}
        />
      ))}
    </div>
  );
};

export const MakeCodeAvailableBlocks = ({
  children,
  title = 'Nápověda — bloky v MakeCode, které se ti budou hodit:',
}: {
  children: React.ReactNode;
  title?: string;
}) => (
  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
    <div className="text-xs font-black uppercase tracking-wider text-slate-500">{title}</div>
    <div className="flex flex-wrap gap-2 items-center">{children}</div>
  </div>
);
