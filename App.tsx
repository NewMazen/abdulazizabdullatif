import React, { useEffect, useState } from 'react';
import { useContent, ContentProvider } from './contexts/ContentContext';
import { Hero } from './components/landing/Hero';
import { About } from './components/landing/About';
import { Portfolio } from './components/landing/Portfolio';
import { Services } from './components/landing/Services';
import { Clients } from './components/landing/Clients';
import { Contact } from './components/landing/Contact';
import { VoiceLab } from './components/landing/VoiceLab';
import { Login } from './components/admin/Login';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { LayoutDashboard, Mic, Menu, X, Sparkles, Wand2, MessageCircle } from 'lucide-react';

const ScrollMic: React.FC = () => {
  const [scrollPercentage, setScrollPercentage] = useState(0);
  const sectionIds = ['hero', 'about', 'services', 'clients', 'portfolio', 'contact'];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      const triggerPoint = scrollPosition + (windowHeight / 3);
      
      let activeIndex = 0;

      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i]);
        if (!el) continue;

        const { offsetTop, offsetHeight } = el;
        const offsetBottom = offsetTop + offsetHeight;

        if (triggerPoint >= offsetTop && triggerPoint < offsetBottom) {
          activeIndex = i;
          break;
        }
      }

      if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
        activeIndex = sectionIds.length - 1;
      }

      const totalPercent = (activeIndex / (sectionIds.length - 1)) * 100;
      
      setScrollPercentage(totalPercent);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); 
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed left-6 top-1/2 transform -translate-y-1/2 h-64 w-1 bg-gray-200/50 rounded-full z-40 hidden lg:flex flex-col justify-between items-center overflow-visible">
      
      {sectionIds.map((_, idx) => (
        <div 
          key={idx} 
          className="w-1.5 h-1.5 rounded-full bg-gray-300 z-0"
          style={{ 
             position: 'absolute',
             top: `${(idx / (sectionIds.length - 1)) * 100}%` 
          }}
        />
      ))}

      <div 
        className="absolute top-0 left-0 w-full bg-brand-accent rounded-full transition-all duration-500 ease-in-out"
        style={{ height: `${scrollPercentage}%` }}
      />
      
      <div 
        className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-brand-primary text-white rounded-full flex items-center justify-center shadow-xl border-2 border-brand-accent transition-all duration-500 ease-in-out z-50 hover:scale-110 cursor-pointer"
        style={{ top: `${scrollPercentage}%`, marginTop: '-20px' }}
        title="القائمة"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <Mic className="w-5 h-5" />
      </div>
    </div>
  );
};

const FloatingContact: React.FC = () => {
    const { content } = useContent();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggleVisible = () => {
            if (window.scrollY > 300) setVisible(true);
            else setVisible(false);
        };
        window.addEventListener('scroll', toggleVisible);
        return () => window.removeEventListener('scroll', toggleVisible);
    }, []);

    return (
        <a 
            href={`https://wa.me/${content.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`fixed bottom-8 right-8 z-[90] w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-500 hover:scale-110 active:scale-95 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
        >
            <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-20"></div>
            <MessageCircle className="w-7 h-7 relative z-10" />
        </a>
    );
}

const MainView: React.FC = () => {
  const { view, setView, content } = useContent();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#admin') setView('login');
      else if (hash === '#voice-lab') setView('voice-lab');
      else if (hash === '#dashboard' && view === 'admin') setView('admin');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [view, setView]);

  if (view === 'login') return <Login />;
  if (view === 'admin') return <AdminDashboard />;
  if (view === 'voice-lab') return <VoiceLab onBack={() => { setView('landing'); window.location.hash = ''; }} />;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    if (href === '#voice-lab') {
        setView('voice-lab');
        window.location.hash = 'voice-lab';
        return;
    }

    if (view !== 'landing') {
      setView('landing');
      setTimeout(() => {
        const id = href.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          try {
            window.history.pushState(null, '', href);
          } catch (err) {}
        }
      }, 100);
    } else {
      const id = href.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        try {
          window.history.pushState(null, '', href);
        } catch (err) {}
      }
    }
  };

  return (
    <div className="font-tajawal min-h-screen bg-brand-bg text-brand-dark selection:bg-brand-accent selection:text-white" dir="rtl">
      <ScrollMic />
      <FloatingContact />

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center gap-2 group">
             <div className="bg-brand-primary text-white p-2 rounded-lg group-hover:bg-brand-dark transition-colors">
                <Mic className="w-5 h-5" />
             </div>
             <div className="flex flex-col">
               <span className="font-bold text-lg leading-none text-brand-primary">عبدالعزيز عبداللطيف</span>
               <span className="text-[10px] font-medium text-gray-500">معلق صوتي</span>
             </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {content.navbar.map((link) => (
              <a 
                key={link.id}
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-brand-primary hover:bg-gray-50 transition-all cursor-pointer"
              >
                {link.name}
              </a>
            ))}
            
            <a 
              href="#voice-lab"
              onClick={(e) => handleNavClick(e, '#voice-lab')}
              className="px-4 py-2 rounded-full text-sm font-bold bg-brand-accent/10 text-brand-accent hover:bg-brand-accent hover:text-brand-dark flex items-center gap-1.5 transition-all cursor-pointer border border-brand-accent/20"
            >
              <Wand2 className="w-3.5 h-3.5" />
              عزيز AI
            </a>

            <a 
              href="#contact" 
              onClick={(e) => handleNavClick(e, '#contact')}
              className="mr-2 px-5 py-2 bg-brand-primary hover:bg-brand-dark text-white text-sm font-bold rounded-lg transition-all shadow-sm cursor-pointer"
            >
              تواصل معي
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-brand-primary p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 top-full shadow-xl py-4 px-6 flex flex-col gap-4 animate-slide-up">
            {content.navbar.map((link) => (
              <a 
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-gray-700 font-medium py-3 border-b border-gray-50 flex justify-between items-center cursor-pointer"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#voice-lab"
              onClick={(e) => handleNavClick(e, '#voice-lab')}
              className="text-brand-accent font-bold py-3 border-b border-gray-50 flex items-center gap-2 cursor-pointer"
            >
              <Wand2 className="w-4 h-4" />
              عزيز AI
            </a>
             <a 
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="text-center bg-brand-primary text-white font-bold py-3 rounded-xl mt-2 cursor-pointer"
            >
              تواصل معي
            </a>
          </div>
        )}
      </nav>

      <main>
        <Hero />
        <About />
        <Services />
        <Clients />
        <Portfolio />
        <Contact />
      </main>

      <footer className="bg-brand-dark text-gray-400 py-10 border-t border-brand-primary/20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xs">{content.footer?.copyrightText || "© 2025 جميع الحقوق محفوظة."}</span>
          </div>
          
          <div>
            <button 
              onClick={() => {
                window.location.hash = 'admin';
                setView('login');
              }}
              className="flex items-center gap-2 text-xs font-bold text-brand-secondary hover:text-white transition-colors bg-white/5 px-3 py-1.5 rounded-full"
            >
              <LayoutDashboard className="w-3 h-3" />
              دخول الموظفين
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ContentProvider>
      <MainView />
    </ContentProvider>
  );
};

export default App;