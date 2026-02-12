export interface MediaItem {
  id: string;
  title: string;
  type: 'audio' | 'video';
  url: string;
  thumbnail?: string;
  category: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  content: string;
  logo?: string;
}

export interface FeaturedClip {
  title: string;
  views: string;
  url: string;
  type: 'audio' | 'video';
  thumbnail?: string;
}

export interface SocialLink {
  id: string;
  platform: 'twitter' | 'instagram' | 'linkedin' | 'youtube' | 'snapchat' | 'tiktok' | 'other';
  url: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  details?: string;
  features?: string[];
  price?: string;
  showPrice?: boolean;
}

export interface NavItem {
  id: string;
  name: string;
  href: string;
}

export interface SiteContent {
  navbar: NavItem[];
  hero: {
    name: string;
    title: string;
    tagline: string;
    heroImage: string;
    experienceYears: string;
    experienceLabel: string;
    buttonText: string;
    contactButtonText: string;
  };
  about: {
    title: string;
    subtitle: string;
    bio: string;
    stats: { id: string; label: string; value: string }[];
    achievements: string[];
  };
  clients: {
    title: string;
    subtitle: string;
    testimonials: Testimonial[];
  };
  featured: FeaturedClip;
  contact: {
    title: string;
    subtitle: string;
    whatsapp: string;
    email: string;
    socials: SocialLink[];
  };
  services: ServiceItem[];
  footer: {
    copyrightText: string;
  }
}

export interface AppState {
  view: 'landing' | 'login' | 'admin' | 'voice-lab';
  content: SiteContent;
  portfolio: MediaItem[];
}

export const INITIAL_CONTENT: SiteContent = {
  navbar: [
    { id: '1', name: 'عني', href: '#about' },
    { id: '2', name: 'خدماتي', href: '#services' },
    { id: '3', name: 'عملائي', href: '#clients' },
    { id: '4', name: 'أعمالي', href: '#portfolio' },
  ],
  hero: {
    name: "عبدالعزيز عبداللطيف",
    title: "فخامة الأداء",
    tagline: "مذيع مكس اف ام، وصاحب نبرة تمنح مشروعك الفخامة التي يستحقها",
    heroImage: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=1920&auto=format&fit=crop",
    experienceYears: "10 سنوات",
    experienceLabel: "خبرة أكثر من",
    buttonText: "ابدأ تجربة Aziz AI: حلل بصمتك الصوتية بذكاء",
    contactButtonText: "عزيز AI"
  },
  about: {
    title: "أكثر من مجرد صوت",
    subtitle: "أنا شريك في نجاح قصتك.",
    bio: "أنا عبدالعزيز عبداللطيف، صوت يتردد صداه في أرجاء المملكة عبر أثير مكس اف ام. إعلامي معتمد وحاصل على الرخصة المهنية، فخور بتكريمي ضمن أفضل ٥٠ مؤثر إعلامي عربي لعام ٢٠٢٥. شغفي يكمن في تحويل النصوص الجامدة إلى تجارب صوتية تنبض بالحياة.",
    stats: [
      { id: '1', label: "سنة من الإبداع", value: "+10" },
      { id: '2', label: "مشروع نفذته", value: "+500" },
      { id: '3', label: "عميل يثق بصوتي", value: "+100" }
    ],
    achievements: [
      "مذيع رئيسي في إذاعة Mix FM",
      "جائزة أفضل 50 مؤثر إعلامي عربي 2025",
      "الصوت الرسمي لعدة براندات عالمية",
      "إعلامي معتمد (رخصة موثوق)"
    ]
  },
  clients: {
    title: "شركاء النجاح",
    subtitle: "كلمات أعتز بها من عملاء تشرفت بخدمتهم",
    testimonials: [
      {
        id: '1',
        clientName: "وزارة الثقافة",
        role: "مدير العلاقات العامة",
        content: "أداء احترافي وصوت يعكس الهوية السعودية الأصيلة. سعداء جداً بالتعاون معك."
      },
      {
        id: '2',
        clientName: "شركة المراعي",
        role: "قسم التسويق",
        content: "سرعة في التنفيذ وجودة في التسجيل. الصوت أضاف قيمة كبيرة لإعلاننا التلفزيوني."
      },
      {
        id: '3',
        clientName: "مهرجان البحر الأحمر",
        role: "المنظمون",
        content: "حضور مسرحي طاغي، شكراً لك على تقديم الحفل بهذا المستوى الراقي."
      }
    ]
  },
  featured: {
    title: "مقطع اليوم الوطني - الأكثر انتشاراً",
    views: "2.5M+",
    type: "video",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnail: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?q=80&w=1000&auto=format&fit=crop"
  },
  contact: {
    title: "لنصنع عملاً استثنائياً",
    subtitle: "جاهز لإضافة اللمسة الصوتية الاحترافية لمشروعك؟ تواصل معي مباشرة ودعنا نبدأ.",
    whatsapp: "966500000000",
    email: "contact@abdulaziz.com",
    socials: [
      { id: '1', platform: 'instagram', url: 'https://instagram.com/abdulaziz_mix' },
      { id: '2', platform: 'twitter', url: 'https://twitter.com/abdulaziz_mix' }
    ]
  },
  services: [
    { 
      id: '1',
      title: "التعليق الصوتي", 
      description: "أقدم صوتي للإعلانات، الوثائقيات، الرد الآلي، والدوبلاج بنبرة تناسب هويتك.", 
      icon: "mic",
      details: "خدمات تعليق صوتي احترافية تغطي كافة الاحتياجات الإعلامية والتسويقية. يتم التسجيل في استوديو مجهز بأحدث التقنيات لضمان نقاء الصوت وجودة الأداء، مع إمكانية التنويع في النبرات من الرسمية إلى الحماسية.",
      features: ["إعلانات التلفزيون والراديو (TVC & Radio)", "الوثائقيات والسرد القصصي", "أنظمة الرد الآلي (IVR)", "الموشن جرافيك والدوبلاج"],
      price: "يبدأ من 500 ريال",
      showPrice: false
    },
    { 
      id: '2',
      title: "تقديم الحفلات والمؤتمرات", 
      description: "أدير دفة المسرح في الحفلات الرسمية والمؤتمرات بحضور قوي وجذاب.", 
      icon: "stage",
      details: "إدارة منصة احترافية للمناسبات الرسمية والخاصة. نضمن لك إدارة سلسة للحدث مع الالتزام بالبروتوكولات الرسمية وإضفاء جو من التفاعل والحيوية يشد انتباه الجمهور طوال فترة الفعالية.",
      features: ["المؤتمرات والندوات الحكومية", "حفلات التخرج والتكريم", "إدارة الجلسات الحوارية", "المهرجانات والفعاليات العامة"],
      price: "حسب الاتفاق",
      showPrice: false
    },
    { 
      id: '3',
      title: "الإعلانات الإذاعية", 
      description: "أنتج وأنقذ إعلانات الراديو الإبداعية من الفكرة وحتى البث.", 
      icon: "radio",
      details: "نحول فكرتك إلى إعلان إذاعي متكامل، بدءاً من كتابة النص الإبداعي وحتى الإنتاج النهائي بالتعاون مع مهندسي صوت محترفين، لضمان وصول رسالتك للجمهور المستهدف بأفضل صورة ممكنة.",
      features: ["كتابة السيناريو الإبداعي (Copywriting)", "الهندسة الصوتية والميكساج", "اختيار الموسيقى والمؤثرات (SFX)", "التسليم بصيغ بث عالية الجودة"],
      price: "1500 ريال",
      showPrice: false
    }
  ],
  footer: {
    copyrightText: "© 2025 جميع الحقوق محفوظة لعزيز."
  }
};

export const INITIAL_PORTFOLIO: MediaItem[] = [
  {
    id: '1',
    title: 'إعلان تجاري - عطر الفخامة',
    type: 'audio',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    category: 'commercial'
  },
  {
    id: '2',
    title: 'وثائقي - رؤية المملكة',
    type: 'video',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    thumbnail: 'https://picsum.photos/600/400?random=1',
    category: 'documentary'
  },
  {
    id: '3',
    title: 'برومو برنامج مكس اف ام',
    type: 'audio',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    category: 'sports'
  },
   {
    id: '4',
    title: 'نص رسمي - محفل حكومي',
    type: 'audio',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    category: 'formal'
  }
];