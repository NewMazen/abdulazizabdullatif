
import React, { useState, useRef } from 'react';
import { Mic, Square, Loader2, Type, AlertCircle, Copy, Check } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { Section } from '../ui/Section';

export const Transcriber: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcription, setTranscription] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      setError('');
      setTranscription('');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
        transcribeAudio(audioBlob);
        // Stop all tracks to release the microphone
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Microphone access error:", err);
      setError('لا يمكن الوصول إلى الميكروفون. يرجى التحقق من الأذونات.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        resolve(base64String);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const transcribeAudio = async (audioBlob: Blob) => {
    setIsTranscribing(true);
    setError('');

    try {
      const base64Audio = await blobToBase64(audioBlob);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          {
            parts: [
              { text: "قم بتحويل هذا التسجيل الصوتي العربي إلى نص بدقة عالية. أعد النص فقط دون أي مقدمات أو هوامش." },
              {
                inlineData: {
                  mimeType: 'audio/webm',
                  data: base64Audio,
                },
              },
            ],
          },
        ],
      });

      const text = response.text;
      if (text) {
        setTranscription(text);
      } else {
        setError('تعذر استخراج النص من التسجيل. حاول مرة أخرى بصوت أوضح.');
      }
    } catch (err) {
      console.error("Transcription error:", err);
      setError('حدث خطأ أثناء معالجة الصوت. يرجى المحاولة لاحقاً.');
    } finally {
      setIsTranscribing(false);
    }
  };

  const copyToClipboard = () => {
    if (transcription) {
      navigator.clipboard.writeText(transcription);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Section id="smart-tools" className="bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold mb-4">
            <Type className="w-3.5 h-3.5" />
            <span>تقنيات الذكاء الاصطناعي</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-4">المحول الذكي للصوت</h2>
          <p className="text-gray-500 max-w-xl mx-auto">سجل رسالتك وسنقوم بتحويلها إلى نص مكتوب فوراً بدقة عالية</p>
        </div>

        <div className="bg-brand-bg rounded-3xl p-6 md:p-10 border border-gray-100 shadow-sm overflow-hidden relative">
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-accent/5 rounded-full blur-3xl"></div>
          
          <div className="flex flex-col items-center gap-8 relative z-10">
            {/* Control Button */}
            <div className="flex flex-col items-center gap-4">
              <button
                onClick={isRecording ? stopRecording : startRecording}
                disabled={isTranscribing}
                className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center transition-all shadow-xl relative group ${
                  isRecording 
                  ? 'bg-red-500 text-white animate-pulse' 
                  : 'bg-brand-primary text-white hover:bg-brand-dark'
                } ${isTranscribing ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isRecording ? <Square className="w-8 h-8 fill-current" /> : <Mic className="w-10 h-10" />}
                
                {/* Visualizer effect when recording */}
                {isRecording && (
                  <div className="absolute -inset-4 rounded-full border-2 border-red-500/30 animate-ping"></div>
                )}
              </button>
              
              <span className={`text-sm font-bold ${isRecording ? 'text-red-500' : 'text-brand-primary'}`}>
                {isRecording ? 'جاري التسجيل... انقر للإيقاف' : 'اضغط للبدء في التسجيل'}
              </span>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-2 text-red-500 bg-red-50 px-4 py-3 rounded-xl border border-red-100 animate-slide-up text-sm">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
            )}

            {/* Result Area */}
            {(isTranscribing || transcription) && (
              <div className="w-full bg-white rounded-2xl p-6 border border-gray-100 shadow-inner min-h-[150px] relative animate-slide-up">
                {isTranscribing ? (
                  <div className="flex flex-col items-center justify-center h-32 gap-3">
                    <Loader2 className="w-8 h-8 text-brand-accent animate-spin" />
                    <p className="text-sm font-medium text-gray-500">جاري تحليل الصوت وتحويله إلى نص...</p>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-50">
                      <h4 className="text-xs font-bold text-gray-400 uppercase">النص المفرغ:</h4>
                      <button 
                        onClick={copyToClipboard}
                        className={`p-2 rounded-lg transition-colors flex items-center gap-1.5 text-xs font-bold ${
                          copied ? 'bg-green-50 text-green-600' : 'hover:bg-gray-100 text-gray-500'
                        }`}
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'تم النسخ' : 'نسخ النص'}</span>
                      </button>
                    </div>
                    <p className="text-gray-700 leading-8 text-right whitespace-pre-wrap font-medium">
                      {transcription}
                    </p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
};
