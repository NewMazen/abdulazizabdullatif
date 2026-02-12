import React from 'react';
import { Mic, Star, Wand2, ArrowLeft, MessageCircle } from 'lucide-react';
import { useContent } from '../../contexts/ContentContext';

export const Hero: React.FC = () => {
  const { content, setView } = useContent();
  const { hero } = content;

  const goToVoiceLab = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setView('voice-lab');
    window.location.hash = 'voice-lab';
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="hero" className="relative min-h-[90vh] md:min-h-screen flex items-center bg-brand-bg overflow-hidden pt-28 pb-10 md:pt-0 md:pb-0">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[5%] -right-[10%] w-[25rem] md:w-[40rem] h-[25rem] md:h-[40rem] bg-brand-accent/10 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute top-[20%] -left-[5%] w-[15rem] md:w-[25rem] h-[15rem] md:h-[25rem] bg-brand-primary/5 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-brand-bg to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 md:px-16 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10">
          
          <div className="lg:w-1/2 text-center lg:text-right space-y-6 md:space-y-8 animate-slide-up relative z-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-brand-accent/30 shadow-sm text-brand-primary text-[10px] md:text-xs font-bold uppercase tracking-widest mx-auto lg:mx-0">
              <Star className="w-3.5 h-3.5 text-brand-accent fill-current" />
              <span>{hero.title}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black leading-tight text-brand-primary tracking-tighter">
              <span className="block">{hero.name}</span>
              <span className="text-brand-accent block mt-2 text-xl md:text-3xl font-bold">{hero.tagline}</span>
            </h1>
            
            <div className="flex flex-col gap-6 pt-4 items-center lg:items-start">
                {/* Main CTA: Aziz AI */}
                <a 
                    href="#voice-lab"
                    onClick={goToVoiceLab}
                    className="w-full sm:w-fit px-10 py-6 bg-brand-primary text-white hover:bg-brand-dark font-black rounded-[2rem] transition-all shadow-2xl shadow-brand-primary/30 flex flex-col items-center sm:items-start justify-center gap-1 active:scale-95 group relative overflow-hidden"
                >
                    <div className="flex items-center gap-3 relative z-10">
                        <Wand2 className="w-6 h-6 text-brand-accent group-hover:rotate-12 transition-transform" />
                        <span className="text-xl md:text-2xl">عزيز AI</span>
                    </div>
                    <span className="text-[10px] md:text-xs opacity-70 font-bold relative z-10">حلل بصمتك الصوتية بدقة الذكاء الاصطناعي</span>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
                </a>

                {/* Nice Secondary Buttons Row */}
                <div className="flex flex-wrap items-center gap-4 justify-center lg:justify-start w-full">
                    <a 
                        href="#contact"
                        onClick={(e) => handleScrollTo(e, 'contact')}
                        className="px-8 py-4 bg-white border-2 border-brand-accent/20 text-brand-primary font-bold rounded-2xl transition-all flex items-center justify-center gap-3 hover:border-brand-accent hover:shadow-lg active:scale-95 group"
                    >
                        <div className="relative">
                            <MessageCircle className="w-5 h-5 text-brand-accent" />
                            <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        </div>
                        <span>تواصل معي</span>
                    </a>

                    <a 
                        href="#portfolio"
                        onClick={(e) => handleScrollTo(e, 'portfolio')}
                        className="px-8 py-4 bg-transparent text-gray-500 hover:text-brand-primary font-bold rounded-2xl transition-all flex items-center justify-center gap-2 group hover:bg-gray-50"
                    >
                        <span>استعرض أعمالي</span>
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>
          </div>

          <div className="lg:w-1/2 flex justify-center lg:justify-end relative z-10 scale-90 sm:scale-100">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[500px] md:h-[500px]">
              <div className="absolute inset-4 rounded-full border border-brand-accent/20 animate-[spin_30s_linear_infinite]"></div>
              <div className="absolute inset-0 rounded-full overflow-hidden border-[10px] border-white shadow-2xl animate-float bg-brand-primary/5">
                <img src={hero.heroImage} alt={hero.name} className="w-full h-full object-cover" />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-2 md:bottom-12 md:-right-6 bg-brand-dark p-4 md:p-6 rounded-[2rem] shadow-2xl border border-white/10 flex items-center gap-4 animate-bounce z-20">
                <div className="bg-brand-accent rounded-2xl p-2.5 md:p-3 text-brand-dark">
                  <Mic className="w-5 h-5 md:w-7 md:h-7" />
                </div>
                <div className="text-white">
                  <div className="text-[9px] md:text-xs text-brand-accent font-black uppercase tracking-widest mb-0.5">{hero.experienceLabel}</div>
                  <div className="text-sm md:text-xl font-black">{hero.experienceYears}</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};