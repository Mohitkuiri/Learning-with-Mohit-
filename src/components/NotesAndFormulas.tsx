import React, { useState } from 'react';
import { SAMPLE_NOTES, WBBSE_SUBJECTS } from '../data/subjectData';
import { SubjectId } from '../types';
import { 
  BookOpen, 
  Search, 
  BrainCircuit, 
  CheckCircle2, 
  Bookmark, 
  Sparkles, 
  Lightbulb, 
  HelpCircle,
  Copy,
  Check
} from 'lucide-react';

interface NotesAndFormulasProps {
  onAskAiTopic: (topic: string) => void;
}

export const NotesAndFormulas: React.FC<NotesAndFormulasProps> = ({ onAskAiTopic }) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedNoteId, setCopiedNoteId] = useState<string | null>(null);

  const filteredNotes = SAMPLE_NOTES.filter((note) => {
    const matchesSubject = selectedSubject === 'all' || note.subjectId === selectedSubject;
    const matchesSearch = 
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.chapter.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.summary.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  const handleCopyNote = (id: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedNoteId(id);
    setTimeout(() => setCopiedNoteId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-indigo-600" />
            বিষয়ভিত্তিক নোটস ও ফর্মুলা ব্যাংক (WBBSE Class 10 Notes)
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            মাধ্যমিক ২০২৬ এর জন্য গুরুত্বপূর্ণ সূত্র, সংজ্ঞাসমূহ, উপপাদ্য ও সংক্ষিপ্ত নোটস।
          </p>
        </div>

        {/* Search Input */}
        <div className="relative min-w-[260px]">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="নোটস বা সূত্র খুঁজুন (যেমন: ওহমের সূত্র)..."
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
          />
        </div>
      </div>

      {/* Subject Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs scrollbar-none">
        <button
          onClick={() => setSelectedSubject('all')}
          className={`px-4 py-2 rounded-xl font-semibold shrink-0 transition ${
            selectedSubject === 'all'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
          }`}
        >
          সব বিষয়
        </button>
        {WBBSE_SUBJECTS.map((sub) => (
          <button
            key={sub.id}
            onClick={() => setSelectedSubject(sub.id)}
            className={`px-4 py-2 rounded-xl font-semibold shrink-0 transition ${
              selectedSubject === sub.id
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {sub.nameBn}
          </button>
        ))}
      </div>

      {/* Quick Formula Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl">
          <h4 className="font-bold text-blue-900 text-sm mb-1 flex items-center gap-1.5">
            <Lightbulb className="w-4 h-4 text-blue-600" />
            গণিত সূত্র ব্যাংক
          </h4>
          <ul className="text-xs text-blue-800 space-y-1 mt-2">
            <li>• দ্বিঘাত সমীকরণ: x = [-b ± √(b² - 4ac)] / 2a</li>
            <li>• আয়তঘন আয়তন: a × b × c (ঘন একক)</li>
            <li>• সমকোণী অতিভুজ² = লম্ব² + ভূমি²</li>
          </ul>
        </div>

        <div className="p-4 bg-green-50 border border-green-200 rounded-2xl">
          <h4 className="font-bold text-green-900 text-sm mb-1 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-green-600" />
            ভৌত বিজ্ঞান সূত্রাবলী
          </h4>
          <ul className="text-xs text-green-800 space-y-1 mt-2">
            <li>• বয়লের সূত্র: P₁V₁ = P₂V₂ (স্থির উষ্ণতা)</li>
            <li>• ওহমের সূত্র: V = IR (বিভব ও প্রবাহ মাত্রা)</li>
            <li>• জুুলের তাপীয় ফল: H = I²Rt / J</li>
          </ul>
        </div>

        <div className="p-4 bg-purple-50 border border-purple-200 rounded-2xl">
          <h4 className="font-bold text-purple-900 text-sm mb-1 flex items-center gap-1.5">
            <Bookmark className="w-4 h-4 text-purple-600" />
            বাংলা ব্যাকরণ কুইক টিপস
          </h4>
          <ul className="text-xs text-purple-800 space-y-1 mt-2">
            <li>• দ্বন্দ্ব সমাস: উভয় পদের অর্থ প্রাধান্য পায়।</li>
            <li>• কারক: ক্রিয়াপদের সাথে নামপদের সম্পর্ক।</li>
            <li>• সমাস নির্ণয়: ব্যাসবাক্য খেয়াল রাখো।</li>
          </ul>
        </div>
      </div>

      {/* Notes Cards List */}
      <div className="space-y-4">
        {filteredNotes.map((note) => {
          const subject = WBBSE_SUBJECTS.find((s) => s.id === note.subjectId);
          const fullContent = `${note.title}\n${note.summary}\n${note.formulasOrKeyPoints.join('\n')}`;

          return (
            <div key={note.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                <div>
                  <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2.5 py-0.5 rounded-full border border-indigo-200 me-2">
                    {subject?.nameBn || 'সাধারণ'}
                  </span>
                  <span className="text-xs text-gray-500 font-medium">
                    অধ্যায়: {note.chapter}
                  </span>
                  <h3 className="text-lg font-bold text-gray-800 mt-1">
                    {note.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopyNote(note.id, fullContent)}
                    className="text-xs text-gray-600 hover:text-indigo-600 bg-gray-50 hover:bg-indigo-50 border border-gray-200 p-2 rounded-lg transition"
                    title="নোটস কপি করুন"
                  >
                    {copiedNoteId === note.id ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => onAskAiTopic(`${note.subjectId} বিষয়ে ${note.title} এবং ${note.chapter} বিশদভাবে বুঝিয়ে দাও`)}
                    className="text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-lg transition flex items-center gap-1.5 shadow-xs"
                  >
                    <BrainCircuit className="w-3.5 h-3.5 text-yellow-300" />
                    <span>এআই টিচারকে ব্যাখ্যা করতে বলো</span>
                  </button>
                </div>
              </div>

              <p className="text-xs text-gray-600 leading-relaxed">
                {note.summary}
              </p>

              {/* Formulas & Key points bullet box */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <h4 className="font-bold text-gray-800 text-xs flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                  মূল সূত্র ও পয়েন্টসমূহ (Key Points & Formulas):
                </h4>
                <ul className="space-y-1.5 text-xs text-gray-700">
                  {note.formulasOrKeyPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-indigo-600 font-bold">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sample Question & Model Answer */}
              {note.sampleQuestions && note.sampleQuestions.length > 0 && (
                <div className="space-y-2 pt-2">
                  <h4 className="font-bold text-gray-800 text-xs flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
                    নমুনা প্রশ্ন ও উত্তর:
                  </h4>
                  {note.sampleQuestions.map((sq, i) => (
                    <div key={i} className="p-3 bg-amber-50/50 border border-amber-200 rounded-xl text-xs space-y-1">
                      <p className="font-bold text-amber-950">প্রশ্ন: {sq.q}</p>
                      <p className="text-amber-900"><span className="font-semibold">উত্তর:</span> {sq.a}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
