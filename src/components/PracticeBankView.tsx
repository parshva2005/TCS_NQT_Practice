import React, { useState, useEffect } from 'react';
import { PRACTICE_QUESTIONS_BANK } from '../data/questions';
import { Question, ExamSectionId, ExamPatternVersion } from '../types';
import { 
  CheckSquare, 
  Filter, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Zap, 
  ChevronRight, 
  Award,
  BookOpen,
  Clock,
  Send,
  AlertTriangle,
  FileText,
  Shield,
  Sparkles,
  Play,
  Pause,
  Eye,
  EyeOff,
  Search
} from 'lucide-react';
import { 
  getStoredPracticeProgress, 
  savePracticeAnswer, 
  clearPracticeProgress 
} from '../utils/storage';

export const PracticeBankView: React.FC = () => {
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedPatternFilter, setSelectedPatternFilter] = useState<'all' | 'new_2026' | 'classic' | 'exclusive_2026' | 'exclusive_classic'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);
  
  const [userAnswers, setUserAnswers] = useState<Record<string, { selectedOption: number; isCorrect: boolean }>>(
    getStoredPracticeProgress()
  );

  // Interactive Writing & Passage Recall Task States
  const [writingSubmissions, setWritingSubmissions] = useState<Record<string, { text: string; submitted: boolean; timeTakenSeconds: number }>>({});
  const [writingInputs, setWritingInputs] = useState<Record<string, string>>({});
  const [activeTimers, setActiveTimers] = useState<Record<string, { secondsLeft: number; isRunning: boolean }>>({});
  const [passageRecallPhases, setPassageRecallPhases] = useState<Record<string, { phase: 'reading' | 'writing'; readSecondsLeft: number }>>({});
  const [clipboardAlert, setClipboardAlert] = useState<string | null>(null);

  // General Timer Tick
  useEffect(() => {
    const interval = setInterval(() => {
      // Tick general writing timers
      setActiveTimers(prev => {
        const next: Record<string, { secondsLeft: number; isRunning: boolean }> = {};
        let changed = false;
        (Object.entries(prev) as [string, { secondsLeft: number; isRunning: boolean }][]).forEach(([qId, timer]) => {
          if (timer.isRunning && timer.secondsLeft > 0) {
            next[qId] = { ...timer, secondsLeft: timer.secondsLeft - 1 };
            changed = true;
          } else {
            next[qId] = timer;
          }
        });
        return changed ? next : prev;
      });

      // Tick passage recall 30s reading phases
      setPassageRecallPhases(prev => {
        const next: Record<string, { phase: 'reading' | 'writing'; readSecondsLeft: number }> = {};
        let changed = false;
        (Object.entries(prev) as [string, { phase: 'reading' | 'writing'; readSecondsLeft: number }][]).forEach(([qId, pr]) => {
          if (pr.phase === 'reading') {
            if (pr.readSecondsLeft > 1) {
              next[qId] = { ...pr, readSecondsLeft: pr.readSecondsLeft - 1 };
              changed = true;
            } else {
              // Switch to writing phase and auto-start 90s timer
              next[qId] = { phase: 'writing', readSecondsLeft: 0 };
              setActiveTimers(tPrev => ({
                ...tPrev,
                [qId]: { secondsLeft: 90, isRunning: true }
              }));
              changed = true;
            }
          } else {
            next[qId] = pr;
          }
        });
        return changed ? next : prev;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleStartPassageRecall = (qId: string) => {
    setPassageRecallPhases(prev => ({
      ...prev,
      [qId]: { phase: 'reading', readSecondsLeft: 30 }
    }));
  };

  const handleFinishReadingEarly = (qId: string) => {
    setPassageRecallPhases(prev => ({
      ...prev,
      [qId]: { phase: 'writing', readSecondsLeft: 0 }
    }));
    setActiveTimers(prev => ({
      ...prev,
      [qId]: { secondsLeft: 90, isRunning: true }
    }));
  };

  const handleStartTimer = (qId: string, durationSeconds: number = 600) => {
    setActiveTimers(prev => ({
      ...prev,
      [qId]: { secondsLeft: durationSeconds, isRunning: true }
    }));
  };

  const handleToggleTimer = (qId: string) => {
    setActiveTimers(prev => {
      const current = prev[qId];
      if (!current) return prev;
      return {
        ...prev,
        [qId]: { ...current, isRunning: !current.isRunning }
      };
    });
  };

  const triggerClipboardBlockNotice = () => {
    setClipboardAlert('Clipboard actions (Copy, Cut, Paste) are strictly blocked in the TCS iON Exam Hall environment.');
    setTimeout(() => setClipboardAlert(null), 3500);
  };

  const handleSelectOption = (question: Question, optionIndex: number) => {
    if (userAnswers[question.id]) return; // already answered

    const isCorrect = question.correctAnswerIndex === optionIndex;
    savePracticeAnswer(question.id, optionIndex, isCorrect);
    setUserAnswers(prev => ({
      ...prev,
      [question.id]: { selectedOption: optionIndex, isCorrect }
    }));
  };

  const handleBlankSubmit = (question: Question) => {
    const inputVal = (writingInputs[question.id] || '').trim().toLowerCase();
    if (!inputVal) return;

    let isCorrect = false;
    if (Array.isArray(question.correctBlankAnswer)) {
      isCorrect = question.correctBlankAnswer.some(ans => {
        const cleanAns = ans.trim().toLowerCase();
        if (cleanAns === inputVal) return true;
        const numUser = parseFloat(inputVal);
        const numTarget = parseFloat(cleanAns);
        if (!isNaN(numUser) && !isNaN(numTarget) && Math.abs(numUser - numTarget) < 0.001) {
          return true;
        }
        return false;
      });
    } else if (typeof question.correctBlankAnswer === 'string') {
      const cleanAns = question.correctBlankAnswer.trim().toLowerCase();
      isCorrect = cleanAns === inputVal;
      if (!isCorrect) {
        const numUser = parseFloat(inputVal);
        const numTarget = parseFloat(cleanAns);
        if (!isNaN(numUser) && !isNaN(numTarget) && Math.abs(numUser - numTarget) < 0.001) {
          isCorrect = true;
        }
      }
    } else if (typeof question.correctBlankAnswer === 'number') {
      const numUser = parseFloat(inputVal);
      isCorrect = !isNaN(numUser) && Math.abs(numUser - question.correctBlankAnswer) < 0.001;
    }

    savePracticeAnswer(question.id, 0, isCorrect);
    setUserAnswers(prev => ({
      ...prev,
      [question.id]: { selectedOption: 0, isCorrect }
    }));
  };

  const handleSubmitWriting = (question: Question) => {
    const text = writingInputs[question.id] || '';
    if (!text.trim()) return;

    setWritingSubmissions(prev => ({
      ...prev,
      [question.id]: {
        text,
        submitted: true,
        timeTakenSeconds: 600 - (activeTimers[question.id]?.secondsLeft || 600)
      }
    }));
    // stop timer
    setActiveTimers(prev => {
      const cur = prev[question.id];
      if (!cur) return prev;
      return { ...prev, [question.id]: { ...cur, isRunning: false } };
    });
  };

  const handleResetProgress = () => {
    clearPracticeProgress();
    setUserAnswers({});
    setWritingSubmissions({});
    setWritingInputs({});
    setActiveTimers({});
    setPassageRecallPhases({});
    setShowResetConfirm(false);
  };

  const handleResetFilters = () => {
    setSelectedSection('all');
    setSelectedDifficulty('all');
    setSelectedPatternFilter('all');
    setSearchQuery('');
  };

  const sections = [
    { id: 'all', label: 'All Sections (50+)', count: PRACTICE_QUESTIONS_BANK.length },
    { id: 'numerical', label: 'Numerical', count: PRACTICE_QUESTIONS_BANK.filter(q => q.sectionId === 'numerical').length },
    { id: 'verbal', label: 'Verbal & Writing', count: PRACTICE_QUESTIONS_BANK.filter(q => q.sectionId === 'verbal').length },
    { id: 'reasoning', label: 'Reasoning', count: PRACTICE_QUESTIONS_BANK.filter(q => q.sectionId === 'reasoning').length },
    { id: 'adv_aptitude', label: 'Advanced Aptitude', count: PRACTICE_QUESTIONS_BANK.filter(q => q.sectionId === 'adv_aptitude').length },
    { id: 'adv_coding', label: 'Coding / Logic', count: PRACTICE_QUESTIONS_BANK.filter(q => q.sectionId === 'adv_coding').length },
  ];

  const filteredQuestions = PRACTICE_QUESTIONS_BANK.filter(q => {
    const matchesSection = selectedSection === 'all' || q.sectionId === selectedSection;
    const matchesDiff = selectedDifficulty === 'all' || q.difficulty === selectedDifficulty;
    
    let matchesPattern = true;
    if (selectedPatternFilter === 'new_2026') {
      matchesPattern = q.patternVersion === 'new_2026' || q.patternVersion === 'both' || !q.patternVersion;
    } else if (selectedPatternFilter === 'classic') {
      matchesPattern = q.patternVersion === 'classic' || q.patternVersion === 'both' || !q.patternVersion;
    } else if (selectedPatternFilter === 'exclusive_2026') {
      matchesPattern = q.patternVersion === 'new_2026';
    } else if (selectedPatternFilter === 'exclusive_classic') {
      matchesPattern = q.patternVersion === 'classic';
    }

    const matchesSearch = 
      q.prompt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.explanation.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSection && matchesDiff && matchesPattern && matchesSearch;
  });

  const totalAnswered = Object.keys(userAnswers).length + Object.keys(writingSubmissions).length;
  const correctCount = (Object.values(userAnswers) as { selectedOption: number; isCorrect: boolean }[]).filter(a => a.isCorrect).length;
  const accuracyPct = Object.keys(userAnswers).length > 0 ? Math.round((correctCount / Object.keys(userAnswers).length) * 100) : 0;
  const isFilterActive = selectedSection !== 'all' || selectedDifficulty !== 'all' || selectedPatternFilter !== 'all' || searchQuery.trim() !== '';

  return (
    <div className="space-y-6">
      {/* Toast Alert for Clipboard Interception */}
      {clipboardAlert && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md bg-rose-900 text-white p-4 rounded-xl shadow-2xl border border-rose-700 flex items-start space-x-3 animate-slideUp">
          <Shield className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-xs">TCS iON Security Policy</div>
            <div className="text-xs text-rose-100">{clipboardAlert}</div>
          </div>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
              <CheckSquare className="w-3.5 h-3.5" />
              <span>Untimed & Interactive Drilling</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              TCS NQT Practice Bank & Writing Lab
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Low-pressure concept drilling with <strong className="text-emerald-700 font-semibold">instant mathematical step-by-step walkthroughs</strong>, plus dedicated <strong className="text-blue-700 font-semibold">30s Passage Recall & Email Writing</strong> simulators with strict copy/paste constraints.
            </p>
          </div>

          {/* Running Score Tracker & Reset */}
          <div className="flex flex-wrap items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div className="text-center sm:text-left pr-4 sm:border-r border-slate-200">
              <div className="text-[10px] uppercase font-bold text-slate-400">Answered</div>
              <div className="text-xl font-bold font-mono text-slate-900">
                {totalAnswered} <span className="text-xs font-sans text-slate-400 font-normal">/ {PRACTICE_QUESTIONS_BANK.length}</span>
              </div>
            </div>

            <div className="text-center sm:text-left pr-4 sm:border-r border-slate-200">
              <div className="text-[10px] uppercase font-bold text-slate-400">Accuracy</div>
              <div className="text-xl font-bold font-mono text-emerald-700">
                {accuracyPct}%
              </div>
            </div>

            <div>
              {showResetConfirm ? (
                <div className="flex items-center space-x-1.5 bg-rose-50 border border-rose-200 p-1 rounded-xl">
                  <button
                    onClick={handleResetProgress}
                    className="px-2.5 py-1.5 bg-rose-600 text-white rounded-lg text-xs font-bold hover:bg-rose-700"
                  >
                    Confirm Reset
                  </button>
                  <button
                    onClick={() => setShowResetConfirm(false)}
                    className="px-2 py-1.5 text-slate-600 text-xs hover:bg-slate-200 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowResetConfirm(true)}
                  className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 transition-colors shadow-2xs"
                  title="Reset all practice answers & writing submissions"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Progress</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col gap-4">
          {/* Section Filter Pills */}
          <div className="flex overflow-x-auto gap-2 scrollbar-none pb-1">
            {sections.map(sec => (
              <button
                key={sec.id}
                onClick={() => setSelectedSection(sec.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedSection === sec.id
                    ? 'bg-blue-600 text-white font-bold shadow-xs shadow-blue-500/20'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {sec.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Pattern Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px] px-1.5">Pattern:</span>
                <button
                  onClick={() => setSelectedPatternFilter('all')}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold ${
                    selectedPatternFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setSelectedPatternFilter('new_2026')}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold ${
                    selectedPatternFilter === 'new_2026' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  2026 Active
                </button>
                <button
                  onClick={() => setSelectedPatternFilter('exclusive_2026')}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold ${
                    selectedPatternFilter === 'exclusive_2026' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                  title="2026 New Format Specific Only"
                >
                  2026 Only
                </button>
                <button
                  onClick={() => setSelectedPatternFilter('classic')}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold ${
                    selectedPatternFilter === 'classic' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Classic
                </button>
                <button
                  onClick={() => setSelectedPatternFilter('exclusive_classic')}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold ${
                    selectedPatternFilter === 'exclusive_classic' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                  title="Classic Format Specific Only"
                >
                  Classic Only
                </button>
              </div>

              {/* Difficulty Filter */}
              <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px] px-1.5">Diff:</span>
                {['all', 'easy', 'medium', 'hard'].map(diff => (
                  <button
                    key={diff}
                    onClick={() => setSelectedDifficulty(diff)}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold capitalize ${
                      selectedDifficulty === diff ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {/* Search Box */}
              <div className="relative min-w-[200px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions..."
                  className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              {isFilterActive && (
                <button
                  onClick={handleResetFilters}
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-colors"
                  title="Reset filter"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.length === 0 ? (
          <div className="text-center py-12 px-4 rounded-2xl border border-dashed border-slate-200 bg-white shadow-xs space-y-3">
            <Search className="w-8 h-8 text-slate-400 mx-auto" />
            <h3 className="text-sm font-semibold text-slate-700">No matching questions</h3>
            <p className="text-xs text-slate-500">Try adjusting your filters or search query.</p>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 shadow-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredQuestions.map((q, index) => {
            const userState = userAnswers[q.id];
            const isAnswered = !!userState;
            const isCorrectAnswer = userState?.isCorrect;
            const isPassageRecall = q.type === 'passage_recall';
            const isEmailWriting = q.type === 'email';
            const isWritingTask = isPassageRecall || isEmailWriting;
            const writingSub = writingSubmissions[q.id];
            const timerState = activeTimers[q.id];
            const prPhase = passageRecallPhases[q.id];
            const currentText = writingInputs[q.id] || '';
            const wordCount = currentText.trim().split(/\s+/).filter(Boolean).length;

            const patternBadge = q.patternVersion === 'new_2026' 
              ? { text: '2026 Pattern Only', bg: 'bg-indigo-50 border-indigo-200 text-indigo-700' }
              : q.patternVersion === 'classic' 
              ? { text: 'Classic Pattern Only', bg: 'bg-amber-50 border-amber-200 text-amber-800' }
              : { text: 'Both Patterns', bg: 'bg-emerald-50 border-emerald-200 text-emerald-700' };

            return (
              <div
                key={q.id}
                id={`practice-q-${q.id}`}
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4 hover:border-slate-300 transition-all"
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                    <span className="font-bold text-xs font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-200">
                      Q{index + 1}
                    </span>
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                      {q.topic}
                    </span>
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${patternBadge.bg}`}>
                      {patternBadge.text}
                    </span>
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                      q.difficulty === 'hard'
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : q.difficulty === 'medium'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}>
                      {q.difficulty}
                    </span>
                  </div>

                  {isAnswered && (
                    <div className={`flex items-center space-x-1 text-xs font-bold font-mono ${
                      isCorrectAnswer ? 'text-emerald-600' : 'text-rose-600'
                    }`}>
                      {isCorrectAnswer ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                      <span>{isCorrectAnswer ? 'Correct (+1 Mark)' : 'Incorrect (0 Marks)'}</span>
                    </div>
                  )}
                </div>

                {/* Prompt */}
                <div className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed font-sans">
                  {q.prompt}
                </div>

                {/* --- SPECIAL INTERACTIVE MODE: 30s PASSAGE RECALL (2026 PATTERN) --- */}
                {isPassageRecall && (
                  <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/50 border border-indigo-200 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center space-x-2">
                        <Sparkles className="w-4 h-4 text-indigo-600" />
                        <span className="text-xs font-bold uppercase tracking-wider text-indigo-900">
                          2026 Rapid Passage Recall Simulator
                        </span>
                      </div>
                      <span className="text-[11px] font-bold text-indigo-700 bg-white px-2.5 py-1 rounded-lg border border-indigo-200">
                        Phase 1: 30s Memorize → Phase 2: 90s Synthesis
                      </span>
                    </div>

                    {!prPhase ? (
                      /* Start Recall Button */
                      <div className="p-4 bg-white rounded-xl border border-indigo-200 text-center space-y-3">
                        <p className="text-xs text-slate-600">
                          The paragraph will be visible for exactly <strong>30 seconds</strong>. Afterward, it will lock and you must draft a 40–80 word summary from memory within 90 seconds.
                        </p>
                        <button
                          onClick={() => handleStartPassageRecall(q.id)}
                          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Start 30-Second Reading Window</span>
                        </button>
                      </div>
                    ) : prPhase.phase === 'reading' ? (
                      /* Phase 1: Reading Passage */
                      <div className="p-5 bg-white rounded-xl border-2 border-indigo-400 space-y-3 animate-fadeIn">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 text-xs font-bold text-indigo-700">
                            <Eye className="w-4 h-4" />
                            <span>Reading Window Active</span>
                          </div>
                          <div className="flex items-center space-x-1.5 font-mono text-sm font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-lg border border-rose-200 animate-pulse">
                            <Clock className="w-4 h-4" />
                            <span>{prPhase.readSecondsLeft}s Remaining</span>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-900 leading-relaxed font-serif bg-indigo-50/40 p-4 rounded-xl border border-indigo-100 select-none">
                          {q.passageText}
                        </p>

                        <div className="flex justify-end">
                          <button
                            onClick={() => handleFinishReadingEarly(q.id)}
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold"
                          >
                            Done Reading (Lock Passage & Write) →
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Phase 2: Writing Summary from Memory */
                      <div className="space-y-3 animate-fadeIn">
                        <div className="flex items-center justify-between p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs">
                          <div className="flex items-center space-x-2 text-amber-900 font-bold">
                            <EyeOff className="w-4 h-4 text-amber-700" />
                            <span>Passage Locked & Hidden</span>
                          </div>
                          <div className="flex items-center space-x-1.5 font-mono text-xs font-bold text-amber-900">
                            <Clock className="w-3.5 h-3.5" />
                            <span>Time Left: {timerState?.secondsLeft || 90}s</span>
                          </div>
                        </div>

                        <textarea
                          disabled={writingSub?.submitted}
                          value={writingInputs[q.id] || ''}
                          onChange={(e) => setWritingInputs(prev => ({ ...prev, [q.id]: e.target.value }))}
                          onCopy={(e) => { e.preventDefault(); triggerClipboardBlockNotice(); }}
                          onCut={(e) => { e.preventDefault(); triggerClipboardBlockNotice(); }}
                          onPaste={(e) => { e.preventDefault(); triggerClipboardBlockNotice(); }}
                          rows={5}
                          placeholder="Synthesize your summary from memory (40–80 words)..."
                          className="w-full p-4 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white placeholder:text-slate-400 disabled:bg-slate-50"
                        />

                        {/* Word Count Live Pill */}
                        <div className="flex items-center justify-between text-xs px-1">
                          <div className="flex items-center space-x-2">
                            <span className={`font-mono font-bold ${
                              wordCount < 40 ? 'text-amber-600' : wordCount > 80 ? 'text-rose-600' : 'text-emerald-600'
                            }`}>
                              {wordCount} Words
                            </span>
                            <span className="text-slate-400 text-[11px]">
                              ({wordCount < 40 ? `Need ${40 - wordCount} more` : wordCount > 80 ? 'Exceeds limit' : 'Optimal range'})
                            </span>
                          </div>

                          {q.requiredKeywords && (
                            <div className="flex items-center space-x-1 text-[11px] text-slate-500">
                              <span>Keywords:</span>
                              <div className="flex flex-wrap gap-1">
                                {q.requiredKeywords.map((kw, kwi) => {
                                  const found = currentText.toLowerCase().includes(kw.toLowerCase());
                                  return (
                                    <span 
                                      key={kwi} 
                                      className={`px-1.5 py-0.2 rounded font-mono text-[10px] ${
                                        found ? 'bg-emerald-100 text-emerald-800 font-bold' : 'bg-slate-100 text-slate-500'
                                      }`}
                                    >
                                      {kw}
                                    </span>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>

                        {!writingSub?.submitted ? (
                          <div className="flex justify-end pt-1">
                            <button
                              onClick={() => handleSubmitWriting(q)}
                              disabled={wordCount < 10}
                              className="inline-flex items-center space-x-2 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs"
                            >
                              <Send className="w-3.5 h-3.5" />
                              <span>Submit Summary for Evaluation</span>
                            </button>
                          </div>
                        ) : (
                          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs space-y-2 animate-fadeIn">
                            <div className="font-bold text-emerald-900 flex items-center space-x-1.5">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              <span>Automated Scoring & Model Summary</span>
                            </div>
                            <div className="p-3 bg-white rounded-lg border border-emerald-200 text-slate-800 font-sans leading-relaxed">
                              {q.sampleAnswer}
                            </div>
                            <p className="text-slate-600 text-[11px]">{q.explanation}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* --- SPECIAL INTERACTIVE MODE: EMAIL WRITING (CLASSIC PATTERN) --- */}
                {isEmailWriting && (
                  <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/50 border border-blue-200 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-blue-600" />
                        <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                          Classic Business Email Writing Simulator
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {timerState ? (
                          <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                            {Math.floor(timerState.secondsLeft / 60)}:{(timerState.secondsLeft % 60).toString().padStart(2, '0')}
                          </span>
                        ) : (
                          <button
                            onClick={() => handleStartTimer(q.id, 600)}
                            className="px-2.5 py-1 rounded bg-blue-600 text-white font-bold text-xs hover:bg-blue-700"
                          >
                            Start 10m Timer
                          </button>
                        )}
                      </div>
                    </div>

                    {q.outlineClues && (
                      <div className="p-3 bg-white rounded-xl border border-blue-200 text-xs space-y-1">
                        <div className="font-bold text-blue-950">Mandatory Outline Clues:</div>
                        <ul className="list-disc pl-4 text-slate-700">
                          {q.outlineClues.map((c, ci) => <li key={ci}>{c}</li>)}
                        </ul>
                      </div>
                    )}

                    <textarea
                      disabled={writingSub?.submitted}
                      value={writingInputs[q.id] || ''}
                      onChange={(e) => setWritingInputs(prev => ({ ...prev, [q.id]: e.target.value }))}
                      onCopy={(e) => { e.preventDefault(); triggerClipboardBlockNotice(); }}
                      onCut={(e) => { e.preventDefault(); triggerClipboardBlockNotice(); }}
                      onPaste={(e) => { e.preventDefault(); triggerClipboardBlockNotice(); }}
                      rows={7}
                      placeholder="Draft formal business email incorporating all clues (50–100 words)..."
                      className="w-full p-4 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder:text-slate-400 disabled:bg-slate-50"
                    />

                    <div className="flex items-center justify-between text-xs px-1">
                      <span className={`font-mono font-bold ${wordCount < 50 ? 'text-amber-600' : wordCount > 100 ? 'text-rose-600' : 'text-emerald-600'}`}>
                        {wordCount} Words (Target: 50–100)
                      </span>

                      {!writingSub?.submitted && (
                        <button
                          onClick={() => handleSubmitWriting(q)}
                          disabled={wordCount < 10}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl"
                        >
                          Submit Email
                        </button>
                      )}
                    </div>

                    {writingSub?.submitted && (
                      <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs space-y-2 animate-fadeIn">
                        <div className="font-bold text-emerald-900">Model Business Email:</div>
                        <div className="p-3 bg-white rounded-lg border border-emerald-200 font-sans leading-relaxed text-slate-800">
                          {q.sampleAnswer}
                        </div>
                        <p className="text-slate-600 text-[11px]">{q.explanation}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* --- FILL-IN-THE-BLANK / NUMERICAL INPUT --- */}
                {q.type === 'fill_in_the_blank' && (
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center space-x-2">
                      <div className="relative flex-1">
                        <input
                          type="text"
                          disabled={isAnswered}
                          value={writingInputs[q.id] || ''}
                          onChange={(e) => setWritingInputs(prev => ({ ...prev, [q.id]: e.target.value }))}
                          placeholder={q.blankPlaceholder || 'Enter your calculated answer...'}
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
                        />
                        {q.unitSuffix && (
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-slate-500">
                            {q.unitSuffix}
                          </span>
                        )}
                      </div>

                      {!isAnswered && (
                        <button
                          onClick={() => handleBlankSubmit(q)}
                          disabled={!(writingInputs[q.id] || '').trim()}
                          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white text-xs font-bold rounded-xl transition-colors"
                        >
                          Submit
                        </button>
                      )}
                    </div>

                    {isAnswered && (
                      <div className="flex items-center justify-between text-xs bg-slate-100 p-2.5 rounded-lg">
                        <span className="text-slate-600 font-medium">Accepted Answer:</span>
                        <span className="font-mono font-bold text-emerald-800">
                          {Array.isArray(q.correctBlankAnswer) ? q.correctBlankAnswer.join(' / ') : q.correctBlankAnswer} {q.unitSuffix || ''}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* --- STANDARD MCQ OPTIONS --- */}
                {q.options && !isWritingTask && q.type === 'mcq' && (
                  <div className="space-y-2 pt-1">
                    {q.options.map((opt, optIndex) => {
                      const isSelected = userState?.selectedOption === optIndex;
                      const isCorrect = q.correctAnswerIndex === optIndex;

                      let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';

                      if (isAnswered) {
                        if (isCorrect) {
                          btnStyle = 'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold';
                        } else if (isSelected && !isCorrect) {
                          btnStyle = 'bg-rose-50 border-rose-300 text-rose-950';
                        } else {
                          btnStyle = 'bg-slate-50/50 border-slate-200 text-slate-400 opacity-60';
                        }
                      }

                      return (
                        <button
                          key={optIndex}
                          onClick={() => handleSelectOption(q, optIndex)}
                          disabled={isAnswered}
                          className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm flex items-start space-x-3 transition-all ${btnStyle}`}
                        >
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5 ${
                            isAnswered && isCorrect
                              ? 'bg-emerald-600 text-white'
                              : isAnswered && isSelected
                              ? 'bg-rose-600 text-white'
                              : 'bg-white border border-slate-300 text-slate-700'
                          }`}>
                            {String.fromCharCode(65 + optIndex)}
                          </span>
                          <span className="flex-1 leading-snug">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Mathematical Step-by-Step Walkthrough */}
                {isAnswered && (
                  <div className="mt-4 p-4 sm:p-5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs space-y-2.5 animate-fadeIn">
                    <div className="flex items-center space-x-1.5 text-blue-900 font-bold uppercase tracking-wider">
                      <Zap className="w-4 h-4 text-blue-600" />
                      <span>Step-by-Step Solution & Trap Walkthrough</span>
                    </div>

                    <div className="text-slate-800 leading-relaxed font-sans whitespace-pre-wrap">
                      {q.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
