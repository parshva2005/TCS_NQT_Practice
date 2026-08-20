import React from 'react';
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
  Target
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
  const latestAttempt = mockAttempts.length > 0 ? mockAttempts[0] : null;

  const handleClearHistory = () => {
    if (confirm('Are you sure you want to clear your past mock test history?')) {
      clearStoredMockAttempts();
      onRefreshAttempts();
    }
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
          <div className="text-xs text-slate-500 font-medium mt-1">All 82 Questions Mandatory</div>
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
                    <td className="py-3 px-3 font-semibold text-slate-900">Reasoning Ability</td>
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
                    <td className="py-3 px-3 font-semibold text-slate-900">Verbal Ability</td>
                    <td className="py-3 px-3 text-center font-mono font-bold">20 Qs</td>
                    <td className="py-3 px-3 text-center font-mono text-blue-600 font-bold">25 min</td>
                    <td className="py-3 px-3 text-right text-slate-500 text-xs">Ninja Core</td>
                  </tr>
                  <tr className="hover:bg-slate-50/70">
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200 text-xs font-bold">
                        Part B
                      </span>
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-900">Advanced Quant + Reasoning</td>
                    <td className="py-3 px-3 text-center font-mono font-bold">20 Qs</td>
                    <td className="py-3 px-3 text-center font-mono text-purple-600 font-bold">25 min</td>
                    <td className="py-3 px-3 text-right text-purple-700 font-bold text-xs">Digital / Prime</td>
                  </tr>
                  <tr className="hover:bg-slate-50/70">
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200 text-xs font-bold">
                        Part B
                      </span>
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-900">Advanced Coding (3 Problems)</td>
                    <td className="py-3 px-3 text-center font-mono font-bold">3 Tasks</td>
                    <td className="py-3 px-3 text-center font-mono text-purple-600 font-bold">90 min</td>
                    <td className="py-3 px-3 text-right text-purple-700 font-bold text-xs">Prime (3/3 Solved)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Non-Negotiable Rules Highlight */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
            <div className="flex items-center space-x-2.5 mb-4">
              <ShieldAlert className="w-5 h-5 text-amber-600" />
              <h3 className="font-bold text-base text-slate-900">Strict TCS iON Exam Engine Constraints</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center space-x-2 text-rose-700 text-xs font-bold uppercase tracking-wider mb-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Tab-Switch Termination</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Switching windows or opening inspection tools triggers immediate session abort.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center space-x-2 text-amber-700 text-xs font-bold uppercase tracking-wider mb-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Forward-Only Flow</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Submitted questions lock permanently. There is NO back button in the exam.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center space-x-2 text-blue-700 text-xs font-bold uppercase tracking-wider mb-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Independent Timers</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Unused minutes do not rollover to subsequent test sections.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center space-x-2 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-1">
                  <Award className="w-3.5 h-3.5" />
                  <span>Foundation Gating</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Part A score gates qualification before Part B is evaluated for Prime.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1-Column Actions & History */}
        <div className="space-y-6">
          {/* Royal Blue Callout Card */}
          <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-lg shadow-blue-500/20">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase font-bold tracking-widest text-blue-200">Simulated Hall</span>
              <div className="w-8 h-8 rounded-full bg-blue-500/40 flex items-center justify-center">
                <Play className="w-4 h-4 fill-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2">Rule-Accurate TCS NQT Simulator</h3>
            <p className="text-xs text-blue-100 leading-relaxed mb-6">
              Experience the exact test environment: 190-minute timed sections, locked forward navigation, multi-language coding IDE, and active proctor detection.
            </p>
            <button
              onClick={onStartMock}
              className="w-full py-3 bg-white text-blue-600 hover:bg-blue-50 rounded-xl font-bold text-sm shadow-md transition-all active:scale-[0.98] flex items-center justify-center space-x-2"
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
                  <div className="text-[11px] text-slate-500">100% Topics + Exceptions</div>
                </div>
              </div>
              <ChevronRightIcon className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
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
                <button
                  onClick={handleClearHistory}
                  className="text-[11px] text-slate-400 hover:text-rose-600 flex items-center space-x-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            {mockAttempts.length === 0 ? (
              <div className="text-center py-6 px-2 rounded-xl bg-slate-50 border border-dashed border-slate-200">
                <Clock className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-700">No Attempts Recorded</p>
                <p className="text-[11px] text-slate-500 mt-0.5 mb-3">Complete a mock test to track performance</p>
                <button
                  onClick={onStartMock}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-xs"
                >
                  Take Mock Test
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {mockAttempts.slice(0, 3).map((attempt, index) => {
                  const dateStr = new Date(attempt.timestamp).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric'
                  });

                  return (
                    <div 
                      key={attempt.id || index}
                      className={`p-3 rounded-xl border transition-all ${
                        attempt.isTerminated
                          ? 'bg-rose-50/60 border-rose-200 text-rose-900'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <div className="font-bold text-slate-900">
                          Attempt #{mockAttempts.length - index}
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          attempt.isTerminated
                            ? 'bg-rose-100 text-rose-700'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {attempt.isTerminated ? 'Terminated' : `${attempt.percentage}%`}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1">
                        <span>{dateStr} • {Math.floor(attempt.timeTakenSec / 60)}m duration</span>
                        <span className="font-mono font-bold text-slate-700">
                          {attempt.totalScore}/{attempt.maxScore}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

function ChevronRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  );
}

