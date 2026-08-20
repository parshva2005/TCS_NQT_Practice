import React, { useState, useEffect, useRef } from 'react';
import { Sidebar, HeaderBar, MobileNavBar, ActiveTab } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { BlueprintView } from './components/BlueprintView';
import { TopicLibraryView } from './components/TopicLibraryView';
import { SavedTopicsView } from './components/SavedTopicsView';
import { PracticeBankView } from './components/PracticeBankView';
import { MockExamEngine } from './components/MockExamEngine';
import { NewsResourcesView } from './components/NewsResourcesView';
import { getStoredMockAttempts } from './utils/storage';
import { MockAttempt } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [mockAttempts, setMockAttempts] = useState<MockAttempt[]>([]);
  const mainScrollRef = useRef<HTMLElement>(null);

  const refreshMockAttempts = () => {
    setMockAttempts(getStoredMockAttempts());
  };

  useEffect(() => {
    refreshMockAttempts();
  }, []);

  // Ensure scroll position resets to top whenever navigating between pages
  useEffect(() => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
      mainScrollRef.current.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [activeTab]);

  const handleStartMock = () => {
    setActiveTab('mock');
  };

  const handleExitMock = () => {
    refreshMockAttempts();
    setActiveTab('dashboard');
  };

  if (activeTab === 'mock') {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
        <MockExamEngine onExit={handleExitMock} />
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* Desktop Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onStartMock={handleStartMock}
      />

      {/* Main Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Mobile Header / Nav */}
        <MobileNavBar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onStartMock={handleStartMock}
        />

        {/* Top Header Bar */}
        <HeaderBar
          activeTab={activeTab}
          onStartMock={handleStartMock}
        />

        {/* Main Content Area with instant scroll-to-top */}
        <main 
          ref={mainScrollRef}
          className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-50 scroll-smooth"
        >
          <div className="max-w-6xl mx-auto space-y-6">
            {activeTab === 'dashboard' && (
              <DashboardView
                mockAttempts={mockAttempts}
                onStartMock={handleStartMock}
                onNavigateTab={(tab) => setActiveTab(tab)}
                onRefreshAttempts={refreshMockAttempts}
              />
            )}

            {activeTab === 'blueprint' && (
              <BlueprintView onStartMockWithPattern={handleStartMock} />
            )}

            {activeTab === 'topics' && <TopicLibraryView />}

            {activeTab === 'saved' && <SavedTopicsView />}

            {activeTab === 'practice' && <PracticeBankView />}

            {activeTab === 'news' && <NewsResourcesView />}

            {/* Sub-footer */}
            <footer className="pt-8 pb-12 border-t border-slate-200 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-[10px] font-mono">
                  N
                </div>
                <span className="font-bold text-slate-700">NQT Terminal</span>
                <span>— TCS NQT Preparation & iON Simulation Hub</span>
              </div>
              <p className="text-[11px] text-slate-400 text-center sm:text-right">
                Unofficial educational simulator. TCS & TCS iON are registered trademarks of Tata Consultancy Services.
              </p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
