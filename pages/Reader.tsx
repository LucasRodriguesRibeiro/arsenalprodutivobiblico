
import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { BOOKS } from '../constants';
import { VerseBox, PrayerBox, VisualList, TableBox } from '../components/SpecialBlocks';
import { ChevronRight, Layout, Bookmark, X, Crosshair, ChevronLeft, CheckCircle2, Menu, Share2, Type } from 'lucide-react';

const Reader: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [readingProgress, setReadingProgress] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  const book = BOOKS.find(b => b.id === id);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTo(0, 0);
    }
    setReadingProgress(0);
  }, [activeChapterIndex]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    const progress = (scrollTop / (scrollHeight - clientHeight)) * 100;
    setReadingProgress(progress);
  };

  if (!book || !book.chapters) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center bg-primary text-white">
        <h2 className="text-3xl font-black mb-6">Equipamento não localizado</h2>
        <button
          onClick={() => window.location.hash = '/'}
          className="bg-secondary text-primary px-8 py-3 rounded-2xl font-black text-xs tracking-widest hover:bg-white transition-colors"
        >
          Retornar ao Arsenal
        </button>
      </div>
    );
  }

  const currentChapter = book.chapters[activeChapterIndex];

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden text-slate-800">

      {/* HUD - Centro de Comando Superior */}
      <header className="h-16 flex items-center justify-between px-4 md:px-8 bg-primary/95 backdrop-blur-md text-white border-b border-white/5 relative z-50 shadow-lg">

        {/* Left: Back & Title */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => window.location.hash = '/'}
            className="p-2 -ml-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-all"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="hidden sm:block">
            <h1 className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary leading-none mb-1 opacity-90">{book.title}</h1>
            <p className="text-sm font-bold text-white line-clamp-1">Fase {activeChapterIndex + 1}: {currentChapter.title}</p>
          </div>
        </div>

        {/* Center: Progress Bar (Desktop) */}
        <div className="absolute left-1/2 bottom-0 w-full md:w-1/3 -translate-x-1/2 h-1 bg-white/10 hidden md:block">
          <div
            className="h-full bg-gradient-to-r from-secondary to-accent transition-all duration-300 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
            style={{ width: `${readingProgress}%` }}
          ></div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button
            className="md:hidden p-2 text-slate-300 hover:text-white"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <Menu size={20} />
          </button>

          <button
            className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-bold tracking-wider transition-all"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <Layout size={16} className="text-secondary" />
            <span>MAPA</span>
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar - Mapa de Operações (Glass Panel) */}
        <aside className={`
          fixed inset-y-0 left-0 w-80 bg-primary/95 backdrop-blur-xl border-r-2 border-white/5 z-50 transform transition-transform duration-500 ease-spring
          ${isSidebarOpen ? 'translate-x-0 shadow-[20px_0_50px_rgba(0,0,0,0.5)]' : '-translate-x-full'}
          md:relative md:translate-x-0 ${!isSidebarOpen && 'md:hidden'}
        `}>
          <div className="p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-black text-secondary uppercase tracking-[0.2em] text-xs flex items-center gap-2">
                <Bookmark size={16} />
                Etapas de Rompimento
              </h3>
              <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-slate-400 hover:text-white">
                <X size={24} />
              </button>
            </div>

            <nav className="space-y-2 flex-1 overflow-y-auto pr-2 custom-scrollbar">
              {book.chapters.map((chapter, index) => (
                <button
                  key={chapter.id}
                  onClick={() => {
                    setActiveChapterIndex(index);
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full group relative flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-300 overflow-hidden
                    ${activeChapterIndex === index
                      ? 'bg-gradient-to-r from-secondary/20 to-transparent text-white border-l-2 border-secondary'
                      : 'hover:bg-white/5 text-slate-400 hover:text-slate-200 border-l-2 border-transparent'
                    }
                  `}
                >
                  <span className={`text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-md transition-colors ${activeChapterIndex === index ? 'bg-secondary text-primary' : 'bg-slate-800 text-slate-500'}`}>
                    {index + 1}
                  </span>
                  <span className="text-sm font-bold flex-1 leading-tight uppercase tracking-tight">{chapter.title}</span>
                  {activeChapterIndex > index && <CheckCircle2 size={16} className="text-accent" />}
                </button>
              ))}
            </nav>

            <div className="mt-6 p-5 bg-gradient-to-br from-slate-800 to-black rounded-2xl border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <Crosshair className="text-secondary" size={16} />
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Diretriz</p>
              </div>
              <p className="text-xs font-bold leading-relaxed text-slate-300">"Execute. Não hesite. O campo de batalha é conquistado em movimento."</p>
            </div>
          </div>
        </aside>

        {/* Content Area - Immersive Reader */}
        <main
          ref={contentRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto bg-slate-50 relative selection:bg-secondary/30"
        >
          {/* Progress Bar (Mobile) */}
          <div className="fixed top-16 left-0 right-0 h-1 bg-slate-200 z-40 md:hidden">
            <div className="h-full bg-secondary" style={{ width: `${readingProgress}%` }}></div>
          </div>

          <article className="max-w-3xl mx-auto px-6 py-20 md:py-32">
            <header className="mb-24 text-center">
              <span className="inline-block py-1 px-3 rounded-full bg-secondary/10 text-secondary border border-secondary/20 font-black text-[10px] tracking-[0.3em] uppercase mb-8">
                Etapa Operacional {activeChapterIndex + 1}
              </span>
              <h2 className="text-4xl md:text-6xl font-serif font-black text-primary leading-[1.1] mb-8 tracking-tight capitalize text-balance">
                {currentChapter.title}
              </h2>
              <div className="w-24 h-1.5 bg-gradient-to-r from-secondary to-accent mx-auto rounded-full"></div>
            </header>

            <div className="space-y-10">
              {currentChapter.sections.map((section) => (
                <div key={section.id} className="animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-backwards">
                  {section.type === 'text' && (
                    <p className="text-xl md:text-2xl text-slate-600 leading-[1.8] font-medium font-serif text-justify md:text-left">
                      {section.content}
                    </p>
                  )}
                  {section.type === 'verse' && (
                    <VerseBox text={section.content.text} reference={section.content.reference} />
                  )}
                  {section.type === 'prayer' && (
                    <PrayerBox title={section.content.title} text={section.content.text} />
                  )}
                  {section.type === 'list' && (
                    <VisualList items={section.content} />
                  )}
                  {section.type === 'table' && (
                    <TableBox title={section.title} headers={section.content.headers} rows={section.content.rows} />
                  )}
                </div>
              ))}
            </div>

            {/* Stage Complete Marker */}
            <div className="my-24 flex items-center justify-center gap-4 opacity-50">
              <div className="h-px w-20 bg-slate-300"></div>
              <span className="text-slate-400 text-xs uppercase tracking-widest font-bold">Fim da Etapa</span>
              <div className="h-px w-20 bg-slate-300"></div>
            </div>

            {/* Navigation HUD */}
            <footer className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-20">
              <button
                disabled={activeChapterIndex === 0}
                onClick={() => setActiveChapterIndex(v => v - 1)}
                className={`group flex items-center gap-3 px-6 py-4 rounded-xl hover:bg-white text-slate-400 hover:text-primary transition-all font-bold text-xs tracking-[0.2em] uppercase ${activeChapterIndex === 0 ? 'invisible' : ''}`}
              >
                <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                Anterior
              </button>

              <button
                disabled={activeChapterIndex === (book.chapters?.length || 0) - 1}
                onClick={() => setActiveChapterIndex(v => v + 1)}
                className={`relative overflow-hidden group w-full sm:w-auto flex items-center justify-center gap-8 py-5 px-10 rounded-2xl bg-primary text-white shadow-xl hover:shadow-2xl hover:shadow-primary/20 transition-all active:scale-95 ${activeChapterIndex === (book.chapters?.length || 0) - 1 ? 'hidden' : ''}`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-secondary to-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative font-black text-xs tracking-[0.3em] uppercase flex items-center gap-2">
                  Próxima Missão
                </span>
                <ChevronRight size={18} className="relative group-hover:translate-x-1 transition-transform" />
              </button>

              {(activeChapterIndex === (book.chapters?.length || 0) - 1) && (
                <button
                  onClick={() => window.location.hash = '/'}
                  className="relative overflow-hidden group w-full sm:w-auto flex items-center justify-center gap-6 py-5 px-10 rounded-2xl bg-accent text-white shadow-xl hover:shadow-2xl hover:shadow-accent/20 transition-all active:scale-95"
                >
                  <span className="font-black text-xs tracking-[0.3em] uppercase">Missão Cumprida</span>
                  <CheckCircle2 size={18} />
                </button>
              )}
            </footer>
          </article>
        </main>
      </div>
    </div>
  );
};

export default Reader;
