
import React, { useState, useEffect, useRef } from 'react';
import { Send, X, Mail, MessageCircle, Languages, BrainCircuit, Sparkles, ArrowLeftRight, Type, CornerDownLeft } from 'lucide-react';
import { Platform, Mode } from '../types';

interface InputAreaProps {
  onAnalyze: (text: string, platform: Platform, mode: Mode, source: string, target: string) => void;
  isLoading: boolean;
}

const LANGUAGES = [
  { label: '自动识别', value: 'auto' },
  { label: '中文 (Simplified)', value: 'Chinese' },
  { label: 'English (US)', value: 'English' },
  { label: 'Spanish (ES)', value: 'Spanish' },
  { label: 'Russian (RU)', value: 'Russian' },
  { label: 'Arabic (AR)', value: 'Arabic' },
  { label: 'German (DE)', value: 'German' },
  { label: 'French (FR)', value: 'French' },
];

export const InputArea: React.FC<InputAreaProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<Mode>(Mode.OUTBOUND);
  const [platform, setPlatform] = useState<Platform>('email');
  const [sourceLang, setSourceLang] = useState('Chinese');
  const [targetLang, setTargetLang] = useState('English');
  const isManualRef = useRef(false);

  useEffect(() => {
    if ((mode === Mode.INBOUND || mode === Mode.BASIC) && !isManualRef.current && text.trim()) {
      const hasChinese = /[\u4e00-\u9fa5]/.test(text);
      if (hasChinese) {
        setSourceLang('Chinese');
        setTargetLang('English');
      } else if (mode === Mode.INBOUND) {
        setSourceLang('auto');
        setTargetLang('Chinese');
      }
    }
  }, [text, mode]);

  const handleModeChange = (newMode: Mode) => {
    setMode(newMode);
    isManualRef.current = false;
    if (newMode === Mode.OUTBOUND) {
      setSourceLang('Chinese');
      setTargetLang('English');
    } else if (newMode === Mode.INBOUND) {
      setSourceLang('auto');
      setTargetLang('Chinese');
    } else {
      setSourceLang('auto');
      setTargetLang('English');
    }
  };

  const handleSwap = () => {
    isManualRef.current = true;
    const s = sourceLang === 'auto' ? 'English' : sourceLang;
    setSourceLang(targetLang);
    setTargetLang(s);
  };

  const handleAction = () => {
    if (text.trim() && !isLoading) {
      onAnalyze(text, platform, mode, sourceLang, targetLang);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAction();
    }
  };

  return (
    <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden flex flex-col h-full transition-all duration-700 ease-out">
      {/* 1. Header Navigation */}
      <div className="px-8 pt-8 pb-4">
        <div className="bg-gray-100/80 backdrop-blur-sm p-1.5 rounded-[1.5rem] flex border border-gray-200/50">
          <button
            onClick={() => handleModeChange(Mode.OUTBOUND)}
            className={`flex-1 flex items-center justify-center gap-2.5 py-3 rounded-2xl text-[13px] font-bold transition-all duration-500 ${
              mode === Mode.OUTBOUND ? 'bg-white shadow-[0_4px_12px_rgba(0,0,0,0.05)] text-blue-600 scale-[1.02]' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <Languages size={16} /> 翻译润色
          </button>
          <button
            onClick={() => handleModeChange(Mode.INBOUND)}
            className={`flex-1 flex items-center justify-center gap-2.5 py-3 rounded-2xl text-[13px] font-bold transition-all duration-500 ${
              mode === Mode.INBOUND ? 'bg-white shadow-[0_4px_12px_rgba(0,0,0,0.05)] text-indigo-600 scale-[1.02]' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <BrainCircuit size={16} /> 拆解回复
          </button>
          <button
            onClick={() => handleModeChange(Mode.BASIC)}
            className={`flex-1 flex items-center justify-center gap-2.5 py-3 rounded-2xl text-[13px] font-bold transition-all duration-500 ${
              mode === Mode.BASIC ? 'bg-white shadow-[0_4px_12px_rgba(0,0,0,0.05)] text-black scale-[1.02]' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <Type size={16} /> 日常翻译
          </button>
        </div>
      </div>

      {/* 2. Parameters Area */}
      <div className="px-8 py-5 space-y-5">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <select
              value={sourceLang}
              onChange={(e) => { setSourceLang(e.target.value); isManualRef.current = true; }}
              className="w-full bg-[#F5F5F7] border border-transparent hover:border-gray-300 text-gray-900 text-[13px] rounded-2xl px-5 py-3.5 outline-none transition-all appearance-none font-bold cursor-pointer"
            >
              {LANGUAGES.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
            </select>
          </div>
          
          <button 
            onClick={handleSwap}
            className="p-3.5 bg-gray-50 hover:bg-white hover:shadow-xl rounded-full text-gray-400 hover:text-blue-600 transition-all active:scale-90 border border-gray-100 group"
          >
            <ArrowLeftRight size={16} className="group-hover:rotate-180 transition-transform duration-500" />
          </button>

          <div className="flex-1">
            <select
              value={targetLang}
              onChange={(e) => { setTargetLang(e.target.value); isManualRef.current = true; }}
              className="w-full bg-[#F5F5F7] border border-transparent hover:border-gray-300 text-gray-900 text-[13px] rounded-2xl px-5 py-3.5 outline-none transition-all appearance-none font-bold cursor-pointer"
            >
              {LANGUAGES.filter(l => l.value !== 'auto').map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
            </select>
          </div>
        </div>

        {mode !== Mode.BASIC && (
          <div className="flex items-center gap-6 px-1">
            <span className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">Scenario:</span>
            <div className="flex gap-3">
              <button
                onClick={() => setPlatform('email')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  platform === 'email' ? 'bg-black text-white shadow-xl scale-105' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                }`}
              >
                <Mail size={14} /> Email
              </button>
              <button
                onClick={() => setPlatform('whatsapp')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                  platform === 'whatsapp' ? 'bg-[#25D366] text-white shadow-xl scale-105' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                }`}
              >
                <MessageCircle size={14} /> WhatsApp
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* 3. Text Input Area */}
      <div className="flex-1 px-8 py-2 relative flex flex-col">
        <textarea
          className="flex-1 w-full resize-none outline-none text-gray-900 text-xl placeholder:text-gray-200 font-medium leading-[1.6] selection:bg-blue-100/50"
          placeholder={mode === Mode.OUTBOUND ? "输入回复原稿..." : mode === Mode.INBOUND ? "粘贴客户发来的信息..." : "输入日常翻译内容..."}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
        />
        {text && !isLoading && (
          <button onClick={() => setText('')} className="absolute top-2 right-8 text-gray-300 hover:text-gray-900 p-2.5 bg-gray-50 rounded-full transition-all hover:scale-110">
            <X size={18} />
          </button>
        )}
      </div>

      {/* 4. Action Button Footer */}
      <div className="p-8 flex justify-between items-center bg-white border-t border-gray-50">
        <div className="flex items-center gap-2.5 group cursor-default">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.6)] animate-pulse"></div>
          <div className="flex flex-col">
             <span className="text-[12px] text-gray-900 font-bold tracking-tight">
               {mode === Mode.OUTBOUND ? '3 种成交语气' : mode === Mode.INBOUND ? '穿透式意图拆解' : '超高保真翻译'}
             </span>
             <span className="text-[10px] text-gray-400 font-medium flex items-center gap-1">
               <CornerDownLeft size={10} /> 按 Enter 键发送
             </span>
          </div>
        </div>
        
        <button
          onClick={handleAction}
          disabled={!text.trim() || isLoading}
          className={`flex items-center gap-3 px-12 py-5 rounded-[1.5rem] font-bold transition-all shadow-2xl active:scale-95
            ${!text.trim() || isLoading 
              ? 'bg-gray-100 text-gray-300 cursor-not-allowed shadow-none' 
              : mode === Mode.OUTBOUND 
                ? 'bg-blue-600 hover:bg-blue-700 text-white hover:shadow-blue-500/20' 
                : mode === Mode.INBOUND
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-indigo-500/20'
                : 'bg-black hover:bg-gray-900 text-white hover:shadow-gray-500/20'
            }`}
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <span className="text-sm tracking-wider uppercase">{mode === Mode.OUTBOUND ? '立即润色' : mode === Mode.INBOUND ? '解析成交' : '快速翻译'}</span>
              <Send size={18} />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
