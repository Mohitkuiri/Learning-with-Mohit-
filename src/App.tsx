import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { MockTestCenter } from './components/MockTestCenter';
import { AITeacher } from './components/AITeacher';
import { NotesAndFormulas } from './components/NotesAndFormulas';
import { SuggestionsView } from './components/SuggestionsView';
import { SubjectId } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [activeQuizSubject, setActiveQuizSubject] = useState<SubjectId | undefined>('physical_science');
  const [aiPrompt, setAiPrompt] = useState<string | undefined>(undefined);

  const handleStartQuiz = (subjectId: SubjectId) => {
    setActiveQuizSubject(subjectId);
    setCurrentTab('mocktest');
  };

  const handleAskAi = (question: string) => {
    setAiPrompt(question);
    setCurrentTab('aiteacher');
  };

  const getTabTitle = (tab: string) => {
    switch (tab) {
      case 'dashboard': return 'ড্যাশবোর্ড (Dashboard)';
      case 'mocktest': return 'মক টেস্ট সেন্টার (Mock Test Center)';
      case 'aiteacher': return 'এআই লাইভ টিচার (AI Live Teacher)';
      case 'notes': return 'বিষয়ভিত্তিক নোটস ও ফর্মুলা (Notes & Formulas)';
      case 'suggestions': return 'মাধ্যমিক ২০২৭ সাজেশন (Exam Suggestions)';
      default: return 'ড্যাশবোর্ড';
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans overflow-hidden text-gray-900">
      {/* Sidebar Navigation */}
      <Sidebar
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          if (tab !== 'aiteacher') setAiPrompt(undefined);
        }}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        {/* Top Header */}
        <Header
          onOpenMobileMenu={() => setIsSidebarOpen(true)}
          activeTabTitle={getTabTitle(currentTab)}
          onQuickAiClick={() => setCurrentTab('aiteacher')}
        />

        {/* Dashboard Main Canvas */}
        <main className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto">
          {currentTab === 'dashboard' && (
            <DashboardView
              onStartQuiz={handleStartQuiz}
              onAskAi={handleAskAi}
              onNavigateTab={setCurrentTab}
            />
          )}

          {currentTab === 'mocktest' && (
            <MockTestCenter defaultSubjectId={activeQuizSubject} />
          )}

          {currentTab === 'aiteacher' && (
            <AITeacher initialPrompt={aiPrompt} />
          )}

          {currentTab === 'notes' && (
            <NotesAndFormulas onAskAiTopic={handleAskAi} />
          )}

          {currentTab === 'suggestions' && (
            <SuggestionsView />
          )}
        </main>
      </div>
    </div>
  );
}
