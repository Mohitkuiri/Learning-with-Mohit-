import React, { useState } from 'react';
import { WBBSE_SUBJECTS } from '../data/subjectData';
import { SubjectId } from '../types';
import { StudyProgress } from './StudyProgress';
import { 
  Calculator, 
  Atom, 
  Dna, 
  Landmark, 
  Globe, 
  BookOpen, 
  Languages, 
  Send, 
  Bot, 
  Sparkles, 
  Clock, 
  Trophy, 
  BrainCircuit,
  ArrowRight,
  BookCheck,
  Zap
} from 'lucide-react';

interface DashboardViewProps {
  onStartQuiz: (subjectId: SubjectId) => void;
  onAskAi: (question: string) => void;
  onNavigateTab: (tab: string) => void;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Calculator,
  Atom,
  Dna,
  Landmark,
  Globe,
  BookOpen,
  Languages
};

export const DashboardView: React.FC<DashboardViewProps> = ({
  onStartQuiz,
  onAskAi,
  onNavigateTab,
}) => {
  const [quickQuestion, setQuickQuestion] = useState('');

  const handleQuickQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickQuestion.trim()) {
      onAskAi(quickQuestion);
      setQuickQuestion('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner / Countdown to Madhyamik 2026 */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center pr-8">
          <Sparkles className="w-64 h-64 text-yellow-300" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 text-xs px-3 py-1 rounded-full font-semibold mb-2">
              <Clock className="w-3.5 h-3.5" />
              মাধ্যমিক পরীক্ষা ২০২৭ প্রস্তুতি
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              স্বাগতম, মোহিত! 👋 তোমার আজকের লক্ষ্য স্থির করো
            </h2>
            <p className="text-indigo-200 text-sm mt-1 max-w-xl">
              পশ্চিমবঙ্গ মধ্যশিক্ষা পর্ষদ (WBBSE) সিলেবাস অনুযায়ী ৭টি বিষয়ে অধ্যায়ভিত্তিক মক টেস্ট ও এআই টিচারের সাহায্য নাও।
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl text-center min-w-[200px] justify-center">
            <Trophy className="w-8 h-8 text-yellow-400" />
            <div className="text-left">
              <div className="text-xs text-indigo-200 font-medium">পরীক্ষার গড় স্কোর</div>
              <div className="text-xl font-black text-white">৮৮% (A+)</div>
            </div>
          </div>
        </div>
      </div>

      {/* Subject Cards Grid Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <BookCheck className="w-5 h-5 text-indigo-600" />
              আপনার ৭টি বিষয় (WBBSE Class 10 Subjects)
            </h3>
            <p className="text-xs text-gray-500">অধ্যায়ভিত্তিক মক টেস্ট ও নোটস গ্রহণ করো</p>
          </div>
          <button 
            onClick={() => onNavigateTab('mocktest')}
            className="text-xs text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1 hover:underline"
          >
            সব মক টেস্ট দেখুন <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {WBBSE_SUBJECTS.map((subject) => {
            const IconComponent = ICON_MAP[subject.iconName] || BookOpen;
            
            return (
              <div 
                key={subject.id}
                className={`bg-white p-5 rounded-xl shadow-sm border-l-4 ${subject.borderColor} hover:shadow-md transition-all duration-200 flex flex-col justify-between group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-2.5 rounded-lg ${subject.bgLight}`}>
                      <IconComponent className={`w-5 h-5 text-${subject.color}-600`} />
                    </div>
                    <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                      {subject.chaptersCount} অধ্যায়
                    </span>
                  </div>

                  <h4 className="font-bold text-gray-800 text-lg group-hover:text-indigo-600 transition">
                    {subject.nameBn}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {subject.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                  <button 
                    onClick={() => onStartQuiz(subject.id)}
                    className={`flex-1 text-xs font-semibold px-3 py-2 rounded-lg text-white transition shadow-sm flex items-center justify-center gap-1 bg-${subject.color}-600 hover:bg-${subject.color}-700`}
                    style={{
                      backgroundColor: subject.id === 'math' ? '#2563eb' :
                                       subject.id === 'physical_science' ? '#16a34a' :
                                       subject.id === 'life_science' ? '#9333ea' :
                                       subject.id === 'history' ? '#ca8a04' :
                                       subject.id === 'geography' ? '#dc2626' :
                                       subject.id === 'bengali' ? '#4f46e5' : '#db2777'
                    }}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    টেস্ট শুরু করুন
                  </button>

                  <button 
                    onClick={() => onNavigateTab('notes')}
                    className="text-xs font-medium px-2.5 py-2 rounded-lg text-gray-600 hover:bg-gray-100 border border-gray-200"
                    title="নোটস দেখুন"
                  >
                    নোটস
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Study Progress & Readiness Component */}
      <StudyProgress 
        onStartQuiz={onStartQuiz} 
        onNavigateTab={onNavigateTab} 
      />

      {/* AI Live Teacher Interactive Section Box */}
      <div className="bg-white rounded-2xl shadow-sm border border-indigo-100 p-6 relative overflow-hidden">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
              <Bot className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                🤖 এআই লাইভ টিচার (AI Live Teacher)
                <span className="text-xs bg-indigo-100 text-indigo-700 font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <BrainCircuit className="w-3.5 h-3.5" />
                  High Thinking Enabled
                </span>
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                যেকোনো বিষয়ে প্রশ্ন করুন, এআই তাৎক্ষণিকভাবে গাণিতিক বা তাত্বিক ব্যাখ্যা দেবে।
              </p>
            </div>
          </div>
          
          <button
            onClick={() => onNavigateTab('aiteacher')}
            className="hidden sm:flex text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200 items-center gap-1"
          >
            ফুল চ্যাট খুলুন <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mock Chat Preview Box */}
        <div className="border border-indigo-100 rounded-xl p-4 bg-slate-50 mb-4 text-sm space-y-3 max-h-48 overflow-y-auto">
          <div className="flex items-start gap-2.5">
            <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs shrink-0 font-bold">
              এ
            </div>
            <div className="bg-white p-3 rounded-xl shadow-xs border border-gray-200 text-gray-700 max-w-2xl">
              <p className="font-semibold text-indigo-700 text-xs mb-1">এআই টিচার:</p>
              হ্যালো মোহিত! বলো মাধ্যমিক ২০২৭-এর কোন অধ্যায়, উপপাদ্য বা ভৌত বিজ্ঞানের অঙ্কে তোমার সমস্যা হচ্ছে?
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-indigo-600 font-medium pt-1">
            <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
            <span>দ্রুত পরামর্শ:</span>
            <button 
              onClick={() => onAskAi("ভৌত বিজ্ঞানের ওহমের সূত্রটি গাণিতিক রূপসহ বুঝিয়ে দাও")}
              className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full transition"
            >
              ওহমের সূত্র
            </button>
            <button 
              onClick={() => onAskAi("দ্বিঘাত সমীকরণ সমাধানের নিরূপক (b² - 4ac) ব্যাখ্যা করো")}
              className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full transition hidden md:inline"
            >
              দ্বিঘাত সমীকরণ
            </button>
            <button 
              onClick={() => onAskAi("১৮৫৭ এর মহাবিদ্রোহের প্রত্যক্ষ কারণ কী ছিল?")}
              className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full transition hidden lg:inline"
            >
              ১৮৫৭ মহাবিদ্রোহ
            </button>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleQuickQuestionSubmit} className="flex gap-2">
          <input
            type="text"
            value={quickQuestion}
            onChange={(e) => setQuickQuestion(e.target.value)}
            placeholder="এখানে আপনার প্রশ্ন লিখুন (যেমন: ভৌত বিজ্ঞানের ওহমের সূত্রটি বুঝিয়ে দাও)..."
            className="flex-1 border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white shadow-xs"
          />
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition flex items-center gap-1.5 shadow-sm"
          >
            <span>পাঠান</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
