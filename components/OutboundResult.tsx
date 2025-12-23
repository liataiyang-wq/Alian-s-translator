
import React, { useState } from 'react';
import { Copy, Check, Briefcase, Heart, ShieldAlert, Zap, Target } from 'lucide-react';
import { ToneVariation } from '../types';

interface OutboundResultProps {
  variations: ToneVariation[];
}

const ToneIcon: React.FC<{ tone: string }> = ({ tone }) => {
  switch (tone) {
    case 'professional': return <Briefcase size={20} className="text-blue-600" />;
    case 'friendly': return <Heart size={20} className="text-rose-500" />;
    case 'firm': return <ShieldAlert size={20} className="text-amber-600" />;
    default: return <Briefcase size={20} />;
  }
};

const ToneCard: React.FC<{ item: ToneVariation }> = ({ item }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(item.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const colors = {
    professional: 'border-blue-100 hover:shadow-[0_20px_40px_rgba(37,99,235,0.08)] bg-blue-50/10',
    friendly: 'border-rose-100 hover:shadow-[0_20px_40px_rgba(225,29,72,0.08)] bg-rose-50/10',
    firm: 'border-amber-100 hover:shadow-[0_20px_40px_rgba(217,119,6,0.08)] bg-amber-50/10',
  };

  const getToneLabel = (tone: string) => {
    switch (tone) {
      case 'professional': return '专业商务';
      case 'friendly': return '温情社交';
      case 'firm': return '坚定底线';
      default: return tone;
    }
  };

  const getBadgeColor = () => {
    switch (item.tone) {
      case 'professional': return 'bg-blue-600 text-white';
      case 'friendly': return 'bg-rose-600 text-white';
      case 'firm': return 'bg-amber-600 text-white';
      default: return 'bg-gray-900 text-white';
    }
  };

  return (
    <div className={`bg-white rounded-[2rem] border p-8 transition-all duration-700 group relative mb-6 ${colors[item.tone as keyof typeof colors]}`}>
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-white rounded-2xl shadow-[0_8px_16px_rgba(0,0,0,0.04)] border border-gray-100">
            <ToneIcon tone={item.tone} />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${getBadgeColor()}`}>
                {getToneLabel(item.tone)}
              </span>
              <h3 className="font-bold text-gray-900 text-lg tracking-tight">{item.title}</h3>
            </div>
            <div className="flex items-center gap-2 mt-1.5">
               <Zap size={12} className="text-gray-400" />
               <p className="text-[13px] text-gray-500 font-bold">{item.explanation}</p>
            </div>
          </div>
        </div>
        <button 
          onClick={handleCopy}
          className="p-3.5 bg-white shadow-lg border border-gray-100 rounded-full transition-all hover:scale-110 active:scale-90 text-gray-400 hover:text-blue-600"
          title="点击复制"
        >
          {copied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
        </button>
      </div>
      
      {/* Target Content Area */}
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-7 font-mono text-[15px] leading-relaxed text-gray-900 whitespace-pre-wrap border border-gray-100 shadow-inner selection:bg-blue-100 mb-6 group-hover:bg-white transition-colors duration-500">
        {item.content}
      </div>

      {/* Strategic Key Points */}
      {item.keyPoints && item.keyPoints.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-2 mb-2">
             <Target size={14} className="text-gray-900" />
             <span className="text-[11px] font-black uppercase tracking-wider text-gray-900">核心成交要点 (Key Tactics)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {item.keyPoints.map((point, idx) => (
              <div key={idx} className="flex items-start gap-2.5 bg-gray-50/50 p-3 rounded-xl border border-gray-100/50">
                 <div className="w-1.5 h-1.5 rounded-full bg-gray-300 mt-1.5 shrink-0"></div>
                 <span className="text-[12px] text-gray-600 font-medium leading-tight">{point}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const OutboundResult: React.FC<OutboundResultProps> = ({ variations }) => {
  return (
    <div className="h-full overflow-y-auto pr-3 pb-8 scrollbar-hide">
      <div className="flex items-center justify-between mb-8 sticky top-0 bg-white/50 backdrop-blur-md py-4 z-10">
         <div className="flex items-center gap-3">
            <div className="w-1 h-6 bg-blue-600 rounded-full"></div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">润色方案与策略分析</h2>
         </div>
         <span className="text-[10px] bg-gray-100 text-gray-500 px-3 py-1 rounded-full font-black uppercase tracking-widest">Alian AI Engine</span>
      </div>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
        {variations.map((v, idx) => (
          <ToneCard key={idx} item={v} />
        ))}
      </div>
    </div>
  );
};
