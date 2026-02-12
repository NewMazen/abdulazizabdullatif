import React from 'react';
import { Plus, Trash2, MessageCircle, Link as LinkIcon, AtSign } from 'lucide-react';
import { SiteContent, SocialLink } from '../../../types';

interface ContactSectionProps {
  content: SiteContent;
  updateContent: (section: keyof SiteContent, data: any) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ content, updateContent }) => {

  const addSocial = () => {
    const newSocial: SocialLink = { id: Date.now().toString(), platform: 'instagram', url: '' };
    updateContent('contact', { socials: [...content.contact.socials, newSocial] });
  };
  const removeSocial = (id: string) => {
    updateContent('contact', { socials: content.contact.socials.filter(s => s.id !== id) });
  };
  const updateSocial = (id: string, field: keyof SocialLink, value: any) => {
    updateContent('contact', { socials: content.contact.socials.map(s => s.id === id ? { ...s, [field]: value } : s) });
  };

  const inputClass = "w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all duration-200";
  const labelClass = "block text-sm font-bold text-gray-700 mb-2";
  const cardClass = "bg-white p-8 rounded-3xl shadow-sm border border-brand-primary/5";
  const headerClass = "text-xl font-bold text-brand-primary mb-6 flex items-center gap-2 border-b border-gray-100 pb-4";
  const addButtonClass = "px-4 py-2 bg-brand-primary/5 text-brand-primary hover:bg-brand-primary hover:text-white rounded-lg font-bold transition-all text-sm flex items-center gap-2";

  return (
     <div className="space-y-8">
         <div className={cardClass}>
            <h3 className={headerClass}>
                <MessageCircle className="w-6 h-6 text-brand-accent" />
                النصوص الرئيسية
            </h3>
            <div className="grid gap-6">
                <div>
                     <label className={labelClass}>العنوان الرئيسي</label>
                     <input value={content.contact.title} onChange={(e) => updateContent('contact', { title: e.target.value })} className={inputClass} />
                </div>
                 <div>
                     <label className={labelClass}>وصف فرعي</label>
                     <input value={content.contact.subtitle} onChange={(e) => updateContent('contact', { subtitle: e.target.value })} className={inputClass} />
                </div>
            </div>
         </div>

         <div className={cardClass}>
            <h3 className={headerClass}>
                <AtSign className="w-6 h-6 text-brand-accent" />
                بيانات الاتصال
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className={labelClass}>واتس أب (بدون +)</label>
                    <input value={content.contact.whatsapp} onChange={(e) => updateContent('contact', { whatsapp: e.target.value })} className={`${inputClass} ltr text-right font-mono`} placeholder="9665..." />
                </div>
                 <div>
                    <label className={labelClass}>البريد الإلكتروني</label>
                    <input value={content.contact.email} onChange={(e) => updateContent('contact', { email: e.target.value })} className={`${inputClass} ltr text-right`} placeholder="email@example.com" />
                </div>
            </div>
         </div>

         <div className={cardClass}>
            <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                 <h3 className="text-xl font-bold text-brand-primary flex items-center gap-2">
                     <LinkIcon className="w-6 h-6 text-brand-accent" />
                     حسابات التواصل الاجتماعي
                 </h3>
                 <button onClick={addSocial} className={addButtonClass}><Plus className="w-4 h-4"/> إضافة حساب</button>
            </div>
            <div className="space-y-4">
                 {content.contact.socials.map((social) => (
                     <div key={social.id} className="flex flex-col md:flex-row items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100 hover:border-brand-accent/30 transition-colors group">
                         <select value={social.platform} onChange={(e) => updateSocial(social.id, 'platform', e.target.value)} className="p-3 border border-gray-200 rounded-xl bg-white w-full md:w-40 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none text-sm font-bold text-brand-dark">
                             <option value="instagram">Instagram</option>
                             <option value="twitter">Twitter</option>
                             <option value="linkedin">LinkedIn</option>
                             <option value="youtube">YouTube</option>
                             <option value="tiktok">TikTok</option>
                             <option value="snapchat">Snapchat</option>
                             <option value="other">أخرى</option>
                         </select>
                         <input placeholder="رابط الحساب" value={social.url} onChange={(e) => updateSocial(social.id, 'url', e.target.value)} className="flex-1 p-3 border border-gray-200 rounded-xl bg-white ltr text-left focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none text-sm w-full" />
                         <button onClick={() => removeSocial(social.id)} className="text-gray-400 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition-colors"><Trash2 className="w-5 h-5"/></button>
                     </div>
                 ))}
            </div>
         </div>
     </div>
  );
};