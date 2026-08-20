import { BlueprintSection, ExamPatternVersion } from '../types';

export const TCS_NQT_2026_BLUEPRINT_SECTIONS: BlueprintSection[] = [
  {
    id: 'numerical',
    part: 'foundation',
    partName: 'Part A — Foundation (Mandatory)',
    name: 'Numerical Ability',
    questionCount: 20,
    timeMinutes: 25,
    patternVersion: 'new_2026',
    description: 'Assesses core arithmetic, number theory, commercial mathematics, algebra, and algebraic problem-solving speed under intense time pressure (75 seconds/question).',
    keyTopics: [
      'Number Systems & Remainder Theorem',
      'Percentages & Profit-Loss-Discount',
      'Simple & Compound Interest',
      'Time, Speed, Distance & Relative Motion',
      'Time & Work, Pipes & Cisterns',
      'Ratio, Proportion, Variation & Mixtures',
      'Permutation, Combination & Probability'
    ]
  },
  {
    id: 'verbal',
    part: 'foundation',
    partName: 'Part A — Foundation (Mandatory)',
    name: 'Verbal Ability & Passage Recall',
    questionCount: 20,
    timeMinutes: 25,
    patternVersion: 'new_2026',
    description: 'Evaluates grammatical precision, contextual vocabulary, and rapid passage recall under forward-only locked progression.',
    keyTopics: [
      'Sentence Completion & Context Clues',
      'Passage Recall & Memory Reconstruction',
      'Error Spotting & Grammatical Agreement',
      'Prepositional Collocations & Idiomatic Usage',
      'Para-jumbles & Cohesion'
    ],
    subsections: [
      '16 Sentence Completion & Grammar MCQs',
      '4 Passage Recall & Comprehension'
    ]
  },
  {
    id: 'reasoning',
    part: 'foundation',
    partName: 'Part A — Foundation (Mandatory)',
    name: 'Reasoning Ability',
    questionCount: 20,
    timeMinutes: 25,
    patternVersion: 'new_2026',
    description: 'Measures logical deduction, spatial patterns, data relationships, and analytical decision-making capabilities.',
    keyTopics: [
      'Number & Alphabetical Series',
      'Coding-Decoding & Letter Shifting',
      'Blood Relations & Family Hierarchy',
      'Direction Sense & Shadow Traps',
      'Syllogisms (Only a few / Possibility cases)',
      'Seating Arrangement (Linear & Circular)',
      'Data Sufficiency'
    ]
  },
  {
    id: 'adv_aptitude',
    part: 'advanced',
    partName: 'Part B — Advanced (Digital / Prime Route)',
    name: 'Advanced Quant + Advanced Reasoning',
    questionCount: 15,
    timeMinutes: 25,
    patternVersion: 'new_2026',
    description: 'Combined section testing high-order mathematical logic, multivariable Data Interpretation, geometric mensuration, and critical reasoning with a single shared timer.',
    keyTopics: [
      'Advanced Data Interpretation (Multi-tier tables, radars)',
      'Mensuration & Coordinate Geometry',
      'Derangements & Complex Probability',
      'Critical Reasoning (Strengthening / Weakening)',
      'Course of Action & Statement-Assumptions',
      'Algorithm & Code Trace Logic'
    ]
  },
  {
    id: 'adv_coding',
    part: 'advanced',
    partName: 'Part B — Advanced (Digital / Prime Route)',
    name: 'Advanced Coding (3 Problems)',
    questionCount: 3,
    timeMinutes: 90,
    patternVersion: 'new_2026',
    description: 'Live coding environment requiring compilation and passing of both public sample test cases and hidden edge test cases in C, C++, Java, or Python (3 algorithmic challenges: 1 easy/medium + 2 medium/hard).',
    keyTopics: [
      'Dynamic Programming & Greedy Strategies',
      'String Manipulation & Pattern Matching',
      'Array Partitioning & Matrix Traversal',
      'Recursion & Backtracking',
      'Bitwise Manipulation & Modular Arithmetic'
    ]
  }
];

export const TCS_NQT_CLASSIC_BLUEPRINT_SECTIONS: BlueprintSection[] = [
  {
    id: 'numerical',
    part: 'foundation',
    partName: 'Part A — Foundation Core',
    name: 'Numerical Ability',
    questionCount: 26,
    timeMinutes: 40,
    patternVersion: 'classic',
    description: 'Classic format with 26 numerical arithmetic and algebraic questions across 40 minutes (~92 seconds/question).',
    keyTopics: [
      'Number Systems & Surds',
      'Percentages & Profit Loss',
      'Averages, Mixtures & Allegations',
      'Time & Work, Pipes & Cisterns',
      'Time, Speed & Distance',
      'Geometry & Mensuration'
    ]
  },
  {
    id: 'verbal',
    part: 'foundation',
    partName: 'Part A — Foundation Core',
    name: 'Verbal Ability & Business Email Writing',
    questionCount: 25,
    timeMinutes: 40,
    patternVersion: 'classic',
    description: 'Classic verbal section containing 24 MCQs (30 mins) + 1 Formal Business Email Writing prompt with outline clues (10 mins).',
    keyTopics: [
      'Sentence Correction & Vocabulary',
      'Reading Comprehension Passages',
      'Cloze Test & Fillers',
      'Formal Business Email Writing (50–100 words with outline keywords)'
    ],
    subsections: [
      '24 Verbal MCQs (30 Mins)',
      '1 Business Email Writing (10 Mins)'
    ]
  },
  {
    id: 'reasoning',
    part: 'foundation',
    partName: 'Part A — Foundation Core',
    name: 'Reasoning Ability',
    questionCount: 30,
    timeMinutes: 50,
    patternVersion: 'classic',
    description: 'Classic reasoning section with 30 logical and analytical puzzle questions across 50 minutes.',
    keyTopics: [
      'Syllogisms & Deductive Logic',
      'Seating Arrangements & Puzzles',
      'Data Sufficiency & Flowcharts',
      'Blood Relations & Direction Sense',
      'Statement & Assumptions'
    ]
  },
  {
    id: 'adv_coding',
    part: 'advanced',
    partName: 'Part B — Hands-on Coding',
    name: 'Hands-on Programming (2 Problems)',
    questionCount: 2,
    timeMinutes: 45,
    patternVersion: 'classic',
    description: 'Classic 2-problem coding section across 45 minutes (1 Standard Easy/Medium + 1 Medium Algorithm).',
    keyTopics: [
      'Arrays, Hashing & Strings',
      'Matrix Transformation',
      'Basic Recursion & Number Theory'
    ]
  }
];

export const TCS_NQT_BLUEPRINT_SECTIONS = TCS_NQT_2026_BLUEPRINT_SECTIONS;

export const PATTERN_COMPARISON_DATA = {
  features: [
    {
      feature: 'Total Test Duration',
      updated2026: '190 Minutes (3 Hours 10 Mins)',
      classicOld: '165 Minutes (2 Hours 45 Mins)',
      highlight: '2026 pattern added extra coding time and restructured Part B.'
    },
    {
      feature: 'Part A: Numerical Ability',
      updated2026: '20 Questions in 25 Mins (75 sec/Q)',
      classicOld: '26 Questions in 40 Mins (92 sec/Q)',
      highlight: '2026 Numerical is faster-paced with tighter time per question.'
    },
    {
      feature: 'Part A: Verbal Ability',
      updated2026: '20 Questions in 25 Mins (Includes Passage Recall)',
      classicOld: '24 Questions (30 Mins) + 1 Email Writing (10 Mins)',
      highlight: '2026 emphasizes rapid passage recall; Classic includes outline-based email writing.'
    },
    {
      feature: 'Part A: Reasoning Ability',
      updated2026: '20 Questions in 25 Mins (75 sec/Q)',
      classicOld: '30 Questions in 50 Mins (100 sec/Q)',
      highlight: '2026 Reasoning has higher density with faster analytical deduction.'
    },
    {
      feature: 'Part B: Advanced Aptitude',
      updated2026: '15 High-order Questions in 25 Mins (Shared Timer)',
      classicOld: 'Not a separate section (Merged in Part A)',
      highlight: '2026 features dedicated Part B Advanced Aptitude for Digital/Prime qualification.'
    },
    {
      feature: 'Part B: Coding Test',
      updated2026: '3 Coding Challenges in 90 Mins (Deep Algorithmic)',
      classicOld: '2 Coding Challenges in 45 Mins (Standard Algorithms)',
      highlight: '2026 gives 90 minutes for 3 problems, including Prime-tier DP & Graph challenges.'
    },
    {
      feature: 'Forward Progression Lock',
      updated2026: 'Strictly Enforced across all sections',
      classicOld: 'Strictly Enforced across all sections',
      highlight: 'Both patterns enforce locked forward-only progression without revisiting.'
    },
    {
      feature: 'Negative Marking',
      updated2026: 'Zero (0) Negative Marking',
      classicOld: 'Zero (0) Negative Marking',
      highlight: 'No penalty for incorrect answers in both patterns.'
    }
  ]
};

export const EXAM_HALL_RULES = [
  {
    id: 'no-negative-marking',
    title: 'Zero Negative Marking',
    description: 'There is no negative marking on any section. Candidates should never leave a question unattempted, even if uncertain.',
    severity: 'info'
  },
  {
    id: 'forward-only',
    title: 'Strict Forward-Only Progression',
    description: 'Once an answer is submitted and you click "Next", you CANNOT revisit or modify your choice — even within the very same section.',
    severity: 'strict'
  },
  {
    id: 'no-section-switch',
    title: 'No Section Jumping or Inter-Section Navigation',
    description: 'Sections must be taken in a locked sequential order. You cannot skip ahead to coding or return to numerical ability. Unused time in a section expires and does not carry over.',
    severity: 'strict'
  },
  {
    id: 'all-mandatory',
    title: 'All Questions are Mandatory',
    description: 'The test engine requires an option selection before unlocking the "Submit & Next" button. Blank submissions are prohibited.',
    severity: 'warning'
  },
  {
    id: 'anti-cheating-tab',
    title: 'Instant Disqualification on Tab / App Switch',
    description: 'The TCS iON exam engine monitors browser focus via the Page Visibility API. Switching tabs, opening split windows, or minimizing the test window triggers immediate session termination.',
    severity: 'critical'
  },
  {
    id: 'anti-cheat-clipboard',
    title: 'Clipboard Lock & Anti-Paste Restriction',
    description: 'Copying, cutting, and pasting text is strictly blocked in paragraph recall and business email writing consoles.',
    severity: 'strict'
  },
  {
    id: 'independent-timers',
    title: 'Independent Section Timers with Auto-Advance',
    description: 'Each section has an isolated countdown timer. When the timer hits 00:00, the section instantly auto-submits all recorded inputs and advances to the next section.',
    severity: 'warning'
  },
  {
    id: 'foundation-gating',
    title: 'Foundation Performance Gating',
    description: 'Foundation performance determines whether the candidate is shortlisted for the Ninja cadre AND whether their Advanced section is evaluated for Digital or Prime upgrades.',
    severity: 'info'
  }
];

export const BAND_ROUTING_INFO = {
  bands: [
    {
      name: 'Ninja Role',
      typicalPackage: '₹3.36 LPA – ₹3.6 LPA',
      focus: 'Part A — Foundation Core',
      description: 'Awarded to candidates who clear the Foundation section benchmarks across Numerical, Verbal, and Reasoning.',
      evaluationCriteria: 'High accuracy in Foundation sections (Numerical, Verbal, Reasoning Ability).'
    },
    {
      name: 'Digital Role',
      typicalPackage: '₹7.0 LPA – ₹7.5 LPA',
      focus: 'Strong Foundation + Advanced Aptitude + 1–2 Coding Solved',
      description: 'Awarded to candidates who clear Foundation gating AND demonstrate strong aptitude in Part B with clean code execution on standard coding problems.',
      evaluationCriteria: 'Foundation clearance + Advanced Quant/Reasoning score + passing at least 1-2 coding problems with hidden test cases.'
    },
    {
      name: 'Prime Role',
      typicalPackage: '₹9.0 LPA – ₹11.5 LPA',
      focus: 'Exceptional Foundation + Top Advanced Aptitude + All Coding Problems Fully Solved',
      description: 'The highest tier offered in the TCS NQT national cycle, requiring pristine optimization in advanced coding and high percentile aptitude.',
      evaluationCriteria: 'Top-decile performance across both Part A & Part B, with all 3 coding problems passing all time/space constraints.'
    }
  ],
  disclaimer: 'CRITICAL NOTE: TCS does not publish official cutoff marks, section percentiles, or band allocation formulas. All cutoffs are cycle-dependent, slot-normalized, and relative to national candidate pool distribution. Treat third-party "guaranteed cutoff" claims with skepticism.'
};
