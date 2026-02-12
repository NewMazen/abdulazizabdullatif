import React from 'react';
import { Plus, Trash2, User, Award, BarChart3 } from 'lucide-react';
import { SiteContent } from '../../../types';

interface AboutSectionProps {
  content: SiteContent;
  updateContent: (section: keyof SiteContent, data: any) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ content, updateContent }) => {

  const handleTextChange = (section: any, field: string, value: string) => {
    updateContent(section, { [field]: value });
  };

  const addStat = () => {
    updateContent('about', { stats: [...content.about.stats, { id: Date.now().toString(), label: '', value: '' }] });
  };
  const removeStat = (id: string) => {
    updateContent('about', { stats: content.about.stats.filter(s => s.id !== id) });
  };
  const updateStat = (id: string, field: string, value: string) => {
    updateContent('about', { stats: content.about.stats.map(s => s.id === id ? { ...s, [field]: value } : s) });
  };

  const addAchievement = () => {
    updateContent('about', { achievements: [...content.about.achievements, ""] });
  };
  const removeAchievement = (idx: number) => {
    const newArr = [...content.about.achievements];
    newArr.splice(idx, 1);
    updateContent('about', { achievements: newArr });
  };
  const updateAchievement = (idx: number, value: string) => {
    const newArr = [...content.about.achievements];
    newArr[idx] = value;
    updateContent('about', { achievements: newArr });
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
                <User className="w-6 h-6 text-brand-accent" />
                النبذة التعريفية
            </h3>
            <div className="grid gap-6">
            <div>
                <label className={labelClass}>عنوان القسم (من أنا)</label>
                <input value={content.about.title} onChange={(e) => handleTextChange('about', 'title', e.target.value)} className={inputClass} />
            </div>
                <div>
                <label className={labelClass}>عنوان فرعي</label>
                <input value={content.about.subtitle} onChange={(e) => handleTextChange('about', 'subtitle', e.target.value)} className={inputClass} />
            </div>
            <div>
                <label className={labelClass}>النص الكامل</label>
                <textarea rows={6} value={content.about.bio} onChange={(e) => handleTextChange('about', 'bio', e.target.value)} className={`${inputClass} leading-relaxed`} />
            </div>
            </div>
        </div>

        <div className={cardClass}>
            <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                <h3 className="text-xl font-bold text-brand-primary flex items-center gap-2">
                    <BarChart3 className="w-6 h-6 text-brand-accent" />
                    الأرقام والإحصائيات
                </h3>
                <button onClick={addStat} className={addButtonClass}><Plus className="w-4 h-4"/> إضافة رقم</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {content.about.stats.map(stat => (
                    <div key={stat.id} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 relative group hover:border-brand-accent/50 hover:bg-white hover:shadow-md transition-all">
                        <button onClick={() => removeStat(stat.id)} className="absolute top-3 left-3 text-red-300 hover:text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-all opacity-0 group-hover:opacity-100"><Trash2 className="w-4 h-4"/></button>
                        <div className="space-y-3">
                            <div>
                                <label className="text-xs font-bold text-gray-400 block mb-1">القيمة (الرقم)</label>
                                <input value={stat.value} onChange={(e) => updateStat(stat.id, 'value', e.target.value)} className="w-full bg-transparent font-bold text-center text-2xl border-b border-transparent hover:border-brand-accent/30 focus:border-brand-accent outline-none text-brand-primary" placeholder="+100" />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-400 block mb-1">الوصف</label>
                                <input value={stat.label} onChange={(e) => updateStat(stat.id, 'label', e.target.value)} className="w-full bg-transparent text-center text-sm text-gray-600 border-b border-transparent hover:border-brand-accent/30 focus:border-brand-accent outline-none" placeholder="مشروع ناجح" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <div className={cardClass}>
            <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                <h3 className="text-xl font-bold text-brand-primary flex items-center gap-2">
                    <Award className="w-6 h-6 text-brand-accent" />
                    الجوائز والإنجازات
                </h3>
                <button onClick={addAchievement} className={addButtonClass}><Plus className="w-4 h-4"/> إضافة</button>
            </div>
            <div className="space-y-4">
                {content.about.achievements.map((ach, idx) => (
                    <div key={idx} className="flex items-center gap-3 group">
                        <div className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary text-sm font-bold flex-shrink-0">{idx + 1}</div>
                        <input value={ach} onChange={(e) => updateAchievement(idx, e.target.value)} className={inputClass} placeholder="اكتب الإنجاز هنا..." />
                        <button onClick={() => removeAchievement(idx)} className="text-gray-300 hover:text-red-500 p-2 opacity-0 group-hover:opacity-100 transition-all"><Trash2 className="w-5 h-5"/></button>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};