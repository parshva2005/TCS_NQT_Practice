import React, { useState } from 'react';
import { 
  Play, 
  BookOpen, 
  CheckSquare, 
  ShieldAlert, 
  Award, 
  Clock, 
  Layers, 
  TrendingUp, 
  AlertTriangle,
  History,
  RotateCcw,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Code2,
  Compass,
  Zap,
  Target,
  BookmarkCheck,
  ChevronRight as ChevronRightIcon
} from 'lucide-react';
import { MockAttempt } from '../types';
import { clearStoredMockAttempts } from '../utils/storage';
import { ActiveTab } from './Navbar';

interface DashboardViewProps {
  mockAttempts: MockAttempt[];
  onStartMock: () => void;
  onNavigateTab: (tab: ActiveTab) => void;
  onRefreshAttempts: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  mockAttempts,
  onStartMock,
  onNavigateTab,
  onRefreshAttempts
}) => {
  const [showClearConfirm, setShowClearConfirm] = useState<boolean>(false);
  const latestAttempt = mockAttempts.length > 0 ? mockAttempts[0] : null;

  const handleClearHistory = () => {
    clearStoredMockAttempts();
    onRefreshAttempts();
    setShowClearConfirm(false);
  };

  return (
    <div className="space-y-6">
      {/* Top 3 Metric Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs uppercase font-bold tracking-wider">Exam Architecture</span>
            <Layers className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono">190 Mins</div>
          <div className="text-xs text-slate-500 font-medium mt-1">Part A (75m) + Part B (115m)</div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-blue-600 h-full w-[65%] rounded-full"></div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs uppercase font-bold tracking-wider">Target Cadres</span>
            <Award className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono">Prime & Digital</div>
          <div className="text-xs text-slate-500 font-medium mt-1">₹7.0 LPA – ₹11.5 LPA Package</div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-emerald-500 h-full w-[85%] rounded-full"></div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs uppercase font-bold tracking-wider">Marking Scheme</span>
            <Target className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-purple-700 font-mono">0 Negatives</div>
          <div className="text-xs text-slate-500 font-medium mt-1">All Questions Mandatory</div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-purple-600 h-full w-full rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Column + Right Column */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2-Column Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Pattern Breakdown Table Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h3 className="font-bold text-base text-slate-900">TCS NQT 2026 Structure Summary</h3>
                <p className="text-xs text-slate-500 mt-0.5">Section distribution, question counts, and duration</p>
              </div>
              <button
                onClick={() => onNavigateTab('blueprint')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 self-start sm:self-auto"
              >
                <span>Full Blueprint</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/70 text-slate-500 text-xs font-bold uppercase tracking-wider">
                    <th className="py-2.5 px-3">Part</th>
                    <th className="py-2.5 px-3">Section</th>
                    <th className="py-2.5 px-3 text-center">Questions</th>
                    <th className="py-2.5 px-3 text-center">Time</th>
                    <th className="py-2.5 px-3 text-right">Cadre Gate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700 text-xs sm:text-sm">
                  <tr className="hover:bg-slate-50/70">
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold">
                        Part A
                      </span>
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-900">Numerical Ability</td>
                    <td className="py-3 px-3 text-center font-mono font-bold">20 Qs</td>
                    <td className="py-3 px-3 text-center font-mono text-blue-600 font-bold">25 min</td>
                    <td className="py-3 px-3 text-right text-slate-500 text-xs">Ninja Core</td>
                  </tr>
                  <tr className="hover:bg-slate-50/70">
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold">
                        Part A
                      </span>
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-900">Verbal Ability & Recall</td>
                    <td className="py-3 px-3 text-center font-mono font-bold">25 Qs</td>
                    <td className="py-3 px-3 text-center font-mono text-blue-600 font-bold">25 min</td>
                    <td className="py-3 px-3 text-right text-slate-500 text-xs">Ninja Core</td>
                  </tr>
                  <tr className="hover:bg-slate-50/70">
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold">
                        Part A
                      </span>
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-900">Reasoning Ability</td>
                    <td className="py-3 px-3 text-center font-mono font-bold">20 Qs</td>
                    <td className="py-3 px-3 text-center font-mono text-blue-600 font-bold">25 min</td>
                    <td className="py-3 px-3 text-right text-slate-500 text-xs">Ninja Core</td>
                  </tr>
                  <tr className="hover:bg-purple-50/40 bg-purple-50/20">
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-700 border border-purple-200 text-xs font-bold">
                        Part B
                      </span>
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-900">Advanced Aptitude</td>
                    <td className="py-3 px-3 text-center font-mono font-bold">10 Qs</td>
                    <td className="py-3 px-3 text-center font-mono text-purple-600 font-bold">15 min</td>
                    <td className="py-3 px-3 text-right text-purple-700 text-xs font-semibold">Digital Gate</td>
                  </tr>
                  <tr className="hover:bg-purple-50/40 bg-purple-50/20">
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-700 border border-purple-200 text-xs font-bold">
                        Part B
                      </span>
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-900">Advanced Coding</td>
                    <td className="py-3 px-3 text-center font-mono font-bold">3 Qs</td>
                    <td className="py-3 px-3 text-center font-mono text-purple-600 font-bold">90 min</td>
                    <td className="py-3 px-3 text-right text-purple-700 text-xs font-semibold">Prime & Digital Gate</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Critical Hall Rules Alert Banner */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 relative overflow-hidden border border-slate-800 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-xl">
                <div className="flex items-center space-x-2 text-rose-400 text-xs font-bold uppercase tracking-wider">
                  <ShieldAlert className="w-4 h-4" />
                  <span>iON Anti-Cheat Rules & Proctoring</span>
                </div>
                <h4 className="text-lg font-bold text-white">
                  Zero Tolerance for Window Switches & Clipboard Operations
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  The TCS iON exam engine locks mouse movement, fullscreen status, and terminates exams on any external window blur or tab shift.
                </p>
              </div>

              <button
                onClick={onStartMock}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md shadow-blue-600/30 whitespace-nowrap"
              >
                Launch Mock Exam
              </button>
            </div>
          </div>
        </div>

        {/* Right 1-Column Content */}
        <div className="space-y-6">
          {/* Quick Mock Launch Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900">Exam Hall Simulator</h4>
                <p className="text-xs text-slate-500">Realistic compiler & timers</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Test with sectional timers, non-revisitable forward flow, and 4-language code execution.
            </p>

            <button
              onClick={onStartMock}
              className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-600/20"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Start Full Simulation</span>
            </button>
          </div>

          {/* Quick Practice & Formula Navigation */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-3">
            <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Fast Drill Access</h4>
            
            <button
              onClick={() => onNavigateTab('topics')}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors text-left group"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-blue-100 text-blue-700">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    Formula & Trap Library
                  </div>
                  <div className="text-[11px] text-slate-500">Pattern-specific formulas + Traps</div>
                </div>
              </div>
              <ChevronRightIcon className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
            </button>

            <button
              onClick={() => onNavigateTab('saved')}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors text-left group"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-purple-100 text-purple-700">
                  <BookmarkCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-purple-700 transition-colors">
                    Saved Topics & Flashcards
                  </div>
                  <div className="text-[11px] text-slate-500">Focused revision & quiz drill</div>
                </div>
              </div>
              <ChevronRightIcon className="w-4 h-4 text-slate-400 group-hover:text-purple-700" />
            </button>

            <button
              onClick={() => onNavigateTab('practice')}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors text-left group"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-700">
                  <CheckSquare className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    50-Question Practice Bank
                  </div>
                  <div className="text-[11px] text-slate-500">Untimed MCQs + Explanations</div>
                </div>
              </div>
              <ChevronRightIcon className="w-4 h-4 text-slate-400 group-hover:text-emerald-700" />
            </button>
          </div>

          {/* Recent Mock Attempts History Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <History className="w-4 h-4 text-slate-500" />
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Attempt History</h4>
              </div>
              {mockAttempts.length > 0 && (
                <div>
                  {showClearConfirm ? (
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={handleClearHistory}
                        className="text-[10px] bg-rose-600 text-white font-bold px-2 py-0.5 rounded hover:bg-rose-700"
                      >
                        Confirm Clear
                      </button>
                      <button
                        onClick={() => setShowClearConfirm(false)}
                        className="text-[10px] text-slate-500 px-1 hover:text-slate-800"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowClearConfirm(true)}
                      className="text-[11px] text-slate-400 hover:text-rose-600 flex items-center space-x-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {mockAttempts.length === 0 ? (
              <div className="text-center py-6 px-2 rounded-xl bg-slate-50 border border-dashed border-slate-200">
                <Clock className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-700">No Attempts Recorded</p>
                <p className="text-[11px] text-slate-500 mt-0.5 mb-3">Complete a mock test to track performance</p>
                <button
                  onClick={onStartMock}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors"
                >
                  Take First Mock
                </button>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-60 overflow-y-auto">
                {mockAttempts.map((attempt) => (
                  <div
                    key={attempt.id}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="font-bold text-slate-900 font-mono">
                          {attempt.totalScore} / {attempt.maxScore}
                        </span>
                        <span className="text-blue-600 font-semibold">({attempt.percentage}%)</span>
                        <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 font-mono font-bold">
                          {attempt.patternVersion === 'new_2026' ? '2026' : 'Classic'}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        {new Date(attempt.timestamp).toLocaleDateString()} at {new Date(attempt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>

                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      attempt.isTerminated
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : attempt.percentage >= 65
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {attempt.isTerminated ? 'Terminated' : attempt.percentage >= 65 ? 'Qualified' : 'Foundation'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
