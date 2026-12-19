'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Search, X, ChevronRight, BookOpen } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Fuse from 'fuse.js';
import { SEARCH_INDEX } from '@/config/curriculum';
import { useCurriculum } from '@/components/providers/CurriculumContext';
import { getCurriculumIcon } from '@/registry/curriculum';
import { STANDALONE_TEXTBOOKS, resolveStaticAssetHref } from '@/registry/textbooks';
import { STANDALONE_TOOLS } from '@/registry/tools';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchEntry {
  id: string;
  title: string;
  path: string;
  description?: string;
  keywords: string[];
  badgeLabel: string;
  badgeClass: string;
  icon: React.ElementType;
  isStaticHtml?: boolean;
  inPreparation?: boolean;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchEntry[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { school } = useCurriculum();

  // Sjednocený živý vyhledávací index: učebnice + nástroje + aktuální kurikulum školy + klíčová slova ze SEARCH_INDEX
  const allEntries = useMemo<SearchEntry[]>(() => {
    const byPath = new Map<string, SearchEntry>();
    const legacyKeywordsByPath = new Map<string, string[]>();

    for (const item of SEARCH_INDEX) {
      legacyKeywordsByPath.set(item.path, item.keywords || []);
    }

    // 1. Interaktivní učebnice (nezávislé na ročnících)
    for (const book of STANDALONE_TEXTBOOKS) {
      byPath.set(book.href, {
        id: `textbook-${book.id}`,
        title: book.title,
        path: book.href,
        description: book.description,
        keywords: ['učebnice', 'prezentace', 'slajdy', book.subtitle, ...book.highlights],
        badgeLabel: 'Učebnice',
        badgeClass: 'bg-teal-50 text-teal-700 border border-teal-200',
        icon: book.icon,
        isStaticHtml: book.isStaticHtml,
      });
    }

    // 2. Samostatné nástroje & laboratoře
    for (const tool of STANDALONE_TOOLS) {
      byPath.set(tool.route, {
        id: `tool-${tool.id}`,
        title: tool.title,
        path: tool.route,
        description: tool.description,
        keywords: ['nástroj', 'editor', tool.tag, tool.shortSubtitle],
        badgeLabel: 'Nástroj',
        badgeClass: 'bg-indigo-50 text-indigo-700 border border-indigo-200',
        icon: tool.icon,
      });
    }

    // 3. Živé kurikulum aktivní školy (předměty, kapitoly a podkapitoly)
    for (const div of school.divisions) {
      const divBadgeClass =
        div.id === 'obecna-it'
          ? 'bg-blue-50 text-blue-700 border border-blue-200'
          : div.id === 'stredni-skola'
            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            : 'bg-purple-50 text-purple-700 border border-purple-200';

      for (const grade of div.grades) {
        for (const subject of grade.subjects) {
          for (const chapter of subject.chapters) {
            if (chapter.hidden || chapter.unavailable) continue;

            const chapterIcon = getCurriculumIcon(chapter.icon);
            if (!byPath.has(chapter.route)) {
              byPath.set(chapter.route, {
                id: `${subject.id}-${chapter.id}`,
                title: chapter.title,
                path: chapter.route,
                description: chapter.description,
                keywords: [
                  subject.title,
                  grade.gradeLabel,
                  div.title,
                  chapter.tag,
                  ...(legacyKeywordsByPath.get(chapter.route) || []),
                ],
                badgeLabel: subject.title,
                badgeClass: divBadgeClass,
                icon: chapterIcon,
                inPreparation: chapter.inPreparation,
              });
            }

            if (chapter.subchapters) {
              for (const sub of chapter.subchapters) {
                if (sub.hidden || sub.unavailable) continue;
                if (!byPath.has(sub.route)) {
                  byPath.set(sub.route, {
                    id: `${chapter.id}-${sub.id}`,
                    title: sub.title,
                    path: sub.route,
                    description: sub.description,
                    keywords: [
                      chapter.title,
                      subject.title,
                      grade.gradeLabel,
                      sub.tag,
                      ...(legacyKeywordsByPath.get(sub.route) || []),
                    ],
                    badgeLabel: `${subject.title} · ${chapter.title}`,
                    badgeClass: divBadgeClass,
                    icon: getCurriculumIcon(sub.icon),
                    inPreparation: sub.inPreparation,
                  });
                }
              }
            }
          }
        }
      }
    }

    // 4. Doplnění případných starších položek z legacy SEARCH_INDEX (pokud ještě nejsou v mapě)
    for (const legacy of SEARCH_INDEX) {
      if (!byPath.has(legacy.path)) {
        byPath.set(legacy.path, {
          id: `legacy-${legacy.id}`,
          title: legacy.title,
          path: legacy.path,
          description: legacy.description,
          keywords: legacy.keywords || [],
          badgeLabel: legacy.category === 'informatika' ? 'Základní škola' : 'Specializovaná IT',
          badgeClass: 'bg-slate-100 text-slate-600',
          icon: legacy.icon || BookOpen,
        });
      }
    }

    return Array.from(byPath.values());
  }, [school]);

  const fuse = useMemo(
    () =>
      new Fuse(allEntries, {
        keys: [
          { name: 'title', weight: 0.5 },
          { name: 'keywords', weight: 0.3 },
          { name: 'description', weight: 0.15 },
          { name: 'badgeLabel', weight: 0.05 },
        ],
        threshold: 0.32,
        includeScore: true,
      }),
    [allEntries]
  );

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
      document.body.style.overflow = 'hidden';
    } else {
      setQuery('');
      setResults([]);
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (val.trim() === '') {
      setResults([]);
      return;
    }
    setResults(fuse.search(val).map((r) => r.item).slice(0, 10));
  };

  const handleSelect = (entry: SearchEntry) => {
    onClose();
    if (entry.isStaticHtml) {
      window.location.assign(resolveStaticAssetHref(entry.path));
    } else {
      router.push(entry.path);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] sm:pt-[14vh] px-4 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/45 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200 flex flex-col max-h-[78vh]">
        {/* Header / Input */}
        <div className="flex items-center px-4 py-4 border-b border-slate-100 bg-white">
          <Search className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleSearch}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && results.length > 0) {
                e.preventDefault();
                handleSelect(results[0]);
              }
            }}
            placeholder="Hledat lekce, učebnice, nástroje (např. firewall, micro:bit, diagram)..."
            className="flex-1 text-base sm:text-lg outline-none bg-transparent placeholder:text-slate-400 text-slate-800"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Zavřít vyhledávání"
            className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="overflow-y-auto flex-1">
          {query.trim() !== '' && results.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-sm">
              Pro dotaz „{query}“ jsme nenašli žádnou shodu.
            </div>
          ) : results.length > 0 ? (
            <ul className="py-2">
              {results.map((entry) => {
                const Icon = entry.icon || BookOpen;
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(entry)}
                      className="w-full text-left px-4 py-3 hover:bg-slate-50 flex items-center gap-3.5 transition-colors group border-l-2 border-transparent hover:border-indigo-500"
                    >
                      <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center shrink-0 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-bold text-slate-800 group-hover:text-indigo-700 transition-colors truncate">
                            {entry.title}
                          </h4>
                          <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full ${entry.badgeClass}`}>
                            {entry.badgeLabel}
                          </span>
                          {entry.inPreparation && (
                            <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                              V přípravě
                            </span>
                          )}
                        </div>
                        {entry.description && (
                          <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                            {entry.description}
                          </p>
                        )}
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-400 transition-colors shrink-0" />
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="py-8 px-6 text-slate-400 text-sm">
              <p className="mb-2.5 font-bold text-slate-600">Zkuste vyhledat:</p>
              <div className="flex flex-wrap gap-2">
                {['micro:bit', 'vývojové diagramy', 'firewall', 'FAT', 'binární', 'Python', 'komprese'].map((tip) => (
                  <button
                    key={tip}
                    type="button"
                    onClick={() => {
                      setQuery(tip);
                      setResults(fuse.search(tip).map((r) => r.item).slice(0, 10));
                    }}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 text-xs font-bold transition-colors"
                  >
                    {tip}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-100 px-4 py-2.5 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <span>
              <span className="border border-slate-200 bg-white rounded px-1.5 py-0.5 font-mono shadow-2xs text-slate-600">Enter</span> otevřít první
            </span>
            <span>
              <span className="border border-slate-200 bg-white rounded px-1.5 py-0.5 font-mono shadow-2xs text-slate-600">Esc</span> zavřít
            </span>
          </div>
          <div>{allEntries.length} položek v indexu</div>
        </div>
      </div>
    </div>
  );
}
