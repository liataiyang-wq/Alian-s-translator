
export enum Mode {
  OUTBOUND = 'outbound', // User drafting a message to translate
  INBOUND = 'inbound',   // User analyzing a client's message
  BASIC = 'basic',       // Simple daily translation
  IDLE = 'idle'
}

export type Platform = 'email' | 'whatsapp';

export interface ToneVariation {
  tone: 'professional' | 'friendly' | 'firm';
  title: string;
  content: string;
  explanation: string;
  keyPoints?: string[]; // Added for deeper strategy analysis
}

export interface InboundAnalysis {
  literalTranslation: string;
  contextualMeaning: string;
  intentAnalysis: string;
  replyStrategy: string;
  suggestedReplyPoints: string[];
  replyDrafts: ToneVariation[];
}

export interface TradeResponse {
  detectedLanguage: string;
  mode: Mode;
  basicTranslation?: string;
  variations?: ToneVariation[];
  analysis?: InboundAnalysis;
}
