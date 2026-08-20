import React, { useState } from 'react';
import { 
  TCS_NQT_2026_BLUEPRINT_SECTIONS, 
  TCS_NQT_CLASSIC_BLUEPRINT_SECTIONS,
  EXAM_HALL_RULES, 
  BAND_ROUTING_INFO,
  PATTERN_COMPARISON_DATA
} from '../data/blueprint';
import { ExamPatternVersion, BlueprintSection } from '../types';
import { 
  Layers, 
  ShieldAlert, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  ExternalLink,
  Award,
  Calculator,
  ChevronRight,
  GitCompare,
  Sparkles,
  ArrowRight,
  Play
} from 'lucide-react';

interface BlueprintViewProps {
  onStartMockWithPattern?: () => void;
}

export const BlueprintView: React.FC<BlueprintViewProps> = ({ onStartMockWithPattern }) => {
  const [activePattern, setActivePattern] = useState<ExamPatternVersion>('new_2026');
  const [showComparisonModal, setShowComparisonModal] = useState<boolean>(false);
  const [selectedSectionId, setSelectedSectionId] = useState<string>('numerical');

  const currentSections: BlueprintSection[] = activePattern === 'new_2026' 
    ? TCS_NQT_2026_BLUEPRINT_SECTIONS 
    : TCS_NQT_CLASSIC_BLUEPRINT_SECTIONS;

  const selectedSection = currentSections.find(s => s.id === selectedSectionId) || currentSections[0];

  const totalQuestions = currentSections.reduce((acc, s) => acc + s.questionCount, 0);
  const totalMinutes = currentSections.reduce((acc, s) => acc + s.timeMinutes, 0);

  return (
    <div className="space-y-6">
      {/* Header Banner Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>Official Exam Pattern Architecture</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              TCS NQT Exam Blueprint & Pattern Selector
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Compare the <strong className="text-slate-900 font-semibold">2026 Updated Pattern (190 Mins)</strong> vs the <strong className="text-slate-900 font-semibold">Classic Pattern (165 Mins)</strong> to tailor your exact preparation strategy.
            </p>
          </div>

          {/* Quick Comparison Trigger */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowComparisonModal(true)}
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all border border-slate-300 shadow-xs"
            >
              <GitCompare className="w-4 h-4 text-blue-600" />
              <span>Compare Patterns Side-by-Side</span>
            </button>
            {onStartMockWithPattern && (
              <button
                onClick={onStartMockWithPattern}
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs shadow-blue-500/20"
              >
                <Play className="w-4 h-4" />
                <span>Launch Mock Test</span>
              </button>
            )}
          </div>
        </div>

        {/* Pattern Selection Switcher */}
        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200">
            <button
              onClick={() => {
                setActivePattern('new_2026');
                setSelectedSectionId('numerical');
              }}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
                activePattern === 'new_2026'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
              <span>2026 Updated Pattern (190 Mins)</span>
            </button>
            <button
              onClick={() => {
                setActivePattern('classic');
                setSelectedSectionId('numerical');
              }}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
                activePattern === 'classic'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
              <span>Classic / Legacy Pattern (165 Mins)</span>
            </button>
          </div>

          <div className="text-xs text-slate-500 font-mono">
            Active view: <span className="font-bold text-slate-800">{activePattern === 'new_2026' ? '2026 Cycle (Part A + B + 3 Coding)' : 'Classic (Part A + Email + 2 Coding)'}</span>
          </div>
        </div>

        {/* Aggregate Stats */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Total Duration</div>
            <div className="text-2xl font-bold text-slate-900 font-mono mt-1">{totalMinutes} Mins</div>
            <div className="text-xs text-blue-600 font-medium mt-0.5">
              {activePattern === 'new_2026' ? '3 Hours 10 Minutes' : '2 Hours 45 Minutes'}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Total Questions</div>
            <div className="text-2xl font-bold text-slate-900 font-mono mt-1">~{totalQuestions}</div>
            <div className="text-xs text-slate-500 mt-0.5">
              {activePattern === 'new_2026' ? '75 MCQs + 3 Coding' : '80 MCQs + 1 Email + 2 Coding'}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Negative Marking</div>
            <div className="text-2xl font-bold text-emerald-600 font-mono mt-1">Zero (0)</div>
            <div className="text-xs text-slate-500 mt-0.5">No penalty for incorrect answers</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Structure</div>
            <div className="text-2xl font-bold text-purple-700 font-mono mt-1">
              {activePattern === 'new_2026' ? 'Part A + B' : 'Foundation + Code'}
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              {activePattern === 'new_2026' ? 'Foundation + Advanced Aptitude' : 'Core Verbal + Email + Hands-on'}
            </div>
          </div>
        </div>
      </div>

      {/* Blueprint Table Card */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {activePattern === 'new_2026' ? '2026 Updated Blueprint' : 'Classic Legacy Blueprint'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Click any section row to inspect the syllabus topics, timing constraints, and scoring weightage
            </p>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 font-mono text-slate-600">
            {currentSections.length} Sections
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-xs uppercase font-bold text-slate-500 tracking-wider">
                <th className="py-3 px-4">Part</th>
                <th className="py-3 px-4">Section Name</th>
                <th className="py-3 px-4 text-center">Questions</th>
                <th className="py-3 px-4 text-center">Time (Mins)</th>
                <th className="py-3 px-4 text-center">Time / Question</th>
                <th className="py-3 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans text-xs sm:text-sm">
              {currentSections.map((sec) => {
                const isSelected = selectedSectionId === sec.id;
                const secPerQ = Math.round((sec.timeMinutes * 60) / sec.questionCount);

                return (
                  <tr 
                    key={sec.id}
                    onClick={() => setSelectedSectionId(sec.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected 
                        ? 'bg-blue-50/80 text-blue-900 font-medium' 
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                        sec.part === 'foundation' 
                          ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                          : 'bg-purple-100 text-purple-800 border border-purple-200'
                      }`}>
                        {sec.part === 'foundation' ? 'Part A: Foundation' : 'Part B: Advanced'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-900">
                      <div className="flex items-center space-x-2">
                        <span>{sec.name}</span>
                        {sec.subsections && (
                          <span className="text-[10px] text-slate-500 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded font-normal">
                            Subsections included
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono font-bold text-slate-900">
                      {sec.questionCount}
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono font-bold text-blue-600">
                      {sec.timeMinutes} min
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono text-xs text-slate-600">
                      {sec.id === 'adv_coding' ? `${Math.round(sec.timeMinutes / sec.questionCount)}m / Problem` : `${secPerQ}s / Q`}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button className="text-xs font-bold text-blue-600 hover:text-blue-700 inline-flex items-center space-x-1">
                        <span>{isSelected ? 'Viewing' : 'Inspect'}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Selected Section Drilldown Card */}
        {selectedSection && (
          <div className="mt-6 p-5 rounded-xl bg-slate-50 border border-slate-200 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  {selectedSection.name} Syllabus & Scope
                </h3>
              </div>
              <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
                {selectedSection.questionCount} Questions | {selectedSection.timeMinutes} Minutes
              </span>
            </div>

            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              {selectedSection.description}
            </p>

            <div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Key Topics Covered:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedSection.keyTopics.map((topic, i) => (
                  <div key={i} className="flex items-start space-x-2 text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Side-by-Side Pattern Comparison Modal / Section */}
      {showComparisonModal && (
        <div className="fixed inset-0 bg-slate-950/70 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-blue-50 text-blue-700 border border-blue-200">
                  <GitCompare className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    TCS NQT Pattern Comparison (New 2026 vs Classic)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Understand the exact structural and timing shifts between exam generations
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowComparisonModal(false)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 uppercase font-bold text-xs">
                    <th className="py-3 px-4">Evaluation Dimension</th>
                    <th className="py-3 px-4 bg-blue-50/50 text-blue-900 border-x border-blue-100">
                      2026 Updated Pattern (190 Mins)
                    </th>
                    <th className="py-3 px-4 bg-amber-50/50 text-amber-900 border-r border-amber-100">
                      Classic / Old Pattern (165 Mins)
                    </th>
                    <th className="py-3 px-4">Strategic Impact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-sans">
                  {PATTERN_COMPARISON_DATA.features.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50">
                      <td className="py-3 px-4 font-semibold text-slate-900">
                        {item.feature}
                      </td>
                      <td className="py-3 px-4 bg-blue-50/20 text-blue-950 font-medium border-x border-blue-100">
                        {item.updated2026}
                      </td>
                      <td className="py-3 px-4 bg-amber-50/20 text-amber-950 font-medium border-r border-amber-100">
                        {item.classicOld}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600">
                        {item.highlight}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-end space-x-3">
              <button
                onClick={() => setShowComparisonModal(false)}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold"
              >
                Close Comparison
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Non-Negotiable Exam Rules List */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-700">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Non-Negotiable TCS iON Exam Hall Rules</h2>
            <p className="text-xs text-slate-500">
              Direct implementation specifications enforced by the official exam engine
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EXAM_HALL_RULES.map((rule) => {
            const isCritical = rule.severity === 'critical';
            const isStrict = rule.severity === 'strict';

            return (
              <div 
                key={rule.id}
                className={`p-4 rounded-xl border transition-all ${
                  isCritical 
                    ? 'bg-rose-50/50 border-rose-200' 
                    : isStrict 
                    ? 'bg-amber-50/50 border-amber-200' 
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center space-x-2">
                    <span>{rule.title}</span>
                  </h3>
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded font-mono ${
                    isCritical 
                      ? 'bg-rose-100 text-rose-700 border border-rose-200' 
                      : isStrict 
                      ? 'bg-amber-100 text-amber-700 border border-amber-200' 
                      : 'bg-slate-200 text-slate-700'
                  }`}>
                    {rule.severity}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {rule.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cadre & Band Routing Matrix */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 rounded-lg bg-blue-50 border border-blue-200 text-blue-700">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Cadre Routing & Evaluation Matrix</h2>
            <p className="text-xs text-slate-500">
              Understanding how performance across Part A and Part B maps to Ninja, Digital, and Prime offers
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {BAND_ROUTING_INFO.bands.map((band, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">{band.name}</h3>
                  <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    {band.typicalPackage}
                  </span>
                </div>

                <div className="text-xs font-semibold text-slate-700 mb-2">
                  Focus: {band.focus}
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {band.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 text-[11px] text-slate-600">
                <span className="font-bold text-slate-700">Key Criteria: </span>
                {band.evaluationCriteria}
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer Callout */}
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start space-x-3 text-xs text-amber-900">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Official Disclaimer: </span>
            {BAND_ROUTING_INFO.disclaimer}
          </div>
        </div>
      </section>
    </div>
  );
};

