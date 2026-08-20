import React, { useState, useEffect } from 'react';
import { TOPIC_LIBRARY_DATA } from '../data/topics';
import { PRACTICE_QUESTIONS_BANK } from '../data/questions';
import { TopicItem, Question, ExamSectionId } from '../types';
import { 
  BookmarkCheck, 
  Trash2, 
  Play, 
  RotateCcw, 
  Sparkles, 
  BookOpen, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  Zap, 
  Search,
  Layers,
  HelpCircle,
  Clock,
  ArrowRight
} from 'lucide-react';
import { 
  getBookmarkedTopics, 
  toggleBookmarkTopic, 
  clearBookmarkedTopics,
  savePracticeAnswer,
  getStoredPracticeProgress
} from '../utils/storage';

export const SavedTopicsView: React.FC = () => {
  const [savedTopicIds, setSavedTopicIds] = useState<string[]>(getBookmarkedTopics());
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeQuizQuestionIndex, setActiveQuizQuestionIndex] = useState<number | null>(null);
  const [activeFlashcardTopicId, setActiveFlashcardTopicId] = useState<string | null>(null);
  const [showFlashcardAnswer, setShowFlashcardAnswer] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState<boolean>(false);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, { selectedOption: number; isCorrect: boolean }>>(
    getStoredPracticeProgress()
  );

  const refreshBookmarks = () => {
    setSavedTopicIds(getBookmarkedTopics());
  };

  const handleRemoveBookmark = (topicId: string) => {
    const updated = toggleBookmarkTopic(topicId);
    setSavedTopicIds(updated);
  };

  const handleClearAllBookmarks = () => {
    clearBookmarkedTopics();
    setSavedTopicIds([]);
    setShowClearConfirm(false);
  };

  // Find saved topic objects
  const savedTopics = TOPIC_LIBRARY_DATA.filter(t => savedTopicIds.includes(t.id));

  // Find corresponding practice questions related to saved topics
  const relevantPracticeQuestions = PRACTICE_QUESTIONS_BANK.filter(q => {
    return savedTopics.some(topic => 
      q.topic.toLowerCase().includes(topic.title.toLowerCase()) ||
      topic.title.toLowerCase().includes(q.topic.toLowerCase()) ||
      q.sectionId === topic.sectionId
    );
  });

  const filteredTopics = savedTopics.filter(t => {
    const matchesSection = selectedSection === 'all' || t.sectionId === selectedSection;
    const matchesSearch = 
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.formulaSummary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSection && matchesSearch;
  });

  const sections = [
    { id: 'all', label: 'All Saved' },
    { id: 'numerical', label: 'Numerical' },
    { id: 'verbal', label: 'Verbal' },
    { id: 'reasoning', label: 'Reasoning' },
    { id: 'adv_aptitude', label: 'Adv Aptitude' },
    { id: 'adv_coding', label: 'Programming & Logic' },
  ];

  // Quick Add Recommendations if user has 0 saved topics
  const handleAddDefaultTopics = () => {
    const recommended = ['num-number-system', 'num-percentages-profit-loss', 'vrb-passage-recall-2026', 'reas-syllogisms-few', 'adv-prime-coding-2026'];
    recommended.forEach(id => {
      if (!savedTopicIds.includes(id)) {
        toggleBookmarkTopic(id);
      }
    });
    refreshBookmarks();
  };

  const activeQuizQuestion: Question | undefined = activeQuizQuestionIndex !== null 
    ? relevantPracticeQuestions[activeQuizQuestionIndex] 
    : undefined;

  const handleAnswerQuiz = (optionIdx: number) => {
    if (!activeQuizQuestion || selectedOption !== null) return;
    setSelectedOption(optionIdx);
    const isCorrect = activeQuizQuestion.correctAnswerIndex === optionIdx;
    savePracticeAnswer(activeQuizQuestion.id, optionIdx, isCorrect);
    setPracticeAnswers(prev => ({
      ...prev,
      [activeQuizQuestion.id]: { selectedOption: optionIdx, isCorrect }
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
              <BookmarkCheck className="w-3.5 h-3.5" />
              <span>Dedicated Revision & Recall Hub</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              Saved Topics & Targeted Practice
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Your personalized repository of bookmarked concepts, high-yield exception traps, and curated practice drills mapped specifically to your saved topics.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <div className="text-xs font-mono text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="font-bold text-blue-600">{savedTopics.length}</span> Topics Saved
            </div>
            {savedTopics.length > 0 && (
              <div>
                {showClearConfirm ? (
                  <div className="flex items-center space-x-1.5 bg-rose-50 border border-rose-200 p-1 rounded-xl">
                    <button
                      onClick={handleClearAllBookmarks}
                      className="px-2.5 py-1.5 bg-rose-600 text-white rounded-lg text-xs font-bold hover:bg-rose-700"
                    >
                      Confirm Clear
                    </button>
                    <button
                      onClick={() => setShowClearConfirm(false)}
                      className="px-2 py-1.5 text-slate-600 text-xs hover:bg-slate-200 rounded-lg"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowClearConfirm(true)}
                    className="flex items-center space-x-1.5 px-3 py-3 rounded-xl text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors"
                    title="Clear all bookmarked topics"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear All</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Filter and Search Bar */}
        {savedTopics.length > 0 && (
          <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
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

            <div className="relative min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search within saved topics..."
                className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              />
            </div>
          </div>
        )}
      </div>

      {/* Zero Saved Topics State */}
      {savedTopics.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-8 sm:p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <BookmarkCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">No Saved Topics Yet</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 leading-relaxed">
              You haven't bookmarked any formulas or trap alerts yet. Save important topics from the Topic Library or quickly bookmark our highest-frequency syllabus topics below.
            </p>
          </div>
          <button
            onClick={handleAddDefaultTopics}
            className="inline-flex items-center space-x-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
          >
            <Sparkles className="w-4 h-4" />
            <span>Bookmark Top 5 High-Frequency Topics</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Saved Topic Cards */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
              <span>Saved Concepts ({filteredTopics.length})</span>
              <span>Click card for Flashcard Revision</span>
            </div>

            {filteredTopics.map((topic) => {
              const isFlashcardActive = activeFlashcardTopicId === topic.id;
              const patternBadge = topic.patternVersion === 'new_2026' 
                ? { text: '2026 Pattern', bg: 'bg-indigo-50 text-indigo-700 border-indigo-200' }
                : topic.patternVersion === 'classic'
                ? { text: 'Classic Pattern', bg: 'bg-amber-50 text-amber-800 border-amber-200' }
                : { text: 'Both Patterns', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' };

              return (
                <div
                  key={topic.id}
                  className={`bg-white rounded-2xl border transition-all overflow-hidden p-5 sm:p-6 space-y-4 ${
                    isFlashcardActive ? 'border-blue-400 shadow-md ring-1 ring-blue-400' : 'border-slate-200 shadow-xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                          {topic.category}
                        </span>
                        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${patternBadge.bg}`}>
                          {patternBadge.text}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{topic.title}</h3>
                    </div>

                    <div className="flex items-center space-x-1.5">
                      <button
                        onClick={() => {
                          if (isFlashcardActive) {
                            setActiveFlashcardTopicId(null);
                            setShowFlashcardAnswer(false);
                          } else {
                            setActiveFlashcardTopicId(topic.id);
                            setShowFlashcardAnswer(false);
                          }
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                          isFlashcardActive
                            ? 'bg-blue-600 text-white'
                            : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200'
                        }`}
                      >
                        {isFlashcardActive ? 'Close Flashcard' : 'Flashcard Mode'}
                      </button>
                      <button
                        onClick={() => handleRemoveBookmark(topic.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 transition-colors"
                        title="Remove bookmark"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Flashcard Drill View */}
                  {isFlashcardActive ? (
                    <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200 space-y-3 animate-fadeIn">
                      <div className="text-xs font-bold text-blue-900 uppercase tracking-wider flex items-center justify-between">
                        <span>Flashcard Test: {topic.title}</span>
                        <span className="text-[10px] text-blue-600">Recall before flipping</span>
                      </div>

                      <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs text-slate-800">
                        <strong className="text-slate-900 block mb-1">Q: What is the core trap and formula for this topic?</strong>
                        <p className="text-slate-600">{topic.formulaSummary}</p>
                      </div>

                      {showFlashcardAnswer ? (
                        <div className="space-y-3 pt-2">
                          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1">
                            <span className="font-bold block text-emerald-900">Key Formula:</span>
                            <div className="font-mono">{topic.coreFormulas[0]}</div>
                          </div>
                          <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1">
                            <span className="font-bold block text-amber-900">Exam Trap Alert:</span>
                            <p>{topic.exceptionCases[0]?.trapAlert || 'Pay attention to units & direction.'}</p>
                          </div>
                          <button
                            onClick={() => setShowFlashcardAnswer(false)}
                            className="text-xs text-blue-600 font-bold hover:underline"
                          >
                            Hide Answer
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setShowFlashcardAnswer(true)}
                          className="w-full py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors"
                        >
                          Reveal Formulas & Trap Alert
                        </button>
                      )}
                    </div>
                  ) : (
                    /* Default Summary View */
                    <div className="space-y-2 text-xs">
                      <p className="text-slate-600 leading-relaxed">{topic.formulaSummary}</p>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-blue-900 font-semibold">
                        {topic.coreFormulas[0]}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Targeted Practice Drill for Saved Topics */}
          <div className="space-y-4">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
              Targeted Practice Quiz ({relevantPracticeQuestions.length} Qs)
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4">
              {relevantPracticeQuestions.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-500">
                  No matching practice MCQs for current saved topics.
                </div>
              ) : activeQuizQuestionIndex === null ? (
                <div className="text-center py-6 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Practice Saved Topics</h4>
                    <p className="text-xs text-slate-500 mt-1">
                      {relevantPracticeQuestions.length} curated questions matching your saved topics.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveQuizQuestionIndex(0);
                      setSelectedOption(null);
                    }}
                    className="inline-flex items-center space-x-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Start Practice Quiz</span>
                  </button>
                </div>
              ) : activeQuizQuestion ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 text-xs">
                    <span className="font-bold text-slate-900">
                      Q{activeQuizQuestionIndex + 1} of {relevantPracticeQuestions.length}
                    </span>
                    <span className="text-slate-500 text-[11px] uppercase font-bold">
                      {activeQuizQuestion.sectionId}
                    </span>
                  </div>

                  <div className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed font-sans">
                    {activeQuizQuestion.prompt}
                  </div>

                  {activeQuizQuestion.options && (
                    <div className="space-y-2">
                      {activeQuizQuestion.options.map((opt, idx) => {
                        const isSelected = selectedOption === idx;
                        const isAnswered = selectedOption !== null;
                        const isCorrect = idx === activeQuizQuestion.correctAnswerIndex;

                        return (
                          <button
                            key={idx}
                            onClick={() => handleAnswerQuiz(idx)}
                            disabled={isAnswered}
                            className={`w-full text-left p-3 rounded-xl border text-xs flex items-start space-x-2.5 transition-all ${
                              isAnswered
                                ? isCorrect
                                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-bold'
                                  : isSelected
                                  ? 'bg-rose-50 border-rose-300 text-rose-950'
                                  : 'bg-slate-50 border-slate-200 text-slate-600'
                                : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50/50 hover:border-blue-300'
                            }`}
                          >
                            <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${
                              isAnswered && isCorrect
                                ? 'bg-emerald-600 text-white'
                                : isAnswered && isSelected
                                ? 'bg-rose-600 text-white'
                                : 'bg-white border border-slate-300 text-slate-700'
                            }`}>
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {selectedOption !== null && (
                    <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs space-y-1.5 animate-fadeIn">
                      <div className="font-bold text-blue-900">Explanation:</div>
                      <p className="text-slate-700 leading-relaxed font-sans">{activeQuizQuestion.explanation}</p>
                    </div>
                  )}

                  <div className="pt-2 flex items-center justify-between">
                    <button
                      onClick={() => {
                        setActiveQuizQuestionIndex(null);
                        setSelectedOption(null);
                      }}
                      className="text-xs text-slate-500 hover:text-slate-700 font-semibold"
                    >
                      Exit Quiz
                    </button>

                    <button
                      onClick={() => {
                        if (activeQuizQuestionIndex + 1 < relevantPracticeQuestions.length) {
                          setActiveQuizQuestionIndex(prev => (prev !== null ? prev + 1 : 0));
                          setSelectedOption(null);
                        } else {
                          setActiveQuizQuestionIndex(null);
                          setSelectedOption(null);
                        }
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors inline-flex items-center space-x-1"
                    >
                      <span>{activeQuizQuestionIndex + 1 < relevantPracticeQuestions.length ? 'Next Question' : 'Finish Quiz'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
