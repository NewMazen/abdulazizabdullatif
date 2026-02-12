import React, { useState } from 'react';
import { Star, Upload, AlertCircle } from 'lucide-react';
import { SiteContent } from '../../../types';

interface FeaturedSectionProps {
  content: SiteContent;
  updateContent: (section: keyof SiteContent, data: any) => void;
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({ content, updateContent }) => {
  const [error, setError] = useState('');

  const handleFeaturedChange = (field: string, value: string) => {
    updateContent('featured', { [field]: value });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 700 * 1024) {
        setError('حجم الملف كبير جداً (أقصى حد 700 كيلوبايت). استخدم رابط مباشر بدلاً من الرفع.');
        e.target.value = '';
        return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
        const result = event.target?.result as string;
        handleFeaturedChange('url', result);
    };
    reader.readAsDataURL(file);
  };

  const inputClass = "w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all duration-200";
  const labelClass = "block text-sm font-bold text-gray-700 mb-2";
  const cardClass = "bg-white p-8 rounded-3xl shadow-lg border-t-4 border-brand-accent max-w-4xl mx-auto";
  const headerClass = "text-xl font-bold text-brand-primary";

  return (
     <div className={cardClass}>
         <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-6">
             <div className="bg-brand-accent/20 p-3 rounded-xl">
                <Star className="w-8 h-8 text-brand-accent" />
             </div>
             <div>
                <h3 className={headerClass}>بيانات المقطع الأكثر انتشاراً</h3>
                <p className="text-sm text-gray-500 mt-1">يظهر هذا المقطع بشكل مميز في أعلى صفحة الأعمال</p>
             </div>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <label className={labelClass}>عنوان المقطع</label>
                <input 
                    value={content.featured?.title || ''}
                    onChange={(e) => handleFeaturedChange('title', e.target.value)}
                    className={inputClass}
                    placeholder="مثال: تغطية اليوم الوطني"
                />
            </div>
            <div>
                <label className={labelClass}>عدد المشاهدات (نص)</label>
                <input 
                    value={content.featured?.views || ''}
                    onChange={(e) => handleFeaturedChange('views', e.target.value)}
                    className={inputClass}
                    placeholder="مثال: +2.5 مليون"
                />
            </div>
            <div className="md:col-span-2">
                <label className={labelClass}>رابط المقطع</label>
                <div className="relative">
                    <input 
                        value={content.featured?.url || ''}
                        onChange={(e) => handleFeaturedChange('url', e.target.value)}
                        className={`${inputClass} ltr text-left font-mono text-sm pl-12`}
                        placeholder="https://..."
                    />
                </div>
                 <div className="mt-4 bg-brand-primary/5 p-4 rounded-xl border border-dashed border-brand-primary/20">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                            <div className="bg-white p-2 rounded-lg shadow-sm">
                                <Upload className="w-5 h-5 text-brand-primary" />
                            </div>
                            <span className="text-sm font-bold text-gray-600">أو قم برفع ملف جديد (صغير الحجم):</span>
                        </div>
                        <input type="file" onChange={handleFileUpload} accept="audio/*,video/*" className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-brand-primary file:text-white hover:file:bg-brand-dark cursor-pointer"/>
                    </div>
                    {error && <p className="text-red-500 text-xs font-bold flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {error}</p>}
                </div>
            </div>
            <div>
                <label className={labelClass}>نوع المقطع</label>
                 <select 
                    value={content.featured?.type || 'video'}
                    onChange={(e) => handleFeaturedChange('type', e.target.value)}
                    className={`${inputClass} bg-white`}
                >
                    <option value="video">فيديو (مرئي)</option>
                    <option value="audio">صوت (مسموع)</option>
                </select>
            </div>
         </div>
     </div>
  );
};