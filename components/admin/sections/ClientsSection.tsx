import React from 'react';
import { Plus, Trash2, Users, Quote } from 'lucide-react';
import { SiteContent, Testimonial } from '../../../types';

interface ClientsSectionProps {
  content: SiteContent;
  updateContent: (section: keyof SiteContent, data: any) => void;
}

export const ClientsSection: React.FC<ClientsSectionProps> = ({ content, updateContent }) => {

  const handleTextChange = (section: any, field: string, value: string) => {
    updateContent(section, { [field]: value });
  };

  const addClient = () => {
      const newTestimonial: Testimonial = { id: Date.now().toString(), clientName: '', role: '', content: '' };
      updateContent('clients', { testimonials: [...content.clients.testimonials, newTestimonial] });
  };
  const removeClient = (id: string) => {
      updateContent('clients', { testimonials: content.clients.testimonials.filter(t => t.id !== id) });
  };
  const updateClient = (id: string, field: keyof Testimonial, value: string) => {
      updateContent('clients', { testimonials: content.clients.testimonials.map(t => t.id === id ? { ...t, [field]: value } : t) });
  };

  const inputClass = "w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all duration-200";
  const labelClass = "block text-sm font-bold text-gray-700 mb-2";
  const cardClass = "bg-white p-8 rounded-3xl shadow-sm border border-brand-primary/5";
  const headerClass = "text-xl font-bold text-brand-primary mb-6 flex items-center gap-2 border-b border-gray-100 pb-4";
  const addBtnClass = "w-full py-4 bg-brand-primary/5 border border-dashed border-brand-primary/20 rounded-2xl text-brand-primary font-bold hover:bg-brand-primary hover:text-white transition-all flex justify-center items-center gap-2";

  return (
    <div className="space-y-8">
        <div className={cardClass}>
            <h3 className={headerClass}>
                <Users className="w-6 h-6 text-brand-accent" />
                إعدادات القسم
            </h3>
            <div className="grid gap-6">
                <div>
                    <label className={labelClass}>عنوان القسم</label>
                    <input value={content.clients.title} onChange={(e) => handleTextChange('clients', 'title', e.target.value)} className={inputClass} />
                </div>
                <div>
                    <label className={labelClass}>وصف فرعي</label>
                    <input value={content.clients.subtitle} onChange={(e) => handleTextChange('clients', 'subtitle', e.target.value)} className={inputClass} />
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
            {content.clients.testimonials.map((client, index) => (
                <div key={client.id} className={`${cardClass} relative hover:shadow-md transition-all group`}>
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-brand-accent/10 flex items-center justify-center text-brand-accent">
                                <Quote className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-bold text-brand-primary/60 uppercase tracking-wider">توصية #{index + 1}</span>
                        </div>
                        <button onClick={() => removeClient(client.id)} className="text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"><Trash2 className="w-5 h-5"/></button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className={labelClass}>اسم العميل/الجهة</label>
                            <input placeholder="اسم العميل/الجهة" value={client.clientName} onChange={(e) => updateClient(client.id, 'clientName', e.target.value)} className={inputClass} />
                        </div>
                        <div>
                            <label className={labelClass}>المنصب</label>
                            <input placeholder="المنصب (مثال: مدير التسويق)" value={client.role} onChange={(e) => updateClient(client.id, 'role', e.target.value)} className={inputClass} />
                        </div>
                        <div className="md:col-span-2">
                            <label className={labelClass}>نص التوصية</label>
                            <textarea placeholder="ماذا قال العميل؟" rows={3} value={client.content} onChange={(e) => updateClient(client.id, 'content', e.target.value)} className={inputClass} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
         <button onClick={addClient} className={addBtnClass}>
             <Plus className="w-6 h-6" /> إضافة توصية جديدة
         </button>
    </div>
  );
};