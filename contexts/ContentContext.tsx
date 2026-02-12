
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppState, SiteContent, MediaItem, ServiceItem, Testimonial, INITIAL_CONTENT, INITIAL_PORTFOLIO } from '../types';
import { 
  db, 
  isConfigured,
  collection, 
  doc, 
  onSnapshot, 
  setDoc, 
  addDoc, 
  deleteDoc
} from '../firebase';

// Updated view type to include 'voice-lab'
interface ContentContextType {
  content: SiteContent;
  portfolio: MediaItem[];
  view: 'landing' | 'login' | 'admin' | 'voice-lab';
  isAuthenticated: boolean;
  updateSection: (section: keyof SiteContent, data: any) => Promise<void>;
  upsertService: (service: ServiceItem) => Promise<void>;
  deleteService: (id: string) => Promise<void>;
  upsertTestimonial: (testimonial: Testimonial) => Promise<void>;
  deleteTestimonial: (id: string) => Promise<void>;
  addMedia: (item: Omit<MediaItem, 'id'>) => Promise<void>;
  removeMedia: (id: string) => Promise<void>;
  setView: (view: 'landing' | 'login' | 'admin' | 'voice-lab') => void;
  login: (password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

const SITE_PIN = "2026@@"; 
const AUTH_KEY = "aziz_portfolio_session";

export const ContentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [content, setContentState] = useState<SiteContent>(INITIAL_CONTENT);
  const [portfolio, setPortfolioState] = useState<MediaItem[]>(INITIAL_PORTFOLIO);
  // Updated initial state type for view
  const [view, setView] = useState<'landing' | 'login' | 'admin' | 'voice-lab'>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    // التحقق من وجود جلسة دخول سابقة في المتصفح
    if (typeof window !== 'undefined') {
      return localStorage.getItem(AUTH_KEY) === 'true';
    }
    return false;
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isConfigured || !db) {
      setIsLoading(false);
      return;
    }

    const unsubscribers: (() => void)[] = [];

    // مزامنة البيانات من Firestore (تعمل للقراء العامة)
    const sections: (keyof SiteContent)[] = ['hero', 'about', 'contact', 'navbar', 'footer', 'featured'];
    sections.forEach(section => {
      const unsub = onSnapshot(doc(db, 'site_config', section), (snap) => {
        if (snap.exists()) {
          const rawData = snap.data();
          const finalData = (rawData && rawData.items && Array.isArray(rawData.items)) ? rawData.items : rawData;
          setContentState(prev => ({ ...prev, [section]: finalData }));
        }
      });
      unsubscribers.push(unsub);
    });

    const unsubServices = onSnapshot(collection(db, 'services'), (snap) => {
      const services: ServiceItem[] = [];
      snap.forEach(d => services.push({ id: d.id, ...d.data() } as ServiceItem));
      if (services.length > 0) setContentState(prev => ({ ...prev, services }));
    });
    unsubscribers.push(unsubServices);

    const unsubTestimonials = onSnapshot(collection(db, 'testimonials'), (snap) => {
      const testimonials: Testimonial[] = [];
      snap.forEach(d => testimonials.push({ id: d.id, ...d.data() } as Testimonial));
      if (testimonials.length > 0) setContentState(prev => ({ ...prev, clients: { ...prev.clients, testimonials } }));
    });
    unsubscribers.push(unsubTestimonials);

    const unsubPortfolio = onSnapshot(collection(db, 'portfolio'), (snap) => {
      const items: MediaItem[] = [];
      snap.forEach(d => items.push({ id: d.id, ...d.data() } as MediaItem));
      if (items.length > 0) setPortfolioState(items);
      setIsLoading(false);
    });
    unsubscribers.push(unsubPortfolio);

    return () => unsubscribers.forEach(unsub => unsub());
  }, []);

  const sanitizeData = (data: any) => JSON.parse(JSON.stringify(data));

  const updateSection = async (section: keyof SiteContent, data: any) => {
    if (!db) return;
    let docData = sanitizeData(data);
    if (Array.isArray(docData)) docData = { items: docData };
    await setDoc(doc(db, 'site_config', section), docData, { merge: true });
  };

  const upsertService = async (service: ServiceItem) => {
    if (!db) return;
    const { id, ...data } = sanitizeData(service);
    if (id && id.length > 15) {
      await setDoc(doc(db, 'services', id), data);
    } else {
      await addDoc(collection(db, 'services'), data);
    }
  };

  const deleteService = async (id: string) => {
    if (!db) return;
    await deleteDoc(doc(db, 'services', id));
  };

  const upsertTestimonial = async (testimonial: Testimonial) => {
    if (!db) return;
    const { id, ...data } = sanitizeData(testimonial);
    if (id && id.length > 15) {
      await setDoc(doc(db, 'testimonials', id), data);
    } else {
      await addDoc(collection(db, 'testimonials'), data);
    }
  };

  const deleteTestimonial = async (id: string) => {
    if (!db) return;
    await deleteDoc(doc(db, 'testimonials', id));
  };

  const addMedia = async (item: Omit<MediaItem, 'id'>) => {
    if (!db) return;
    const cleanItem = sanitizeData(item);
    await addDoc(collection(db, 'portfolio'), { ...cleanItem, createdAt: new Date().toISOString() });
  };

  const removeMedia = async (id: string) => {
    if (!db) return;
    await deleteDoc(doc(db, 'portfolio', id));
  };

  const login = async (password: string): Promise<boolean> => {
    if (password === SITE_PIN) {
      setIsAuthenticated(true);
      localStorage.setItem(AUTH_KEY, 'true');
      setView('admin');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem(AUTH_KEY);
    setView('landing');
  };

  return (
    <ContentContext.Provider value={{
      content, portfolio, view, isAuthenticated, isLoading,
      updateSection, upsertService, deleteService, upsertTestimonial, deleteTestimonial,
      addMedia, removeMedia, setView, login, logout
    }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) throw new Error("useContent must be used within ContentProvider");
  return context;
};
