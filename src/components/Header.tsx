import React from 'react';
import { Menu, Bell, Flame, CheckCircle2, Sparkles, BrainCircuit } from 'lucide-react';

interface HeaderProps {
  onOpenMobileMenu: () => void;
  activeTabTitle: string;
  onQuickAiClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu, activeTabTitle, onQuickAiClick }) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30 px-4 py-3 md:px-6 shadow-sm flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <button
          onClick={onOpenMobileMenu}
          className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 md:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="w-6 h-6" />
        </button>

        <div>
          <h2 className="text-lg md:text-xl font-bold text-gray-800 flex items-center gap-2">
            📚 Learning with Mohit
          </h2>
          <p className="text-xs text-gray-500 hidden sm:block">
            {activeTabTitle} • WBBSE Madhyamik Board Prep 2027
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        {/* High Thinking Badge */}
        <button 
          onClick={onQuickAiClick}
          className="hidden sm:flex items-center gap-1.5 text-xs bg-indigo-50 border border-indigo-200 text-indigo-700 font-semibold px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition"
        >
          <BrainCircuit className="w-4 h-4 text-indigo-600 animate-pulse" />
          <span>এআই উচ্চ চিন্তন শিক্ষক</span>
        </button>

        {/* Streak Indicator */}
        <div className="flex items-center space-x-1.5 bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-semibold border border-amber-200">
          <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
          <span>৭ দিন স্ট্রিক</span>
        </div>

        {/* Status Badge */}
        <div className="flex items-center space-x-1 bg-green-50 text-green-700 text-xs px-3 py-1 rounded-full border border-green-200 font-medium">
          <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
          <span>একটিভ</span>
        </div>

        {/* Notification Icon */}
        <button className="p-2 rounded-full text-gray-500 hover:bg-gray-100 relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
      </div>
    </header>
  );
};
