import { NewsItem } from '../types';

export const NEWS_RESOURCES_DATA: NewsItem[] = [
  {
    id: 'news-2026-pattern',
    title: 'TCS NQT 2026 Pattern Consolidation: Part A & Part B Gating Architecture',
    date: 'February 2026',
    category: 'Pattern Update',
    summary: 'TCS iON has finalized the two-stage test structure comprising 190 minutes total duration. Foundation (Part A: 75 mins) serves as the primary gateway for all candidates, while Part B (Advanced Aptitude + 90 mins Coding) gates Digital and Prime band qualification.',
    keyTakeaway: 'Foundation clearance is mandatory. Skipping or underperforming in Numerical or Reasoning in Part A locks you out of Ninja and invalidates any score in Advanced Part B.',
    officialSourceUrl: 'https://learning.tcsionhub.in/hub/national-qualifier-test/',
    verifiedOfficial: true
  },
  {
    id: 'news-proctoring-updates',
    title: 'Zero-Tolerance Tab-Switch & Browser Visibility Enforcement on TCS iON',
    date: 'January 2026',
    category: 'Pattern Update',
    summary: 'Candidate reports confirm strict enforcement of the Page Visibility API in recent national hiring drives. Any window blur, alt-tab, or multi-display mouse departure results in immediate exam termination with zero appeal window.',
    keyTakeaway: 'Always practice on a dedicated single monitor without background notifications, split screens, or hotkey interruptions.',
    verifiedOfficial: true
  },
  {
    id: 'news-compensation-bands',
    title: '2026 Hiring Cadre Structure: Ninja vs Digital vs Prime Salary Benchmarks',
    date: 'January 2026',
    category: 'Hiring Cycle',
    summary: 'TCS recruits fresh engineering and science graduates across 3 primary remuneration cadres. Ninja (~₹3.36 LPA) evaluates Foundation accuracy; Digital (~₹7.0-7.5 LPA) requires 1-2 Advanced Coding completions; Prime (~₹9.0-11.5 LPA) demands all 3 coding challenges with optimal Big-O complexity.',
    keyTakeaway: 'Band allocation is determined purely through competitive algorithmic ranking. TCS does not disclose specific numeric cutoffs.',
    verifiedOfficial: false
  },
  {
    id: 'news-coding-compiler',
    title: 'Advanced Coding Environment: Supported Compilers and Hidden Edge Cases',
    date: 'December 2025',
    category: 'Prep Strategy',
    summary: 'The TCS iON in-browser code editor supports C (GCC 9.3), C++ (GCC 11), Java (OpenJDK 17), and Python (3.9+). 70% of evaluation weight relies on hidden test cases testing integer overflows, boundary limits, and negative numbers.',
    keyTakeaway: 'Avoid naive O(N²) quadratic loops and ALWAYS use 64-bit integer types (long long in C++, long in Java) to prevent overflow on test suites.',
    verifiedOfficial: true
  },
  {
    id: 'news-verbal-passage-recall',
    title: 'Verbal Ability: The Passage Recall Time Trap Strategy',
    date: 'November 2025',
    category: 'Prep Strategy',
    summary: 'The 25-minute Verbal section allocates 20 sentence completions, 4 reading/recall questions, and 1 business email query. Candidates spending more than 4 minutes on the reading passage consistently run out of time.',
    keyTakeaway: 'Target 35 seconds per sentence completion to bank 6 full minutes for the reading passage and email formulation.',
    verifiedOfficial: true
  }
];

export const OFFICIAL_EXTERNAL_LINKS = [
  {
    title: 'TCS iON Official NQT Portal',
    url: 'https://learning.tcsionhub.in/hub/national-qualifier-test/',
    description: 'The sole authoritative platform for NQT test registration, hall tickets, and official scorecards.'
  },
  {
    title: 'TCS NextStep Hiring Portal',
    url: 'https://nextstep.tcs.com/',
    description: 'Primary portal for candidate registration (CT/DT Reference ID generation) and interview scheduling.'
  },
  {
    title: 'TCS Careers Official Hub',
    url: 'https://www.tcs.com/careers/india/tcs-fresher-hiring',
    description: 'Official corporate announcements for fresher off-campus and on-campus engineering hiring cycles.'
  }
];
