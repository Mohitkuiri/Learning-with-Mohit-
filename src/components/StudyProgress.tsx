import React, { useState, useEffect } from 'react';
import { WBBSE_SUBJECTS } from '../data/subjectData';
import { SubjectId } from '../types';
import { 
  BarChart3, 
  CheckCircle2, 
  FileText, 
  BookOpen, 
  Sparkles, 
  TrendingUp, 
  Plus, 
  RotateCcw, 
  Award, 
  Target, 
  ArrowUpRight,
  Calculator,
  Atom,
  Dna,
  Landmark,
  Globe,
  Languages,
  Zap
} from 'lucide-react';

interface SubjectProgressData {
  testsTaken: number;
  totalTests: number;
  notesReviewed: number;
  totalNotes: number;
  avgScore: number;
}

const DEFAULT_PROGRESS: Record<SubjectId, SubjectProgressData> = {
  math: { testsTaken: 3, totalTests: 5, notesReviewed: 4, totalNotes: 5, avgScore: 85 },
  physical_science: { testsTaken: 4, totalTests: 5, notesReviewed: 5, totalNotes: 5, avgScore: 92 },
  life_science: { testsTaken: 3, totalTests: 4, notesReviewed: 3, totalNotes: 4, avgScore: 88 },
  history: { testsTaken: 2, totalTests: 4, notesReviewed: 3, totalNotes: 4, avgScore: 78 },
  geography: { testsTaken: 3, totalTests: 4, notesReviewed: 4, totalNotes: 4, avgScore: 84 },
  bengali: { testsTaken: 3, totalTests: 4, notesReviewed: 3, totalNotes: 4, avgScore: 90 },
  english: { testsTaken: 2, totalTests: 4, notesReviewed: 2, totalNotes: 4, avgScore: 82 },
};

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Calculator,
  Atom,
  Dna,
  Landmark,
  Globe,
  BookOpen,
  Languages
};

interface StudyProgressProps {
  onStartQuiz?: (subjectId: SubjectId) => void;
  onNavigateTab?: (tab: string) => void;
}

export const StudyProgress: React.FC<StudyProgressProps> = ({ onStartQuiz, onNavigateTab }) => {
  const [progressState, setProgressState] = useState<Record<SubjectId, SubjectProgressData>>(() => {
    try {
      const saved = localStorage.getItem('wbbse_study_progress');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('wbbse_study_progress', JSON.stringify(progressState));
    } catch (e) {
      console.error(e);
    }
  }, [progressState]);

  // Calculate individual subject completion percentage
  const getSubjectCompletion = (data: SubjectProgressData) => {
    const testRatio = Math.min(1, data.testsTaken / (data.totalTests || 1));
    const noteRatio = Math.min(1, data.notesReviewed / (data.totalNotes || 1));
    return Math.round((testRatio * 0.5 + noteRatio * 0.5) * 100);
  };

  // Calculate overall Madhyamik completion metrics
  let totalTestsTaken = 0;
  let totalTestsTarget = 0;
  let totalNotesReviewed = 0;
  let totalNotesTarget = 0;
  let weightedScoreSum = 0;
  let count = 0;

  Object.values(progressState).forEach((item: SubjectProgressData) => {
    totalTestsTaken += item.testsTaken;
    totalTestsTarget += item.totalTests;
    totalNotesReviewed += item.notesReviewed;
    totalNotesTarget += item.totalNotes;
    weightedScoreSum += item.avgScore;
    count++;
  });

  const overallTestRatio = totalTestsTaken / (totalTestsTarget || 1);
  const overallNoteRatio = totalNotesReviewed / (totalNotesTarget || 1);
  const overallCompletionPercent = Math.round((overallTestRatio * 0.5 + overallNoteRatio * 0.5) * 100);
  const overallAvgScore = Math.round(weightedScoreSum / (count || 1));

  const handleIncrementTest = (subjectId: SubjectId) => {
    setProgressState((prev) => {
      const curr = prev[subjectId] || DEFAULT_PROGRESS[subjectId];
      return {
        ...prev,
        [subjectId]: {
          ...curr,
          testsTaken: Math.min(curr.totalTests, curr.testsTaken + 1),
        },
      };
    });
  };

  const handleIncrementNote = (subjectId: SubjectId) => {
    setProgressState((prev) => {
      const curr = prev[subjectId] || DEFAULT_PROGRESS[subjectId];
      return {
        ...prev,
        [subjectId]: {
          ...curr,
          notesReviewed: Math.min(curr.totalNotes, curr.notesReviewed + 1),
        },
      };
    });
  };

  const handleResetProgress = () => {
    if (confirm('আপনি কি নিশ্চিত যে আপনার পড়াশোনার অগ্রগতি রিসেট করতে চান?')) {
      setProgressState(DEFAULT_PROGRESS);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 space-y-6">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-indigo-600" />
            পড়াশোনার অগ্রগতি (Study Progress & Readiness Tracker)
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            মক টেস্ট সম্পূর্ণতা ও অধ্যায় ভিত্তিক নোটস পর্যালোচনার ভিত্তিতে প্রস্তুতি ট্র্যাকার।
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleResetProgress}
            className="text-xs text-gray-500 hover:text-red-600 font-medium px-2.5 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition flex items-center gap-1"
            title="অগ্রগতি রিসেট করুন"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>রিসেট</span>
          </button>
        </div>
      </div>

      {/* Overall Progress Summary Bar & Metrics Grid */}
      <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white p-5 rounded-2xl space-y-4 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold bg-yellow-400 text-indigo-950 px-2.5 py-0.5 rounded-full">
                মাধ্যমিক ২০২৭ ওভারঅল রেডিয়েন্স
              </span>
              <span className="text-xs text-indigo-200">
                ৭টি বিষয়ের সংকলন
              </span>
            </div>
            <h4 className="text-2xl font-black text-white flex items-center gap-2">
              {overallCompletionPercent}% প্রস্তুতি সম্পূর্ণ!
            </h4>
          </div>

          <div className="flex items-center gap-4 text-center">
            <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/10">
              <div className="text-xs text-indigo-200 font-medium">মক টেস্ট সমাপ্ত</div>
              <div className="text-lg font-black text-yellow-400">
                {totalTestsTaken} / {totalTestsTarget}
              </div>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/10">
              <div className="text-xs text-indigo-200 font-medium">নোটস পর্যালোচিত</div>
              <div className="text-lg font-black text-green-400">
                {totalNotesReviewed} / {totalNotesTarget}
              </div>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/10">
              <div className="text-xs text-indigo-200 font-medium">গড় নির্ভুলতা</div>
              <div className="text-lg font-black text-indigo-200">
                {overallAvgScore}%
              </div>
            </div>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-indigo-200 font-medium">
            <span>সামগ্রিক সিলেবাস কভারেজ</span>
            <span>{overallCompletionPercent}%</span>
          </div>
          <div className="w-full h-3 bg-indigo-950/80 rounded-full overflow-hidden p-0.5 border border-indigo-700/50">
            <div 
              className="h-full bg-gradient-to-r from-yellow-400 via-green-400 to-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${overallCompletionPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Subject-Wise Progress Table / Cards */}
      <div className="space-y-3">
        <h4 className="font-bold text-gray-800 text-sm flex items-center justify-between">
          <span>বিষয়ভিত্তিক বিস্তারিত অগ্রগতি (Subject Progress Breakdown):</span>
          <span className="text-xs text-gray-500 font-normal">মক টেস্ট ও নোটসের ৫০%-৫০% ওয়েটেজ</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {WBBSE_SUBJECTS.map((subject) => {
            const data = progressState[subject.id] || DEFAULT_PROGRESS[subject.id];
            const completion = getSubjectCompletion(data);
            const IconComponent = ICON_MAP[subject.iconName] || BookOpen;

            return (
              <div 
                key={subject.id} 
                className="p-4 border border-gray-200 rounded-xl bg-slate-50/60 hover:bg-white hover:border-indigo-300 transition-all duration-200 space-y-3 shadow-xs"
              >
                {/* Header info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className={`p-2 rounded-lg ${subject.bgLight}`}>
                      <IconComponent className={`w-4 h-4 text-${subject.color}-600`} />
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-800 text-sm leading-tight">
                        {subject.nameBn}
                      </h5>
                      <p className="text-[10px] text-gray-500">{subject.nameEn}</p>
                    </div>
                  </div>

                  <span className={`text-xs font-black px-2.5 py-1 rounded-full ${
                    completion >= 80 ? 'bg-green-100 text-green-800 border border-green-200' :
                    completion >= 60 ? 'bg-indigo-100 text-indigo-800 border border-indigo-200' :
                    'bg-amber-100 text-amber-800 border border-amber-200'
                  }`}>
                    {completion}%
                  </span>
                </div>

                {/* Subject Progress Bar */}
                <div className="space-y-1">
                  <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-300 ${
                        completion >= 80 ? 'bg-green-600' :
                        completion >= 60 ? 'bg-indigo-600' : 'bg-amber-500'
                      }`}
                      style={{ width: `${completion}%` }}
                    />
                  </div>
                </div>

                {/* Badges Breakdown */}
                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  <div className="bg-white p-2 rounded-lg border border-gray-200 flex items-center justify-between">
                    <span className="text-gray-500 text-[11px] flex items-center gap-1">
                      <FileText className="w-3 h-3 text-indigo-600" />
                      মক টেস্ট:
                    </span>
                    <span className="font-bold text-gray-800">
                      {data.testsTaken}/{data.totalTests}
                    </span>
                  </div>

                  <div className="bg-white p-2 rounded-lg border border-gray-200 flex items-center justify-between">
                    <span className="text-gray-500 text-[11px] flex items-center gap-1">
                      <BookOpen className="w-3 h-3 text-purple-600" />
                      নোটস:
                    </span>
                    <span className="font-bold text-gray-800">
                      {data.notesReviewed}/{data.totalNotes}
                    </span>
                  </div>
                </div>

                {/* Interactive Action Controls */}
                <div className="pt-2 border-t border-gray-200/60 flex items-center justify-between gap-2 text-[11px]">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleIncrementTest(subject.id)}
                      disabled={data.testsTaken >= data.totalTests}
                      className="px-2 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold rounded border border-indigo-200 transition disabled:opacity-40"
                      title="১টি মক টেস্ট সম্পন্ন হিসেবে লগ করুন"
                    >
                      +১ টেস্ট
                    </button>
                    <button
                      onClick={() => handleIncrementNote(subject.id)}
                      disabled={data.notesReviewed >= data.totalNotes}
                      className="px-2 py-1 bg-purple-50 hover:bg-purple-100 text-purple-700 font-semibold rounded border border-purple-200 transition disabled:opacity-40"
                      title="১টি নোটস পড়া হিসেবে মার্ক করুন"
                    >
                      +১ নোটস
                    </button>
                  </div>

                  {onStartQuiz && (
                    <button
                      onClick={() => onStartQuiz(subject.id)}
                      className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-0.5 hover:underline"
                    >
                      <span>টেস্ট দিন</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
