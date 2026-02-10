
import React from 'react';
import { Lock, Sword, CheckCircle2, ChevronRight, Star } from 'lucide-react';
import { Book } from '../types';

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const isActive = book.status === 'active';

  return (
    <div className={`group relative bg-white rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 border border-slate-100 flex flex-col h-full transform hover:-translate-y-1 ${!isActive ? 'grayscale opacity-80' : ''}`}>

      {/* Badge de Status - Floating */}
      <div className="absolute top-6 left-6 z-20">
        <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md border border-white/20 shadow-lg ${isActive ? 'bg-secondary text-primary' : 'bg-slate-800 text-slate-400'}`}>
          {isActive ? <CheckCircle2 size={12} className="text-primary" /> : <Lock size={12} />}
          {isActive ? 'Disponível' : 'Em Breve'}
        </div>
      </div>

      {/* Decorative Shine Effect */}
      <div className="absolute inset-0 z-10 bg-gradient-to-tr from-white/0 via-white/0 to-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

      {/* Imagem Cover */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 z-10 group-hover:bg-primary/0 transition-colors duration-500"></div>
        <img
          src={book.coverImage}
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-90"></div>

        {/* Title Overlay on Image */}
        <div className="absolute bottom-0 left-0 p-8 z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          <div className="text-secondary text-[10px] font-black uppercase tracking-[0.3em] mb-2 flex items-center gap-2">
            <Star size={10} className="fill-secondary" /> Módulo Tático
          </div>
          <h3 className="text-2xl font-serif font-black text-white leading-tight mb-2 group-hover:text-secondary transition-colors">
            {book.title}
          </h3>
        </div>
      </div>

      {/* Content Body */}
      <div className="flex-1 flex flex-col p-8 pt-6">
        <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8 line-clamp-3">
          {book.description}
        </p>

        <div className="mt-auto">
          {isActive ? (
            <button
              onClick={() => window.location.hash = `#/read/${book.id}`}
              className="w-full relative overflow-hidden group/btn bg-primary text-white py-4 px-6 rounded-2xl font-black text-xs tracking-[0.2em] shadow-lg transition-all duration-300 hover:shadow-secondary/25 hover:bg-primary/90 active:scale-95 flex items-center justify-between"
            >
              <div className="absolute inset-0 w-0 bg-secondary transition-all duration-[250ms] ease-out group-hover/btn:w-full opacity-10"></div>
              <span>INICIAR LEITURA</span>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover/btn:bg-secondary group-hover/btn:text-primary transition-colors">
                <ChevronRight size={16} />
              </div>
            </button>
          ) : (
            <div className="w-full py-4 px-6 bg-slate-50 text-slate-400 rounded-2xl font-bold text-[10px] tracking-widest text-center border-2 border-dashed border-slate-200 uppercase cursor-not-allowed">
              <Lock size={14} className="inline mr-2 -mt-0.5" /> EM BREVE
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookCard;
