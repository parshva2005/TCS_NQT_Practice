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
  Pause
} from 'lucide-react';
import { 
  getStoredPracticeProgress, 
  savePracticeAnswer, 
  clearPracticeProgress 
} from '../utils/storage';

export const PracticeBankView: React.FC = () => {
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedPatternFilter, setSelectedPatternFilter] = useState<'all' | ExamPatternVersion>('all');
  const [userAnswers, setUserAnswers] = useState<Record<string, { selectedOption: number; isCorrect: boolean }>>(
    getStoredPracticeProgress()
  );

  // Interactive Writing Task States
  const [writingSubmissions, setWritingSubmissions] = useState<Record<string, { text: string; submitted: boolean; timeTakenSeconds: number }>>({});
  const [writingInputs, setWritingInputs] = useState<Record<string, string>>({});
  const [activeTimers, setActiveTimers] = useState<Record<string, { secondsLeft: number; isRunning: boolean }>>({});
  const [clipboardAlert, setClipboardAlert] = useState<string | null>(null);

  // Timer Tick
  useEffect(() => {
    const interval = setInterval(() => {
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
    }, 1000);
    return () => clearInterval(interval);
  }, []);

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
    if (confirm('Are you sure you want to reset all practice questions and writing submissions?')) {
      clearPracticeProgress();
      setUserAnswers({});
      setWritingSubmissions({});
      setWritingInputs({});
      setActiveTimers({});
    }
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
    const matchesPattern = selectedPatternFilter === 'all' || 
      !q.patternVersion || 
      q.patternVersion === 'both' || 
      q.patternVersion === selectedPatternFilter;
    return matchesSection && matchesDiff && matchesPattern;
  });

  const totalAnswered = Object.keys(userAnswers).length + Object.keys(writingSubmissions).length;
  const correctCount = (Object.values(userAnswers) as { selectedOption: number; isCorrect: boolean }[]).filter(a => a.isCorrect).length;
  const accuracyPct = Object.keys(userAnswers).length > 0 ? Math.round((correctCount / Object.keys(userAnswers).length) * 100) : 0;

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
              Low-pressure concept drilling with <strong className="text-emerald-700 font-semibold">instant mathematical step-by-step walkthroughs</strong>, plus dedicated <strong className="text-blue-700 font-semibold">Timed Passage Recall & Email Writing</strong> simulators with strict copy/paste constraints.
            </p>
          </div>

          {/* Running Score Tracker */}
          <div className="flex items-center space-x-4 bg-slate-50 p-3 sm:p-4 rounded-xl border border-slate-200 self-start lg:self-auto">
            <div className="text-center px-2">
              <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Attempted</div>
              <div className="text-xl font-bold font-mono text-slate-900 mt-0.5">
                {totalAnswered} / {PRACTICE_QUESTIONS_BANK.length}
              </div>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div className="text-center px-2">
              <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">MCQ Accuracy</div>
              <div className="text-xl font-bold font-mono text-emerald-600 mt-0.5">
                {accuracyPct}%
              </div>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <button
              onClick={handleResetProgress}
              title="Reset Practice Bank"
              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-slate-200/60 rounded-lg transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Section Filters */}
        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap gap-3 items-center justify-between">
          <div className="flex overflow-x-auto gap-2 scrollbar-none pb-1">
            {sections.map(sec => (
              <button
                key={sec.id}
                onClick={() => setSelectedSection(sec.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedSection === sec.id
                    ? 'bg-blue-600 text-white font-bold shadow-xs shadow-blue-500/20'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {sec.label} ({sec.count})
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            {/* Pattern Filter */}
            <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
              <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px] px-1">Pattern:</span>
              <button
                onClick={() => setSelectedPatternFilter('all')}
                className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                  selectedPatternFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedPatternFilter('new_2026')}
                className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                  selectedPatternFilter === 'new_2026' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
                }`}
              >
                2026 Only
              </button>
              <button
                onClick={() => setSelectedPatternFilter('classic')}
                className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                  selectedPatternFilter === 'classic' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
                }`}
              >
                Classic Only
              </button>
            </div>

            {/* Difficulty Filter */}
            <div className="flex items-center space-x-1.5">
              <span className="text-slate-500 font-bold uppercase tracking-wider text-[11px]">Level:</span>
              {['all', 'easy', 'medium', 'hard'].map(d => (
                <button
                  key={d}
                  onClick={() => setSelectedDifficulty(d)}
                  className={`px-2.5 py-1 rounded text-xs capitalize ${
                    selectedDifficulty === d
                      ? 'bg-slate-800 text-white font-bold'
                      : 'text-slate-600 hover:text-slate-900 bg-slate-100'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.map((q, qIndex) => {
          const userState = userAnswers[q.id];
          const isAnswered = !!userState;
          const isWritingTask = q.type === 'email' || q.type === 'passage_recall';
          const writingSub = writingSubmissions[q.id];
          const timerState = activeTimers[q.id];
          const currentText = writingInputs[q.id] || '';
          const wordCount = currentText.trim() ? currentText.trim().split(/\s+/).length : 0;

          // Pattern badge
          const patternBadge = q.patternVersion === 'new_2026' 
            ? '2026 Pattern' 
            : q.patternVersion === 'classic' 
            ? 'Classic Pattern' 
            : 'Both Patterns';

          return (
            <div
              key={q.id}
              id={`practice-q-${q.id}`}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4"
            >
              {/* Question Header Meta */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono font-bold text-slate-500">
                    Q{qIndex + 1}
                  </span>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                    {q.topic}
                  </span>
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                    q.difficulty === 'hard' 
                      ? 'bg-rose-50 text-rose-700 border border-rose-200' 
                      : q.difficulty === 'medium'
                      ? 'bg-amber-50 text-amber-700 border border-amber-200' 
                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  }`}>
                    {q.difficulty}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded font-mono ${
                    q.patternVersion === 'new_2026'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : q.patternVersion === 'classic'
                      ? 'bg-amber-50 text-amber-800 border border-amber-200'
                      : 'bg-slate-100 text-slate-600'
                  }`}>
                    {patternBadge}
                  </span>
                </div>

                {/* Status Indicator */}
                {!isWritingTask && isAnswered && (
                  <span className={`flex items-center space-x-1 font-bold text-xs ${
                    userState.isCorrect ? 'text-emerald-600' : 'text-rose-600'
                  }`}>
                    {userState.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Correct (+1)</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>Incorrect</span>
                      </>
                    )}
                  </span>
                )}

                {isWritingTask && writingSub?.submitted && (
                  <span className="flex items-center space-x-1 font-bold text-xs text-emerald-600">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Submitted ({writingSub.text.trim().split(/\s+/).length} Words)</span>
                  </span>
                )}
              </div>

              {/* Passage Text if present */}
              {q.passageText && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 leading-relaxed font-sans select-none">
                  <div className="flex items-center justify-between text-[10px] uppercase font-bold text-blue-700 mb-1.5">
                    <span>Passage Context (Read Carefully)</span>
                    <span className="text-slate-400 font-mono">Anti-Copy Active</span>
                  </div>
                  {q.passageText}
                </div>
              )}

              {/* Outline Clues if present (Email Writing) */}
              {q.outlineClues && (
                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-xs">
                  <div className="font-bold text-amber-900 uppercase text-[10px] tracking-wider mb-2 flex items-center space-x-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Mandatory Outline Clues Provided by TCS:</span>
                  </div>
                  <ul className="space-y-1 text-amber-950 font-medium">
                    {q.outlineClues.map((clue, ci) => (
                      <li key={ci} className="flex items-start space-x-2">
                        <span className="text-amber-600 font-bold">•</span>
                        <span>{clue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Prompt */}
              <div className="text-sm font-semibold text-slate-900 leading-relaxed font-sans whitespace-pre-wrap">
                {q.prompt}
              </div>

              {/* --- IF WRITING TASK (Passage Recall or Email Writing) --- */}
              {isWritingTask && (
                <div className="space-y-3 pt-2">
                  {/* Timer & Restriction Ribbon */}
                  <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-slate-500" />
                      {timerState ? (
                        <div className="flex items-center space-x-2">
                          <span className={`font-mono font-bold text-sm ${
                            timerState.secondsLeft < 60 ? 'text-rose-600' : 'text-slate-900'
                          }`}>
                            {Math.floor(timerState.secondsLeft / 60)}:{(timerState.secondsLeft % 60).toString().padStart(2, '0')}
                          </span>
                          <button
                            onClick={() => handleToggleTimer(q.id)}
                            className="px-2 py-0.5 rounded bg-slate-200 hover:bg-slate-300 text-[11px] font-bold text-slate-700"
                          >
                            {timerState.isRunning ? 'Pause' : 'Resume'}
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleStartTimer(q.id, q.type === 'email' ? 600 : 300)}
                          className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 font-bold text-xs hover:bg-blue-100"
                        >
                          <Play className="w-3 h-3" />
                          <span>Start {q.type === 'email' ? '10m' : '5m'} Timer</span>
                        </button>
                      )}
                    </div>

                    <div className="flex items-center space-x-3 text-[11px] text-slate-500">
                      <span className="flex items-center space-x-1">
                        <Shield className="w-3.5 h-3.5 text-rose-500" />
                        <span>Copy/Paste Blocked</span>
                      </span>
                      <span>•</span>
                      <span className="font-mono">
                        Target: <strong className="text-slate-800 font-bold">{q.minWords || 50}–{q.maxWords || 100} words</strong>
                      </span>
                    </div>
                  </div>

                  {/* Anti-Paste Text Area */}
                  <div className="relative">
                    <textarea
                      disabled={writingSub?.submitted}
                      value={writingInputs[q.id] || ''}
                      onChange={(e) => setWritingInputs(prev => ({ ...prev, [q.id]: e.target.value }))}
                      onCopy={(e) => { e.preventDefault(); triggerClipboardBlockNotice(); }}
                      onCut={(e) => { e.preventDefault(); triggerClipboardBlockNotice(); }}
                      onPaste={(e) => { e.preventDefault(); triggerClipboardBlockNotice(); }}
                      rows={q.type === 'email' ? 8 : 5}
                      placeholder={
                        q.type === 'email' 
                          ? 'Draft your formal email here... (Include Subject, Formal Salutation, Body, and Professional Sign-off)'
                          : 'Write your concise passage recall synthesis here from memory...'
                      }
                      className="w-full p-4 rounded-xl border border-slate-300 text-xs sm:text-sm font-sans focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder:text-slate-400 disabled:bg-slate-50 disabled:text-slate-700 leading-relaxed resize-y"
                    />

                    {/* Word Count Live Pill */}
                    <div className="mt-1 flex items-center justify-between text-xs px-1">
                      <div className="flex items-center space-x-2">
                        <span className={`font-mono font-bold ${
                          wordCount < (q.minWords || 50) 
                            ? 'text-amber-600' 
                            : wordCount > (q.maxWords || 100) 
                            ? 'text-rose-600' 
                            : 'text-emerald-600'
                        }`}>
                          {wordCount} Words
                        </span>
                        <span className="text-slate-400 text-[11px]">
                          ({wordCount < (q.minWords || 50) ? `Need ${(q.minWords || 50) - wordCount} more` : wordCount > (q.maxWords || 100) ? 'Exceeds limit' : 'Optimal range'})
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
                  </div>

                  {/* Submission Control */}
                  {!writingSub?.submitted ? (
                    <div className="flex justify-end pt-1">
                      <button
                        onClick={() => handleSubmitWriting(q)}
                        disabled={wordCount < 10}
                        className="inline-flex items-center space-x-2 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold transition-all shadow-xs shadow-blue-500/20"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit for Rubric Evaluation & Model Solution</span>
                      </button>
                    </div>
                  ) : (
                    /* Model Solution & Scoring Breakdown */
                    <div className="mt-4 p-5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs space-y-3 animate-fadeIn">
                      <div className="flex items-center justify-between border-b border-emerald-200/80 pb-2">
                        <div className="flex items-center space-x-2 text-emerald-800 font-bold uppercase tracking-wider">
                          <Sparkles className="w-4 h-4 text-emerald-600" />
                          <span>TCS iON Exemplar Model Solution</span>
                        </div>
                        <span className="text-[11px] font-mono text-emerald-700 bg-white px-2 py-0.5 rounded border border-emerald-200">
                          Full Score Rubric
                        </span>
                      </div>

                      <div className="p-3.5 rounded-lg bg-white border border-emerald-200 text-slate-800 font-sans whitespace-pre-wrap leading-relaxed">
                        {q.sampleAnswer}
                      </div>

                      <div className="text-slate-700 text-xs leading-relaxed">
                        <strong className="text-emerald-900 font-bold">Key Evaluation Notes: </strong>
                        {q.explanation}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* --- IF STANDARD MCQ --- */}
              {q.options && (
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
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(q, optIndex)}
                        className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm flex items-start space-x-3 transition-all ${btnStyle}`}
                      >
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5 ${
                          isAnswered && isCorrect
                            ? 'bg-emerald-600 text-white'
                            : isAnswered && isSelected && !isCorrect
                            ? 'bg-rose-600 text-white'
                            : 'bg-white border border-slate-300 text-slate-700'
                        }`}>
                          {String.fromCharCode(65 + optIndex)}
                        </span>
                        <span className="flex-1 leading-snug whitespace-pre-wrap">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Explanation (Shown immediately after MCQ answer) */}
              {!isWritingTask && isAnswered && (
                <div className="mt-3 p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-xs space-y-1.5 animate-fadeIn">
                  <div className="flex items-center space-x-2 text-blue-700 font-bold uppercase tracking-wider">
                    <Zap className="w-3.5 h-3.5" />
                    <span>Explanation & Walkthrough</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed font-sans">
                    {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

