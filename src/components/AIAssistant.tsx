import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Mic, Sparkles, User, AlertTriangle, ShieldCheck, ArrowRight, Volume2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { PRESEEDED_CONVERSATION, SUGGESTED_QUESTIONS, MOCK_DOCUMENTS } from '../mockData';

interface AIAssistantProps {
  onOpenDocument: (docId: string) => void;
}

export default function AIAssistant({ onOpenDocument }: AIAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(PRESEEDED_CONVERSATION);
  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceVolume, setVoiceVolume] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chats
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isListening]);

  // Handle simulation of microphone listening
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isListening) {
      interval = setInterval(() => {
        setVoiceVolume(Math.floor(Math.random() * 80) + 20);
      }, 100);

      // Auto stop and fill input after 3 seconds
      const timeout = setTimeout(() => {
        setIsListening(false);
        setInputValue("When does dry passport or insurance expire?");
      }, 3000);
      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    } else {
      setVoiceVolume(0);
    }
  }, [isListening]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');

    // Simulate thinking before responding
    setTimeout(() => {
      const responseText = generateMockAIResponse(text);
      const botMsg: ChatMessage = {
        id: `msg-bot-${Date.now()}`,
        sender: 'assistant',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 1000);
  };

  // Basic rules engine to make the prototype feel connected and responsive to questions
  const generateMockAIResponse = (query: string): string => {
    const q = query.toLowerCase();

    if (q.includes('passport')) {
      const selfPassport = MOCK_DOCUMENTS.find(d => d.type === 'Passport' && d.ownerId === 'self');
      return `Based on your secure vault, your own **${selfPassport?.name}** (number: **${selfPassport?.maskedNumber}**) expires on **${selfPassport?.expiryDate}** (**45 days**). \n\nNo other passport files were scanned. Would you like me to guide you through the passport reissue checklist?`;
    }

    if (q.includes('insurance') || q.includes('expire') || q.includes('car') || q.includes('driving')) {
      const carInsurance = MOCK_DOCUMENTS.find(d => d.type === 'Insurance' && d.ownerId === 'self');
      const spouseDL = MOCK_DOCUMENTS.find(d => d.type === 'Driving Licence' && d.ownerId === 'spouse');
      return `⚠️ **Critical Action Required:**\n\n1. Your car's **${carInsurance?.name}** (masked: **${carInsurance?.maskedNumber}**) expires in **${carInsurance?.daysToExpiry} days** on **2026-06-25**. This is within the critical 7-day window!\n2. Sujata's **Driving Licence** (masked: **${spouseDL?.maskedNumber}**) expires in **${spouseDL?.daysToExpiry} days** on **2026-06-22**.\n\nI recommend immediate renewal. Other policies like Ramesh Kumar's medical active cover are valid until late September.`;
    }

    if (q.includes('bank') || q.includes('missing') || q.includes('account') || q.includes('loan')) {
      return `To open a **Senior Citizen Savings Scheme Bank Account**, you have:\n\n✔️ **Aadhaar Card** (Devendra Kumar)\n✔️ **PAN Card** (Devendra Kumar)\n✔️ **Passport** (Alternative ID)\n\nAll primary required documents are currently verified and valid inside your vault. You can go ahead and visit the bank or let me help you pre-fill the mock details.`;
    }

    if (q.includes('ramesh') || q.includes('father') || q.includes('medical')) {
      const rameshAadhaar = MOCK_DOCUMENTS.find(d => d.id === 'doc-parent-1');
      const rameshMedical = MOCK_DOCUMENTS.find(d => d.id === 'doc-parent-2');
      return `Ramesh Kumar (your father) has 2 documents securely saved under the **Family Vault**:\n\n- **Aadhaar Card** (${rameshAadhaar?.maskedNumber}): Valid, verified scan.\n- **Senior Citizen Medical Cover** (${rameshMedical?.maskedNumber}): Active, expires on **2026-09-18**.\n\nYou have secure manager proxy access to his paperwork.`;
    }

    if (q.includes('sujata') || q.includes('wife')) {
      const dl = MOCK_DOCUMENTS.find(d => d.id === 'doc-spouse-3');
      return `Sujata Kumar (your spouse) has **3 documents** logged:\n\n- **Aadhaar Card** (Valid)\n- **PAN Card** (Valid)\n- ⚠️ **Driving Licence** (${dl?.maskedNumber}): Expiring in **3 days** on June 22, 2026.\n\nWould you like to trigger an alert on her phone for the driving license renewal?`;
    }

    return `I've analyzed your secure digital document files. I cannot read full details until bio-unlocked, but looking at encrypted metadata:\n\n- You have **10 total scanned paperwork files** across 4 family members.\n- **2 files** have expired or critical thresholds within 7 days (Your Car Insurance & Sujata's Driving Licence).\n- **1 file** is approaching renewal (Your Passport).\n\nAsk me anything like "What do I need for a senior citizen bank account?" or "Show Sujata's documents".`;
  };

  const startVoiceInput = () => {
    setIsListening(true);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-h-[750px] bg-[#FFFDF8] border border-[#E0DBCF] rounded-md overflow-hidden shadow-xs">
      {/* Bot Chat Header */}
      <div className="bg-[#0E2A26] text-[#FFFDF8] px-4 py-3.5 border-b border-[#E0DBCF] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="bg-[#3E6259] p-1.5 rounded-full text-[#C9A227]">
            <Sparkles className="w-4 h-4 fill-current" />
          </div>
          <div>
            <h3 className="font-serif font-medium tracking-wide text-sm sm:text-base">DocMate Paper Companion</h3>
            <p className="text-[11px] text-[#E0DBCF] flex items-center gap-1 mt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              End-to-End Encrypted Local Context
            </p>
          </div>
        </div>
        <div className="text-xs bg-[#3E6259]/30 text-[#E0DBCF] py-1 px-2.5 rounded border border-[#E0DBCF]/20 font-mono hidden sm:block">
          MODEL: SECURE-OCR-V1
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F7F4EC]/40">
        <div className="text-center py-2">
          <span className="inline-block text-[10px] font-mono uppercase bg-[#F7F4EC] border border-[#E0DBCF]/30 text-[#8A8474] px-2 py-1 rounded">
            Decryption Active via Security Seal
          </span>
        </div>

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-start gap-2.5 max-w-[85%] sm:max-w-[70%]`}>
              {msg.sender !== 'user' && (
                <div className="w-7 h-7 rounded-full bg-[#0E2A26] border border-[#E0DBCF]/40 flex items-center justify-center text-[#C9A227] text-xs font-serif shrink-0 mt-0.5">
                  DM
                </div>
              )}
              <div
                className={`p-3.5 rounded-lg text-sm leading-relaxed border ${
                  msg.sender === 'user'
                    ? 'bg-[#3E6259] text-[#FFFDF8] border-[#0E2A26] rounded-br-none shadow-sm'
                    : 'bg-[#FFFDF8] text-[#0E2A26] border-[#E0DBCF]/50 rounded-bl-none shadow-xs'
                }`}
              >
                {/* Simple rich rendering of bolding and bullet list elements for mockup elegance */}
                <div className="whitespace-pre-wrap">
                  {msg.text.split('\n').map((line, lIdx) => {
                    if (line.startsWith('- ') || line.startsWith('✔️ ') || line.startsWith('⚠️ ')) {
                      return (
                        <div key={lIdx} className="pl-4 -indent-4 my-1">
                          {line}
                        </div>
                      );
                    }
                    if (line.match(/^\d+\./)) {
                      return (
                        <div key={lIdx} className="pl-5 -indent-5 my-1">
                          {line}
                        </div>
                      );
                    }
                    return <p key={lIdx} className={lIdx > 0 ? 'mt-2' : ''}>{line}</p>;
                  })}
                </div>
                <span
                  className={`block text-[10px] mt-1.5 text-right ${
                    msg.sender === 'user' ? 'text-emerald-100/70' : 'text-[#8A8474]'
                  }`}
                >
                  {msg.timestamp}
                </span>
              </div>
              {msg.sender === 'user' && (
                <div className="w-7 h-7 rounded-full bg-[#3E6259] border border-[#0E2A26] flex items-center justify-center text-[#FFFDF8] text-[10px] uppercase font-mono shrink-0 mt-0.5 font-medium">
                  DK
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Listening simulated wave */}
        <AnimatePresence>
          {isListening && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="flex justify-start"
            >
              <div className="flex items-center gap-3 bg-[#FFFDF8] border border-[#C9A227] px-4 py-3 rounded-lg text-sm text-[#0E2A26] max-w-[80%] shadow-xs">
                <div className="relative w-8 h-8 flex items-center justify-center bg-[#F7F4EC] rounded-full text-[#C9A227] overflow-hidden">
                  <Mic className="w-4 h-4 z-10 animate-pulse" />
                  <span
                    className="absolute inset-0 bg-[#C9A227]/20 border-r border-dashed border-[#C9A227]"
                    style={{ height: `${voiceVolume}%` }}
                  />
                </div>
                <div>
                  <p className="font-serif font-medium text-xs text-[#0E2A26]">Listening to your voice...</p>
                  <p className="text-[10px] text-[#8A8474] font-mono leading-none mt-1">Speak now • Tap to abort</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested chips panel */}
      <div className="px-4 py-2 border-t border-[#E0DBCF]/30 bg-[#FFFDF8] flex gap-2 overflow-x-auto no-scrollbar">
        {SUGGESTED_QUESTIONS.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q)}
            className="text-xs text-[#3E6259] bg-[#F7F4EC] border border-[#E0DBCF]/40 rounded-full px-3 py-1.5 whitespace-nowrap hover:bg-[#EAE6D8] transition-all cursor-pointer hover:border-[#3E6259]"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input panel with large tap elements */}
      <div className="p-3 border-t border-[#E0DBCF] bg-[#F7F4EC] flex gap-2 items-center">
        {/* Audio mic simulation */}
        <button
          id="mock-mic-btn"
          onClick={isListening ? () => setIsListening(false) : startVoiceInput}
          className={`h-11 w-11 rounded-full flex items-center justify-center transition-all flex-shrink-0 cursor-pointer ${
            isListening
              ? 'bg-[#A32D2D] text-[#FFFDF8] border border-[#7F2222]'
              : 'bg-[#FFFDF8] md:hover:bg-[#F7F4EC] text-[#0E2A26] border border-[#E0DBCF]'
          }`}
          title="Voice Command Assistant for elderly/accessibility support"
        >
          <Mic className={`w-5 h-5 ${isListening ? 'animate-bounce' : ''}`} />
        </button>

        {/* Text Input */}
        <input
          id="ai-chat-input"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
          placeholder="Ask DocMate (e.g. 'Is my Driving Licence expired?')..."
          className="flex-1 h-11 bg-[#FFFDF8] border border-[#E0DBCF] rounded px-4 text-sm focus:outline-none focus:ring-1 focus:ring-[#3E6259] font-sans placeholder-[#8A8474] text-[#0E2A26]"
        />

        {/* Send Action */}
        <button
          id="send-chat-btn"
          onClick={() => handleSendMessage(inputValue)}
          disabled={!inputValue.trim()}
          className="h-11 px-5 rounded bg-[#0E2A26] md:hover:bg-[#1A3A36] text-[#FFFDF8] flex items-center justify-center border border-[#0E2A26] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

      {/* Developers Note */}
      <div className="px-4 py-1.5 bg-[#FFFDF8] border-t border-[#E0DBCF]/30 text-[9px] font-mono text-[#8A8474] text-center">
        // Real logic: Google @google/genai SDK with System Instructions for document JSON schemas and tool grounding.
      </div>
    </div>
  );
}
