
import React, { useState } from 'react';
import { Search, BrainCircuit, Lightbulb, Quote, Copy, Check, Sparkles, Briefcase, Heart, ShieldAlert } from 'lucide-react';
import { InboundAnalysis, ToneVariation } from '../types';

interface InboundResultProps {
  analysis: InboundAnalysis;
}

const ReplyDraftCard: React.FC<{ item: ToneVariation }> = ({ item }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(item.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const colors = {
    professional: 'border-blue-50 bg-blue-50/20 text-blue-950',
    friendly: 'border-rose-50 bg-rose-50/20 text-rose-950',
    firm: 'border-amber-50 bg-amber-50/20 text-amber-950',
  };

  const getToneLabel = (tone: string) => {
    switch (tone) {
      case 'professional': return '专业商务版';
      case 'friendly': return '亲切友好版';
      case 'firm': return '坚定立场版';
      default: return tone;
    }
  };

  const ToneIcon = ({ tone }: { tone: string }) => {
    switch (tone) {
      case 'professional': return <Briefcase size={12} className="text-blue-600" />;
      case 'friendly': return <Heart size={12} className="text-rose-500" />;
      case 'firm': return <ShieldAlert size={12} className="text-amber-600" />;
      default: return null;
    }
  };

  return (
    <div className={`rounded-2xl border p-5 mb-4 transition-all hover:bg-white hover:shadow-lg ${colors[item.tone as keyof typeof colors]}`}>
      <div className="flex justify-between items-start mb-3">
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 mb-1">
             <ToneIcon tone={item.tone} />
             <span className="text-[10px] uppercase font-bold tracking-widest opacity-60">{getToneLabel(item.tone)}</span>
          </div>
          <h4 className="font-semibold text-sm">{item.title}</h4>
        </div>
        <button onClick={handleCopy} className="p-2 bg-white/60 hover:bg-white rounded-full shadow-sm transition-all hover:scale-110 active:scale-95">
          {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} className="opacity-40 hover:opacity-100" />}
        </button>
      </div>
      <p className="text-sm font-mono whitespace-pre-wrap leading-relaxed opacity-90 select-all mb-3">{item.content}</p>
      <div className="pt-3 border-t border-black/5">
        <p className="text-[10px] leading-relaxed opacity-60 font-medium">💡 {item.explanation}</p>
      </div>
    </div>
  );
};

export const InboundResult: React.FC<InboundResultProps> = ({ analysis }) => {
  return (
    <div className="h-full overflow-y-auto pr-2 pb-8 space-y-8 scrollbar-hide">
       <div className="flex items-center justify-between mb-4">
         <h2 className="text-xl font-semibold text-gray-900 tracking-tight">智能沟通洞察报告</h2>
         <span className="text-[10px] bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full font-bold uppercase tracking-widest">Inbound</span>
      </div>

      {/* 1. Translation Contrast */}
      <div className="bg-[#FBFBFD] rounded-[24px] border border-gray-50 overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <Quote size={16} className="text-gray-400" />
            <span className="text-xs font-bold text-gray-800 uppercase tracking-widest">精准翻译</span>
          </div>
        </div>
        <div className="p-6 grid gap-6">
          <div>
            <span className="text-[9px] uppercase tracking-widest text-gray-400 font-bold mb-2 block">字面直译 (Literal)</span>
            <p className="text-gray-500 text-sm leading-relaxed italic">{analysis.literalTranslation}</p>
          </div>
          <div className="bg-emerald-50/40 p-5 rounded-2xl border border-emerald-50">
            <span className="text-[9px] uppercase tracking-widest text-emerald-600 font-bold mb-2 block">外贸语境解读 (Trade Context)</span>
            <p className="text-gray-900 font-semibold text-[15px] leading-relaxed">{analysis.contextualMeaning}</p>
          </div>
        </div>
      </div>

      {/* 2. Intent Deep Dive */}
      <div className="bg-[#1D1D1F] rounded-[24px] shadow-2xl p-7 text-white">
        <div className="flex items-center gap-2 mb-4">
          <BrainCircuit size={20} className="text-blue-400" />
          <h3 className="font-bold text-sm uppercase tracking-wider text-blue-100">客户心理透视</h3>
        </div>
        <p className="text-gray-300 text-[14px] leading-relaxed font-medium whitespace-pre-wrap">
          {analysis.intentAnalysis}
        </p>
      </div>

      {/* 3. Reply Drafts */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 px-1">
          <Sparkles size={18} className="text-blue-600" />
          <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider">智能回信草稿</h3>
        </div>
        
        <div className="grid gap-1">
          {analysis.replyDrafts?.map((draft, idx) => (
            <ReplyDraftCard key={idx} item={draft} />
          ))}
        </div>
      </div>

      {/* 4. Communication Strategy */}
      <div className="bg-white rounded-[24px] shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb size={20} className="text-amber-500" />
          <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider">后续成交策略</h3>
        </div>
        
        <p className="text-gray-600 text-sm mb-6 leading-relaxed bg-[#FBFBFD] p-5 rounded-2xl border border-gray-50 font-medium">
          {analysis.replyStrategy}
        </p>

        <div className="grid gap-3">
          {analysis.suggestedReplyPoints.map((point, i) => (
            <div key={i} className="flex items-center gap-4 bg-[#FBFBFD] p-3 px-4 rounded-xl border border-gray-50 hover:bg-white hover:border-blue-100 transition-all group">
              <div className="h-6 w-6 rounded-full bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-600 transition-colors">
                <span className="text-[10px] font-bold text-blue-600 group-hover:text-white">{i+1}</span>
              </div>
              <span className="text-gray-800 text-[13px] font-medium leading-tight">{point}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
