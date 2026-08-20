import React, { useState } from 'react';
import { TOPIC_LIBRARY_DATA } from '../data/topics';
import { TopicItem, ExamSectionId, ExamPatternVersion } from '../types';
import { 
  BookOpen, 
  Search, 
  AlertTriangle, 
  CheckCircle, 
  Bookmark, 
  BookmarkCheck, 
  Sparkles,
  Zap,
  HelpCircle,
  Filter,
  ArrowRight
} from 'lucide-react';
import { toggleBookmarkTopic, getBookmarkedTopics } from '../utils/storage';

export const TopicLibraryView: React.FC = () => {
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [selectedPatternFilter, setSelectedPatternFilter] = useState<'all' | ExamPatternVersion>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(getBookmarkedTopics());
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(TOPIC_LIBRARY_DATA[0]?.id || null);

  const handleBookmarkToggle = (topicId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = toggleBookmarkTopic(topicId);
    setBookmarkedIds(updated);
  };

  const sections = [
    { id: 'all', label: 'All Topics' },
    { id: 'numerical', label: 'Numerical Ability' },
    { id: 'verbal', label: 'Verbal Ability' },
    { id: 'reasoning', label: 'Reasoning Ability' },
    { id: 'adv_aptitude', label: 'Advanced Aptitude' },
    { id: 'adv_coding', label: 'Programming & Logic' },
  ];

  const filteredTopics = TOPIC_LIBRARY_DATA.filter(topic => {
    const matchesSection = selectedSection === 'all' || topic.sectionId === selectedSection;
    const matchesPattern = selectedPatternFilter === 'all' || 
      !topic.patternVersion || 
      topic.patternVersion === 'both' || 
      topic.patternVersion === selectedPatternFilter;
    const matchesSearch = 
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.formulaSummary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.coreFormulas.some(f => f.toLowerCase().includes(searchQuery.toLowerCase())) ||
      topic.exceptionCases.some(c => c.caseTitle.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSection && matchesPattern && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Syllabus & Trap Knowledge Base</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              TCS NQT Topic & Formula Library
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Every syllabus concept paired with <strong className="text-slate-900 font-semibold">Usable Formulas</strong>, <strong className="text-amber-800 font-semibold">Exception Traps</strong> (where standard formulas fail), and <strong className="text-blue-700 font-semibold">Worked Step-by-Step Examples</strong>.
            </p>
          </div>

          <div className="flex items-center space-x-2 text-xs font-mono text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200">
            <BookmarkCheck className="w-4 h-4 text-blue-600" />
            <span>Saved: {bookmarkedIds.length} Topics</span>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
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

          <div className="flex flex-wrap items-center gap-3">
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
                2026
              </button>
              <button
                onClick={() => setSelectedPatternFilter('classic')}
                className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                  selectedPatternFilter === 'classic' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
                }`}
              >
                Classic
              </button>
            </div>

            {/* Search Box */}
            <div className="relative min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search formula or trap..."
                className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Topics List */}
      <div className="space-y-4">
        {filteredTopics.length === 0 ? (
          <div className="text-center py-12 px-4 rounded-2xl border border-dashed border-slate-200 bg-white shadow-xs">
            <Search className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <h3 className="text-sm font-semibold text-slate-700">No matching topics found</h3>
            <p className="text-xs text-slate-500 mt-1">Try refining your search query or clear the filter.</p>
          </div>
        ) : (
          filteredTopics.map((topic) => {
            const isExpanded = expandedTopicId === topic.id;
            const isBookmarked = bookmarkedIds.includes(topic.id);
            const patternLabel = topic.patternVersion === 'new_2026' 
              ? '2026 Pattern' 
              : topic.patternVersion === 'classic' 
              ? 'Classic Pattern' 
              : 'Both Patterns';

            return (
              <div
                key={topic.id}
                id={`topic-card-${topic.id}`}
                className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                  isExpanded
                    ? 'border-blue-300 shadow-md'
                    : 'border-slate-200 shadow-xs hover:border-slate-300'
                }`}
              >
                {/* Header Row */}
                <div
                  onClick={() => setExpandedTopicId(isExpanded ? null : topic.id)}
                  className="p-5 sm:p-6 cursor-pointer flex items-start justify-between gap-4 select-none"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center space-x-2.5 flex-wrap gap-y-1">
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                        {topic.category}
                      </span>
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                        topic.frequencyRating === 'Very High'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}>
                        {topic.frequencyRating} Weight
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded font-mono ${
                        topic.patternVersion === 'new_2026'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : topic.patternVersion === 'classic'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {patternLabel}
                      </span>
                    </div>

                    <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                      {topic.title}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {topic.formulaSummary}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      onClick={(e) => handleBookmarkToggle(topic.id, e)}
                      title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Topic'}
                      className={`p-2 rounded-lg transition-colors ${
                        isBookmarked
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                    <span className="text-xs font-bold text-blue-600 hover:text-blue-700 hidden sm:inline">
                      {isExpanded ? 'Collapse' : 'Inspect Details'}
                    </span>
                  </div>
                </div>

                {/* Expanded Details Body */}
                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-100 space-y-5 bg-slate-50/50">
                    {/* 1. Core Formulas Block */}
                    <div>
                      <div className="flex items-center space-x-2 text-xs font-bold text-blue-700 uppercase tracking-wider mb-2">
                        <Zap className="w-4 h-4 text-blue-600" />
                        <span>Usable Formulas & Direct Relations</span>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-2 border border-slate-800">
                        {topic.coreFormulas.map((formula, idx) => (
                          <div key={idx} className="flex items-start space-x-2 text-xs font-mono">
                            <span className="text-blue-400 select-none">▸</span>
                            <span>{formula}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 2. Exception Cases & Traps (HIGH VALUE DIFFERENTIATOR) */}
                    <div>
                      <div className="flex items-center space-x-2 text-xs font-bold text-amber-800 uppercase tracking-wider mb-2">
                        <AlertTriangle className="w-4 h-4 text-amber-600" />
                        <span>Exception Cases & Trap Pitfalls (Where Standard Formulas Fail)</span>
                      </div>
                      <div className="space-y-3">
                        {topic.exceptionCases.map((exc, idx) => (
                          <div 
                            key={idx} 
                            className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-xs space-y-1.5"
                          >
                            <div className="font-bold text-amber-900 flex items-center space-x-2">
                              <span>⚠️ {exc.caseTitle}</span>
                            </div>
                            <p className="text-amber-950/90 leading-relaxed">
                              {exc.explanation}
                            </p>
                            <div className="mt-2 pt-2 border-t border-amber-200 text-rose-800 font-mono text-[11px]">
                              <span className="font-bold uppercase tracking-wider text-rose-900">Trap Alert: </span>
                              {exc.trapAlert}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 3. Worked Example with Fully Shown Steps */}
                    <div>
                      <div className="flex items-center space-x-2 text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        <span>Worked Example & Step-by-Step Solution</span>
                      </div>
                      <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 space-y-3">
                        <div className="text-xs font-semibold text-slate-900 bg-slate-50 p-3 rounded-lg border border-slate-200">
                          <span className="text-blue-700 font-mono font-bold">Problem: </span>
                          {topic.workedExample.problem}
                        </div>

                        <div className="space-y-1.5 pl-2 text-xs">
                          {topic.workedExample.solutionSteps.map((step, idx) => (
                            <div key={idx} className="text-slate-700 leading-relaxed font-sans">
                              {step}
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-slate-100 text-xs">
                          <div>
                            <span className="font-mono text-slate-500">Final Answer: </span>
                            <span className="font-mono font-bold text-emerald-700">
                              {topic.workedExample.finalAnswer}
                            </span>
                          </div>

                          {topic.workedExample.trickNote && (
                            <div className="text-[11px] text-blue-700 italic">
                              💡 {topic.workedExample.trickNote}
                            </div>
                          )}
                        </div>
                      </div>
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
