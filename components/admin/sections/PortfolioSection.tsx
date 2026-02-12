
import React, { useState } from 'react';
// Added Headphones to the lucide-react imports
import { Type, Image as ImageIcon, Plus, Trash2, Link as LinkIcon, Upload, AlertCircle, Loader2, Headphones } from 'lucide-react';
import { useContent } from '../../../contexts/ContentContext';
import { MediaItem } from '../../../types';

export const PortfolioSection: React.FC = () => {
  const { portfolio, addMedia, removeMedia } = useContent();
  const [uploadMode, setUploadMode] = useState<'link' | 'file'>('link');
  const [fileError, setFileError] = useState<string>('');
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  const [newMedia, setNewMedia] = useState<Partial<MediaItem>>({
    type: 'audio',
    category: 'formal',
    title: '',
    url: ''
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 700 * 1024) { 
        setFileError('حجم الملف كبير (أقصى حد 700 كيلوبايت).');
        setSelectedFile(null);
        return;
    }
    setFileError('');
    setSelectedFile(file);
    setNewMedia(prev => ({ ...prev, url: '' }));
  };

  const handleAddMedia = async () => {
    if (!newMedia.title) return;
    if (uploadMode === 'link' && !newMedia.url) return;
    if (uploadMode === 'file' && !selectedFile) return;

    setIsUploading(true);
    try {
        let finalUrl = newMedia.url;
        if (uploadMode === 'file' && selectedFile) {
            finalUrl = await new Promise<string>((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result as string);
                reader.onerror = reject;
                reader.readAsDataURL(selectedFile);
            });
        }
        await addMedia({
            title: newMedia.title!,
            url: finalUrl!,
            type: newMedia.type as 'audio' | 'video',
            category: newMedia.category || 'other'
        });
        setNewMedia({ type: 'audio', category: 'formal', title: '', url: '' });
        setSelectedFile(null);
    } catch (error) {
        setFileError("فشل في الرفع");
    } finally {
        setIsUploading(false);
    }
  };

  const inputClass = "w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-brand-accent outline-none transition-all text-sm";
  const labelClass = "block text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest";

  return (
    <div className="space-y-6">
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-brand-primary/5">
      <h3 className="text-lg font-bold mb-6 text-brand-primary flex items-center gap-2">
          <Plus className="w-5 h-5 text-brand-accent" />
          إضافة عمل
      </h3>
      <div className="grid grid-cols-1 gap-5 mb-6">
        <div>
            <label className={labelClass}>عنوان العمل</label>
            <input placeholder="مثال: إعلان راديو" value={newMedia.title} onChange={e => setNewMedia({...newMedia, title: e.target.value})} className={inputClass} />
        </div>
        <div className="grid grid-cols-2 gap-4">
            <div>
                <label className={labelClass}>النوع</label>
                <select value={newMedia.type} onChange={e => setNewMedia({...newMedia, type: e.target.value as any})} className={inputClass}>
                    <option value="audio">صوت</option>
                    <option value="video">فيديو</option>
                </select>
            </div>
            <div>
                <label className={labelClass}>التصنيف</label>
                <select value={newMedia.category} onChange={e => setNewMedia({...newMedia, category: e.target.value})} className={inputClass}>
                    <option value="formal">رسمي</option>
                    <option value="commercial">إعلاني</option>
                    <option value="documentary">وثائقي</option>
                    <option value="sports">رياضي</option>
                    <option value="other">أخرى</option>
                </select>
            </div>
        </div>
        <div className="bg-brand-bg/50 p-4 rounded-xl border border-brand-primary/5">
            <div className="flex gap-4 mb-4">
                 <button onClick={() => setUploadMode('link')} className={`text-xs font-bold pb-1 transition-colors ${uploadMode === 'link' ? 'text-brand-accent border-b-2 border-brand-accent' : 'text-gray-400'}`}>رابط خارجي</button>
                 <button onClick={() => setUploadMode('file')} className={`text-xs font-bold pb-1 transition-colors ${uploadMode === 'file' ? 'text-brand-accent border-b-2 border-brand-accent' : 'text-gray-400'}`}>رفع ملف</button>
            </div>
            {uploadMode === 'link' ? (
                <input placeholder="https://..." value={newMedia.url} onChange={e => setNewMedia({...newMedia, url: e.target.value})} className={`${inputClass} ltr text-left font-mono`} />
            ) : (
                <input type="file" accept={newMedia.type === 'audio' ? 'audio/*' : 'video/*'} onChange={handleFileSelect} className="w-full text-xs text-gray-500 file:bg-brand-primary file:text-white file:border-0 file:rounded-lg file:px-3 file:py-2 file:font-bold" />
            )}
            {fileError && <p className="text-red-500 text-[10px] mt-2 flex items-center gap-1 font-bold"><AlertCircle className="w-3 h-3"/> {fileError}</p>}
        </div>
      </div>
      <button 
        onClick={handleAddMedia} 
        disabled={!newMedia.title || (uploadMode === 'link' ? !newMedia.url : !selectedFile) || isUploading} 
        className="w-full bg-brand-dark text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform disabled:opacity-50"
      >
        {isUploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
        <span>إضافة للمعرض</span>
      </button>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-sm border border-brand-primary/5">
       <h3 className="text-lg font-bold mb-4 text-brand-primary border-b border-gray-50 pb-3 flex justify-between items-center">
           <span>الأعمال ({portfolio.length})</span>
           <ImageIcon className="w-5 h-5 text-brand-accent opacity-30" />
       </h3>
       <div className="space-y-3">
         {portfolio.map(item => (
            <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100 gap-3">
                <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-lg flex-shrink-0 ${item.type === 'audio' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                        {item.type === 'audio' ? <Headphones className="w-4 h-4" /> : <ImageIcon className="w-4 h-4" />}
                    </div>
                    <div className="min-w-0">
                        <h4 className="font-bold text-gray-800 text-xs truncate">{item.title}</h4>
                        <span className="text-[10px] text-gray-400 font-bold uppercase">{item.category}</span>
                    </div>
                </div>
                <button onClick={() => removeMedia(item.id)} className="text-red-300 hover:text-red-600 p-2"><Trash2 className="w-4 h-4" /></button>
            </div>
         ))}
       </div>
    </div>
  </div>
  );
};
