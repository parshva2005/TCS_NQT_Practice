import { NewsItem } from '../types';

export const NEWS_RESOURCES_DATA: NewsItem[] = [
  {
    id: 'news-2026-pattern',
    title: 'TCS NQT 2026 Pattern Consolidation: Part A & Part B Gating Architecture',
    date: 'Current 2026 Cycle',
    category: 'Pattern Update',
    summary: 'TCS iON has consolidated the two-stage test structure comprising 190 minutes total duration. Foundation (Part A: 75 mins) serves as the mandatory qualifying gateway for all candidates, while Part B (Advanced Aptitude + 90 mins Coding) gates Digital and Prime band qualifications.',
    keyTakeaway: 'Foundation clearance is non-negotiable. Underperforming in Numerical or Reasoning in Part A locks you out of Ninja and invalidates scores achieved in Part B.',
    verifiedOfficial: true
  },
  {
    id: 'news-proctoring-updates',
    title: 'Zero-Tolerance Tab-Switch & Browser Visibility Enforcement on TCS iON',
    date: 'Current 2026 Cycle',
    category: 'Pattern Update',
    summary: 'Candidate telemetry confirms strict enforcement of the Page Visibility API in recent national hiring drives. Any window blur, alt-tab, or multi-display mouse departure results in immediate exam termination with zero appeal window.',
    keyTakeaway: 'Always practice on a dedicated single monitor without background notifications, split screens, or hotkey interruptions.',
    verifiedOfficial: true
  },
  {
    id: 'news-compensation-bands',
    title: 'Hiring Cadre Structure: Ninja vs Digital vs Prime Salary Benchmarks',
    date: '2026 Cadre Breakdown',
    category: 'Hiring Cycle',
    summary: 'TCS recruits fresh engineering and science graduates across 3 primary remuneration cadres. Ninja (~₹3.36 LPA) evaluates Foundation accuracy; Digital (~₹7.0-7.5 LPA) requires 1-2 Advanced Coding completions; Prime (~₹9.0-11.5 LPA) demands all 3 coding challenges with optimal Big-O complexity.',
    keyTakeaway: 'Cadre band allocation is determined through competitive algorithmic ranking. TCS does not disclose static numeric cutoffs.',
    verifiedOfficial: false
  },
  {
    id: 'news-coding-compiler',
    title: 'Advanced Coding Environment: Supported Compilers and Hidden Edge Cases',
    date: 'Compiler Advisory',
    category: 'Prep Strategy',
    summary: 'The TCS iON in-browser code editor supports C (GCC 9.3), C++ (GCC 11), Java (OpenJDK 17), and Python (3.9+). Over 70% of evaluation weight relies on hidden test cases testing 64-bit integer limits, boundary cases, and negative array bounds.',
    keyTakeaway: 'Avoid naive O(N²) quadratic loops and ALWAYS use 64-bit integer types (long long in C++, long in Java) to prevent overflow on hidden test suites.',
    verifiedOfficial: true
  },
  {
    id: 'news-verbal-passage-recall',
    title: '2026 Verbal Section: 30-Second Rapid Passage Recall Strategy',
    date: 'New Format Drill',
    category: 'Prep Strategy',
    summary: 'The updated Verbal section incorporates the 30-second rapid passage recall task where the passage is locked after 30 seconds and candidates must synthesize a 40–80 word summary within 90 seconds.',
    keyTakeaway: 'Focus on technical nouns and causal connectors (However, Consequently, Therefore) during the 30s reading window rather than trivial names.',
    verifiedOfficial: true
  }
];

export interface PortalGuideStep {
  title: string;
  portalName: string;
  steps: string[];
  purpose: string;
  tips: string;
}

export const OFFICIAL_PORTAL_GUIDELINES: PortalGuideStep[] = [
  {
    title: 'Registration & NQT Hall Ticket Generation',
    portalName: 'TCS iON Candidate Portal',
    purpose: 'National Qualifier Test registration, test centre slot booking, hall ticket download, and digital score card retrieval.',
    steps: [
      'Navigate to the official TCS iON NQT landing page during open registration windows.',
      'Log in with your registered email address and credentials.',
      'Select your target NQT test variant (Cognitive + IT Coding for engineering streams).',
      'Verify your college affiliation and fill the academic percentage aggregate fields.',
      'Download your Hall Ticket PDF 3-4 days prior to your allocated test date.'
    ],
    tips: 'Ensure your name on the hall ticket matches your government ID card exactly (Aadhaar / PAN / Passport).'
  },
  {
    title: 'Application Reference ID (CT/DT) Generation',
    portalName: 'TCS NextStep Hiring Portal',
    purpose: 'Profile registration, CT (Campus Talent) / DT (Direct Talent) ID generation, and interview scheduling.',
    steps: [
      'Access TCS NextStep portal under the "IT" or "BPS" category.',
      'Click "Register Now" and select your qualification stream (Engineering / Science).',
      'Fill in primary contact details to generate your unique 9-digit CT/DT Reference ID.',
      'Complete the Application Form across all sections (Personal, Academic, Experience, Declaration).',
      'Ensure the Application Form status reflects "Applied For Drive".'
    ],
    tips: 'Keep your CT/DT Number and password saved securely. You must quote this ID during all campus placement rounds.'
  },
  {
    title: 'Corporate Fresher Hiring Announcements',
    portalName: 'TCS Careers Official Hub',
    purpose: 'Authoritative announcements for off-campus and on-campus engineering hiring phases.',
    steps: [
      'Check the official TCS Careers India portal under Fresher Hiring.',
      'Review official eligibility criteria (e.g. 60% or 6.0 CGPA throughout 10th, 12th, Diploma, UG, PG).',
      'Check permitted backlogs (usually max 1 active backlog at time of appearance allowed for certain drives).',
      'Review permitted education gap rules (maximum 24 months allowed with valid documented justification).'
    ],
    tips: 'Never pay any fees to third-party agents. TCS explicitly states it never charges fees at any stage of hiring.'
  }
];
