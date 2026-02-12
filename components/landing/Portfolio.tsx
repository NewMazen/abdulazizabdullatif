import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Video, Headphones, ChevronRight, ChevronLeft, Music, Volume2, Eye, TrendingUp, Sparkles } from 'lucide-react';
import { Section } from '../ui/Section';
import { useContent } from '../../contexts/ContentContext';
import { MediaItem } from '../../types';

export const Portfolio: React.FC = () => {
  const { portfolio, content } = useContent();
  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [featuredPlaying, setFeaturedPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const featuredVideoRef = useRef<HTMLVideoElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const categories = [
    { id: 'all', label: 'الكل' },
    { id: 'formal', label: 'رسمي' },
    { id: 'sports', label: 'رياضي' },
    { id: 'commercial', label: 'إعلاني' },
    { id: 'documentary', label: 'وثائقي' },
    { id: 'video', label: 'مرئي' },
    { id: 'other', label: 'أخرى' },
  ];

  const filteredItems = portfolio.filter(item => {
    if (activeTab === 'all') return true;
    if (activeTab === 'video') return item.type === 'video';
    return item.category === activeTab;
  });

  useEffect(() => {
    if (filteredItems.length > 0 && !selectedItem) {
      setSelectedItem(filteredItems[0]);
    } else if (filteredItems.length > 0 && selectedItem) {
      const exists = filteredItems.find(i => i.id === selectedItem.id);
      if (!exists) setSelectedItem(filteredItems[0]);
    }
  }, [filteredItems, activeTab]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.play().catch(() => setIsPlaying(false));
      else audioRef.current.pause();
    }
  }, [isPlaying, selectedItem]);

  const handleItemSelect = (item: MediaItem) => {
    setSelectedItem(item);
    setIsPlaying(false);
    if (featuredVideoRef.current) {
        featuredVideoRef.current.pause();
        setFeaturedPlaying(false);
    }
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  const toggleFeaturedPlay = () => {
    if (featuredVideoRef.current) {
        if (featuredPlaying) featuredVideoRef.current.pause();
        else {
            featuredVideoRef.current.play();
            setIsPlaying(false);
        }
        setFeaturedPlaying(!featuredPlaying);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      scrollContainerRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <Section id="portfolio" className="bg-brand-dark text-white relative overflow-hidden pb-10 md:pb-24">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[200px] h-[200px] md:w-[500px] bg-brand-primary rounded-full blur-[80px]"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-7xl mx-auto w-full px-4">
        
        <div className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-3">معرض الأعمال</h2>
            <p className="text-gray-400 text-xs md:text-base">استكشف النماذج الصوتية والمرئية</p>
        </div>

        {/* Featured Clip */}
        {content.featured && (
            <div className="w-full mb-10 md:mb-16 relative">
                 <div className="absolute -top-3 right-4 z-20 bg-brand-accent text-brand-dark px-3 py-1 rounded-lg font-bold shadow-lg flex items-center gap-2 text-[10px] md:text-sm">
                    <TrendingUp className="w-3 h-3 md:w-4 md:h-4" />
                    <span>الأكثر رواجاً</span>
                 </div>
                 <div className="bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl relative">
                    <div className="w-full md:w-2/3 h-[200px] md:h-[400px] relative bg-black">
                        {content.featured.type === 'video' ? (
                            <video 
                                ref={featuredVideoRef}
                                src={content.featured.url}
                                className="w-full h-full object-cover"
                                poster={content.featured.thumbnail}
                                onEnded={() => setFeaturedPlaying(false)}
                            />
                        ) : (
                             <div className="w-full h-full flex items-center justify-center bg-brand-primary/20">
                                 <Music className="w-12 h-12 text-white/20" />
                                 <audio ref={featuredVideoRef as any} src={content.featured.url} />
                             </div>
                        )}
                        <div className={`absolute inset-0 flex items-center justify-center bg-black/40 transition-opacity ${featuredPlaying ? 'opacity-0' : 'opacity-100'}`}>
                             <button onClick={toggleFeaturedPlay} className="w-14 h-14 md:w-20 md:h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 text-white">
                                {featuredPlaying ? <Pause className="w-5 h-5 md:w-8" /> : <Play className="w-5 h-5 md:w-8 ml-1" />}
                             </button>
                        </div>
                    </div>
                    <div className="w-full md:w-1/3 p-6 md:p-10 flex flex-col justify-center bg-brand-primary/10">
                        <h3 className="text-lg md:text-2xl font-bold text-white mb-3">{content.featured.title}</h3>
                        <div className="flex items-center gap-3">
                            <div className="bg-black/40 px-3 py-1.5 rounded-full flex items-center gap-2 border border-white/5 text-xs">
                                <Eye className="w-3.5 h-3.5 text-brand-accent" />
                                <span>{content.featured.views}</span>
                            </div>
                        </div>
                    </div>
                 </div>
            </div>
        )}

        {/* Tabs - Better mobile scroll */}
        <div className="w-full mb-6 md:mb-10 overflow-x-auto scrollbar-hide -mx-4 px-4">
            <div className="inline-flex bg-white/5 p-1 rounded-xl border border-white/10">
                {categories.map((tab) => (
                    <button 
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 md:px-6 py-2 rounded-lg text-xs md:text-sm font-bold transition-all whitespace-nowrap ${
                        activeTab === tab.id ? 'bg-brand-accent text-brand-dark shadow-md' : 'text-gray-400'
                    }`}
                    >
                    {tab.label}
                    </button>
                ))}
            </div>
        </div>

        {/* Main Player */}
        <div className="w-full bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl mb-8 flex flex-col md:flex-row relative">
          {selectedItem ? (
            <>
              {selectedItem.type === 'video' ? (
                <div className="w-full aspect-video bg-black">
                  <video key={selectedItem.id} src={selectedItem.url} controls className="w-full h-full" poster={selectedItem.thumbnail} />
                </div>
              ) : (
                <div className="w-full flex flex-col md:flex-row min-h-[300px]">
                  <div className="w-full md:w-1/2 bg-black/40 flex items-center justify-center p-8 relative overflow-hidden h-[240px] md:h-auto">
                    <div className={`relative w-36 h-36 md:w-60 md:h-60 rounded-full border-4 border-gray-900 bg-gray-900 shadow-2xl flex items-center justify-center ${isPlaying ? 'animate-spin-slow' : ''}`}>
                       <div className="absolute inset-0 rounded-full bg-[repeating-radial-gradient(#111_0,#111_2px,#222_3px,#222_4px)]"></div>
                       <div className="absolute w-12 h-12 md:w-20 md:h-20 bg-brand-accent rounded-full border-4 border-white/10 flex items-center justify-center">
                         <Music className="w-5 h-5 md:w-8 text-brand-dark/40" />
                       </div>
                    </div>
                  </div>
                  <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center bg-brand-primary/20 backdrop-blur-md">
                     <span className="text-[10px] md:text-xs font-bold text-brand-accent uppercase mb-2">
                       {categories.find(c => c.id === selectedItem.category)?.label || 'أعمال'}
                     </span>
                     <h3 className="text-xl md:text-4xl font-bold mb-6">{selectedItem.title}</h3>
                     <div className="flex items-center gap-4">
                       <button onClick={togglePlay} className="w-14 h-14 md:w-20 md:h-20 bg-brand-accent text-brand-dark rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform">
                         {isPlaying ? <Pause className="w-6 h-6 md:w-8" /> : <Play className="w-6 h-6 md:w-8 ml-1" />}
                       </button>
                       <div className="flex-1">
                          <div className="h-1 bg-white/10 rounded-full w-full overflow-hidden">
                            <div className={`h-full bg-brand-accent transition-all duration-1000 ${isPlaying ? 'w-full animate-progress' : 'w-0'}`}></div>
                          </div>
                          <div className="flex justify-between text-[10px] text-gray-500 mt-2 uppercase tracking-widest">
                             <span>{isPlaying ? 'Playing' : 'Paused'}</span>
                             <Volume2 className="w-3 h-3" />
                          </div>
                       </div>
                     </div>
                     <audio ref={audioRef} src={selectedItem.url} onEnded={() => setIsPlaying(false)} className="hidden" />
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="w-full h-40 flex items-center justify-center text-gray-500 text-sm">لا توجد أعمال</div>
          )}
        </div>

        {/* Carousel */}
        <div className="w-full">
           <div className="flex items-center justify-between mb-4 px-1">
             <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">القائمة المختارة ({filteredItems.length})</h4>
             <div className="flex gap-1">
               <button onClick={() => scroll('right')} className="p-1.5 bg-white/5 rounded-lg"><ChevronRight className="w-4 h-4" /></button>
               <button onClick={() => scroll('left')} className="p-1.5 bg-white/5 rounded-lg"><ChevronLeft className="w-4 h-4" /></button>
             </div>
           </div>
           <div ref={scrollContainerRef} className="flex overflow-x-auto gap-3 pb-4 scrollbar-hide snap-x">
             {filteredItems.map((item) => (
               <div 
                 key={item.id}
                 onClick={() => handleItemSelect(item)}
                 className={`flex-shrink-0 w-48 md:w-64 bg-white/5 border border-white/5 rounded-xl overflow-hidden cursor-pointer snap-start transition-all ${
                   selectedItem?.id === item.id ? 'ring-2 ring-brand-accent' : ''
                 }`}
               >
                 <div className="h-24 md:h-32 bg-gray-900/50 relative">
                    {item.type === 'video' ? (
                      <video src={item.url} className="w-full h-full object-cover opacity-30" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center"><Music className="w-6 h-6 text-brand-accent/30" /></div>
                    )}
                    <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/60 rounded text-[8px] font-bold text-white flex items-center gap-1">
                      {item.type === 'video' ? <Video className="w-3 h-3" /> : <Headphones className="w-3 h-3" />}
                      <span>{item.type === 'video' ? 'فيديو' : 'صوت'}</span>
                    </div>
                 </div>
                 <div className="p-3">
                   <h5 className="font-bold text-xs truncate mb-1">{item.title}</h5>
                   <p className="text-[10px] text-gray-500 uppercase font-medium">{item.category}</p>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </Section>
  );
};