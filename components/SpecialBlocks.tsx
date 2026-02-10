
import React from 'react';
import { Quote, Flame, CheckCircle2, ShieldCheck, ListChecks, ArrowRight } from 'lucide-react';

export const VerseBox: React.FC<{ text: string; reference: string }> = ({ text, reference }) => (
  <div className="my-16 relative group">
    {/* Decorative Elements */}
    <div className="absolute -inset-1 bg-gradient-to-r from-secondary/20 to-accent/20 rounded-[2.5rem] blur opacity-50 group-hover:opacity-100 transition duration-1000"></div>

    <div className="relative bg-primary rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/10">
      <div className="absolute top-0 right-0 p-10 opacity-[0.03]">
        <ShieldCheck size={180} />
      </div>

      <div className="p-10 md:p-14 relative z-10">
        <Quote size={48} className="text-secondary mb-8 opacity-80" />

        <p className="text-2xl md:text-4xl font-serif text-white leading-relaxed mb-10 text-balance font-medium tracking-wide">
          "{text}"
        </p>

        <div className="flex items-center gap-4 border-t border-white/10 pt-8">
          <div className="h-px w-12 bg-secondary/50"></div>
          <p className="text-sm font-black text-secondary tracking-[0.25em] uppercase">{reference}</p>
        </div>
      </div>

      <div className="bg-black/20 p-4 text-center">
        <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold flex items-center justify-center gap-2">
          <ShieldCheck size={12} className="text-accent" /> Fundamento de Guerra
        </span>
      </div>
    </div>
  </div>
);

export const PrayerBox: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div className="my-16 relative">
    <div className="absolute top-0 left-8 -translate-y-1/2 bg-gradient-to-r from-secondary to-yellow-600 text-primary px-8 py-3 rounded-full shadow-xl shadow-secondary/20 z-20 flex items-center gap-3">
      <Flame size={18} className="fill-current animate-pulse" />
      <h4 className="font-black uppercase tracking-[0.15em] text-xs">{title}</h4>
    </div>

    <div className="bg-white rounded-[3rem] p-10 md:p-14 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-slate-100 relative mt-8 group hover:border-secondary/30 transition-colors duration-500">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dust.png')] opacity-10"></div>

      <p className="relative z-10 text-primary font-serif text-2xl md:text-3xl italic leading-relaxed text-center text-balance">
        "{text}"
      </p>
    </div>

    <div className="flex justify-center -mt-6 relative z-10">
      <div className="bg-slate-50 text-slate-400 px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest border border-slate-200 shadow-sm flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
        Ativação Espiritual
      </div>
    </div>
  </div>
);

export const VisualList: React.FC<{ items: string[] }> = ({ items }) => (
  <div className="my-16">
    <div className="flex items-center gap-3 mb-8 px-2">
      <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
        <ListChecks size={20} />
      </div>
      <span className="text-xs font-black uppercase text-slate-400 tracking-[0.2em]">Diretrizes Operacionais</span>
    </div>

    <div className="grid grid-cols-1 gap-4">
      {items.map((item, idx) => (
        <div key={idx} className="group flex items-start sm:items-center gap-6 p-6 bg-white rounded-[1.5rem] shadow-sm border border-slate-100 hover:border-accent hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-slate-200 to-transparent group-hover:via-accent transition-all"></div>

          <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-slate-50 text-slate-300 rounded-full border border-slate-100 group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-300 shadow-sm">
            {idx + 1}
          </div>

          <div className="flex-1">
            <span className="text-slate-700 font-medium text-lg md:text-xl group-hover:text-primary transition-colors">{item}</span>
          </div>

          <div className="opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300 text-accent">
            <CheckCircle2 size={24} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const TableBox: React.FC<{ title: string; headers: string[]; rows: string[][] }> = ({ title, headers, rows }) => (
  <div className="my-16 overflow-hidden bg-white rounded-[2rem] shadow-xl border border-slate-100">
    <div className="bg-primary px-8 py-6 border-b border-white/10 flex items-center gap-3">
      <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
      <h4 className="text-white font-black uppercase tracking-[0.2em] text-xs">{title}</h4>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            {headers.map((header, idx) => (
              <th key={idx} className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-500 whitespace-nowrap">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, rowIdx) => (
            <tr key={rowIdx} className="hover:bg-slate-50/50 transition-colors group">
              {row.map((cell, cellIdx) => (
                <td key={cellIdx} className={`px-8 py-6 text-sm text-slate-600 font-medium leading-relaxed ${cellIdx === 0 ? 'font-bold text-primary' : ''}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
