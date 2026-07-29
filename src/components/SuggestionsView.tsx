import React, { useState } from 'react';
import { WBBSE_SUBJECTS } from '../data/subjectData';
import { SubjectId } from '../types';
import { 
  Sparkles, 
  Award, 
  BookOpen, 
  BrainCircuit, 
  Loader2, 
  CheckCircle2, 
  HelpCircle,
  TrendingUp,
  FileSpreadsheet
} from 'lucide-react';

export const SuggestionsView: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('physical_science');
  const [suggestionData, setSuggestionData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const activeSubjectInfo = WBBSE_SUBJECTS.find((s) => s.id === selectedSubject) || WBBSE_SUBJECTS[0];

  const handleFetchSuggestions = async (subjId: SubjectId) => {
    setSelectedSubject(subjId);
    setIsLoading(true);
    setSuggestionData(null);

    const subObj = WBBSE_SUBJECTS.find((s) => s.id === subjId) || WBBSE_SUBJECTS[0];

    try {
      const res = await fetch('/api/suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject: subObj.nameBn }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to fetch suggestions');

      setSuggestionData(data);
    } catch (err: any) {
      console.error(err);
      alert('সাজেশন জেনারেট করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-indigo-800 text-white p-6 rounded-2xl shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-yellow-400/20 text-yellow-300 border border-yellow-400/40 text-xs px-3 py-1 rounded-full font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              মাধ্যমিক ২০২৭ হাই-প্রোবাবিলিটি সাজেশন
            </div>
            <h2 className="text-2xl font-bold">WBBSE Class 10 Exam Suggestions</h2>
            <p className="text-xs text-indigo-200 mt-1 max-w-xl">
              বিগত বছরের মাধ্যমিক পরীক্ষার প্রশ্নের ট্রেন্ড বিশ্লেষণ করে তৈরি বিষয়ভিত্তিক গুরুত্ব ও সাজেশন প্রশ্ন।
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white/10 p-3 rounded-xl border border-white/20">
            <TrendingUp className="w-8 h-8 text-yellow-400" />
            <div>
              <div className="text-xs text-indigo-200">মোট লিখিত নম্বর</div>
              <div className="text-lg font-black text-white">৯০ নম্বর (3 Hours 15 Mins)</div>
            </div>
          </div>
        </div>
      </div>

      {/* Subject Selector Buttons */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200">
        <label className="block text-xs font-bold text-gray-700 mb-2">
          সাজেশন দেখতে বিষয় বেছে নিন:
        </label>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {WBBSE_SUBJECTS.map((sub) => (
            <button
              key={sub.id}
              onClick={() => handleFetchSuggestions(sub.id)}
              disabled={isLoading}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition flex items-center gap-1.5 ${
                selectedSubject === sub.id
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span>{sub.nameBn}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Loading state */}
      {isLoading && (
        <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-200 text-center space-y-3">
          <Loader2 className="w-8 h-8 text-purple-600 animate-spin mx-auto" />
          <h3 className="font-bold text-gray-800 text-base">
            {activeSubjectInfo.nameBn} বিষয়ের মাধ্যমিক ২০২৭ সাজেশন বিশ্লেষণ হচ্ছে...
          </h3>
          <p className="text-xs text-gray-500">
            WBBSE পর্ষদের প্রশ্নপত্রের প্যাটার্ন ও অধ্যায়ভিত্তিক মার্কস ওয়েটেজ স্ক্যান করা হচ্ছে।
          </p>
        </div>
      )}

      {/* Suggestions Output */}
      {!isLoading && suggestionData && (
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-800">
                বিষয়: <span className="text-purple-600">{suggestionData.subject || activeSubjectInfo.nameBn}</span>
              </h3>
              <p className="text-xs text-gray-500">
                মোট লিখিত নম্বর: {suggestionData.totalMarks || 90}
              </p>
            </div>
            <span className="text-xs bg-purple-50 text-purple-700 border border-purple-200 px-3 py-1 rounded-full font-bold">
              Madhyamik 2027 Target
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {suggestionData.highYieldTopics?.map((topic: any, idx: number) => (
              <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold bg-purple-100 text-purple-800 px-2.5 py-1 rounded-md">
                      অধ্যায় {idx + 1}: {topic.chapterName}
                    </span>
                    <span className="text-[11px] font-semibold text-gray-500">
                      ওয়েটেজ: {topic.markWeightage}
                    </span>
                  </div>

                  <h4 className="font-bold text-gray-800 text-sm mt-3 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-purple-600" />
                    গুরুত্বপূর্ণ সম্ভাব্য প্রশ্নাবলী:
                  </h4>

                  <ul className="mt-2 space-y-2 text-xs text-gray-700">
                    {topic.importantQuestions?.map((q: string, qIdx: number) => (
                      <li key={qIdx} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-lg border border-gray-100">
                        <span className="text-purple-600 font-bold me-1">{qIdx + 1}.</span>
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-xl text-xs text-yellow-900 space-y-1">
                  <p className="font-bold flex items-center gap-1 text-yellow-800">
                    💡 টপার কুইক টিপ (Topper Tip):
                  </p>
                  <p>{topic.quickTip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Initial state before loading */}
      {!isLoading && !suggestionData && (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 text-center space-y-4">
          <FileSpreadsheet className="w-12 h-12 text-purple-600 mx-auto" />
          <div>
            <h3 className="font-bold text-gray-800 text-lg">
              {activeSubjectInfo.nameBn} বিষয়ের সাজেশন জেনারেট করুন
            </h3>
            <p className="text-xs text-gray-500 max-w-md mx-auto mt-1">
              উপরে যেকোনো বিষয় সিলেক্ট করুন। Gemini AI আপনার জন্য মাধ্যমিক ২০২৭ পরীক্ষার সর্বাধিক সম্ভাব্য প্রশ্ন তালিকা তৈরি করবে।
            </p>
          </div>
          <button
            onClick={() => handleFetchSuggestions(selectedSubject)}
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition shadow-sm inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span>সাজেশন দেখুন</span>
          </button>
        </div>
      )}
    </div>
  );
};
