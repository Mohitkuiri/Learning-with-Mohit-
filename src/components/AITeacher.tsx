import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, SubjectId } from '../types';
import { WBBSE_SUBJECTS } from '../data/subjectData';
import { 
  Bot, 
  Send, 
  BrainCircuit, 
  User, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Trash2, 
  Copy, 
  Check, 
  Loader2,
  Info
} from 'lucide-react';

interface AITeacherProps {
  initialPrompt?: string;
}

export const AITeacher: React.FC<AITeacherProps> = ({ initialPrompt }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'হ্যালো মোহিত! আমি তোমার WBBSE মাধ্যমিক ২০২৭ এআই শিক্ষক। গণিত, ভৌত বিজ্ঞান, জীবন বিজ্ঞান, ইতিহাস, ভূগোল, বাংলা বা ইংরেজি—যেকোনো বিষয়ের কোনো প্রশ্ন, উপপাদ্য, সূত্র বা সমস্যা আমাকে জানাও। (For English questions, solutions are provided in English).',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>('all');
  const [thinkingMode, setThinkingMode] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Automatically scroll to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Handle initial prompt from Dashboard if passed
  useEffect(() => {
    if (initialPrompt) {
      handleSendMessage(initialPrompt);
    }
  }, [initialPrompt]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      subject: selectedSubject !== 'all' ? selectedSubject : undefined,
      thinkingMode,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    try {
      const subjectBnName = selectedSubject !== 'all' 
        ? WBBSE_SUBJECTS.find(s => s.id === selectedSubject)?.nameBn || 'সাধারণ'
        : 'সাধারণ';

      const historyForApi = messages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({
          role: m.sender,
          text: m.text,
        }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          subject: subjectBnName,
          thinkingMode,
          history: historyForApi.slice(-6), // last 6 exchanges for context
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to get AI response');
      }

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: data.text || 'দুঃখিত, কোনো উত্তর পাওয়া যায়নি।',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        thinkingMode: data.thinkingUsed,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: `⚠️ উত্তর তৈরিতে সমস্যা হয়েছে: ${err.message || 'নেটওয়ার্ক চেক করুন।'}\nঅনুগ্রহ করে আবার চেষ্টা করো।`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeech = (id: string, text: string) => {
    if ('speechSynthesis' in window) {
      if (speakingId === id) {
        window.speechSynthesis.cancel();
        setSpeakingId(null);
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'bn-IN'; // Bengali India
      utterance.rate = 0.95;
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);

      setSpeakingId(id);
      window.speechSynthesis.speak(utterance);
    }
  };

  const samplePrompts = [
    { subject: 'ইংরেজি', prompt: 'Explain the theme and character of Swami in "Father\'s Help" in English.' },
    { subject: 'ভৌত বিজ্ঞান', prompt: 'ওহমের সূত্র ও V = IR সমীকরণ সহজভাবে বুঝিয়ে দাও।' },
    { subject: 'গণিত', prompt: 'দ্বিঘাত সমীকরণ ax² + bx + c = 0 এর শ্রীধর আচার্যের সূত্রটি কী?' },
    { subject: 'জীবন বিজ্ঞান', prompt: 'উদ্ভিদ হরমোন অক্সিনের তিনটি প্রধান কাজ লেখো।' },
    { subject: 'ইতিহাস', prompt: '১৮৫৭ সালের মহাবিদ্রোহকে কেন ভারতের প্রথম স্বাধীনতা সংগ্রাম বলা হয়?' },
    { subject: 'ভূগোল', prompt: 'সুন্দরবন অঞ্চলে বিশ্ব উষ্ণায়নের প্রধান প্রভাবগুলি আলোচনা করো।' },
    { subject: 'বাংলা', prompt: 'ব্যাসবাক্যসহ সমাস নির্ণয় করার সহজ নিয়ম শিখিয়ে দাও।' },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Top Controls Header */}
      <div className="p-4 bg-indigo-900 text-white border-b border-indigo-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-yellow-400 text-indigo-950 flex items-center justify-center font-bold shadow-sm">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-lg leading-tight flex items-center gap-2">
              এআই লাইভ টিচার
              <span className="text-[10px] bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 font-bold px-2 py-0.5 rounded-full">
                WBBSE Expert
              </span>
            </h2>
            <p className="text-xs text-indigo-200">মাধ্যমিক ২০২৭ প্রস্তুতি ও সমস্যা সমাধান</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* High Thinking Toggle */}
          <button
            onClick={() => setThinkingMode(!thinkingMode)}
            className={`
              flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl font-bold transition shadow-xs border
              ${thinkingMode 
                ? 'bg-yellow-400 text-indigo-950 border-yellow-300 ring-2 ring-yellow-400/30' 
                : 'bg-indigo-800/80 text-indigo-200 border-indigo-700 hover:bg-indigo-800'
              }
            `}
            title="High Thinking mode uses gemini-3.1-pro-preview with thinkingLevel HIGH for complex math/science derivations"
          >
            <BrainCircuit className={`w-4 h-4 ${thinkingMode ? 'text-indigo-950 animate-pulse' : 'text-indigo-300'}`} />
            <span>উচ্চ চিন্তন মোড (High Thinking)</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded ${thinkingMode ? 'bg-indigo-950 text-yellow-400' : 'bg-indigo-900 text-indigo-300'}`}>
              {thinkingMode ? 'ON' : 'OFF'}
            </span>
          </button>

          {/* Clear Chat */}
          <button
            onClick={() => setMessages([messages[0]])}
            className="p-1.5 text-indigo-200 hover:text-white hover:bg-indigo-800 rounded-lg transition"
            title="চ্যাট সাফ করুন"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Subject Filter Bar */}
      <div className="bg-indigo-50/70 border-b border-indigo-100 px-4 py-2 flex items-center gap-2 overflow-x-auto text-xs scrollbar-none">
        <span className="text-gray-500 font-medium shrink-0">বিষয় নির্বাচন:</span>
        <button
          onClick={() => setSelectedSubject('all')}
          className={`px-3 py-1 rounded-full shrink-0 font-medium transition ${
            selectedSubject === 'all'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white text-gray-700 hover:bg-indigo-100 border border-indigo-200'
          }`}
        >
          সব বিষয়
        </button>
        {WBBSE_SUBJECTS.map((sub) => (
          <button
            key={sub.id}
            onClick={() => setSelectedSubject(sub.id)}
            className={`px-3 py-1 rounded-full shrink-0 font-medium transition ${
              selectedSubject === sub.id
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white text-gray-700 hover:bg-indigo-100 border border-indigo-200'
            }`}
          >
            {sub.nameBn}
          </button>
        ))}
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.sender === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            {/* Avatar */}
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold shadow-xs ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-indigo-900 text-yellow-400'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            {/* Bubble */}
            <div
              className={`max-w-[85%] md:max-w-[75%] rounded-2xl p-4 shadow-xs text-sm relative group ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-tr-none'
                  : 'bg-white text-gray-800 border border-gray-200 rounded-tl-none'
              }`}
            >
              {msg.sender === 'ai' && msg.thinkingMode && (
                <div className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md mb-2">
                  <BrainCircuit className="w-3 h-3 text-indigo-600" />
                  gemini-3.1-pro-preview High Thinking Mode
                </div>
              )}

              {/* Message text with whitespace support */}
              <div className="whitespace-pre-wrap leading-relaxed font-sans">
                {msg.text}
              </div>

              {/* Footer / Actions */}
              <div className="mt-2 pt-2 border-t border-gray-100/30 flex items-center justify-between text-[10px] text-gray-400">
                <span>{msg.timestamp}</span>
                {msg.sender === 'ai' && (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleCopy(msg.id, msg.text)}
                      className="text-gray-400 hover:text-indigo-600 p-1 rounded"
                      title="কপি করুন"
                    >
                      {copiedId === msg.id ? (
                        <Check className="w-3.5 h-3.5 text-green-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      onClick={() => handleSpeech(msg.id, msg.text)}
                      className={`p-1 rounded ${
                        speakingId === msg.id
                          ? 'text-indigo-600 bg-indigo-50 font-bold'
                          : 'text-gray-400 hover:text-indigo-600'
                      }`}
                      title="পড়ে শুনুন"
                    >
                      {speakingId === msg.id ? (
                        <VolumeX className="w-3.5 h-3.5 text-indigo-600" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-900 text-yellow-400 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white border border-indigo-200 rounded-2xl rounded-tl-none p-4 shadow-xs text-sm flex items-center gap-3">
              <Loader2 className="w-5 h-5 text-indigo-600 animate-spin" />
              <div>
                <p className="font-semibold text-indigo-900 text-xs">
                  {thinkingMode 
                    ? 'গভীর চিন্তন চলছে (High Thinking Level reasoning...)' 
                    : 'এআই শিক্ষক উত্তর তৈরি করছেন...'
                  }
                </p>
                <p className="text-[11px] text-gray-500">গাণিতিক ধাপে ও পর্ষদ সিলেবাস অনুযায়ী নির্ভুল উত্তর সাজানো হচ্ছে...</p>
              </div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Quick Prompt Shortcuts */}
      <div className="p-2 bg-indigo-50/50 border-t border-gray-200 flex items-center gap-2 overflow-x-auto text-xs">
        <span className="text-gray-500 shrink-0 flex items-center gap-1 font-semibold pl-2">
          <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
          নমুনা প্রশ্ন:
        </span>
        {samplePrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(p.prompt)}
            className="shrink-0 bg-white hover:bg-indigo-100 text-gray-700 hover:text-indigo-900 px-3 py-1 rounded-lg border border-gray-200 transition text-[11px]"
          >
            <span className="font-bold text-indigo-600 me-1">[{p.subject}]</span>
            {p.prompt}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <div className="p-3 bg-white border-t border-gray-200">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="যেকোনো মাধ্যমিক প্রশ্ন বা গাণিতিক সমস্যা টাইপ করুন..."
            className="flex-1 border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !inputText.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition flex items-center gap-1.5 shadow-xs"
          >
            <span>পাঠান</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
