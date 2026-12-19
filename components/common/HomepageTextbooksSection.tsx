'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Presentation } from 'lucide-react';
import {
  STANDALONE_TEXTBOOKS,
  resolveStaticAssetHref,
  type StandaloneTextbook,
} from '@/registry/textbooks';

export const HomepageTextbooksSection: React.FC = () => {
  const router = useRouter();

  if (STANDALONE_TEXTBOOKS.length === 0) return null;

  const isSingle = STANDALONE_TEXTBOOKS.length === 1;

  const handleOpen = (book: StandaloneTextbook) => {
    if (book.isStaticHtml) {
      window.location.assign(resolveStaticAssetHref(book.href));
    } else {
      router.push(book.href);
    }
  };

  return (
    <motion.section
      id="ucebnice"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.25 }}
      className="mt-10 w-full max-w-5xl mx-auto"
    >
      {/* Centrovaný oddělovač sekce */}
      <div className="flex items-center gap-4 mb-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300/80 to-slate-300/80" />
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-slate-200/80 shadow-2xs text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">
          <BookOpen className="w-3.5 h-3.5 text-teal-600" />
          <span>Interaktivní učebnice</span>
        </span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-300/80 to-slate-300/80" />
      </div>

      {/* 1 učebnice -> reprezentativní celošířková karta; 2+ učebnice -> vyvážená mřížka */}
      {isSingle ? (
        (() => {
          const book = STANDALONE_TEXTBOOKS[0];
          const Icon = book.icon;
          return (
            <div
              id={`textbook-${book.id}`}
              onClick={() => handleOpen(book)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpen(book);
                }
              }}
              className="group relative cursor-pointer bg-white/90 hover:bg-white backdrop-blur-md rounded-[2rem] border-2 border-white hover:border-teal-200/90 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-teal-500/10 p-5 sm:p-6 transition-all duration-300 overflow-hidden"
            >
              {/* Barevný levý akcentní proužek */}
              <div className={`absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b ${book.gradient}`} />

              <div className="pl-2 flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="flex items-start gap-4 min-w-0 flex-1">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${book.gradient} text-white flex items-center justify-center shrink-0 shadow-lg group-hover:scale-105 group-hover:-rotate-3 transition-transform duration-300`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                        {book.title}
                      </h3>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[10px] font-black uppercase tracking-wider">
                        <Presentation className="w-3 h-3" />
                        {book.badge}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                      {book.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {book.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-600 text-[11px] font-bold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className={`shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r ${book.gradient} text-white font-black text-xs uppercase tracking-wider shadow-md group-hover:shadow-lg transition-all`}
                >
                  <span>{book.actionLabel ?? 'Otevřít učebnici'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          );
        })()
      ) : (
        <div
          className={`grid gap-5 ${
            STANDALONE_TEXTBOOKS.length === 2
              ? 'grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {STANDALONE_TEXTBOOKS.map((book) => {
            const Icon = book.icon;
            return (
              <div
                key={book.id}
                id={`textbook-${book.id}`}
                onClick={() => handleOpen(book)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpen(book);
                  }
                }}
                className="group relative cursor-pointer bg-white/90 hover:bg-white backdrop-blur-md rounded-[2rem] border-2 border-white hover:border-slate-200 shadow-lg hover:shadow-xl p-6 flex flex-col justify-between gap-4 transition-all duration-300 overflow-hidden"
              >
                <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${book.gradient}`} />
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${book.gradient} text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 group-hover:-rotate-3 transition-transform`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-wider">
                      {book.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 tracking-tight">{book.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">{book.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {book.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div
                  className={`w-full px-4 py-2.5 rounded-xl bg-gradient-to-r ${book.gradient} text-white font-black text-xs uppercase tracking-wider flex items-center justify-between shadow-sm`}
                >
                  <span>{book.actionLabel ?? 'Otevřít učebnici'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </motion.section>
  );
};
