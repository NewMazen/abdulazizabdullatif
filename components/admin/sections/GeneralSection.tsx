import React from 'react';
import { LayoutTemplate, Menu } from 'lucide-react';
import { SiteContent } from '../../../types';

interface GeneralSectionProps {
  content: SiteContent;
  updateContent: (section: keyof SiteContent, data: any) => void;
}

export const GeneralSection: React.FC<GeneralSectionProps> = ({ content, updateContent }) => {
  const handleTextChange = (section: any, field: string, value: string) => {
    updateContent(section, { [field]: value });
  };

  const updateNav = (id: string, name: string) => {
    updateContent('navbar', content.navbar.map(n => n.id === id ? { ...n, name } : n) as any);
  };

  const inputClass = "w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all duration-200";
  const labelClass = "block text-sm font-bold text-gray-700 mb-2";
  const cardClass = "bg-white p-8 rounded-3xl shadow-sm border border-brand-primary/5";
  const headerClass = "text-xl font-bold text-brand-primary mb-6 flex items-center gap-2 border-b border-gray-100 pb-4";

  return (
    <div className="space-y-8">
        <div className={cardClass}>
            <h3 className={headerClass}>
                <LayoutTemplate className="w-6 h-6 text-brand-accent" />
                الواجهة الرئيسية (Hero)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
                <label className={labelClass}>الاسم الرئيسي</label>
                <input value={content.hero.name} onChange={(e) => handleTextChange('hero', 'name', e.target.value)} className={inputClass} />
            </div>
            <div>
                <label className={labelClass}>التخصص (العنوان الصغير)</label>
                <input value={content.hero.title} onChange={(e) => handleTextChange('hero', 'title', e.target.value)} className={inputClass} />
            </div>
            <div>
                <label className={labelClass}>الوصف المختصر (Tagline)</label>
                <input value={content.hero.tagline} onChange={(e) => handleTextChange('hero', 'tagline', e.target.value)} className={inputClass} />
            </div>
            <div>
                <label className={labelClass}>بادج الخبرة (الرقم)</label>
                <input value={content.hero.experienceYears} onChange={(e) => handleTextChange('hero', 'experienceYears', e.target.value)} className={inputClass} placeholder="10 سنوات" />
            </div>
            <div>
                <label className={labelClass}>بادج الخبرة (النص)</label>
                <input value={content.hero.experienceLabel} onChange={(e) => handleTextChange('hero', 'experienceLabel', e.target.value)} className={inputClass} placeholder="خبرة أكثر من" />
            </div>
            <div className="md:col-span-2">
                <label className={labelClass}>رابط صورة الخلفية</label>
                <input value={content.hero.heroImage} onChange={(e) => handleTextChange('hero', 'heroImage', e.target.value)} className={`${inputClass} ltr text-left font-mono text-sm`} />
            </div>
            </div>
        </div>

        <div className={cardClass}>
            <h3 className={headerClass}>
                <Menu className="w-6 h-6 text-brand-accent" />
                القوائم والفوتر
            </h3>
            <div className="mb-8">
                <label className={labelClass}>أسماء الروابط في القائمة العلوية</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {content.navbar.map(nav => (
                        <div key={nav.id}>
                            <input 
                                value={nav.name} 
                                onChange={(e) => updateNav(nav.id, e.target.value)}
                                className={`${inputClass} text-center font-bold text-brand-dark`}
                            />
                        </div>
                    ))}
                </div>
            </div>
            <div>
                <label className={labelClass}>نص الحقوق في الأسفل</label>
                <input 
                    value={content.footer?.copyrightText || ''} 
                    onChange={(e) => updateContent('footer', { copyrightText: e.target.value } as any)}
                    className={inputClass}
                />
            </div>
        </div>
    </div>
  );
};