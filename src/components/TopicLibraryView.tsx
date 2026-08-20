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
  RotateCcw,
  Layers,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { toggleBookmarkTopic, getBookmarkedTopics } from '../utils/storage';

export const TopicLibraryView: React.FC = () => {
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [selectedPatternFilter, setSelectedPatternFilter] = useState<'all' | 'new_2026' | 'classic' | 'exclusive_2026' | 'exclusive_classic'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(getBookmarkedTopics());
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(TOPIC_LIBRARY_DATA[0]?.id || null);

  const handleBookmarkToggle = (topicId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = toggleBookmarkTopic(topicId);
    setBookmarkedIds(updated);
  };

  const handleResetFilters = () => {
    setSelectedSection('all');
    setSelectedPatternFilter('all');
    setSearchQuery('');
  };

  const sections = [
    { id: 'all', label: 'All Sections' },
    { id: 'numerical', label: 'Numerical Ability' },
    { id: 'verbal', label: 'Verbal Ability' },
    { id: 'reasoning', label: 'Reasoning Ability' },
    { id: 'adv_aptitude', label: 'Advanced Aptitude' },
    { id: 'adv_coding', label: 'Programming & Logic' },
  ];

  const filteredTopics = TOPIC_LIBRARY_DATA.filter(topic => {
    const matchesSection = selectedSection === 'all' || topic.sectionId === selectedSection;
    
    let matchesPattern = true;
    if (selectedPatternFilter === 'new_2026') {
      matchesPattern = topic.patternVersion === 'new_2026' || topic.patternVersion === 'both' || !topic.patternVersion;
    } else if (selectedPatternFilter === 'classic') {
      matchesPattern = topic.patternVersion === 'classic' || topic.patternVersion === 'both' || !topic.patternVersion;
    } else if (selectedPatternFilter === 'exclusive_2026') {
      matchesPattern = topic.patternVersion === 'new_2026';
    } else if (selectedPatternFilter === 'exclusive_classic') {
      matchesPattern = topic.patternVersion === 'classic';
    }

    const matchesSearch = 
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.formulaSummary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.coreFormulas.some(f => f.toLowerCase().includes(searchQuery.toLowerCase())) ||
      topic.exceptionCases.some(c => c.caseTitle.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesSection && matchesPattern && matchesSearch;
  });

  const isFilterActive = selectedSection !== 'all' || selectedPatternFilter !== 'all' || searchQuery.trim() !== '';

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

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 text-xs font-mono text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <BookmarkCheck className="w-4 h-4 text-blue-600" />
              <span>Saved: {bookmarkedIds.length} Topics</span>
            </div>
            {isFilterActive && (
              <button
                onClick={handleResetFilters}
                className="flex items-center space-x-1.5 px-3 py-3 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors"
                title="Reset all active search and category filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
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
            {/* Pattern Filter Pills */}
            <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
              <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px] px-1.5">Pattern:</span>
              <button
                onClick={() => setSelectedPatternFilter('all')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold transition-all ${
                  selectedPatternFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedPatternFilter('new_2026')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold transition-all ${
                  selectedPatternFilter === 'new_2026' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                2026 Active
              </button>
              <button
                onClick={() => setSelectedPatternFilter('exclusive_2026')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold transition-all ${
                  selectedPatternFilter === 'exclusive_2026' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Only topics newly introduced in the 2026 pattern"
              >
                2026 Only
              </button>
              <button
                onClick={() => setSelectedPatternFilter('classic')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold transition-all ${
                  selectedPatternFilter === 'classic' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Classic
              </button>
              <button
                onClick={() => setSelectedPatternFilter('exclusive_classic')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold transition-all ${
                  selectedPatternFilter === 'exclusive_classic' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Only topics exclusive to the Classic pattern"
              >
                Classic Only
              </button>
            </div>

            {/* Search Box */}
            <div className="relative min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search formula, trap or topic..."
                className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Topics List */}
      <div className="space-y-4">
        {filteredTopics.length === 0 ? (
          <div className="text-center py-12 px-4 rounded-2xl border border-dashed border-slate-200 bg-white shadow-xs space-y-3">
            <Search className="w-8 h-8 text-slate-400 mx-auto" />
            <div>
              <h3 className="text-sm font-semibold text-slate-700">No matching topics found</h3>
              <p className="text-xs text-slate-500 mt-1">Try adjusting your pattern filter or search keyword.</p>
            </div>
            <button
              onClick={handleResetFilters}
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All Filters</span>
            </button>
          </div>
        ) : (
          filteredTopics.map((topic) => {
            const isExpanded = expandedTopicId === topic.id;
            const isBookmarked = bookmarkedIds.includes(topic.id);
            const patternBadge = topic.patternVersion === 'new_2026' 
              ? { text: '2026 Pattern Only', bg: 'bg-indigo-50 border-indigo-200 text-indigo-700' }
              : topic.patternVersion === 'classic' 
              ? { text: 'Classic Pattern Only', bg: 'bg-amber-50 border-amber-200 text-amber-800' }
              : { text: 'Both Patterns', bg: 'bg-emerald-50 border-emerald-200 text-emerald-700' };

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
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${patternBadge.bg}`}>
                        {patternBadge.text}
                      </span>
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                        topic.frequencyRating === 'Very High'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : topic.frequencyRating === 'High'
                          ? 'bg-orange-50 text-orange-700 border border-orange-200'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}>
                        {topic.frequencyRating} Frequency
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-600">
                      {topic.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                      {topic.formulaSummary}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      onClick={(e) => handleBookmarkToggle(topic.id, e)}
                      title={isBookmarked ? 'Remove from Saved Topics' : 'Save for Revision'}
                      className={`p-2 rounded-xl border transition-colors ${
                        isBookmarked
                          ? 'bg-blue-50 border-blue-200 text-blue-600'
                          : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="w-4 h-4 fill-current" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-500">
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Expanded Deep Dive Section */}
                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-100 space-y-6 bg-slate-50/50">
                    {/* Core Formulas */}
                    <div>
                      <div className="flex items-center space-x-2 text-xs font-bold text-blue-700 uppercase tracking-wider mb-2.5">
                        <Zap className="w-3.5 h-3.5" />
                        <span>Core High-Yield Formulas & Shortcuts</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {topic.coreFormulas.map((formula, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-white border border-slate-200 text-xs font-mono text-slate-800 shadow-2xs leading-relaxed"
                          >
                            <span className="font-bold text-blue-600 mr-2">#{idx + 1}</span>
                            {formula}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Exception Cases & Trap Alerts */}
                    <div>
                      <div className="flex items-center space-x-2 text-xs font-bold text-amber-800 uppercase tracking-wider mb-2.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                        <span>Exam Hall Trap Alerts & Edge Case Failures</span>
                      </div>
                      <div className="space-y-3">
                        {topic.exceptionCases.map((ec, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-2 text-xs"
                          >
                            <div className="font-bold text-amber-950 flex items-center space-x-1.5">
                              <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                              <span>{ec.caseTitle}</span>
                            </div>
                            <p className="text-slate-700 leading-relaxed font-sans">{ec.explanation}</p>
                            <div className="p-2.5 rounded-lg bg-white border border-amber-200 text-amber-900 font-medium">
                              <strong className="text-amber-950">Trap Mitigation: </strong>
                              {ec.trapAlert}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Worked Step-by-Step Example */}
                    <div>
                      <div className="flex items-center space-x-2 text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2.5">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Step-by-Step Worked Example & Shortcut</span>
                      </div>
                      <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-3 text-xs">
                        <div className="font-semibold text-slate-900 bg-slate-50 p-3 rounded-lg border border-slate-100">
                          <strong className="text-slate-500 uppercase text-[10px] block mb-1">Problem Statement:</strong>
                          {topic.workedExample.problem}
                        </div>

                        <div className="space-y-1.5 pl-1">
                          <div className="text-[10px] uppercase font-bold text-slate-400">Solution Steps:</div>
                          {topic.workedExample.solutionSteps.map((step, idx) => (
                            <div key={idx} className="text-slate-600 font-sans leading-relaxed">
                              {step}
                            </div>
                          ))}
                        </div>

                        <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="font-mono text-emerald-700 font-bold">
                            Final Answer: <span className="bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">{topic.workedExample.finalAnswer}</span>
                          </div>
                          {topic.workedExample.trickNote && (
                            <div className="text-[11px] text-slate-500 italic">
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
