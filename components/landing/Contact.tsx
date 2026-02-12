import React from 'react';
import { MessageCircle, Mail, Instagram, Twitter, Linkedin, ArrowLeft, Youtube, Video, Link as LinkIcon } from 'lucide-react';
import { Section } from '../ui/Section';
import { useContent } from '../../contexts/ContentContext';

const SocialIcons: Record<string, React.ReactNode> = {
  instagram: <Instagram className="w-5 h-5" />,
  twitter: <Twitter className="w-5 h-5" />,
  linkedin: <Linkedin className="w-5 h-5" />,
  youtube: <Youtube className="w-5 h-5" />,
  tiktok: <Video className="w-5 h-5" />,
  snapchat: <div className="w-5 h-5 font-bold flex items-center justify-center">S</div>, // Placeholder as lucide might lack snapchat
  other: <LinkIcon className="w-5 h-5" />
};

export const Contact: React.FC = () => {
  const { content } = useContent();
  const { contact } = content;

  return (
    <Section id="contact" className="bg-brand-bg relative">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100 flex flex-col md:flex-row gap-12 overflow-hidden relative">
          
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/10 rounded-bl-full -mr-8 -mt-8"></div>

          {/* CTA Side */}
          <div className="md:w-3/5 flex flex-col justify-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-4">
               {contact.title}
            </h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              {contact.subtitle}
            </p>
            
            <a 
              href={`https://wa.me/${contact.whatsapp}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 group"
            >
              <MessageCircle className="w-6 h-6" />
              <span>راسلني واتس أب</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px bg-gray-100"></div>

          {/* Socials Side */}
          <div className="md:w-2/5 flex flex-col justify-center relative z-10">
             <div className="mb-6">
                <p className="text-xs text-gray-400 font-bold uppercase mb-2">البريد الإلكتروني</p>
                <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-brand-primary font-medium hover:text-brand-accent transition-colors">
                  <div className="w-8 h-8 rounded-full bg-brand-bg flex items-center justify-center">
                    <Mail className="w-4 h-4" />
                  </div>
                  {contact.email}
                </a>
             </div>

             <div>
                <p className="text-xs text-gray-400 font-bold uppercase mb-3">حساباتي</p>
                <div className="flex gap-3 flex-wrap">
                  {contact.socials && contact.socials.map((social) => (
                    <a 
                      key={social.id} 
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-brand-primary text-white flex items-center justify-center hover:bg-brand-accent transition-colors"
                      title={social.platform}
                    >
                      {SocialIcons[social.platform] || SocialIcons['other']}
                    </a>
                  ))}
                </div>
             </div>
          </div>

        </div>
      </div>
    </Section>
  );
};