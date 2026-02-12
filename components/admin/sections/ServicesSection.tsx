import React from 'react';
import { Plus, Trash2, Mic2, Settings } from 'lucide-react';
import { SiteContent, ServiceItem } from '../../../types';
import { useContent } from '../../../contexts/ContentContext';

interface ServicesSectionProps {
  content: SiteContent;
  updateContent: (section: keyof SiteContent, data: any) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ content }) => {
  const { upsertService, deleteService } = useContent();

  const handleAddService = () => {
    const newService: ServiceItem = { id: '', title: 'خدمة جديدة', description: '', icon: 'mic', details: '', features: [], showPrice: false };
    upsertService(newService);
  };

  const inputClass = "w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-brand-accent outline-none transition-all";
  const labelClass = "block text-sm font-bold text-gray-700 mb-2";

  return (
     <div className="space-y-8">
         <div className="flex items-center gap-2 mb-4">
             <Settings className="w-6 h-6 text-brand-accent" />
             <h3 className="text-xl font-bold text-brand-primary">إدارة الخدمات المقدمة</h3>
         </div>

         {content.services.map((service, index) => (
             <div key={service.id} className="bg-white p-8 rounded-3xl shadow-sm border border-brand-primary/5">
                 <div className="flex justify-between items-start mb-6 border-b border-gray-100 pb-4">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-dark">
                            <span className="font-bold">{index + 1}</span>
                        </div>
                        <h3 className="font-bold text-brand-primary text-lg">{service.title || 'خدمة جديدة'}</h3>
                     </div>
                     <button onClick={() => deleteService(service.id)} className="text-red-400 hover:bg-red-50 px-4 py-2 rounded-lg text-sm font-bold">حذف</button>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                         <label className={labelClass}>عنوان الخدمة</label>
                         <input value={service.title} onChange={(e) => upsertService({ ...service, title: e.target.value })} className={inputClass} />
                     </div>
                     <div>
                         <label className={labelClass}>أيقونة</label>
                         <select value={service.icon} onChange={(e) => upsertService({ ...service, icon: e.target.value })} className={inputClass}>
                             <option value="mic">مايكروفون (Mic)</option>
                             <option value="radio">راديو (Radio)</option>
                             <option value="stage">مسرح (Stage)</option>
                         </select>
                     </div>
                     <div className="md:col-span-2">
                         <label className={labelClass}>وصف مختصر</label>
                         <textarea rows={2} value={service.description} onChange={(e) => upsertService({ ...service, description: e.target.value })} className={inputClass} />
                     </div>
                     <div className="md:col-span-2">
                         <label className={labelClass}>المميزات (افصل بينهم بفاصلة)</label>
                         <input 
                            value={service.features?.join(' , ') || ''} 
                            onChange={(e) => upsertService({ ...service, features: e.target.value.split(',').map(s => s.trim()) })} 
                            className={inputClass}
                         />
                     </div>
                 </div>
             </div>
         ))}
         <button onClick={handleAddService} className="w-full py-4 bg-brand-primary/5 border border-dashed border-brand-primary/20 rounded-2xl text-brand-primary font-bold hover:bg-brand-primary hover:text-white transition-all">إضافة خدمة جديدة</button>
     </div>
  );
};