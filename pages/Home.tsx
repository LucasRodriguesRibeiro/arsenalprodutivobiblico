
import React from 'react';
import { BOOKS } from '../constants';
import BookCard from '../components/BookCard';
import { Sword, Target, Zap, ShieldAlert, Crosshair, Map, ShieldCheck, Flame, ChevronDown } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen pb-20 bg-background text-slate-800">
      {/* Hero Section Tática - Premium Redesign */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-24 px-5 overflow-hidden bg-primary selection:bg-secondary selection:text-primary">

        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_bottom,rgba(11,17,32,0.8),rgba(11,17,32,0.95)),url('https://images.unsplash.com/photo-1436450412783-12afbd3558cc?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-fixed opacity-40 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/50 to-primary"></div>

          {/* Abstract Glows */}
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-secondary/20 blur-[120px] rounded-full animate-float opacity-30"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent/10 blur-[150px] rounded-full animate-float animation-delay-2000 opacity-20"></div>
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 hover:bg-white/10 transition-all cursor-default animate-fade-in-down">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            <span className="text-[10px] md:text-xs font-bold text-slate-300 uppercase tracking-[0.25em]">Arsenal de Estratégia de Guerra</span>
          </div>

          <h1 className="text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-serif font-black text-white mb-6 md:mb-8 leading-[0.9] tracking-tighter mix-blend-lighten text-balance">
            PRODUTIVIDADE <br />
            <span className="text-transparent bg-clip-text bg-gold-gradient italic relative">
              PARA O REINO
            </span>
          </h1>

          <p className="text-slate-300 text-base md:text-2xl max-w-2xl mx-auto leading-relaxed font-light mb-10 px-2 text-balance drop-shadow-lg">
            Organize sua rotina para <span className="text-white font-medium border-b border-secondary/50 pb-0.5">romper em sua vida de oração</span> e disciplina. Um arsenal de elite para quem busca eficácia espiritual.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 w-full sm:w-auto px-4 sm:px-0">
            <button
              onClick={() => document.getElementById('arsenal')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-premium w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 rounded-xl font-black text-xs md:text-sm tracking-[0.2em] flex items-center justify-center gap-3 shadow-glow hover:shadow-lg hover:shadow-secondary/20 group"
            >
              ACESSAR ARSENAL
              <Crosshair size={18} className="group-hover:rotate-45 transition-transform" />
            </button>

            <button
              onClick={() => document.getElementById('manifesto')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 rounded-xl border border-white/20 text-white font-bold text-xs md:text-sm tracking-[0.2em] hover:bg-white/5 hover:border-white/40 transition-all flex items-center justify-center gap-3 backdrop-blur-sm"
            >
              LER O MANIFESTO
            </button>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
            <ChevronDown className="text-white w-6 h-6" />
          </div>
        </div>
      </section>

      {/* Pilares Estratégicos - Glass Cards */}
      <section className="relative z-20 px-6 -mt-24 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { icon: Target, title: "Inteligência Bíblica", text: "Fundamentação sólida para identificar e destruir distrações.", gradient: "from-blue-500/20 to-purple-500/20", border: "hover:border-blue-400" },
              { icon: Map, title: "Plano de Ataque", text: "Método prático para organizar seu tempo sob a vontade de Deus.", gradient: "from-emerald-500/20 to-teal-500/20", border: "hover:border-emerald-400" },
              { icon: Flame, title: "Disciplina de Elite", text: "Hábitos inegociáveis de oração e foco total.", gradient: "from-orange-500/20 to-red-500/20", border: "hover:border-orange-400" }
            ].map((item, idx) => (
              <div key={idx} className={`bg-white rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-10 shadow-xl border border-slate-100 backdrop-blur-xl relative overflow-hidden group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${item.border}`}>
                <div className={`absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br ${item.gradient} blur-[40px] md:blur-[50px] rounded-full opacity-50 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500`}></div>

                <div className="w-12 h-12 md:w-16 md:h-16 bg-slate-50 text-primary rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 shadow-inner ring-1 ring-black/5 group-hover:bg-primary group-hover:text-gold-gradient transition-colors duration-300 relative z-10">
                  <item.icon size={24} className="group-hover:text-secondary transition-colors md:w-8 md:h-8" />
                </div>

                <h3 className="text-lg md:text-xl font-bold text-primary uppercase tracking-tight mb-2 md:mb-3 relative z-10">{item.title}</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed relative z-10">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção de Armamentos */}
      <section id="arsenal" className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="text-secondary font-black text-xs uppercase tracking-[0.3em] flex items-center gap-2">
              <span className="w-8 h-px bg-secondary"></span> Arsenal Disponível
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-black text-primary leading-tight">
              EQUIPAMENTOS DE <span className="italic text-slate-400 font-serif">ROMPIMENTO</span>
            </h2>
            <p className="text-slate-500 text-base md:text-lg">Selecione sua ferramenta para iniciar a operação.</p>
          </div>

          <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex -space-x-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-500">
                  {i}
                </div>
              ))}
            </div>
            <div className="h-4 w-px bg-slate-200 mx-2"></div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
              <Zap size={14} className="inline text-accent mr-1" /> 3 Ativos
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12Perspective ">
          {BOOKS.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* O Princípio da Ordem - Manifesto */}
      <section id="manifesto" className="max-w-6xl mx-auto px-4 md:px-6 pb-20 md:pb-24">
        <div className="bg-primary rounded-[2rem] md:rounded-[3rem] p-8 md:p-24 text-center text-white shadow-2xl shadow-primary/30 relative overflow-hidden">
          {/* Background Decor */}
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="absolute top-0 right-0 p-20 opacity-5 mix-blend-overlay">
            <ShieldCheck size={400} />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto">
            <h3 className="text-[10px] md:text-xs font-bold text-secondary uppercase tracking-[0.3em] mb-6 md:mb-6">Diretriz de Ordem Máxima</h3>

            <div className="mb-8 md:mb-12 relative">
              <ShieldCheck className="w-10 h-10 md:w-12 md:h-12 text-secondary/30 mx-auto mb-4 md:mb-6" />
              <p className="font-serif text-2xl md:text-5xl text-white leading-tight italic">
                “Tudo, porém, seja feito com <span className="text-secondary decoration-white/20 underline decoration-1 underline-offset-8">decência e ordem</span>.”
              </p>
              <p className="mt-4 md:mt-6 text-slate-400 text-xs md:text-sm font-bold tracking-[0.2em] uppercase">– 1 Coríntios 14:40</p>
            </div>

            <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent mx-auto mb-12"></div>

            <p className="text-slate-300 text-lg md:text-2xl font-light leading-relaxed mb-10 text-balance">
              A guerra pela sua produtividade é vencida no campo da organização. <br className="hidden md:block" />
              <strong className="text-white font-bold">Sem ordem, não há rompimento.</strong> Sem disciplina, não há vitória.
            </p>

            <button className="text-white hover:text-secondary transition-colors font-bold text-sm tracking-[0.2em] border-b border-white/20 hover:border-secondary pb-1">
              CONHECER A FUNDAMENTAÇÃO
            </button>
          </div>
        </div>
      </section>

      {/* Footer Profissional */}
      <footer className="bg-white border-t border-slate-200 py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-secondary shadow-lg">
                <Sword size={20} />
              </div>
              <div>
                <h4 className="text-xl font-bold tracking-tight text-primary">ARSENAL BÍBLICO</h4>
                <p className="text-[9px] text-slate-400 font-extrabold tracking-[0.2em] uppercase">Estratégias do Reino</p>
              </div>
            </div>
          </div>

          <div className="text-center md:text-right space-y-2">
            <p className="text-slate-400 text-xs font-medium">© 2026 Plataforma Produtividade Bíblica. Todos os direitos reservados.</p>
            <p className="text-slate-300 text-[10px] font-bold uppercase tracking-widest">Soli Deo Gloria</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
