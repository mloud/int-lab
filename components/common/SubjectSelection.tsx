'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, ArrowRight, Search, Clock, GraduationCap, Wrench } from 'lucide-react';
import TechStackSimulation from './TechStackSimulation';
import { motion, AnimatePresence } from 'motion/react';
import SearchModal from './SearchModal';
import SchoolDivisionCard from '@/components/ui/SchoolDivisionCard';
import { useCurriculum } from '@/components/providers/CurriculumContext';
import { getCurriculumIcon } from '@/registry/curriculum';
import { STANDALONE_TOOLS } from '@/registry/tools';
import LandingFooter from './LandingFooter';

interface SubjectSelectionProps {
  onSelectInformatika?: () => void;
  onSelectSpecializovana?: () => void;
  onSelectArHub?: () => void;
}

const SubjectSelection: React.FC<SubjectSelectionProps> = ({
  onSelectInformatika,
  onSelectSpecializovana,
  onSelectArHub,
}) => {
  const router = useRouter();
  const { school, availableSchools, switchSchool, divisions } = useCurriculum();
  const [showTechStack, setShowTechStack] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showVersion, setShowVersion] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<'info' | 'spec' | null>(null);

  const lastBuild = process.env.NEXT_PUBLIC_LAST_BUILD || 'Lokální dev verze (nesestaveno)';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-slate-50 overflow-hidden flex flex-col items-center justify-between font-sans selection:bg-indigo-500/30">
      
      {/* Background Animated Gradients & Textures */}
      <div className="absolute inset-0 w-full h-full">
        {/* Subtle animated grid */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        
        {/* Soft Pastel Orbs */}
        <motion.div 
          animate={{ 
            x: hoveredCard === 'info' ? 50 : hoveredCard === 'spec' ? -50 : 0,
            y: [0, -15, 0],
            scale: hoveredCard === 'info' ? 1.1 : 1
          }}
          transition={{ duration: 4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-blue-300/30 rounded-full blur-[100px] pointer-events-none"
        />
        <motion.div 
          animate={{ 
            x: hoveredCard === 'spec' ? -50 : hoveredCard === 'info' ? 50 : 0,
            y: [0, 20, 0],
            scale: hoveredCard === 'spec' ? 1.1 : 1
          }}
          transition={{ duration: 5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          className="absolute bottom-1/4 right-1/4 w-[40rem] h-[40rem] bg-purple-300/30 rounded-full blur-[100px] pointer-events-none"
        />
      </div>
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 pt-12 pb-8 flex flex-col items-center flex-1 justify-center">
        
        {/* Global Actions Container */}
        <div className="absolute top-8 right-8 z-50 flex items-center gap-3">
          
          <button 
            onClick={() => setShowVersion(true)}
            className="flex items-center justify-center w-10 h-10 bg-white/80 backdrop-blur-md border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 rounded-full text-slate-500 hover:text-blue-600 transition-all"
            title="Informace o verzi"
          >
            <Clock className="w-5 h-5" />
          </button>

          <button 
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-md border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 rounded-full text-slate-500 hover:text-slate-800 transition-all font-bold text-xs uppercase tracking-wider"
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Hledat</span>
            <span className="hidden sm:inline font-mono px-1.5 py-0.5 bg-slate-100 rounded text-slate-400 text-[10px]">Ctrl+K</span>
          </button>
        </div>

        {/* Hero Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-14 flex flex-col items-center text-center"
        >
          <motion.div 
            whileHover={{ rotate: 180, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center p-4 bg-white rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-200/50 mb-8"
          >
            <Sparkles className="w-8 h-8 text-indigo-500" />
          </motion.div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-slate-900 mb-6 tracking-tighter">
            INTERAKTIVNÍ{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600">
              LAB
            </span>
          </h1>
          <p className="text-base sm:text-xl text-slate-500 font-bold tracking-[0.35em] uppercase">
            Mezioborový výukový portál
          </p>

          {/* Přepínač školy (ZŠ vs Kompletní škola) */}
          {availableSchools.length > 1 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 inline-flex p-1.5 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200/80 shadow-lg shadow-slate-200/50"
            >
              {availableSchools.map((s) => {
                const isActive = s.id === school.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => switchSchool(s.id)}
                    className={`relative flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm tracking-wide transition-all ${
                      isActive
                        ? 'bg-slate-900 text-white shadow-md'
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/70'
                    }`}
                  >
                    <GraduationCap className={`w-4 h-4 ${isActive ? 'text-indigo-300' : 'text-slate-400'}`} />
                    <span>{s.shortName || s.name}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    )}
                  </button>
                );
              })}
            </motion.div>
          )}
        </motion.div>

        {/* Selection Cards (dynamicky generované z konfigurace aktivní školy) */}
        <motion.div 
          layout
          className={`grid gap-8 w-full transition-all duration-300 ${
            divisions.length === 1 
              ? 'grid-cols-1 max-w-xl mx-auto' 
              : divisions.length === 2 
              ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto' 
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {divisions.map((division) => {
              const DivisionIcon = getCurriculumIcon(division.icon);
              const Watermark = getCurriculumIcon(division.watermarkIcon || 'Code');
              const handleCardClick = () => {
                if (division.id === 'obecna-it' && onSelectInformatika) {
                  onSelectInformatika();
                } else if (division.id === 'specializovana-it' && onSelectSpecializovana) {
                  onSelectSpecializovana();
                } else {
                  router.push(division.route);
                }
              };

              return (
                <motion.div
                  key={division.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="w-full h-full"
                >
                  <SchoolDivisionCard
                    title={division.title}
                    description={division.description}
                    icon={DivisionIcon}
                    watermarkIcon={Watermark}
                    colorScheme={division.colorScheme}
                    onClick={handleCardClick}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Oddělený skleněný panel: Samostatné nástroje & Laboratoře */}
        {STANDALONE_TOOLS.length > 0 && (
          <motion.section
            id="nastroje"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-12 w-full max-w-4xl mx-auto"
          >
            {/* Jemný centrovaný oddělovač */}
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300/80 to-slate-300/80" />
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-slate-200/80 shadow-2xs text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">
                <Wrench className="w-3.5 h-3.5 text-indigo-500" />
                <span>Nástroje &amp; Laboratoře</span>
              </span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-300/80 to-slate-300/80" />
            </div>

            {/* Skleněný Tool Dock */}
            <div className="bg-white/75 backdrop-blur-md rounded-[2rem] border-2 border-white shadow-xl shadow-slate-200/50 p-3 sm:p-4">
              <div
                className={`grid gap-3 ${
                  STANDALONE_TOOLS.length === 1
                    ? 'grid-cols-1 max-w-md mx-auto'
                    : STANDALONE_TOOLS.length === 2
                      ? 'grid-cols-1 sm:grid-cols-2'
                      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {STANDALONE_TOOLS.map((tool) => {
                  const ToolIcon = tool.icon;
                  const handleToolClick = () => {
                    if (tool.id === 'ar-lab' && onSelectArHub) {
                      onSelectArHub();
                    } else {
                      router.push(tool.route);
                    }
                  };

                  return (
                    <button
                      key={tool.id}
                      id={`tool-${tool.id}`}
                      type="button"
                      onClick={handleToolClick}
                      className="group w-full flex items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-slate-50/80 hover:bg-white border border-slate-200/70 hover:border-slate-300 hover:shadow-md transition-all text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tool.gradient} text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 group-hover:-rotate-3 transition-transform`}
                        >
                          <ToolIcon className="w-6 h-6" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm sm:text-base font-black text-slate-900 tracking-tight leading-snug truncate">
                            {tool.title}
                          </div>
                          <div className="text-xs font-medium text-slate-500 truncate mt-0.5">
                            {tool.shortSubtitle}
                          </div>
                        </div>
                      </div>

                      <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 group-hover:bg-slate-900 group-hover:border-slate-900 text-slate-400 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}
      </div>
      
      {/* Elegantní patička s chráněným kontaktem a informacemi */}
      <LandingFooter 
        onOpenTechStack={() => setShowTechStack(true)}
        onOpenVersion={() => setShowVersion(true)}
      />

      <AnimatePresence>
        {showTechStack && (
          <TechStackSimulation onClose={() => setShowTechStack(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showVersion && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4"
            onClick={() => setShowVersion(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-slate-100 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-6">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-800 mb-2">Informace o verzi</h3>
              <p className="text-slate-500 text-sm mb-6">
                Tento portál je pravidelně aktualizován. Zde najdete přesný čas, kdy byla naposledy na server nahrána nová verze.
              </p>
              <div className="bg-slate-50 w-full p-4 rounded-xl border border-slate-100 mb-6 shadow-inner">
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-1">Poslední nasazení</span>
                <span className="font-mono text-blue-600 font-bold text-lg">{lastBuild}</span>
              </div>
              <button 
                onClick={() => setShowVersion(false)}
                className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors"
              >
                Zavřít okno
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
};

export default SubjectSelection;
