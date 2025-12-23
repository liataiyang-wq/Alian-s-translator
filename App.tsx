
import React, { useState } from 'react';
import { InputArea } from './components/InputArea';
import { OutboundResult } from './components/OutboundResult';
import { InboundResult } from './components/InboundResult';
import { analyzeAndTranslate } from './services/geminiService';
import { TradeResponse, Mode, Platform } from './types';
import { Globe, Sparkles, AlertCircle, Zap, Copy, Check, Command } from 'lucide-react';

export default function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TradeResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleAnalyze = async (text: string, platform: Platform, mode: Mode, source: string, target: string) => {
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const data = await analyzeAndTranslate(text, platform, mode, source, target);
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const copyBasic = () => {
    if (result?.basicTranslation) {
      navigator.clipboard.writeText(result.basicTranslation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] flex flex-col antialiased">
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#1D1D1F] p-1.5 rounded-lg">
              <Command size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight">
                Alian's translator
              </h1>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <span className="text-blue-600 font-medium text-[11px] flex items-center gap-1.5 bg-blue-50 px-3 py-1 rounded-full border border-blue-100 uppercase tracking-wide">
               <Zap size={10} fill="currentColor" /> Flash AI Core
             </span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-2 gap-10 h-[calc(100vh-56px)] overflow-hidden">
        {/* Left Column: Input Area */}
        <div className="h-full flex flex-col">
          <InputArea onAnalyze={handleAnalyze} isLoading={loading} />
        </div>

        {/* Right Column: Results with Apple-style container */}
        <div className="h-full bg-white rounded-3xl border border-gray-200 shadow-[0_4px_24px_rgba(0,0,0,0.04)] overflow-hidden flex flex-col relative">
          {!result && !loading && !error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12">
              <div className="w-20 h-20 bg-gray-50 rounded-[2rem] flex items-center justify-center mb-6 shadow-inner">
                <Sparkles size={32} className="text-gray-300" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">准备就绪</h3>
              <p className="max-w-xs text-sm text-gray-500 leading-relaxed">
                在左侧输入内容，我们将为您提供苹果级别的专业翻译与深度业务分析。
              </p>
            </div>
          )}

          {error && (
            <div className="absolute inset-0 flex items-center justify-center p-8 bg-red-50/10">
              <div className="bg-white text-red-600 p-6 rounded-2xl shadow-xl flex items-start gap-4 max-w-md border border-red-100">
                <AlertCircle size={24} className="shrink-0 text-red-500" />
                <div>
                  <p className="font-semibold text-lg">无法完成请求</p>
                  <p className="text-sm mt-1 text-gray-600">{error}</p>
                </div>
              </div>
            </div>
          )}

          {loading && (
            <div className="flex-1 p-8 space-y-6 animate-pulse">
              <div className="h-4 bg-gray-100 rounded w-1/4"></div>
              <div className="space-y-4">
                <div className="h-32 bg-gray-50 rounded-2xl"></div>
                <div className="h-32 bg-gray-50 rounded-2xl"></div>
                <div className="h-32 bg-gray-50 rounded-2xl"></div>
              </div>
            </div>
          )}

          {result && !loading && (
            <div className="h-full flex flex-col p-6 overflow-hidden">
               <div className="flex-1 overflow-hidden scrollbar-hide hover:scrollbar-default">
                  {result.mode === Mode.OUTBOUND && result.variations && (
                    <OutboundResult variations={result.variations} />
                  )}

                  {result.mode === Mode.INBOUND && result.analysis && (
                    <InboundResult analysis={result.analysis} />
                  )}

                  {result.mode === Mode.BASIC && result.basicTranslation && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                      <div className="flex items-center justify-between">
                         <h2 className="text-xl font-semibold text-gray-900">翻译结果</h2>
                         <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Basic</span>
                      </div>
                      <div className="bg-[#FBFBFD] rounded-[24px] border border-gray-100 p-8 relative group transition-all hover:bg-white hover:shadow-xl hover:border-gray-200">
                        <button 
                          onClick={copyBasic}
                          className="absolute top-6 right-6 p-2 bg-white rounded-full shadow-sm text-gray-400 opacity-0 group-hover:opacity-100 transition-all hover:text-blue-600 hover:scale-110"
                        >
                          {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                        </button>
                        <div className="text-xl leading-relaxed text-gray-900 font-medium whitespace-pre-wrap selection:bg-blue-100">
                          {result.basicTranslation}
                        </div>
                      </div>
                    </div>
                  )}
               </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
