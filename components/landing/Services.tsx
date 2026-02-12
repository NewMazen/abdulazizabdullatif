import React, { useState } from 'react';
import { Mic2, Radio, Presentation, ArrowLeft, X, CheckCircle2, DollarSign } from 'lucide-react';
import { Section } from '../ui/Section';
import { useContent } from '../../contexts/ContentContext';

const IconMap: Record<string, React.ReactNode> = {
  mic: <Mic2 className="w-8 h-8" />,
  radio: <Radio className="w-8 h-8" />,
  stage: <Presentation className="w-8 h-8" />
};

export const Services: React.FC = () => {
  const { content } = useContent();
  const [selectedService, setSelectedService] = useState<typeof content.services[0] | null>(null);

  return (
    <Section id="services" className="bg-brand-bg relative">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-4">خدماتي</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">حلول صوتية وإعلامية متكاملة مصممة لرفع مستوى علامتك التجارية</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {content.services.map((service, idx) => (
          <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-brand-accent/30 transition-all duration-300 group flex flex-col h-full">
            <div className="w-14 h-14 bg-brand-primary rounded-xl flex items-center justify-center text-brand-accent mb-6 group-hover:scale-110 transition-transform">
              {IconMap[service.icon] || <Mic2 className="w-8 h-8" />}
            </div>
            
            <h3 className="text-xl font-bold mb-3 text-brand-primary">{service.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
              {service.description}
            </p>
            
            <div className="w-full h-px bg-gray-100 mb-4"></div>
            
            <button 
              onClick={() => setSelectedService(service)}
              className="flex items-center gap-2 text-sm font-bold text-brand-accent hover:gap-3 transition-all outline-none"
            >
              <span>تفاصيل أكثر</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Service Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]">
          <div 
            className="bg-white rounded-3xl w-full max-w-lg p-6 md:p-8 relative shadow-2xl animate-[scaleIn_0.2s_ease-out] flex flex-col max-h-[90vh] overflow-y-auto" 
            dir="rtl"
          >
            <button 
              onClick={() => setSelectedService(null)}
              className="absolute top-4 left-4 p-2 bg-gray-50 rounded-full hover:bg-red-50 hover:text-red-500 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 bg-brand-primary rounded-2xl flex items-center justify-center text-brand-accent mb-6 flex-shrink-0">
               {IconMap[selectedService.icon] || <Mic2 className="w-8 h-8" />}
            </div>
            
            <div className="flex justify-between items-start mb-3">
                 <h3 className="text-2xl font-bold text-brand-primary">{selectedService.title}</h3>
                 {selectedService.showPrice && selectedService.price && (
                     <div className="bg-green-50 text-green-700 px-3 py-1 rounded-lg text-sm font-bold flex items-center gap-1 border border-green-200">
                         <DollarSign className="w-3 h-3" />
                         {selectedService.price}
                     </div>
                 )}
            </div>
            
            <div className="space-y-6">
              <p className="text-gray-600 leading-relaxed">
                 {selectedService.details || selectedService.description}
              </p>

              {selectedService.features && selectedService.features.length > 0 && (
                <div className="bg-brand-bg p-5 rounded-xl border border-gray-100">
                  <h4 className="font-bold text-brand-dark mb-3 text-sm">ماذا تشمل الخدمة؟</h4>
                  <ul className="space-y-3">
                    {selectedService.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm font-medium text-gray-700">
                        <CheckCircle2 className="w-5 h-5 text-brand-accent flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            
            <div className="flex gap-3 mt-8 pt-4 border-t border-gray-100">
                <a 
                  href="#contact" 
                  onClick={() => setSelectedService(null)} 
                  className="flex-1 bg-brand-primary text-white py-3.5 rounded-xl font-bold text-center hover:bg-brand-dark transition-colors shadow-lg shadow-brand-primary/20"
                >
                  طلب الخدمة الآن
                </a>
                <button 
                  onClick={() => setSelectedService(null)} 
                  className="px-6 py-3.5 border border-gray-200 rounded-xl font-bold text-gray-500 hover:bg-gray-50 transition-colors"
                >
                  إغلاق
                </button>
            </div>
          </div>
        </div>
      )}

      {/* Animation Styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </Section>
  );
};