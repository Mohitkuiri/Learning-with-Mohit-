import React, { useState, useEffect } from 'react';
import { SubjectId, Question, QuizAttempt } from '../types';
import { WBBSE_SUBJECTS, PRESET_QUIZZES } from '../data/subjectData';
import { 
  FileText, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  RotateCcw, 
  BrainCircuit, 
  Sparkles, 
  Award, 
  ChevronRight, 
  AlertCircle,
  Loader2,
  BookOpen,
  Send
} from 'lucide-react';

interface MockTestCenterProps {
  defaultSubjectId?: SubjectId;
}

export const MockTestCenter: React.FC<MockTestCenterProps> = ({ defaultSubjectId }) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>(defaultSubjectId || 'physical_science');
  const [selectedChapter, setSelectedChapter] = useState<string>('all');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentStep, setCurrentStep] = useState<'setup' | 'quiz' | 'result'>('setup');
  
  // Quiz active state
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeRemaining, setTimeRemaining] = useState<number>(600); // 10 minutes default
  const [isGenerating, setIsGenerating] = useState(false);
  
  // AI Evaluations for subjective answers
  const [evaluations, setEvaluations] = useState<Record<number, { score: number; feedback: string; improvedAnswer: string }>>({});
  const [evaluatingId, setEvaluatingId] = useState<number | null>(null);

  const activeSubjectInfo = WBBSE_SUBJECTS.find(s => s.id === selectedSubject) || WBBSE_SUBJECTS[0];

  // Timer effect during quiz
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (currentStep === 'quiz' && timeRemaining > 0) {
      timer = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            handleQuizSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [currentStep, timeRemaining]);

  const handleStartPresetQuiz = () => {
    const preset = PRESET_QUIZZES[selectedSubject] || PRESET_QUIZZES['physical_science'];
    setQuestions(preset);
    setAnswers({});
    setEvaluations({});
    setTimeRemaining(300); // 5 mins
    setCurrentStep('quiz');
  };

  const handleGenerateAiQuiz = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: activeSubjectInfo.nameBn,
          chapter: selectedChapter !== 'all' ? selectedChapter : undefined,
          questionCount: 4,
          difficulty: 'medium',
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to generate quiz');

      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
        setAnswers({});
        setEvaluations({});
        setTimeRemaining(600); // 10 mins
        setCurrentStep('quiz');
      } else {
        alert('কাস্টম টেস্ট তৈরিতে সমস্যা হয়েছে। প্রিসেট টেস্ট চালু করা হচ্ছে।');
        handleStartPresetQuiz();
      }
    } catch (err: any) {
      console.error(err);
      alert(`এআই মক টেস্ট জেনারেট ত্রুটি: ${err.message || 'আবার চেষ্টা করুন'}`);
      handleStartPresetQuiz();
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAnswerSelect = (questionId: number, answerValue: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answerValue }));
  };

  const handleEvaluateShortAnswer = async (q: Question) => {
    const userAnswer = answers[q.id];
    if (!userAnswer || !userAnswer.trim()) {
      alert('মূল্যায়নের জন্য উত্তর টাইপ করুন!');
      return;
    }

    setEvaluatingId(q.id);
    try {
      const res = await fetch('/api/evaluate-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q.question,
          userAnswer,
          correctAnswer: q.correctAnswer,
          marks: q.marks,
          subject: activeSubjectInfo.nameBn,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Evaluation failed');

      setEvaluations((prev) => ({
        ...prev,
        [q.id]: {
          score: data.score,
          feedback: data.feedback,
          improvedAnswer: data.improvedAnswer,
        },
      }));
    } catch (err: any) {
      console.error(err);
      alert('মূল্যায়নে সমস্যা হয়েছে। আবার চেষ্টা করুন।');
    } finally {
      setEvaluatingId(null);
    }
  };

  const handleQuizSubmit = () => {
    setCurrentStep('result');
  };

  // Calculate overall score
  const calculateScore = () => {
    let obtainedMarks = 0;
    let totalMarks = 0;

    questions.forEach((q) => {
      totalMarks += q.marks;
      if (q.type === 'mcq') {
        if (answers[q.id] === q.correctAnswer) {
          obtainedMarks += q.marks;
        }
      } else {
        // Short question evaluated by AI or manual match
        if (evaluations[q.id]) {
          obtainedMarks += evaluations[q.id].score;
        } else if (answers[q.id] && answers[q.id].trim().length > 10) {
          obtainedMarks += Math.round(q.marks * 0.7); // default partial estimate if not AI evaluated
        }
      }
    });

    return { obtainedMarks, totalMarks, percentage: Math.round((obtainedMarks / (totalMarks || 1)) * 100) };
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="space-y-6">
      {/* Title Bar */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <FileText className="w-6 h-6 text-indigo-600" />
            মক টেস্ট সেন্টার (WBBSE Mock Test)
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            মাধ্যমিক ২০২৭ এর জন্য অধ্যায়ভিত্তিক প্র্যাকটিস, সময়ভিত্তিক পরীক্ষা ও এআই মূল্যায়ন।
          </p>
        </div>

        {/* Subject Selector Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {WBBSE_SUBJECTS.map((sub) => (
            <button
              key={sub.id}
              onClick={() => {
                setSelectedSubject(sub.id);
                setSelectedChapter('all');
                setCurrentStep('setup');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition ${
                selectedSubject === sub.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {sub.nameBn}
            </button>
          ))}
        </div>
      </div>

      {/* SETUP STEP */}
      {currentStep === 'setup' && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-800">
                বিষয়: <span className="text-indigo-600">{activeSubjectInfo.nameBn}</span> ({activeSubjectInfo.nameEn})
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">{activeSubjectInfo.description}</p>
            </div>
            <span className="text-xs bg-indigo-50 text-indigo-700 font-bold px-3 py-1 rounded-full border border-indigo-200">
              {activeSubjectInfo.chaptersCount} অধ্যায় অন্তর্ভুক্ত
            </span>
          </div>

          {/* Chapter Selector */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2">
              অধ্যায় নির্বাচন করো (Optional):
            </label>
            <select
              value={selectedChapter}
              onChange={(e) => setSelectedChapter(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            >
              <option value="all">সমগ্র সিলেবাস (All Chapters Sample)</option>
              {activeSubjectInfo.chapters.map((ch, i) => (
                <option key={i} value={ch}>
                  অধ্যায় {i + 1}: {ch}
                </option>
              ))}
            </select>
          </div>

          {/* Test Launch Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-5 border-2 border-indigo-100 rounded-2xl bg-indigo-50/40 hover:border-indigo-300 transition flex flex-col justify-between">
              <div>
                <span className="text-[10px] bg-indigo-600 text-white font-bold px-2 py-0.5 rounded-full">
                  দ্রুত পরীক্ষা
                </span>
                <h4 className="font-bold text-gray-800 text-base mt-2">স্ট্যান্ডার্ড প্রিসেট মক টেস্ট</h4>
                <p className="text-xs text-gray-600 mt-1">
                  মাধ্যমিকের বিগত বছরের প্রশ্নপত্রের ধাঁচে তৈরি প্রিসেট MCQ ও সংক্ষিপ্ত প্রশ্নাবলী।
                </p>
              </div>
              <button
                onClick={handleStartPresetQuiz}
                className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl text-sm transition shadow-sm flex items-center justify-center gap-2"
              >
                <span>টেস্ট শুরু করো</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 border-2 border-purple-100 rounded-2xl bg-purple-50/40 hover:border-purple-300 transition flex flex-col justify-between">
              <div>
                <span className="text-[10px] bg-purple-600 text-white font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit">
                  <BrainCircuit className="w-3 h-3" />
                  এআই ডাইনামিক
                </span>
                <h4 className="font-bold text-gray-800 text-base mt-2">নতুন এআই কাস্টম মক টেস্ট জেনারেটর</h4>
                <p className="text-xs text-gray-600 mt-1">
                  Gemini AI মুহূর্তের মধ্যে নির্বাচিত অধ্যায় থেকে একদম নতুন প্রশ্ন সেট তৈরি করবে।
                </p>
              </div>
              <button
                onClick={handleGenerateAiQuiz}
                disabled={isGenerating}
                className="mt-4 w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-semibold py-2.5 rounded-xl text-sm transition shadow-sm flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>প্রশ্ন সেট তৈরি হচ্ছে...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-yellow-300" />
                    <span>এআই মক টেস্ট জেনারেট করো</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ACTIVE QUIZ STEP */}
      {currentStep === 'quiz' && (
        <div className="space-y-6">
          {/* Quiz Top Header with Timer */}
          <div className="bg-indigo-900 text-white p-4 rounded-2xl shadow-sm flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base flex items-center gap-2">
                {activeSubjectInfo.nameBn} - মক টেস্ট
                <span className="text-xs bg-indigo-800 px-2.5 py-0.5 rounded-full font-normal">
                  {questions.length}টি প্রশ্ন
                </span>
              </h3>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1.5 bg-yellow-400 text-indigo-950 font-bold px-3 py-1.5 rounded-xl text-sm shadow-sm">
                <Clock className="w-4 h-4 text-indigo-950" />
                <span>অবশিষ্ট সময়: {formatTime(timeRemaining)}</span>
              </div>
            </div>
          </div>

          {/* Question List */}
          <div className="space-y-4">
            {questions.map((q, index) => (
              <div key={q.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h4 className="font-bold text-gray-800 text-base leading-snug">
                    <span className="text-indigo-600 me-2">প্রশ্ন {index + 1}.</span>
                    {q.question}
                  </h4>
                  <span className="text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-1 rounded-md shrink-0">
                    নম্বর: {q.marks}
                  </span>
                </div>

                {/* MCQ Options */}
                {q.type === 'mcq' && q.options && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = answers[q.id] === opt;
                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleAnswerSelect(q.id, opt)}
                          className={`
                            p-3 rounded-xl border text-left text-sm transition flex items-center justify-between font-medium
                            ${isSelected 
                              ? 'border-indigo-600 bg-indigo-50 text-indigo-900 ring-2 ring-indigo-500/20' 
                              : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                            }
                          `}
                        >
                          <span>{opt}</span>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${isSelected ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300'}`}>
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Short Subjective Answer */}
                {q.type === 'short' && (
                  <div className="mt-4 space-y-3">
                    <textarea
                      rows={3}
                      value={answers[q.id] || ''}
                      onChange={(e) => handleAnswerSelect(q.id, e.target.value)}
                      placeholder="এখানে আপনার উত্তর টাইপ করুন (বাংলায় লিখুন)..."
                      className="w-full border border-gray-300 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => handleEvaluateShortAnswer(q)}
                        disabled={evaluatingId === q.id || !answers[q.id]}
                        className="text-xs bg-purple-600 hover:bg-purple-700 text-white font-semibold px-3 py-1.5 rounded-lg transition disabled:opacity-50 flex items-center gap-1.5"
                      >
                        {evaluatingId === q.id ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>খাতা মূল্যায়ন হচ্ছে...</span>
                          </>
                        ) : (
                          <>
                            <BrainCircuit className="w-3.5 h-3.5 text-yellow-300" />
                            <span>এআই দ্বারা খাতা মূল্যায়ন করো</span>
                          </>
                        )}
                      </button>

                      {evaluations[q.id] && (
                        <span className="text-xs font-bold text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-md">
                          স্কোর: {evaluations[q.id].score} / {q.marks}
                        </span>
                      )}
                    </div>

                    {/* AI Feedback Box if evaluated */}
                    {evaluations[q.id] && (
                      <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl text-xs space-y-1 text-purple-900">
                        <p className="font-bold flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                          পরীক্ষক ফিডব্যাক:
                        </p>
                        <p>{evaluations[q.id].feedback}</p>
                        <p className="font-semibold mt-2 text-indigo-900">আদর্শ WBBSE বোর্ড উত্তর:</p>
                        <p className="italic bg-white p-2 rounded border border-purple-100">{evaluations[q.id].improvedAnswer}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Submit Test Action */}
          <div className="flex justify-end">
            <button
              onClick={handleQuizSubmit}
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-3 rounded-xl shadow-md transition text-base flex items-center gap-2"
            >
              <span>পরীক্ষা জমা দাও (Submit Test)</span>
              <CheckCircle2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* RESULT STEP */}
      {currentStep === 'result' && (() => {
        const { obtainedMarks, totalMarks, percentage } = calculateScore();
        return (
          <div className="space-y-6">
            {/* Summary Score Card */}
            <div className="bg-gradient-to-r from-indigo-900 to-indigo-800 text-white p-6 rounded-2xl shadow-md text-center space-y-4">
              <Award className="w-12 h-12 text-yellow-400 mx-auto" />
              <div>
                <h3 className="text-2xl font-bold">টেস্ট রিপোর্ট কার্ড</h3>
                <p className="text-xs text-indigo-200 mt-1">
                  বিষয়: {activeSubjectInfo.nameBn} • WBBSE Madhyamik Mock Exam
                </p>
              </div>

              <div className="flex items-center justify-center gap-6 py-2">
                <div className="bg-white/10 p-3 rounded-xl min-w-[120px]">
                  <div className="text-2xl font-black text-yellow-400">{obtainedMarks} / {totalMarks}</div>
                  <div className="text-[11px] text-indigo-200 font-medium">প্রাপ্ত নম্বর</div>
                </div>
                <div className="bg-white/10 p-3 rounded-xl min-w-[120px]">
                  <div className="text-2xl font-black text-green-400">{percentage}%</div>
                  <div className="text-[11px] text-indigo-200 font-medium">শতকরা হার</div>
                </div>
              </div>

              <p className="text-sm text-yellow-300 font-medium">
                {percentage >= 80 ? '🌟 চমৎকার ফলাফল! মাধ্যমিকে লেটার মার্কস নিশ্চিত।' :
                 percentage >= 60 ? '👍 ভালো হয়েছে! আরেকটু প্র্যাকটিস করলে ৯০% অর্জন করা সম্ভব।' :
                 '💪 চেষ্টা চালিয়ে যাও! বিষয়ভিত্তিক নোটস ও এআই টিচারের সাহায্য নাও।'}
              </p>

              <button
                onClick={() => setCurrentStep('setup')}
                className="bg-yellow-400 hover:bg-yellow-300 text-indigo-950 font-bold px-6 py-2.5 rounded-xl text-sm transition inline-flex items-center gap-2 shadow-sm"
              >
                <RotateCcw className="w-4 h-4" />
                পুনরায় মক টেস্ট দাও
              </button>
            </div>

            {/* Detailed Answer Key & Solution Explanations */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 space-y-4">
              <h4 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-600" />
                উত্তরপত্র ও সমাধান ব্যাখ্যা (Answer Key & Detailed Explanations)
              </h4>

              <div className="space-y-4">
                {questions.map((q, idx) => {
                  const userAns = answers[q.id];
                  const isCorrect = q.type === 'mcq' && userAns === q.correctAnswer;

                  return (
                    <div key={q.id} className="p-4 border border-gray-200 rounded-xl space-y-2 bg-slate-50">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-bold text-gray-800 text-sm">
                          {idx + 1}. {q.question}
                        </span>
                        {q.type === 'mcq' && (
                          <span className={`text-xs font-bold px-2 py-0.5 rounded ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {isCorrect ? 'সঠিক (+1)' : 'ভুল (0)'}
                          </span>
                        )}
                      </div>

                      <div className="text-xs space-y-1">
                        <p><span className="font-semibold text-gray-700">তোমার উত্তর:</span> {userAns || 'উত্তর দেওয়া হয়নি'}</p>
                        <p><span className="font-semibold text-green-700">সঠিক উত্তর / কী-পয়েন্ট:</span> {q.correctAnswer}</p>
                      </div>

                      <div className="mt-2 p-3 bg-indigo-50 border border-indigo-100 rounded-lg text-xs text-indigo-950 space-y-1">
                        <p className="font-bold text-indigo-900">💡 সমাধান ব্যাখ্যা (Explanation):</p>
                        <p>{q.explanation}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
