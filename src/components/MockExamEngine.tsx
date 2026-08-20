import React, { useState, useEffect, useRef } from 'react';
import { 
  TCS_NQT_2026_BLUEPRINT_SECTIONS,
  TCS_NQT_CLASSIC_BLUEPRINT_SECTIONS,
  EXAM_HALL_RULES, 
  BAND_ROUTING_INFO 
} from '../data/blueprint';
import { generateMockExamPayload } from '../data/mockQuestions';
import { 
  Question, 
  ExamSectionId, 
  MockAttempt, 
  SectionScore,
  ExamPatternVersion,
  BlueprintSection
} from '../types';
import { 
  saveMockAttempt 
} from '../utils/storage';
import { 
  executeCodeSimulator, 
  CodeExecutionResult 
} from '../utils/codeRunner';
import { 
  Clock, 
  AlertTriangle, 
  ShieldAlert, 
  Play, 
  CheckCircle2, 
  XCircle, 
  Code2, 
  Award, 
  ArrowRight, 
  RotateCcw, 
  Lock, 
  Send,
  Terminal,
  FileText,
  Calculator,
  Eye,
  Check,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Sparkles,
  HelpCircle,
  Layers,
  X,
  Maximize2,
  Minimize2,
  Hash
} from 'lucide-react';

interface MockExamEngineProps {
  onExit: () => void;
}

type ExamState = 'pre_instructions' | 'in_progress' | 'terminated' | 'results';

export const MockExamEngine: React.FC<MockExamEngineProps> = ({ onExit }) => {
  // Pattern selection
  const [selectedPattern, setSelectedPattern] = useState<ExamPatternVersion>('new_2026');
  const [showPatternComparison, setShowPatternComparison] = useState<boolean>(false);
  
  const [examState, setExamState] = useState<ExamState>('pre_instructions');
  const [rulesAgreed, setRulesAgreed] = useState<boolean>(false);
  const [proctorAgreed, setProctorAgreed] = useState<boolean>(false);
  const [clipboardWarning, setClipboardWarning] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Dynamic Exam Payload
  const [examSections, setExamSections] = useState<BlueprintSection[]>(TCS_NQT_2026_BLUEPRINT_SECTIONS);
  const [examQuestionsBySection, setExamQuestionsBySection] = useState<Record<ExamSectionId, Question[]>>({} as Record<ExamSectionId, Question[]>);

  // Section & Question state
  const [currentSectionIndex, setCurrentSectionIndex] = useState<number>(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [writtenTextAnswer, setWrittenTextAnswer] = useState<string>('');

  // 2026 Passage Recall 30s Read / 90s Write Phase States
  const [passageRecallPhase, setPassageRecallPhase] = useState<'reading' | 'writing'>('reading');
  const [passageRecallReadTimeLeft, setPassageRecallReadTimeLeft] = useState<number>(30);

  // Coding State
  const [codingLanguage, setCodingLanguage] = useState<'python' | 'cpp' | 'java' | 'c'>('python');
  const [codeEditorText, setCodeEditorText] = useState<string>('');
  const [customInputText, setCustomInputText] = useState<string>('');
  const [activeCodeTab, setActiveCodeTab] = useState<'testcases' | 'custom_input'>('testcases');
  const [executionResult, setExecutionResult] = useState<CodeExecutionResult | null>(null);
  const [isExecutingCode, setIsExecutingCode] = useState<boolean>(false);

  // Scientific Calculator Modal
  const [showCalculator, setShowCalculator] = useState<boolean>(false);
  const [calcDisplay, setCalcDisplay] = useState<string>('0');
  const [calcMemory, setCalcMemory] = useState<number>(0);

  // Answers and Timer Tracking
  const [userAnswers, setUserAnswers] = useState<Record<string, { answer: any; isCorrect: boolean; timeTakenSec: number }>>({});
  const [sectionTimeLeft, setSectionTimeLeft] = useState<number>(25 * 60);
  const [sectionTimeSpent, setSectionTimeSpent] = useState<Record<ExamSectionId, number>>({
    numerical: 0,
    verbal: 0,
    reasoning: 0,
    adv_aptitude: 0,
    adv_coding: 0
  });

  const [terminationReason, setTerminationReason] = useState<string>('');
  const [finalAttemptData, setFinalAttemptData] = useState<MockAttempt | null>(null);
  const [expandedReviewQuestionId, setExpandedReviewQuestionId] = useState<string | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const totalExamStartTimeRef = useRef<number>(Date.now());
  const questionStartTimeRef = useRef<number>(Date.now());

  const currentSection = examSections[currentSectionIndex] || examSections[0];
  const currentSectionQuestions = (examQuestionsBySection[currentSection?.id] || []);
  const currentQuestion: Question | undefined = currentSectionQuestions[currentQuestionIndex];

  // Prevent clipboard copy/cut/paste
  const triggerClipboardBlock = (e: React.ClipboardEvent | Event) => {
    e.preventDefault();
    setClipboardWarning('Clipboard operations (Copy, Cut, Paste) are strictly disabled during the exam.');
    setTimeout(() => setClipboardWarning(null), 3500);
  };

  // Set initial code template whenever question or language changes
  useEffect(() => {
    if (currentQuestion?.type === 'coding' && currentQuestion.codeTemplates) {
      setCodeEditorText(currentQuestion.codeTemplates[codingLanguage] || '');
      setExecutionResult(null);
      setCustomInputText(currentQuestion.testCases?.[0]?.input || '');
    } else if (currentQuestion?.type === 'passage_recall' || currentQuestion?.type === 'email') {
      setWrittenTextAnswer('');
    }
  }, [currentQuestion, codingLanguage]);

  // Reset answer selection on question change
  useEffect(() => {
    setSelectedOption(null);
    setWrittenTextAnswer('');
    setPassageRecallPhase('reading');
    setPassageRecallReadTimeLeft(30);
    questionStartTimeRef.current = Date.now();
  }, [currentQuestionIndex, currentSectionIndex]);

  // Passage Recall 30-Second Reading Countdown Effect
  useEffect(() => {
    if (examState !== 'in_progress' || currentQuestion?.type !== 'passage_recall' || passageRecallPhase !== 'reading') return;

    const prTimer = setInterval(() => {
      setPassageRecallReadTimeLeft(prev => {
        if (prev <= 1) {
          setPassageRecallPhase('writing');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(prTimer);
  }, [examState, currentQuestion, passageRecallPhase]);

  // Page Visibility API Anti-Cheat Listener
  useEffect(() => {
    if (examState !== 'in_progress') return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        handleDisqualify('Tab / window switch detected. Exam automatically terminated per TCS iON proctoring regulations.');
      }
    };

    const handleWindowBlur = () => {
      handleDisqualify('Browser window lost focus. Exam automatically terminated.');
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [examState]);

  // Fullscreen state listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleToggleFullscreen = () => {
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(() => {});
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        }
      }
    } catch {
      // Ignore fullscreen API restrictions if running inside an iframe
    }
  };

  // Section Countdown Timer
  useEffect(() => {
    if (examState !== 'in_progress' || !currentSection) return;

    // Set initial section timer in seconds
    const sectionMinutes = currentSection.timeMinutes || 25;
    setSectionTimeLeft(sectionMinutes * 60);

    timerRef.current = setInterval(() => {
      setSectionTimeLeft(prev => {
        if (prev <= 1) {
          // Time expired for this section! Auto-advance
          advanceSection(true);
          return 0;
        }
        return prev - 1;
      });

      setSectionTimeSpent(prev => ({
        ...prev,
        [currentSection.id]: (prev[currentSection.id] || 0) + 1
      }));
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentSectionIndex, examState]);

  // Handle Disqualification
  const handleDisqualify = (reason: string) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setTerminationReason(reason);
    setExamState('terminated');

    const maxScore = calculateMaxScore();
    const attempt: MockAttempt = {
      id: `attempt_${Date.now()}`,
      timestamp: Date.now(),
      patternVersion: selectedPattern,
      totalScore: 0,
      maxScore,
      percentage: 0,
      foundationScore: { correct: 0, total: selectedPattern === 'classic' ? 80 : 65 },
      advancedScore: { correct: 0, total: selectedPattern === 'classic' ? 20 : 40 },
      sectionScores: generateSectionScores(),
      isTerminated: true,
      terminatedReason: reason,
      timeTakenSec: Math.round((Date.now() - totalExamStartTimeRef.current) / 1000),
      userAnswers
    };

    saveMockAttempt(attempt);
    setFinalAttemptData(attempt);
  };

  const calculateMaxScore = () => {
    return examSections.reduce((acc, sec) => acc + (sec.id === 'adv_coding' ? sec.questionCount * 10 : sec.questionCount), 0);
  };

  const generateSectionScores = (): Record<ExamSectionId, SectionScore> => {
    const res = {} as Record<ExamSectionId, SectionScore>;

    examSections.forEach(sec => {
      let correct = 0;
      const questionsForSec = examQuestionsBySection[sec.id] || [];
      const total = questionsForSec.length || sec.questionCount;

      questionsForSec.forEach(q => {
        if (userAnswers[q.id]?.isCorrect) {
          correct += sec.id === 'adv_coding' ? 10 : 1;
        }
      });

      const maxSecScore = sec.id === 'adv_coding' ? total * 10 : total;
      res[sec.id] = {
        sectionId: sec.id,
        sectionName: sec.name,
        correct,
        total: maxSecScore,
        timeSpentSec: sectionTimeSpent[sec.id] || 0,
        maxTimeSec: sec.timeMinutes * 60,
        accuracy: maxSecScore > 0 ? Math.round((correct / maxSecScore) * 100) : 0
      };
    });

    return res;
  };

  // Submit current answer and advance to next question
  const handleSubmitAndNext = () => {
    if (!currentQuestion) return;

    const timeSpent = Math.round((Date.now() - questionStartTimeRef.current) / 1000);

    if (currentQuestion.type === 'coding') {
      // Evaluate coding question against test cases
      const result = executeCodeSimulator(codingLanguage, codeEditorText, undefined, currentQuestion.testCases);
      const isCorrect = result.passed;
      setUserAnswers(prev => ({
        ...prev,
        [currentQuestion.id]: { answer: codeEditorText, isCorrect, timeTakenSec: timeSpent }
      }));
    } else if (currentQuestion.type === 'passage_recall' || currentQuestion.type === 'email') {
      // Writing tasks: evaluate word count and keywords
      const words = writtenTextAnswer.trim().split(/\s+/).filter(Boolean);
      const wordCount = words.length;
      let isCorrect = wordCount >= (currentQuestion.minWords || 30);
      if (currentQuestion.requiredKeywords && currentQuestion.requiredKeywords.length > 0) {
        const matches = currentQuestion.requiredKeywords.filter(kw => 
          writtenTextAnswer.toLowerCase().includes(kw.toLowerCase())
        );
        isCorrect = isCorrect && (matches.length >= Math.ceil(currentQuestion.requiredKeywords.length / 2));
      }
      setUserAnswers(prev => ({
        ...prev,
        [currentQuestion.id]: { answer: writtenTextAnswer, isCorrect, timeTakenSec: timeSpent }
      }));
    } else if (currentQuestion.type === 'fill_in_the_blank') {
      // Fill-in-the-blank / Numerical Type-In
      const userAns = writtenTextAnswer.trim().toLowerCase();
      let isCorrect = false;

      if (Array.isArray(currentQuestion.correctBlankAnswer)) {
        isCorrect = currentQuestion.correctBlankAnswer.some(ans => {
          const cleanAns = ans.trim().toLowerCase();
          if (cleanAns === userAns) return true;
          // Also try comparing numerical equivalence (e.g. 58.32 vs 58.320)
          const numUser = parseFloat(userAns);
          const numTarget = parseFloat(cleanAns);
          if (!isNaN(numUser) && !isNaN(numTarget) && Math.abs(numUser - numTarget) < 0.001) {
            return true;
          }
          return false;
        });
      } else if (typeof currentQuestion.correctBlankAnswer === 'string') {
        const cleanAns = currentQuestion.correctBlankAnswer.trim().toLowerCase();
        isCorrect = cleanAns === userAns;
        if (!isCorrect) {
          const numUser = parseFloat(userAns);
          const numTarget = parseFloat(cleanAns);
          if (!isNaN(numUser) && !isNaN(numTarget) && Math.abs(numUser - numTarget) < 0.001) {
            isCorrect = true;
          }
        }
      } else if (typeof currentQuestion.correctBlankAnswer === 'number') {
        const numUser = parseFloat(userAns);
        isCorrect = !isNaN(numUser) && Math.abs(numUser - currentQuestion.correctBlankAnswer) < 0.001;
      }

      setUserAnswers(prev => ({
        ...prev,
        [currentQuestion.id]: { answer: writtenTextAnswer.trim(), isCorrect, timeTakenSec: timeSpent }
      }));
    } else {
      // MCQ
      if (selectedOption === null) return;
      const isCorrect = currentQuestion.correctAnswerIndex === selectedOption;
      setUserAnswers(prev => ({
        ...prev,
        [currentQuestion.id]: { answer: selectedOption, isCorrect, timeTakenSec: timeSpent }
      }));
    }

    // Advance to next question or section
    if (currentQuestionIndex < currentSectionQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      advanceSection(false);
    }
  };

  // Run code against test cases or custom input
  const handleRunCode = () => {
    if (!currentQuestion) return;
    setIsExecutingCode(true);
    setTimeout(() => {
      const customInp = activeCodeTab === 'custom_input' ? customInputText : undefined;
      const res = executeCodeSimulator(codingLanguage, codeEditorText, customInp, currentQuestion.testCases);
      setExecutionResult(res);
      setIsExecutingCode(false);
    }, 500);
  };

  // Advance to next section or finish exam
  const advanceSection = (isTimeout: boolean) => {
    if (currentSectionIndex < examSections.length - 1) {
      setCurrentSectionIndex(prev => prev + 1);
      setCurrentQuestionIndex(0);
      setSelectedOption(null);
      setWrittenTextAnswer('');
    } else {
      finishExam();
    }
  };

  // Finish exam and record score
  const finishExam = () => {
    if (timerRef.current) clearInterval(timerRef.current);

    const scores = generateSectionScores();
    let totalScore = 0;
    let maxScore = 0;
    let foundCorrect = 0;
    let foundTotal = 0;
    let advCorrect = 0;
    let advTotal = 0;

    (Object.values(scores) as SectionScore[]).forEach(s => {
      totalScore += s.correct;
      maxScore += s.total;
      if (s.sectionId === 'numerical' || s.sectionId === 'verbal' || s.sectionId === 'reasoning') {
        foundCorrect += s.correct;
        foundTotal += s.total;
      } else {
        advCorrect += s.correct;
        advTotal += s.total;
      }
    });

    const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

    const attempt: MockAttempt = {
      id: `attempt_${Date.now()}`,
      timestamp: Date.now(),
      patternVersion: selectedPattern,
      totalScore,
      maxScore,
      percentage,
      foundationScore: { correct: foundCorrect, total: foundTotal },
      advancedScore: { correct: advCorrect, total: advTotal },
      sectionScores: scores,
      isTerminated: false,
      timeTakenSec: Math.round((Date.now() - totalExamStartTimeRef.current) / 1000),
      userAnswers
    };

    saveMockAttempt(attempt);
    setFinalAttemptData(attempt);
    setExamState('results');
  };

  const handleStartExam = () => {
    // Attempt entering Fullscreen Mode on exam start
    try {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } catch {
      // Graceful fallback for sandboxed environments
    }

    // Generate fresh non-repeating mock exam payload based on selected pattern
    const payload = generateMockExamPayload(selectedPattern);
    const sections = selectedPattern === 'classic' ? TCS_NQT_CLASSIC_BLUEPRINT_SECTIONS : TCS_NQT_2026_BLUEPRINT_SECTIONS;
    setExamSections(sections);
    setExamQuestionsBySection(payload);

    setExamState('in_progress');
    totalExamStartTimeRef.current = Date.now();
    questionStartTimeRef.current = Date.now();
    setCurrentSectionIndex(0);
    setCurrentQuestionIndex(0);
  };

  // Calculator button handler
  const handleCalcButton = (val: string) => {
    if (val === 'C') {
      setCalcDisplay('0');
    } else if (val === '=') {
      try {
        const sanitized = calcDisplay.replace(/×/g, '*').replace(/÷/g, '/');
        // Simple safe evaluation
        const result = Function(`'use strict'; return (${sanitized})`)();
        setCalcDisplay(String(Number(result.toFixed(6))));
      } catch (err) {
        setCalcDisplay('Error');
      }
    } else if (val === 'sqrt') {
      try {
        const num = parseFloat(calcDisplay);
        setCalcDisplay(String(Math.sqrt(num)));
      } catch {
        setCalcDisplay('Error');
      }
    } else if (val === 'MC') {
      setCalcMemory(0);
    } else if (val === 'MR') {
      setCalcDisplay(String(calcMemory));
    } else if (val === 'M+') {
      setCalcMemory(prev => prev + (parseFloat(calcDisplay) || 0));
    } else {
      if (calcDisplay === '0' || calcDisplay === 'Error') {
        setCalcDisplay(val);
      } else {
        setCalcDisplay(prev => prev + val);
      }
    }
  };

  // Helper formatting for seconds to MM:SS
  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // ==========================================
  // VIEW 1: PRE-INSTRUCTIONS & PATTERN CHOOSER
  // ==========================================
  if (examState === 'pre_instructions') {
    const is2026 = selectedPattern === 'new_2026';

    return (
      <div className="max-w-4xl mx-auto space-y-6 pb-16">
        {/* Pattern Comparison Modal */}
        {showPatternComparison && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full p-6 space-y-5 shadow-2xl animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <Layers className="w-5 h-5 text-blue-600" />
                  <h3 className="text-base font-bold text-slate-900">TCS NQT Pattern Comparison</h3>
                </div>
                <button 
                  onClick={() => setShowPatternComparison(false)}
                  className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase font-bold text-[10px]">
                      <th className="p-2.5">Attribute</th>
                      <th className="p-2.5 text-blue-700">Updated 2026 Pattern</th>
                      <th className="p-2.5 text-slate-700">Classic Pattern</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-2.5 font-semibold text-slate-800">Total Duration</td>
                      <td className="p-2.5 font-bold text-emerald-700">190 Minutes (3h 10m)</td>
                      <td className="p-2.5 text-slate-600">165 Minutes (2h 45m)</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-semibold text-slate-800">Coding Weightage</td>
                      <td className="p-2.5 font-bold text-blue-700">3 Problems (90 Mins total)</td>
                      <td className="p-2.5 text-slate-600">2 Problems (45 Mins total)</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-semibold text-slate-800">Verbal Section</td>
                      <td className="p-2.5 text-slate-700">25 MCQs + Passage Recall</td>
                      <td className="p-2.5 text-slate-600">24 MCQs + Email Writing</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-semibold text-slate-800">Part B Advanced Cadre</td>
                      <td className="p-2.5 text-emerald-700 font-bold">Dedicated Adv Aptitude (10 Qs, 15m) + 3 Coding</td>
                      <td className="p-2.5 text-slate-600">Advanced Quant + 2 Coding</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-semibold text-slate-800">Negative Marking</td>
                      <td className="p-2.5 text-slate-700 font-semibold">Zero Negative (All sections)</td>
                      <td className="p-2.5 text-slate-700">Zero Negative</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setShowPatternComparison(false)}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700"
                >
                  Close & Select Pattern
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                TCS iON NQT Mock Test Simulator
              </h1>
              <p className="text-xs text-slate-500">
                Exam hall console simulation with real compiler & proctoring restrictions
              </p>
            </div>
          </div>

          {/* Pattern Version Selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs uppercase font-bold text-slate-700 tracking-wider">
                Select Exam Pattern Version:
              </label>
              <button
                type="button"
                onClick={() => setShowPatternComparison(true)}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center space-x-1"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Compare Pattern Differences</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Option 1: 2026 Updated */}
              <div 
                onClick={() => setSelectedPattern('new_2026')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  is2026 
                    ? 'border-blue-600 bg-blue-50/40 shadow-xs' 
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      is2026 ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300'
                    }`}>
                      {is2026 && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                    <span className="font-bold text-sm text-slate-900">Updated 2026 Pattern</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 uppercase">
                    Official 2026
                  </span>
                </div>
                <div className="mt-2.5 text-xs text-slate-600 space-y-1 pl-6">
                  <div>• <strong className="text-slate-900">190 Minutes Total Duration</strong></div>
                  <div>• <strong className="text-blue-700">3 Coding Problems (90 Mins)</strong> for Prime/Digital</div>
                  <div>• Foundation Core (65 Qs, 75m) + Adv Aptitude (10 Qs, 15m)</div>
                </div>
              </div>

              {/* Option 2: Classic */}
              <div 
                onClick={() => setSelectedPattern('classic')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  !is2026 
                    ? 'border-blue-600 bg-blue-50/40 shadow-xs' 
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      !is2026 ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300'
                    }`}>
                      {!is2026 && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                    <span className="font-bold text-sm text-slate-900">Classic Pattern</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 uppercase">
                    Previous Format
                  </span>
                </div>
                <div className="mt-2.5 text-xs text-slate-600 space-y-1 pl-6">
                  <div>• <strong className="text-slate-900">165 Minutes Total Duration</strong></div>
                  <div>• <strong className="text-slate-900">2 Coding Problems (45 Mins)</strong></div>
                  <div>• Verbal includes Email Writing task + Standard Foundation</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2 text-slate-700">
            <div className="font-bold text-blue-700 uppercase tracking-wider">
              Exam Hall Execution Constraints:
            </div>
            <ul className="space-y-1.5 list-disc pl-4 text-slate-600">
              <li><strong className="text-slate-900">Strict Forward Progression:</strong> Once you submit an answer and click "Submit & Next", you CANNOT revisit or modify your choice.</li>
              <li><strong className="text-slate-900">Non-Repeating Dynamic Questions:</strong> Questions are freshly randomized from our question pool every time you start.</li>
              <li><strong className="text-slate-900">Interactive Coding & Compiler:</strong> Test your code against sample & hidden test cases with execution time/memory diagnostics.</li>
              <li><strong className="text-rose-700">Clipboard & Window Lock:</strong> Copy/paste is disabled. Tab switches trigger instant proctor termination.</li>
              <li><strong className="text-emerald-700">Zero Negative Marking:</strong> No penalties for wrong answers.</li>
            </ul>
          </div>

          {/* Acknowledgments */}
          <div className="space-y-3 pt-2">
            <label className="flex items-start space-x-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rulesAgreed}
                onChange={(e) => setRulesAgreed(e.target.checked)}
                className="mt-0.5 w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
              />
              <span className="text-xs text-slate-700 leading-relaxed">
                I acknowledge the <strong className="text-slate-900">forward-only lock rule</strong>, <strong className="text-slate-900">zero negative marking</strong>, and <strong className="text-slate-900">independent section countdown timers</strong>.
              </span>
            </label>

            <label className="flex items-start space-x-3 p-3.5 rounded-xl bg-rose-50 border border-rose-200 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={proctorAgreed}
                onChange={(e) => setProctorAgreed(e.target.checked)}
                className="mt-0.5 w-4 h-4 text-rose-600 rounded border-rose-300 focus:ring-rose-500"
              />
              <span className="text-xs text-rose-900 leading-relaxed">
                I understand that <strong className="text-rose-700">switching tabs, copying/pasting, or minimizing</strong> triggers instant disqualification and session termination.
              </span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={onExit}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              Return to Dashboard
            </button>

            <button
              id="btn-start-real-exam"
              disabled={!rulesAgreed || !proctorAgreed}
              onClick={handleStartExam}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-bold shadow-xs transition-all ${
                rulesAgreed && proctorAgreed
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20 active:scale-95'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
              }`}
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Begin {is2026 ? '2026' : 'Classic'} Mock Test</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 2: TERMINATED / DISQUALIFIED MODAL
  // ==========================================
  if (examState === 'terminated') {
    return (
      <div className="max-w-2xl mx-auto py-12 px-4 animate-fadeIn">
        <div className="bg-white rounded-2xl border border-rose-200 p-6 sm:p-8 text-center space-y-6 shadow-lg">
          <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 mx-auto flex items-center justify-center">
            <ShieldAlert className="w-8 h-8 animate-bounce" />
          </div>

          <div>
            <span className="text-xs uppercase font-bold px-2.5 py-1 rounded bg-rose-100 text-rose-700 border border-rose-200">
              Proctor Disqualification Alert
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
              Test Session Terminated
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-md mx-auto">
              Your test session was automatically aborted due to an exam hall integrity violation detected by the Page Visibility proctoring monitor.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 font-mono text-left space-y-1">
            <div><strong className="text-rose-950">Violation: </strong>{terminationReason}</div>
            <div><strong className="text-rose-950">Action Taken: </strong>All inputs locked. Zero marks logged for this attempt.</div>
            <div><strong className="text-rose-950">Timestamp: </strong>{new Date().toLocaleTimeString()}</div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onExit}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              Back to Dashboard
            </button>
            <button
              onClick={() => {
                setExamState('pre_instructions');
                setRulesAgreed(false);
                setProctorAgreed(false);
              }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-xs"
            >
              Restart Simulation
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 3: RESULTS & SCORE AUDIT
  // ==========================================
  if (examState === 'results' && finalAttemptData) {
    const { foundationScore, advancedScore, sectionScores, totalScore, maxScore, percentage, patternVersion } = finalAttemptData;

    // Collect all attempted questions for detailed review
    const allQuestionsInAttempt: { section: BlueprintSection; questions: Question[] }[] = examSections.map(sec => ({
      section: sec,
      questions: examQuestionsBySection[sec.id] || []
    }));

    return (
      <div className="max-w-4xl mx-auto space-y-6 pb-16 animate-fadeIn">
        {/* Results Header */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-2">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Assessment Audit Completed ({patternVersion === 'new_2026' ? '2026 Pattern' : 'Classic Pattern'})</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Mock Test Performance Report
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Completed on {new Date(finalAttemptData.timestamp).toLocaleString()} • Duration: {Math.floor(finalAttemptData.timeTakenSec / 60)}m {finalAttemptData.timeTakenSec % 60}s
              </p>
            </div>

            <div className="text-left sm:text-right bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Cumulative Score</div>
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 mt-0.5">
                {totalScore} / {maxScore}
                <span className="text-sm font-sans text-blue-600 ml-2 font-bold">({percentage}%)</span>
              </div>
            </div>
          </div>

          {/* Part A vs Part B Performance Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-slate-50 border border-blue-200 space-y-2">
              <div className="text-xs uppercase font-bold text-blue-700">
                Part A — Foundation Core
              </div>
              <div className="text-2xl font-bold font-mono text-slate-900">
                {foundationScore.correct} / {foundationScore.total}
              </div>
              <p className="text-xs text-slate-600">
                Foundation gating status: {foundationScore.correct >= Math.round(foundationScore.total * 0.6) ? '✅ Benchmark Cleared for Ninja' : '⚠️ Foundation score below 60% accuracy threshold'}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-purple-200 space-y-2">
              <div className="text-xs uppercase font-bold text-purple-700">
                Part B — Advanced Cadre
              </div>
              <div className="text-2xl font-bold font-mono text-slate-900">
                {advancedScore.correct} / {advancedScore.total}
              </div>
              <p className="text-xs text-slate-600">
                {advancedScore.correct >= Math.round(advancedScore.total * 0.7) ? '🌟 Eligible for Prime / Digital Cadre Consideration' : 'Focus on Advanced Coding and High-Weight Quant to unlock Prime/Digital'}
              </p>
            </div>
          </div>

          {/* Section-by-Section Breakdown Table */}
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
              Section Breakdown & Time Utilization
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse font-sans">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50 text-slate-500 uppercase font-bold tracking-wider">
                    <th className="py-2.5 px-3">Section</th>
                    <th className="py-2.5 px-3 text-center">Score</th>
                    <th className="py-2.5 px-3 text-center">Accuracy</th>
                    <th className="py-2.5 px-3 text-center">Time Spent</th>
                    <th className="py-2.5 px-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(Object.values(sectionScores) as SectionScore[]).map((sec) => (
                    <tr key={sec.sectionId} className="hover:bg-slate-50">
                      <td className="py-3 px-3 font-semibold text-slate-900">{sec.sectionName}</td>
                      <td className="py-3 px-3 text-center font-mono font-bold text-slate-800">
                        {sec.correct} / {sec.total}
                      </td>
                      <td className="py-3 px-3 text-center font-mono font-bold text-blue-600">
                        {sec.accuracy}%
                      </td>
                      <td className="py-3 px-3 text-center font-mono text-slate-500">
                        {Math.floor(sec.timeSpentSec / 60)}m {sec.timeSpentSec % 60}s
                      </td>
                      <td className="py-3 px-3 text-right">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          sec.accuracy >= 70
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {sec.accuracy >= 70 ? 'Strong' : 'Needs Review'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Question-by-Question Solution Review Accordion */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
              <Eye className="w-4 h-4 text-blue-600" />
              <span>Question Solutions & Trap Analysis</span>
            </h3>

            <div className="space-y-3">
              {allQuestionsInAttempt.map(group => (
                <div key={group.section.id} className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                    {group.section.name}
                  </div>

                  {group.questions.map((q, qIndex) => {
                    const ansData = userAnswers[q.id];
                    const isCorrect = ansData?.isCorrect;
                    const isExpanded = expandedReviewQuestionId === q.id;

                    return (
                      <div 
                        key={q.id}
                        className="bg-white rounded-xl border border-slate-200 overflow-hidden text-xs"
                      >
                        <div 
                          onClick={() => setExpandedReviewQuestionId(isExpanded ? null : q.id)}
                          className="p-3.5 flex items-center justify-between cursor-pointer hover:bg-slate-50"
                        >
                          <div className="flex items-center space-x-2.5">
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                              isCorrect 
                                ? 'bg-emerald-100 text-emerald-800' 
                                : ansData 
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-slate-100 text-slate-600'
                            }`}>
                              {isCorrect ? '✓' : '✗'}
                            </span>
                            <span className="font-semibold text-slate-900 line-clamp-1">
                              Q{qIndex + 1}. {q.prompt}
                            </span>
                          </div>

                          <div className="flex items-center space-x-2 shrink-0">
                            <span className="text-[10px] text-slate-400 font-mono">
                              {ansData?.timeTakenSec || 0}s
                            </span>
                            {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                          </div>
                        </div>

                        {isExpanded && (
                          <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
                            <div className="text-slate-800 leading-relaxed font-mono whitespace-pre-wrap">
                              {q.prompt}
                            </div>

                            {q.type === 'mcq' && q.options && (
                              <div className="space-y-1.5 pl-2 border-l-2 border-slate-200">
                                {q.options.map((opt, optIdx) => (
                                  <div 
                                    key={optIdx}
                                    className={`p-2 rounded text-[11px] ${
                                      optIdx === q.correctAnswerIndex
                                        ? 'bg-emerald-50 text-emerald-900 font-bold border border-emerald-200'
                                        : ansData?.answer === optIdx
                                        ? 'bg-rose-50 text-rose-900 border border-rose-200'
                                        : 'text-slate-600'
                                    }`}
                                  >
                                    {String.fromCharCode(65 + optIdx)}. {opt}
                                    {optIdx === q.correctAnswerIndex && ' (Correct Answer)'}
                                    {ansData?.answer === optIdx && optIdx !== q.correctAnswerIndex && ' (Your Choice)'}
                                  </div>
                                ))}
                              </div>
                            )}

                            {q.type === 'fill_in_the_blank' && (
                              <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 space-y-2 text-xs">
                                <div className="flex items-center justify-between">
                                  <span className="font-bold text-slate-700">Your Submitted Value:</span>
                                  <span className={`font-mono font-bold px-2 py-0.5 rounded ${
                                    isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                                  }`}>
                                    {ansData ? String(ansData.answer) : 'Not Answered'} {q.unitSuffix || ''}
                                  </span>
                                </div>
                                <div className="flex items-center justify-between pt-1 border-t border-slate-200">
                                  <span className="font-bold text-emerald-700">Accepted Correct Answer(s):</span>
                                  <span className="font-mono font-bold text-emerald-900">
                                    {Array.isArray(q.correctBlankAnswer) ? q.correctBlankAnswer.join(' / ') : q.correctBlankAnswer} {q.unitSuffix || ''}
                                  </span>
                                </div>
                              </div>
                            )}

                            {(q.type === 'passage_recall' || q.type === 'email') && (
                              <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 space-y-2 text-xs">
                                <div className="font-bold text-slate-700">Your Response:</div>
                                <div className="p-2.5 bg-white rounded border border-slate-200 font-mono text-[11px] text-slate-800 whitespace-pre-wrap">
                                  {ansData ? String(ansData.answer) : 'No response entered'}
                                </div>
                              </div>
                            )}

                            <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-blue-950 space-y-1">
                              <div className="font-bold text-[11px]">Explanation & Formula:</div>
                              <p className="text-[11px] leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Official Disclaimer */}
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
            <span className="font-bold">Disclaimer: </span>
            {BAND_ROUTING_INFO.disclaimer}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={onExit}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              Back to Dashboard
            </button>
            <button
              onClick={() => {
                setExamState('pre_instructions');
                setRulesAgreed(false);
                setProctorAgreed(false);
              }}
              className="flex items-center space-x-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Mock Exam</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 4: ACTIVE IN-PROGRESS EXAM CONSOLE
  // ==========================================
  if (!currentQuestion) {
    return (
      <div className="text-center py-20">
        <p className="text-sm text-slate-500">Loading exam payload...</p>
      </div>
    );
  }

  const isLowTime = sectionTimeLeft <= 300; // <= 5 mins
  const isCriticalTime = sectionTimeLeft <= 60; // <= 1 min

  return (
    <div 
      onCopy={triggerClipboardBlock}
      onCut={triggerClipboardBlock}
      onPaste={triggerClipboardBlock}
      className="max-w-5xl mx-auto space-y-4 pb-16 select-none"
    >
      {/* Toast Alert for Clipboard Interception */}
      {clipboardWarning && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-rose-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg border border-rose-500 flex items-center space-x-2 animate-bounce">
          <AlertTriangle className="w-4 h-4" />
          <span>{clipboardWarning}</span>
        </div>
      )}

      {/* Floating Scientific Calculator Modal */}
      {showCalculator && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-700 text-white rounded-2xl shadow-2xl p-4 w-72 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-blue-400">
              <Calculator className="w-4 h-4" />
              <span>TCS iON Scientific Calculator</span>
            </div>
            <button 
              onClick={() => setShowCalculator(false)}
              className="text-slate-400 hover:text-white p-1 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-2.5 bg-slate-950 rounded-lg text-right font-mono text-lg font-bold text-emerald-400 overflow-x-auto">
            {calcDisplay}
          </div>

          <div className="grid grid-cols-4 gap-1.5 text-xs font-mono">
            {['MC', 'MR', 'M+', 'C', 'sqrt', '(', ')', '÷', '7', '8', '9', '×', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '='].map((btn, idx) => (
              <button
                key={idx}
                onClick={() => handleCalcButton(btn)}
                className={`p-2 rounded font-bold transition-colors ${
                  btn === '='
                    ? 'bg-blue-600 hover:bg-blue-700 text-white col-span-2'
                    : btn === 'C'
                    ? 'bg-rose-900/60 hover:bg-rose-800 text-rose-200'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                }`}
              >
                {btn}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Top Exam Header & Authoritative Timer */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs uppercase font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                {currentSection.partName}
              </span>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                Tab & Clipboard Guard Active
              </span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                {selectedPattern === 'new_2026' ? '2026 Pattern' : 'Classic Pattern'}
              </span>
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
              Section {currentSectionIndex + 1} of {examSections.length}: {currentSection.name}
            </h2>
          </div>
        </div>

        {/* Section Countdown Timer & Tools */}
        <div className="flex items-center space-x-2.5 self-end sm:self-auto">
          <button
            onClick={handleToggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen Exam Console'}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4 text-slate-600" /> : <Maximize2 className="w-4 h-4 text-slate-600" />}
            <span className="hidden sm:inline">{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
          </button>

          <button
            onClick={() => setShowCalculator(prev => !prev)}
            title="Open Scientific Calculator"
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors"
          >
            <Calculator className="w-4 h-4 text-blue-600" />
            <span className="hidden sm:inline">Calc</span>
          </button>

          <div className={`flex items-center space-x-2 px-4 py-2 rounded-xl border font-mono ${
            isCriticalTime 
              ? 'bg-rose-50 border-rose-300 text-rose-700 animate-pulse'
              : isLowTime
              ? 'bg-amber-50 border-amber-300 text-amber-800'
              : 'bg-slate-50 border-slate-200 text-blue-700'
          }`}>
            <Clock className={`w-4 h-4 ${isCriticalTime ? 'text-rose-600 animate-spin' : ''}`} />
            <div className="text-right">
              <div className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">Section Time Left</div>
              <div className="text-lg font-bold">{formatTimer(sectionTimeLeft)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Question & Interaction Stage */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-6 shadow-xs">
        {/* Subheader Info Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 text-xs">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-900 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded">
              Question {currentQuestionIndex + 1} of {currentSectionQuestions.length}
            </span>
            <span className="text-[11px] font-medium text-slate-600 bg-slate-50 px-2 py-1 rounded border border-slate-200">
              Topic: {currentQuestion.topic}
            </span>
            <span className="text-[11px] text-emerald-700 font-bold hidden sm:inline">
              {currentQuestion.type === 'coding' ? '+10 Marks' : '+1 Mark'} (No Negative)
            </span>
          </div>

          <div className="text-[11px] text-amber-700 font-bold flex items-center space-x-1">
            <Lock className="w-3.5 h-3.5" />
            <span>Forward-only progression</span>
          </div>
        </div>

        {/* Question Prompt */}
        <div className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed whitespace-pre-wrap select-none">
          {currentQuestion.prompt}
        </div>

        {/* Constraints if coding question */}
        {currentQuestion.constraints && (
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-600 space-y-1">
            <div className="text-[10px] font-bold uppercase text-slate-800">Constraints:</div>
            {currentQuestion.constraints.map((c, idx) => (
              <div key={idx}>• {c}</div>
            ))}
          </div>
        )}

        {/* MODE A-1: SPECIAL 2026 PASSAGE RECALL (30s Read -> 90s Lock & Write) */}
        {currentQuestion.type === 'passage_recall' && (
          <div className="space-y-4 pt-1">
            {passageRecallPhase === 'reading' ? (
              /* Phase 1: Reading Window */
              <div className="p-5 rounded-2xl bg-indigo-50 border-2 border-indigo-400 space-y-4 animate-fadeIn">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center space-x-2 text-indigo-900 font-bold text-xs uppercase tracking-wider">
                    <Clock className="w-4 h-4 text-indigo-600" />
                    <span>Phase 1: 30-Second Memorization Window</span>
                  </div>
                  <div className="flex items-center space-x-2 font-mono text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-lg border border-rose-200 animate-pulse">
                    <span>{passageRecallReadTimeLeft}s Remaining</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-indigo-200 text-xs sm:text-sm text-slate-900 leading-relaxed font-serif select-none">
                  {currentQuestion.passageText}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                  <span className="text-slate-500">
                    * The passage will lock automatically after 30 seconds.
                  </span>
                  <button
                    onClick={() => setPassageRecallPhase('writing')}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-xs transition-colors whitespace-nowrap"
                  >
                    I'm Ready — Lock Passage & Start Writing →
                  </button>
                </div>
              </div>
            ) : (
              /* Phase 2: Writing Window from Memory */
              <div className="space-y-3 animate-fadeIn">
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2 font-bold text-amber-900">
                    <Lock className="w-4 h-4 text-amber-700" />
                    <span>Passage Locked & Hidden (TCS iON Recall Policy)</span>
                  </div>
                  <span className="font-mono font-bold text-amber-900 bg-white px-2 py-0.5 rounded border border-amber-200">
                    Target: 40–80 Words
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
                  <span>Draft your summary from memory (Clipboard locked):</span>
                  <span className={`font-bold ${
                    writtenTextAnswer.trim().split(/\s+/).filter(Boolean).length < 40
                      ? 'text-amber-600'
                      : writtenTextAnswer.trim().split(/\s+/).filter(Boolean).length > 80
                      ? 'text-rose-600'
                      : 'text-emerald-600'
                  }`}>
                    Word Count: {writtenTextAnswer.trim().split(/\s+/).filter(Boolean).length} / 40–80 words
                  </span>
                </div>

                <textarea
                  rows={6}
                  value={writtenTextAnswer}
                  onChange={(e) => setWrittenTextAnswer(e.target.value)}
                  onCopy={triggerClipboardBlock}
                  onCut={triggerClipboardBlock}
                  onPaste={triggerClipboardBlock}
                  placeholder="Synthesize the key points and causal ideas from the passage here..."
                  className="w-full p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-sans leading-relaxed"
                />

                {currentQuestion.requiredKeywords && currentQuestion.requiredKeywords.length > 0 && (
                  <div className="flex items-center space-x-2 text-xs text-slate-500 pt-1">
                    <span className="text-[11px] uppercase font-bold">Key Terms Detected:</span>
                    <div className="flex flex-wrap gap-1">
                      {currentQuestion.requiredKeywords.map((kw, kIdx) => {
                        const matched = writtenTextAnswer.toLowerCase().includes(kw.toLowerCase());
                        return (
                          <span
                            key={kIdx}
                            className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                              matched ? 'bg-emerald-100 text-emerald-800 font-bold' : 'bg-slate-100 text-slate-400'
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
            )}
          </div>
        )}

        {/* MODE A-2: Classic Email Writing */}
        {currentQuestion.type === 'email' && (
          <div className="space-y-3 pt-1">
            {currentQuestion.outlineClues && currentQuestion.outlineClues.length > 0 && (
              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 space-y-1.5">
                <div className="font-bold text-blue-950 text-[11px] uppercase tracking-wider">Mandatory Outline Clues:</div>
                <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                  {currentQuestion.outlineClues.map((clue, idx) => (
                    <li key={idx}>{clue}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
              <span>Draft formal business email (Clipboard locked):</span>
              <span className={`font-bold ${
                writtenTextAnswer.trim().split(/\s+/).filter(Boolean).length < 50
                  ? 'text-amber-600'
                  : writtenTextAnswer.trim().split(/\s+/).filter(Boolean).length > 100
                  ? 'text-rose-600'
                  : 'text-emerald-600'
              }`}>
                Word Count: {writtenTextAnswer.trim().split(/\s+/).filter(Boolean).length} / 50–100 words
              </span>
            </div>

            <textarea
              rows={8}
              value={writtenTextAnswer}
              onChange={(e) => setWrittenTextAnswer(e.target.value)}
              onCopy={triggerClipboardBlock}
              onCut={triggerClipboardBlock}
              onPaste={triggerClipboardBlock}
              placeholder="Subject: ...\n\nDear ..., \n\n[Body incorporating outline clues]\n\nRegards,\n[Your Name]"
              className="w-full p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-sans leading-relaxed"
            />
          </div>
        )}

        {/* MODE B: MCQ Options */}
        {currentQuestion.type === 'mcq' && currentQuestion.options && (
          <div className="space-y-2.5 pt-1">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;

              return (
                <button
                  key={idx}
                  onClick={() => setSelectedOption(idx)}
                  className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm flex items-start space-x-3.5 transition-all ${
                    isSelected
                      ? 'bg-blue-50 border-2 border-blue-600 text-blue-950 font-semibold shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-300 hover:bg-blue-50/30'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5 ${
                    isSelected ? 'bg-blue-600 text-white' : 'bg-white border border-slate-300 text-slate-700'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1 leading-snug whitespace-pre-wrap">{option}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* MODE D: Fill-in-the-Blank / Numerical Type-In (TCS iON Standard) */}
        {currentQuestion.type === 'fill_in_the_blank' && (
          <div className="space-y-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs font-bold text-slate-800">
                  <Hash className="w-4 h-4 text-blue-600" />
                  <span>Type Your Numerical / Text Response Below</span>
                </div>
                <span className="text-[11px] font-mono text-slate-500">
                  TCS iON Direct Entry
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={writtenTextAnswer}
                    onChange={(e) => setWrittenTextAnswer(e.target.value)}
                    placeholder={currentQuestion.blankPlaceholder || 'Enter your calculated answer...'}
                    className="w-full px-4 py-3 bg-white border-2 border-blue-500/80 rounded-xl text-base font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  {currentQuestion.unitSuffix && (
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 px-2 py-1 rounded bg-slate-100 border border-slate-300 text-xs font-mono font-bold text-slate-600">
                      {currentQuestion.unitSuffix}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setWrittenTextAnswer('')}
                  title="Clear Answer"
                  className="px-3 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-600 transition-colors"
                >
                  Clear
                </button>
              </div>

              {/* TCS iON Virtual Numerical Pad Helper */}
              <div className="pt-2 border-t border-slate-200">
                <div className="text-[10px] uppercase font-bold text-slate-500 mb-2">On-Screen Quick Keypad:</div>
                <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5 font-mono text-xs font-bold">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.', '-'].map((digit) => (
                    <button
                      key={digit}
                      type="button"
                      onClick={() => setWrittenTextAnswer(prev => prev + digit)}
                      className="p-2 rounded bg-white hover:bg-blue-50 hover:border-blue-300 border border-slate-200 text-slate-800 transition-colors"
                    >
                      {digit}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MODE C: Live Coding Mode for Advanced Coding Section */}
        {currentQuestion.type === 'coding' && (
          <div className="space-y-4 pt-2">
            {/* Language Selector + Sample Test Case Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="flex items-center space-x-2">
                <span className="text-xs text-slate-500 font-bold uppercase">Language:</span>
                {(['python', 'cpp', 'java', 'c'] as const).map(lang => (
                  <button
                    key={lang}
                    onClick={() => setCodingLanguage(lang)}
                    className={`px-3 py-1 rounded text-xs font-mono font-bold uppercase transition-colors ${
                      codingLanguage === lang
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {lang === 'cpp' ? 'C++' : lang}
                  </button>
                ))}
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    if (currentQuestion.codeTemplates) {
                      setCodeEditorText(currentQuestion.codeTemplates[codingLanguage] || '');
                    }
                  }}
                  title="Reset to initial boilerplate"
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5 inline mr-1" />
                  Reset
                </button>
                <button
                  onClick={handleRunCode}
                  disabled={isExecutingCode}
                  className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white transition-colors shadow-xs"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{isExecutingCode ? 'Compiling & Running...' : 'Run Code'}</span>
                </button>
              </div>
            </div>

            {/* Code Textarea Editor */}
            <div className="relative">
              <textarea
                value={codeEditorText}
                onChange={(e) => setCodeEditorText(e.target.value)}
                onCopy={triggerClipboardBlock}
                onCut={triggerClipboardBlock}
                onPaste={triggerClipboardBlock}
                spellCheck={false}
                rows={13}
                className="w-full p-4 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400 font-mono text-xs leading-relaxed focus:outline-none focus:ring-1 focus:ring-blue-500 resize-y"
                placeholder="// Write your code here..."
              />
            </div>

            {/* Custom Input & Testcase Runner Tabs */}
            <div className="bg-slate-900 rounded-xl border border-slate-800 p-3 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setActiveCodeTab('testcases')}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold ${
                      activeCodeTab === 'testcases' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Public Test Cases
                  </button>
                  <button
                    onClick={() => setActiveCodeTab('custom_input')}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold ${
                      activeCodeTab === 'custom_input' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Custom Input (stdin)
                  </button>
                </div>

                {executionResult && (
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    executionResult.passed 
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' 
                      : 'bg-rose-950 text-rose-400 border border-rose-800'
                  }`}>
                    {executionResult.passedTests} / {executionResult.totalTests} Tests Passed
                  </span>
                )}
              </div>

              {activeCodeTab === 'custom_input' && (
                <div className="space-y-1.5">
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Standard Input:</span>
                  <textarea
                    rows={3}
                    value={customInputText}
                    onChange={(e) => setCustomInputText(e.target.value)}
                    className="w-full p-2 bg-slate-950 border border-slate-800 rounded text-slate-200 font-mono text-xs focus:outline-none focus:border-blue-500"
                    placeholder="Enter input string/numbers here..."
                  />
                </div>
              )}

              {/* Test Execution Output Console */}
              {executionResult && (
                <div className="space-y-2 pt-1">
                  <div className="flex items-center space-x-3 text-[10px] text-slate-400">
                    <span>Time: <strong className="text-slate-200">{executionResult.executionTimeMs}ms</strong></span>
                    <span>Memory: <strong className="text-slate-200">{executionResult.memoryUsedMb}MB</strong></span>
                  </div>

                  {executionResult.logs.length > 0 && (
                    <div className="p-2.5 rounded bg-slate-950 text-slate-300 text-[11px] space-y-0.5">
                      {executionResult.logs.map((log, i) => (
                        <div key={i}>{log}</div>
                      ))}
                    </div>
                  )}

                  {/* Individual Test Case Results */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {executionResult.testResults.map(tr => (
                      <div key={tr.testIndex} className={`p-2.5 rounded-lg border text-[11px] ${
                        tr.passed ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300' : 'bg-rose-950/40 border-rose-800 text-rose-300'
                      }`}>
                        <div className="flex items-center justify-between font-bold">
                          <span>Case {tr.testIndex}</span>
                          <span>{tr.passed ? '✅ Passed' : '❌ Failed'}</span>
                        </div>
                        <div className="text-slate-400 text-[10px] mt-1">Expected: {tr.expected}</div>
                        <div className="text-slate-300 text-[10px]">Actual: {tr.actual}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer Navigation Bar: Strictly Forward-Only */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-800">
          <div className="text-xs text-slate-400 font-mono">
            * Warning: Once submitted, your response is permanently locked.
          </div>

          <button
            id="btn-submit-and-next"
            disabled={
              (currentQuestion.type === 'mcq' && selectedOption === null) ||
              (currentQuestion.type === 'fill_in_the_blank' && !writtenTextAnswer.trim()) ||
              ((currentQuestion.type === 'passage_recall' || currentQuestion.type === 'email') && !writtenTextAnswer.trim())
            }
            onClick={handleSubmitAndNext}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold shadow-xs transition-all ${
              (currentQuestion.type === 'coding') || 
              (currentQuestion.type === 'mcq' && selectedOption !== null) ||
              (currentQuestion.type === 'fill_in_the_blank' && writtenTextAnswer.trim().length > 0) ||
              ((currentQuestion.type === 'passage_recall' || currentQuestion.type === 'email') && writtenTextAnswer.trim().length > 0)
                ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/20 active:scale-95'
                : 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700'
            }`}
          >
            <span>
              {currentQuestionIndex === currentSectionQuestions.length - 1 && currentSectionIndex === examSections.length - 1
                ? 'Submit Final Exam'
                : currentQuestionIndex === currentSectionQuestions.length - 1
                ? 'Submit Section & Advance'
                : 'Submit & Next Question'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
