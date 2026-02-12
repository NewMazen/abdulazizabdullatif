import React from 'react';
import { Quote } from 'lucide-react';
import { Section } from '../ui/Section';
import { useContent } from '../../contexts/ContentContext';

export const Clients: React.FC = () => {
  const { content } = useContent();
  const { clients } = content;

  return (
    <Section id="clients" className="bg-brand-dark text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="relative z-10">
        <div className="text-center mb-16">
          <span className="text-brand-accent font-bold uppercase tracking-wider text-sm mb-2 block">عملائي</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{clients.title}</h2>
          <p className="text-gray-300 max-w-xl mx-auto text-sm md:text-base">{clients.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clients.testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-brand-accent/30 hover:bg-white/10 transition-colors">
              <Quote className="w-8 h-8 text-brand-accent mb-4 opacity-50" />
              
              <p className="text-gray-200 text-sm leading-relaxed mb-6 min-h-[60px]">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-accent to-brand-secondary flex items-center justify-center text-brand-dark font-bold shadow-lg">
                  {testimonial.clientName.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{testimonial.clientName}</h4>
                  <p className="text-xs text-brand-accent/80">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};