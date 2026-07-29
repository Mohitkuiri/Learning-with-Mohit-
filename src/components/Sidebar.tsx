import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Bot, 
  BookOpen, 
  Sparkles, 
  Award, 
  BookMarked,
  X
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab, isOpen, onClose }) => {
  const navItems = [
    { id: 'dashboard', labelBn: 'ড্যাশবোর্ড', labelEn: 'Dashboard', icon: LayoutDashboard },
    { id: 'mocktest', labelBn: 'মক টেস্ট সেন্টার', labelEn: 'Mock Test Center', icon: FileText },
    { id: 'aiteacher', labelBn: 'এআই লাইভ টিচার', labelEn: 'AI Live Teacher', icon: Bot, badge: 'উচ্চ চিন্তন' },
    { id: 'notes', labelBn: 'বিষয়ভিত্তিক নোটস ও ফর্মুলা', labelEn: 'Notes & Formulas', icon: BookOpen },
    { id: 'suggestions', labelBn: 'মাধ্যমিক ২০২৭ সাজেশন', labelEn: 'Madhyamik 2027 Suggestions', icon: Sparkles },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed md:static top-0 left-0 h-full z-50
        w-64 bg-indigo-900 text-white flex flex-col justify-between
        transition-transform duration-300 ease-in-out shadow-xl md:shadow-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-5">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-xl font-bold text-yellow-400 tracking-wide flex items-center gap-2">
                <BookMarked className="w-6 h-6 text-yellow-400 shrink-0" />
                Learning with Mohit
              </h1>
              <p className="text-xs text-indigo-200 mt-0.5">মাধ্যমিক ২০২৭ প্রস্তুতি</p>
            </div>
            <button 
              onClick={onClose}
              className="md:hidden text-indigo-200 hover:text-white p-1"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentTab(item.id);
                    onClose();
                  }}
                  className={`
                    w-full flex items-center justify-between py-2.5 px-4 rounded-xl text-left transition-all duration-200
                    ${isActive 
                      ? 'bg-indigo-800 text-white font-medium shadow-md border-l-4 border-yellow-400' 
                      : 'text-indigo-100 hover:bg-indigo-800/60 hover:text-white'
                    }
                  `}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-yellow-400' : 'text-indigo-300'}`} />
                    <span className="text-sm">{item.labelBn}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] bg-yellow-400 text-indigo-950 font-bold px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Student Profile Info */}
        <div className="p-4 bg-indigo-950/80 border-t border-indigo-800/50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-indigo-700 flex items-center justify-center font-bold text-yellow-400 border border-indigo-500 shadow-inner">
              মো
            </div>
            <div>
              <p className="text-sm font-semibold text-white flex items-center gap-1">
                ছাত্র: মোহিত
                <Award className="w-3.5 h-3.5 text-yellow-400" />
              </p>
              <p className="text-xs text-yellow-400 font-medium">মাধ্যমিক প্রস্তুতি ২০২৭</p>
              <p className="text-[10px] text-indigo-300 mt-0.5">রোল নম্বর: WB-10-2027</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
