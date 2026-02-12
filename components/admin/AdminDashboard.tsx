import React, { useState, useEffect } from 'react';
import { useContent } from '../../contexts/ContentContext';
import { LayoutDashboard, Type, Image as ImageIcon, LogOut, Save, Star, MessageCircle, Settings, Users, Check, Loader2, Menu, X } from 'lucide-react';
import { SiteContent } from '../../types';

import { GeneralSection } from './sections/GeneralSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { ClientsSection } from './sections/ClientsSection';
import { PortfolioSection } from './sections/PortfolioSection';
import { FeaturedSection } from './sections/FeaturedSection';
import { ContactSection } from './sections/ContactSection';

export const AdminDashboard: React.FC = () => {
  const { content: globalContent, updateSection, logout } = useContent();
  const [activeTab, setActiveTab] = useState<'general' | 'about' | 'services' | 'clients' | 'portfolio' | 'featured' | 'contact'>('general');
  const [pendingContent, setPendingContent] = useState<SiteContent>(globalContent);
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setPendingContent(globalContent);
  }, [globalContent]);

  const handleLocalUpdate = (section: keyof SiteContent, data: any) => {
    setPendingContent(prev => {
      let newSectionState;
      if (Array.isArray(prev[section])) {
        newSectionState = data;
      } else {
        newSectionState = { ...prev[section], ...data };
      }
      return { ...prev, [section]: newSectionState };
    });
    setIsDirty(true);
  };

  const handleSaveChanges = async () => {
    setIsSaving(true);
    try {
      const sections: (keyof SiteContent)[] = ['hero', 'about', 'contact', 'navbar', 'footer', 'featured'];
      for (const section of sections) {
        await updateSection(section, pendingContent[section]);
      }
      await updateSection('clients' as any, { title: pendingContent.clients.title, subtitle: pendingContent.clients.subtitle });
      setIsDirty(false);
      setShowSaveSuccess(true);
      setTimeout(() => setShowSaveSuccess(false), 2000);
    } catch (err) {
      console.error("Save error:", err);
    } finally {
      setIsSaving(false);
    }
  };

  const menuItems = [
    { id: 'general', label: 'عام', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'about', label: 'من أنا', icon: <Type className="w-5 h-5" /> },
    { id: 'services', label: 'الخدمات', icon: <Settings className="w-5 h-5" /> },
    { id: 'clients', label: 'العملاء', icon: <Users className="w-5 h-5" /> },
    { id: 'portfolio', label: 'المعرض', icon: <ImageIcon className="w-5 h-5" /> },
    { id: 'featured', label: 'المتميز', icon: <Star className="w-5 h-5" /> },
    { id: 'contact', label: 'التواصل', icon: <MessageCircle className="w-5 h-5" /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'general': return <GeneralSection content={pendingContent} updateContent={handleLocalUpdate} />;
      case 'about': return <AboutSection content={pendingContent} updateContent={handleLocalUpdate} />;
      case 'services': return <ServicesSection content={pendingContent} updateContent={handleLocalUpdate} />;
      case 'clients': return <ClientsSection content={pendingContent} updateContent={handleLocalUpdate} />;
      case 'portfolio': return <PortfolioSection />; 
      case 'featured': return <FeaturedSection content={pendingContent} updateContent={handleLocalUpdate} />;
      case 'contact': return <ContactSection content={pendingContent} updateContent={handleLocalUpdate} />;
      default: return <GeneralSection content={pendingContent} updateContent={handleLocalUpdate} />;
    }
  };

  const getHeaderTitle = () => menuItems.find(m => m.id === activeTab)?.label || 'الإعدادات';

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col md:flex-row font-tajawal rtl" dir="rtl">
      
      {/* Sidebar - Hidden on mobile, Drawer on mobile */}
      <aside className={`fixed inset-y-0 right-0 z-[60] w-72 bg-brand-dark text-white transform transition-transform duration-300 md:relative md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}`}>
        <div className="p-6 border-b border-brand-primary/30 bg-black/10 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-brand-accent">لوحة التحكم</h2>
            <p className="text-[10px] text-brand-secondary/70 mt-1 uppercase font-bold">بوابة الإدارة</p>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden p-2 text-white/50 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>
        <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
          {menuItems.map(tab => (
             <button 
                key={tab.id}
                onClick={() => { setActiveTab(tab.id as any); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 text-sm font-bold ${
                    activeTab === tab.id 
                    ? 'bg-brand-accent text-brand-dark shadow-lg' 
                    : 'hover:bg-brand-primary/20 text-gray-300 hover:text-white'
                }`}
             >
                {tab.icon}
                {tab.label}
             </button>
          ))}
        </nav>
        <div className="p-4 border-t border-brand-primary/30 bg-black/10">
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-300 hover:bg-red-500/10 transition-colors font-bold text-sm">
            <LogOut className="w-4 h-4" />
            تسجيل خروج
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        
        {/* Top Header Bar for Mobile */}
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-brand-primary/5 p-4 md:p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden p-2 bg-brand-bg rounded-lg text-brand-primary">
                    <Menu className="w-6 h-6" />
                </button>
                <h1 className="text-lg md:text-2xl font-extrabold text-brand-primary truncate max-w-[150px] md:max-w-none">
                    {getHeaderTitle()}
                </h1>
            </div>

            <button 
                onClick={handleSaveChanges}
                disabled={(!isDirty && !showSaveSuccess) || isSaving}
                className={`px-4 md:px-6 py-2.5 md:py-3 rounded-full flex items-center gap-2 font-bold text-sm shadow-sm transition-all duration-300 ${
                    showSaveSuccess ? 'bg-green-500 text-white' : isDirty ? 'bg-brand-accent text-brand-dark hover:shadow-md' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
            >
                {isSaving ? <Loader2 className="w-4 h-4 md:w-5 md:h-5 animate-spin" /> : showSaveSuccess ? <Check className="w-4 h-4 md:w-5 md:h-5" /> : <Save className="w-4 h-4 md:w-5 md:h-5" />}
                <span className="hidden sm:inline">{isSaving ? 'جاري...' : showSaveSuccess ? 'تم!' : 'حفظ'}</span>
                <span className="sm:hidden">{isSaving ? '...' : showSaveSuccess ? '' : 'حفظ'}</span>
            </button>
        </header>

        {/* Overlay for mobile menu */}
        {isMobileMenuOpen && (
            <div className="fixed inset-0 bg-black/60 z-[55] md:hidden transition-opacity" onClick={() => setIsMobileMenuOpen(false)}></div>
        )}

        <main className="flex-1 overflow-y-auto p-4 md:p-10 bg-brand-bg">
            <div className="max-w-4xl mx-auto pb-24">
                {renderContent()}
            </div>
        </main>
      </div>
    </div>
  );
};