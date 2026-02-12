import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, Loader2, Sparkles, AlertCircle, Copy, Check, ArrowRight, Play, RefreshCw, Trophy, Target, Zap, Bot, BrainCircuit, BarChart, Activity } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface VoiceAnalysis {
  category: string;
  feedback: string;
  strength: string;
  matchPercentage: number;
  technicalScores: {
    clarity: number;
    tone: number;
    confidence: number;
  };
}

export const VoiceLab: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [step, setStep] = useState<'intro' | 'recording' | 'analyzing' | 'result'>('intro');
  const [isRecording, setIsRecording] = useState(false);
  const [analysis, setAnalysis] = useState<VoiceAnalysis | null>(null);
  const [error, setError] = useState('');
  const [selectedScript, setSelectedScript] = useState(0);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const scripts = [
    { title: "إعلان تجاري", text: "استمتع بتجربة فريدة تأخذك إلى عالم من الرفاهية.. عطر الفخامة، حيث تلتقي الأصالة بالإبداع." },
    { title: "وثائقي", text: "في أعماق الصحراء العربية، تكمن أسرارٌ لم تكشف بعد، حكاياتٌ سطرها الزمن على رمالها الذهبية." },
    { title: "مقدمة حفل", text: "سيداتي وسادتي، أهلاً بكم في هذا المساء الاستثنائي، حيث نحتفي سوياً بالإنجاز والتميز في قلب العاصمة الرياض." },
    { title: "تعليق رياضي", text: "وهنا الانطلاقة! يا لها من تمريرة سحرية، الكرة في الشباك! هدفٌ تاريخي يشتعل به الحماس في المدرجات!" }
  ];

  const startRecording = async () => {
    try {
      setError('');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
        analyzeVoice(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setStep('recording');
    } catch (err) {
      setError('يرجى تفعيل الميكروفون للمتابعة.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setStep('analyzing');
    }
  };

  const analyzeVoice = async (audioBlob: Blob) => {
    try {
      const reader = new FileReader();
      reader.readAsDataURL(audioBlob);
      reader.onloadend = async () => {
        const base64Audio = (reader.result as string).split(',')[1];
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        const prompt = `
          You are "AZIZ AI", a strict, expert, and professional voice-over consultant.
          Analyze this Arabic audio recording meticulously. Be honest and critical. Not everyone is a pro.
          
          Guidelines for AZIZ AI:
          1. Use a professional, slightly authoritative yet helpful tone.
          2. The "matchPercentage" should vary significantly based on quality (30% for poor, 95% for exceptional).
          3. Identify flaws (e.g., breath control, monotonous tone, poor articulation) if they exist.
          4. Respond ONLY in JSON format with these exact keys:
          {
            "category": "The best suited genre (Arabic string)",
            "feedback": "Feedback starting with 'أنا عزيز AI...' followed by your professional assessment (max 25 words in Arabic)",
            "strength": "The most prominent vocal characteristic (Arabic string)",
            "matchPercentage": A number between 30 and 96 representing overall readiness,
            "technicalScores": {
               "clarity": score 1-100,
               "tone": score 1-100,
               "confidence": score 1-100
            }
          }
        `;

        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: [
            {
              parts: [
                { text: prompt },
                { inlineData: { mimeType: 'audio/webm', data: base64Audio } }
              ]
            }
          ],
        });

        const result = JSON.parse(response.text.replace(/```json|```/g, '').trim());
        setAnalysis(result);
        setStep('result');
      };
    } catch (err) {
      setError('عذراً، واجهت مشكلة في الاتصال بدماغي الاصطناعي. حاول مرة أخرى.');
      setStep('intro');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-brand-dark text-white font-tajawal overflow-y-auto pb-10" dir="rtl">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-brand-accent/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-primary/10 rounded-full blur-[100px]"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5"></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col p-4 md:p-12 max-w-6xl mx-auto">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-8 md:mb-16">
            <button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-white transition-all group px-3 py-1.5 md:px-4 md:py-2 bg-white/5 rounded-xl border border-white/10">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                <span className="text-xs md:text-sm font-bold">العودة</span>
            </button>
            <div className="flex items-center gap-2 md:gap-3">
                <div className="text-right">
                    <h2 className="text-lg md:text-xl font-black text-brand-accent leading-none">AZIZ AI</h2>
                    <span className="text-[8px] md:text-[10px] text-gray-500 uppercase font-black tracking-[0.2em]">Neural Analyst</span>
                </div>
                <div className="w-10 h-10 md:w-12 md:h-12 bg-brand-accent rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg shadow-brand-accent/20">
                    <BrainCircuit className="w-6 h-6 md:w-7 md:h-7 text-brand-dark" />
                </div>
            </div>
        </header>

        <main className="flex-1 flex flex-col justify-center items-center w-full">
            
            {step === 'intro' && (
                <div className="text-center space-y-8 md:space-y-12 animate-slide-up w-full px-2">
                    <div className="space-y-4 md:space-y-6">
                        <div className="inline-flex items-center gap-2 bg-brand-accent/10 border border-brand-accent/20 px-4 py-1.5 rounded-full text-brand-accent text-[10px] md:text-xs font-bold animate-bounce mx-auto">
                            <Bot className="w-3 h-3 md:w-4 md:h-4" />
                            <span>مرحباً بك في مستقبل التحليل الصوتي</span>
                        </div>
                        <h1 className="text-3xl md:text-7xl font-black leading-tight">
                            أهلاً بك، أنا <span className="text-brand-accent">عزيز AI</span>
                        </h1>
                        <p className="text-gray-400 text-sm md:text-xl max-w-3xl mx-auto leading-relaxed">أنا مساعدك الذكي، سأقوم بتحليل خامتك الصوتية بدقة متناهية وأخبرك بالحقيقة حول أدائك. اختر نصاً لنبدأ الاختبار.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 max-w-4xl mx-auto text-right w-full">
                        {scripts.map((script, idx) => (
                            <button 
                                key={idx}
                                onClick={() => setSelectedScript(idx)}
                                className={`p-5 md:p-8 rounded-2xl md:rounded-[2rem] border-2 transition-all text-right group relative overflow-hidden ${selectedScript === idx ? 'bg-brand-accent border-brand-accent text-brand-dark shadow-2xl scale-[1.02]' : 'bg-white/5 border-white/5 hover:border-white/20'}`}
                            >
                                <div className="flex justify-between items-center mb-2 md:mb-4">
                                    <span className={`text-[10px] md:text-xs font-black uppercase tracking-widest ${selectedScript === idx ? 'text-brand-dark/50' : 'text-brand-accent'}`}>{script.title}</span>
                                    {selectedScript === idx && <Check className="w-4 h-4 md:w-5 md:h-5" />}
                                </div>
                                <p className="text-sm md:text-lg font-bold leading-relaxed">{script.text}</p>
                            </button>
                        ))}
                    </div>

                    <button 
                        onClick={startRecording}
                        className="group relative mt-6 md:mt-10 px-8 py-4 md:px-12 md:py-6 bg-white text-brand-dark font-black rounded-xl md:rounded-2xl flex items-center gap-3 md:gap-4 mx-auto shadow-2xl transition-all hover:scale-105 active:scale-95"
                    >
                        <div className="absolute inset-0 bg-brand-accent rounded-xl md:rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                        <Mic className="w-5 h-5 md:w-6 md:h-6" />
                        <span className="text-lg md:text-xl">ابدأ التسجيل الآن</span>
                    </button>
                </div>
            )}

            {step === 'recording' && (
                <div className="text-center space-y-10 md:space-y-16 animate-slide-up w-full max-w-3xl px-2">
                    <div className="space-y-4 md:space-y-6">
                        <div className="flex items-center justify-center gap-2 md:gap-3">
                             <div className="w-2 h-2 md:w-3 md:h-3 bg-red-500 rounded-full animate-ping"></div>
                             <span className="text-red-500 font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-xs md:sm">Recording Active</span>
                        </div>
                        <h2 className="text-xl md:text-3xl font-bold text-gray-400">تحدث الآن، أنا أستمع بعناية...</h2>
                    </div>

                    <div className="bg-white/5 p-8 md:p-20 rounded-2xl md:rounded-[3rem] border-2 border-white/10 relative shadow-2xl">
                         <div className="absolute -top-3 right-6 md:right-12 bg-brand-accent text-brand-dark text-[10px] md:text-xs font-black px-4 py-1.5 rounded-lg md:rounded-xl">النص المختار: {scripts[selectedScript].title}</div>
                         <p className="text-xl md:text-5xl font-black leading-tight italic tracking-tight text-white/90">"{scripts[selectedScript].text}"</p>
                    </div>

                    <div className="flex flex-col items-center gap-6 md:gap-8">
                        <div className="flex items-end gap-1 md:gap-1.5 h-12 md:h-16">
                            {[...Array(window.innerWidth < 640 ? 12 : 24)].map((_, i) => (
                                <div key={i} className="w-1.5 md:w-2 bg-brand-accent rounded-full animate-bounce" style={{ height: `${20 + Math.random() * 80}%`, animationDuration: `${0.4 + Math.random()}s` }}></div>
                            ))}
                        </div>
                        
                        <button 
                            onClick={stopRecording}
                            className="group w-16 h-16 md:w-24 md:h-24 bg-red-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-red-600/40 hover:scale-110 active:scale-90 transition-all border-4 md:border-8 border-brand-dark"
                        >
                            <Square className="w-5 h-5 md:w-8 md:h-8 fill-current" />
                        </button>
                    </div>
                </div>
            )}

            {step === 'analyzing' && (
                <div className="text-center space-y-10 md:space-y-12 animate-pulse px-4">
                    <div className="relative w-32 h-32 md:w-48 md:h-48 mx-auto">
                        <div className="absolute inset-0 border-[8px] md:border-[12px] border-brand-accent/10 rounded-full"></div>
                        <div className="absolute inset-0 border-[8px] md:border-[12px] border-brand-accent rounded-full border-t-transparent animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Activity className="w-10 h-10 md:w-16 md:h-16 text-brand-accent animate-pulse" />
                        </div>
                    </div>
                    <div className="space-y-3 md:space-y-4">
                        <h2 className="text-2xl md:text-4xl font-black">جاري المعالجة...</h2>
                        <p className="text-gray-500 text-sm md:text-lg font-bold">أنا عزيز AI، أقوم الآن بتحليل طبقات صوتك</p>
                    </div>
                </div>
            )}

            {step === 'result' && analysis && (
                <div className="w-full max-w-5xl animate-slide-up pb-10 md:pb-20 px-2">
                    <div className="bg-white/5 rounded-2xl md:rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl">
                        
                        <div className="bg-brand-accent p-8 md:p-16 text-brand-dark flex flex-col md:flex-row justify-between items-center gap-8 md:gap-12">
                             <div className="text-right flex-1 space-y-3 md:space-y-4">
                                <div className="flex items-center gap-2 mb-1 md:mb-2">
                                    <Bot className="w-5 h-5 md:w-6 md:h-6 opacity-60" />
                                    <span className="text-[10px] md:text-xs font-black uppercase tracking-widest opacity-60">AZIZ AI ASSESSMENT</span>
                                </div>
                                <h2 className="text-3xl md:text-8xl font-black mt-2 leading-none">خامة {analysis.category}</h2>
                                <div className="bg-brand-dark/10 p-4 md:p-6 rounded-xl md:rounded-2xl border border-brand-dark/5 backdrop-blur-sm">
                                    <p className="text-sm md:text-2xl font-bold leading-relaxed">{analysis.feedback}</p>
                                </div>
                             </div>
                             
                             <div className="relative flex-shrink-0 group scale-90 md:scale-100">
                                <div className="absolute inset-0 bg-brand-dark rounded-full blur-2xl opacity-10 group-hover:opacity-30 transition-opacity"></div>
                                <div className="w-48 h-48 md:w-72 md:h-72 bg-brand-dark text-brand-accent rounded-full flex flex-col items-center justify-center border-[10px] md:border-[16px] border-brand-dark shadow-2xl relative z-10">
                                    <span className="text-5xl md:text-8xl font-black tracking-tighter">{analysis.matchPercentage}%</span>
                                    <span className="text-[8px] md:text-xs font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mt-1 md:mt-2 opacity-60">Readiness Score</span>
                                </div>
                             </div>
                        </div>
                        
                        {/* Technical Specs */}
                        <div className="p-6 md:p-16 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 bg-black/20">
                            {[
                                { label: 'الوضوح', value: analysis.technicalScores.clarity, icon: <Sparkles className="w-5 h-5" /> },
                                { label: 'النبرة', value: analysis.technicalScores.tone, icon: <Activity className="w-5 h-5" /> },
                                { label: 'الثقة', value: analysis.technicalScores.confidence, icon: <Trophy className="w-5 h-5" /> }
                            ].map((spec, i) => (
                                <div key={i} className="bg-white/5 p-6 rounded-2xl md:rounded-3xl border border-white/5 space-y-3 md:space-y-4">
                                    <div className="flex justify-between items-center">
                                        <div className="p-2 bg-brand-accent/10 rounded-lg text-brand-accent">{spec.icon}</div>
                                        <span className="text-xl md:text-2xl font-black text-white">{spec.value}%</span>
                                    </div>
                                    <div className="space-y-1.5 md:space-y-2">
                                        <div className="flex justify-between text-[8px] md:text-[10px] font-black uppercase text-gray-500">
                                            <span>{spec.label}</span>
                                        </div>
                                        <div className="h-1.5 md:h-2 bg-white/5 rounded-full overflow-hidden">
                                            <div className="h-full bg-brand-accent transition-all duration-1000" style={{ width: `${spec.value}%` }}></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="p-6 md:p-10 border-t border-white/5 bg-black/40 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
                            <div className="flex items-center gap-3 md:gap-4 text-right w-full md:w-auto">
                                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-brand-accent/10 flex items-center justify-center text-brand-accent flex-shrink-0">
                                    <Target className="w-5 h-5 md:w-6 md:h-6" />
                                </div>
                                <div>
                                    <h4 className="font-black text-white text-sm md:text-lg">بصمتك: {analysis.strength}</h4>
                                    <p className="text-[10px] md:text-sm text-gray-500">تحليل عزيز AI</p>
                                </div>
                            </div>
                            <div className="flex gap-3 md:gap-4 w-full md:w-auto">
                                <button onClick={() => setStep('intro')} className="flex-1 md:flex-none px-6 py-3 md:px-8 md:py-4 rounded-xl md:rounded-2xl border-2 border-white/10 hover:bg-white/5 transition-all font-black text-xs md:text-sm flex items-center justify-center gap-2 group">
                                    <RefreshCw className="w-3.5 h-3.5 md:w-4 md:h-4 group-hover:rotate-180 transition-transform duration-500" />
                                    إعادة الاختبار
                                </button>
                                <button onClick={onBack} className="flex-1 md:flex-none px-6 py-3 md:px-8 md:py-4 rounded-xl md:rounded-2xl bg-brand-accent text-brand-dark font-black text-xs md:text-sm flex items-center justify-center gap-2 shadow-xl shadow-brand-accent/20 hover:scale-105 transition-all">
                                    تواصل معي
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div className="mt-6 md:mt-8 text-center text-[8px] md:text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] md:tracking-[0.5em]">
                        Advanced Neural Processing • Aziz AI v1.2
                    </div>
                </div>
            )}

        </main>
      </div>
    </div>
  );
};