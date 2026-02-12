import React, { useState } from 'react';
import { Lock, Mic, Loader2, AlertCircle } from 'lucide-react';
import { useContent } from '../../contexts/ContentContext';

export const Login: React.FC = () => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, setView } = useContent();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(false);
    setLoading(true);
    
    // تأخير بسيط لإعطاء شعور بالمعالجة
    setTimeout(async () => {
        try {
            const success = await login(pin);
            if (!success) {
                setError(true);
                setLoading(false);
            }
            // إذا نجح، التوجيه يتم تلقائياً من الكونتكست
        } catch (err) {
            setError(true);
            setLoading(false);
        }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center p-4 relative overflow-hidden font-tajawal" dir="rtl">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-accent/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2"></div>

      <div className="bg-white/5 backdrop-blur-xl p-8 md:p-12 rounded-3xl shadow-2xl w-full max-w-md border border-white/10 relative z-10">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-brand-accent/20 p-4 rounded-full mb-6 border border-brand-accent/20">
            <Lock className="w-8 h-8 text-brand-accent" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">بوابة المذيع</h2>
          <p className="text-gray-400 text-sm">أدخل الرمز السري للموقع</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="الرمز السري"
              className="w-full bg-brand-dark/50 border border-brand-accent/20 rounded-xl p-4 text-center text-white text-xl tracking-widest placeholder:text-gray-600 focus:border-brand-accent focus:bg-brand-dark/80 focus:outline-none transition-all shadow-inner"
              autoFocus
              disabled={loading}
            />
          </div>
          
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center py-3 rounded-lg animate-pulse flex flex-col items-center gap-1">
              <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  <span>الرمز السري غير صحيح</span>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-accent hover:bg-[#a38b55] text-brand-dark font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-brand-accent/20 hover:-translate-y-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <span>دخول</span>}
          </button>
          
          <button
            type="button"
            onClick={() => setView('landing')}
            className="w-full text-gray-500 hover:text-white text-sm py-2 transition-colors flex items-center justify-center gap-2"
          >
            <Mic className="w-3 h-3" />
            العودة للموقع الرئيسي
          </button>
        </form>
      </div>
    </div>
  );
};