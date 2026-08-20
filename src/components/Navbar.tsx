import React from 'react';
import { 
  Terminal, 
  BookOpen, 
  Layers, 
  CheckSquare, 
  Play, 
  Newspaper, 
  BookmarkCheck,
  Calendar,
  User,
  Zap
} from 'lucide-react';

export type ActiveTab = 'dashboard' | 'blueprint' | 'topics' | 'saved' | 'practice' | 'mock' | 'news';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onStartMock: () => void;
}

export const Sidebar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onStartMock }) => {
  const navItems = [
    { id: 'dashboard' as ActiveTab, label: 'Dashboard', icon: Terminal },
    { id: 'blueprint' as ActiveTab, label: 'Pattern Blueprint', icon: Layers },
    { id: 'topics' as ActiveTab, label: 'Topic Library', icon: BookOpen },
    { id: 'saved' as ActiveTab, label: 'Saved Topics', icon: BookmarkCheck },
    { id: 'practice' as ActiveTab, label: 'Practice MCQs', icon: CheckSquare },
    { id: 'news' as ActiveTab, label: 'Resource Hub', icon: Newspaper },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 hidden md:flex flex-col border-r border-slate-800 shrink-0 select-none">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800">
        <div 
          onClick={() => setActiveTab('dashboard')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md shadow-blue-600/30 group-hover:scale-105 transition-transform font-mono">
            N
          </div>
          <div>
            <span className="font-bold text-white tracking-tight text-lg block leading-none">
              NQT TERMINAL
            </span>
            <span className="text-[10px] uppercase font-semibold text-blue-400 font-mono tracking-wider">
              2026 iON Engine
            </span>
          </div>
        </div>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-sidebar-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                isActive
                  ? 'bg-blue-600/15 text-blue-400 font-semibold border-l-2 border-blue-500'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-400' : 'text-slate-500'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Exam Window Callout */}
      <div className="p-4 border-t border-slate-800 space-y-3">
        <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/80">
          <div className="flex items-center space-x-1.5 text-xs uppercase text-slate-400 font-bold mb-1">
            <Calendar className="w-3.5 h-3.5 text-blue-400" />
            <span>Target Exam Window</span>
          </div>
          <p className="text-xs text-slate-200 font-medium font-sans">
            TCS NQT 2026 Phase
          </p>
          <div className="text-[11px] text-emerald-400 font-mono mt-0.5">
            Registration & Prep Open
          </div>
        </div>

        <button
          onClick={onStartMock}
          className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold shadow-md shadow-blue-600/25 transition-all"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Launch Mock Test</span>
        </button>
      </div>
    </aside>
  );
};

export const HeaderBar: React.FC<{
  activeTab: ActiveTab;
  onStartMock: () => void;
}> = ({ activeTab, onStartMock }) => {
  const getTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Prep Dashboard';
      case 'blueprint': return 'Exam Pattern Blueprint (2026 Cycle)';
      case 'topics': return 'Topic & Formula Library';
      case 'saved': return 'Saved Topics & Targeted Practice';
      case 'practice': return 'Practice Question Bank (50+ MCQs)';
      case 'news': return 'Intelligence & Pattern Dossier';
      default: return 'Prep Dashboard';
    }
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between shrink-0 sticky top-0 z-30 shadow-xs">
      <div className="flex items-center gap-3 sm:gap-4 overflow-hidden">
        <h2 className="font-bold text-slate-900 text-base sm:text-lg truncate">
          {getTitle()}
        </h2>
        <span className="hidden sm:inline-flex items-center space-x-1 px-2.5 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold rounded-full uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Active Prep Mode</span>
        </span>
      </div>

      <div className="flex items-center gap-3 sm:gap-6 shrink-0">
        <button
          onClick={onStartMock}
          className="hidden sm:flex items-center space-x-1.5 px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold shadow-sm transition-colors"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Start Mock Test</span>
        </button>

        <div className="flex items-center space-x-3">
          <div className="text-right hidden md:block">
            <p className="text-xs font-bold text-slate-900">Candidate Portal</p>
            <p className="text-[11px] text-slate-500 font-mono">NQT ID: 293011</p>
          </div>
          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-slate-100 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 font-bold text-xs">
            <User className="w-4 h-4 text-slate-600" />
          </div>
        </div>
      </div>
    </header>
  );
};

export const MobileNavBar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onStartMock }) => {
  const navItems = [
    { id: 'dashboard' as ActiveTab, label: 'Dashboard', icon: Terminal },
    { id: 'blueprint' as ActiveTab, label: 'Blueprint', icon: Layers },
    { id: 'topics' as ActiveTab, label: 'Formulas', icon: BookOpen },
    { id: 'saved' as ActiveTab, label: 'Saved', icon: BookmarkCheck },
    { id: 'practice' as ActiveTab, label: 'Practice', icon: CheckSquare },
    { id: 'news' as ActiveTab, label: 'Resources', icon: Newspaper },
  ];

  return (
    <div className="md:hidden bg-slate-900 border-b border-slate-800 p-2 overflow-x-auto flex items-center space-x-1.5 scrollbar-none sticky top-0 z-40">
      <div className="flex items-center space-x-2 mr-2 pl-2">
        <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs font-mono">
          N
        </div>
      </div>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
              isActive
                ? 'bg-blue-600 text-white font-bold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};
