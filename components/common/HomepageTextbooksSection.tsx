'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen } from 'lucide-react';
import {
  STANDALONE_TEXTBOOKS,
  resolveStaticAssetHref,
} from '@/registry/textbooks';

export const HomepageTextbooksSection: React.FC = () => {
  if (STANDALONE_TEXTBOOKS.length === 0) return null;

  return (
    <motion.section
      id="ucebnice"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.25 }}
      className="mt-7 w-full max-w-5xl mx-auto"
    >
      {/* Centrovaný oddělovač sekce */}
      <div className="flex items-center gap-4 mb-3.5">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300/80 to-slate-300/80" />
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-slate-200/80 shadow-2xs text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">
          <BookOpen className="w-3.5 h-3.5 text-teal-600" />
          <span>Interaktivní učebnice</span>
        </span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-300/80 to-slate-300/80" />
      </div>

      {/* Kompaktní sekundární dlaždice — jasně menší a lehčí než hlavní karty ročníků */}
      <div
        className={`grid gap-3.5 ${
          STANDALONE_TEXTBOOKS.length === 1
            ? 'grid-cols-1 max-w-2xl mx-auto'
            : STANDALONE_TEXTBOOKS.length === 2
              ? 'grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {STANDALONE_TEXTBOOKS.map((book) => {
          const Icon = book.icon;
          const cardClass =
            'group relative w-full text-left cursor-pointer bg-white/85 hover:bg-white backdrop-blur-md rounded-2xl border border-slate-200/80 hover:border-slate-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 px-4 py-3.5 pl-5 flex items-center justify-between gap-3.5 transition-all duration-200 overflow-hidden no-underline';
          const content = (
            <>
              {/* Tenký levý barevný akcentní proužek */}
              <div
                className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${book.gradient}`}
              />

              <div className="flex items-center gap-3.5 min-w-0 flex-1">
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${book.gradient} text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 group-hover:-rotate-3 transition-transform duration-200`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <h3 className="text-sm sm:text-base font-black text-slate-900 tracking-tight leading-snug">
                      {book.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-wider leading-none">
                      {book.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-snug mt-0.5 line-clamp-2">
                    {book.description}
                  </p>
                </div>
              </div>

              <div className="w-8 h-8 rounded-xl bg-slate-100/90 border border-slate-200/70 group-hover:bg-slate-900 group-hover:border-slate-900 text-slate-400 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </>
          );

          return book.isStaticHtml ? (
            <a
              key={book.id}
              id={`textbook-${book.id}`}
              href={resolveStaticAssetHref(book.href)}
              className={cardClass}
            >
              {content}
            </a>
          ) : (
            <Link
              key={book.id}
              id={`textbook-${book.id}`}
              href={book.href}
              className={cardClass}
            >
              {content}
            </Link>
          );
        })}
      </div>
    </motion.section>
  );
};
