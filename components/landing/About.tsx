import React from 'react';
import { Award, UserCheck } from 'lucide-react';
import { Section } from '../ui/Section';
import { useContent } from '../../contexts/ContentContext';

export const About: React.FC = () => {
  const { content } = useContent();
  const { about } = content;

  return (
    <Section id="about" className="bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 md:gap-6 order-2 lg:order-1">
          {about.stats.map((stat, idx) => (
            <div 
              key={stat.id || idx} 
              className={`p-6 rounded-2xl text-center transition-all hover:-translate-y-1 ${
                idx === 1 
                ? 'bg-brand-primary text-white shadow-xl translate-y-4 md:translate-y-8' 
                : 'bg-brand-bg border border-gray-100 text-brand-primary'
              }`}
            >
              <h3 className={`text-3xl md:text-4xl font-bold mb-1 ${idx === 1 ? 'text-brand-accent' : 'text-brand-primary'}`}>
                {stat.value}
              </h3>
              <p className={`text-sm md:text-base ${idx === 1 ? 'text-gray-300' : 'text-gray-500'}`}>
                {stat.label}
              </p>
            </div>
          ))}
          <div className="col-span-2 bg-gradient-to-r from-brand-accent to-brand-secondary p-6 rounded-2xl text-brand-dark shadow-lg mt-4 md:mt-8 flex items-center justify-between">
            <div>
              <p className="font-bold text-lg">الجوائز والتقدير</p>
              <p className="text-sm opacity-80 font-medium">إنجازات أفتخر بها</p>
            </div>
            <Award className="w-8 h-8 text-brand-dark" />
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-6 order-1 lg:order-2">
          <div className="flex items-center gap-3 mb-2">
            <span className="w-12 h-1 bg-brand-accent rounded-full"></span>
            <span className="text-brand-accent font-bold uppercase tracking-wider text-sm">من أنا</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary leading-normal">
            {about.title}
            <span className="block text-brand-dark opacity-70 mt-3">{about.subtitle}</span>
          </h2>
          
          <p className="text-base md:text-lg text-gray-600 leading-8 text-justify">
            {about.bio}
          </p>

          <div className="space-y-4 pt-4">
             {about.achievements.map((item, idx) => (
               <div key={idx} className="flex items-center gap-3">
                 <div className="w-6 h-6 rounded-full bg-brand-accent/20 flex items-center justify-center flex-shrink-0">
                   <UserCheck className="w-3.5 h-3.5 text-brand-accent" />
                 </div>
                 <span className="text-gray-700 font-medium text-sm md:text-base">{item}</span>
               </div>
             ))}
          </div>
        </div>

      </div>
    </Section>
  );
};