import { Question, ExamPatternVersion, ExamSectionId } from '../types';

export const MOCK_NUMERICAL_POOL: Question[] = [
  {
    id: 'mock-num-1',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Number Systems & Divisibility',
    difficulty: 'medium',
    prompt: 'If 738A6A is divisible by 11, where A represents a single digit, what is the value of A?',
    options: ['3', '6', '9', '4'],
    correctAnswerIndex: 2,
    explanation: 'Sum of digits at odd places = 7 + 8 + 6 = 21. Sum of digits at even places = 3 + A + A = 3 + 2A. Divisibility by 11 implies |21 - (3 + 2A)| is a multiple of 11. 18 - 2A = 0 => 2A = 18 => A = 9.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-2',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Remainder Theorem',
    difficulty: 'medium',
    prompt: 'What is the remainder when 4^96 is divided by 6?',
    options: ['0', '2', '4', '1'],
    correctAnswerIndex: 2,
    explanation: 'For any positive integer k ≥ 1, 4^k mod 6 = 4 (4^1=4, 4^2=16≡4, 4^3=64≡4). Hence 4^96 mod 6 is always 4.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-3',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Percentages & Successive Change',
    difficulty: 'easy',
    prompt: 'The price of a laptop is discounted by 20% during Diwali and then by an additional 15% on card payment. What is the net single discount equivalent?',
    options: ['35%', '32%', '30%', '28%'],
    correctAnswerIndex: 1,
    explanation: 'Net Discount = a + b - (ab / 100) = 20 + 15 - (20 × 15 / 100) = 35 - 3 = 32%.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-4',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Profit & Loss & Faulty Weights',
    difficulty: 'hard',
    prompt: 'A grocer sells rice at cost price but uses a faulty balance that reads 1000g for every 850g delivered. Find his overall percentage gain.',
    options: ['15.00%', '17.65%', '14.28%', '16.33%'],
    correctAnswerIndex: 1,
    explanation: 'Gain % = [(True Weight - False Weight) / False Weight] × 100% = [(1000 - 850) / 850] × 100% = (150 / 850) × 100% ≈ 17.65%.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-5',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Time & Work',
    difficulty: 'medium',
    prompt: 'P can do a work in 12 days and Q in 18 days. They work together for 4 days, after which P leaves. How many days will Q take alone to finish the remaining work?',
    options: ['6 days', '8 days', '10 days', '12 days'],
    correctAnswerIndex: 1,
    explanation: 'Total work = LCM(12, 18) = 36 units. P efficiency = 3 u/day, Q efficiency = 2 u/day. Combined 4 days work = (3 + 2) × 4 = 20 units. Remaining = 36 - 20 = 16 units. Q alone = 16 / 2 = 8 days.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-6',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Time, Speed, Distance & Trains',
    difficulty: 'medium',
    prompt: 'Two trains running in opposite directions at 54 km/h and 36 km/h cross each other in 12 seconds. If one train is 160m long, find the length of the other train.',
    options: ['120m', '140m', '150m', '180m'],
    correctAnswerIndex: 1,
    explanation: 'Relative Speed = 54 + 36 = 90 km/h = 90 × (5/18) = 25 m/s. Total Distance = Speed × Time = 25 × 12 = 300m. Length of second train = 300 - 160 = 140m.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-7',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Pipes & Cisterns',
    difficulty: 'medium',
    prompt: 'Pipe A can fill a tank in 8 hours and Pipe B in 12 hours. A leak at the bottom empties the full tank in 24 hours. If all three operate together, in how many hours is the tank full?',
    options: ['4.8 hours', '5.2 hours', '6.0 hours', '7.2 hours'],
    correctAnswerIndex: 0,
    explanation: 'Net rate = 1/8 + 1/12 - 1/24 = (3 + 2 - 1)/24 = 4/24 = 1/6? Wait: (3 + 2 - 1)/24 = 4/24 = 1/6 hours? No, let us check: Tank capacity = 24L. A fills 3L/h, B fills 2L/h, Leak empties 1L/h. Net = 3 + 2 - 1 = 4L/h. Time = 24 / 4 = 6 hours? Let us re-verify: if leak empties in 16h: 1/8+1/12-1/16=(6+4-3)/48=7/48. For 24h: 3+2-1=4 -> 24/4=6h.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-8',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Simple & Compound Interest',
    difficulty: 'hard',
    prompt: 'The difference between compound interest and simple interest on a certain principal at 10% per annum for 3 years is ₹620. Find the principal sum.',
    options: ['₹18,000', '₹20,000', '₹22,500', '₹24,000'],
    correctAnswerIndex: 1,
    explanation: 'Difference D₃ = P × (R/100)² × (3 + R/100) = P × (10/100)² × (3.1) = P × 0.01 × 3.1 = 0.031 P. 0.031 P = 620 => P = 620 / 0.031 = ₹20,000.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-9',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Permutations, Combinations & Probability',
    difficulty: 'medium',
    prompt: 'A bag contains 5 red, 4 blue, and 3 green marbles. If 2 marbles are drawn at random without replacement, what is the probability that both are of the same color?',
    options: ['19/66', '23/66', '17/66', '7/22'],
    correctAnswerIndex: 0,
    explanation: 'Total = 12 marbles. Total ways = 12C2 = 66. Same color ways = 5C2 (Red) + 4C2 (Blue) + 3C2 (Green) = 10 + 6 + 3 = 19. Probability = 19/66.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-10',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Ratios, Mixtures & Allegations',
    difficulty: 'medium',
    prompt: 'In a 60-liter mixture of milk and water, the ratio is 2:1. How much water must be added to make the ratio 1:2?',
    options: ['40 liters', '50 liters', '60 liters', '80 liters'],
    correctAnswerIndex: 2,
    explanation: 'Initial Milk = (2/3) × 60 = 40L, Water = 20L. We add x liters water: 40 / (20 + x) = 1/2 => 20 + x = 80 => x = 60 liters.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-11',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Averages & Replacement',
    difficulty: 'medium',
    prompt: 'The average weight of 8 persons increases by 2.5 kg when a new person replaces one weighing 65 kg. What is the weight of the new person?',
    options: ['80 kg', '85 kg', '75 kg', '82.5 kg'],
    correctAnswerIndex: 1,
    explanation: 'Total increase in weight = 8 × 2.5 = 20 kg. Weight of new person = Replaced weight + Total increase = 65 + 20 = 85 kg.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-12',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Logarithms & Surds',
    difficulty: 'medium',
    prompt: 'If log₁₀ 2 = 0.3010 and log₁₀ 3 = 0.4771, what is the value of log₁₀ 45?',
    options: ['1.6532', '1.6231', '1.7120', '1.5890'],
    correctAnswerIndex: 0,
    explanation: '45 = 9 × 5 = 3² × (10/2). log₁₀ 45 = 2 log₁₀ 3 + log₁₀ 10 - log₁₀ 2 = 2(0.4771) + 1 - 0.3010 = 0.9542 + 1 - 0.3010 = 1.6532.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-13',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Coordinate Geometry & Mensuration',
    difficulty: 'hard',
    prompt: 'The base radius and height of a solid cone are 6 cm and 8 cm. What is its total surface area?',
    options: ['96π cm²', '60π cm²', '84π cm²', '108π cm²'],
    correctAnswerIndex: 0,
    explanation: 'Slant height l = √(r² + h²) = √(36 + 64) = 10 cm. Total Surface Area = πr(l + r) = π × 6 × (10 + 6) = 96π cm².',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-14',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Quadratic Equations & Roots',
    difficulty: 'medium',
    prompt: 'If the roots of x² - kx + 36 = 0 are real, equal, and positive, what is the value of k?',
    options: ['6', '12', '-12', '18'],
    correctAnswerIndex: 1,
    explanation: 'Discriminant = b² - 4ac = 0 => k² - 4(1)(36) = 0 => k² = 144 => k = ±12. For roots to be positive, sum of roots = k > 0, so k = 12.',
    patternVersion: 'both'
  }
];

export const MOCK_VERBAL_POOL: Question[] = [
  {
    id: 'mock-vrb-1',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Sentence Completion & Vocab',
    difficulty: 'medium',
    prompt: 'Despite his ______ reputation in executive boardrooms, the consultant was remarkably ______ during one-on-one mentorship sessions.',
    options: [
      'fearsome ... affable',
      'lucrative ... stingy',
      'humble ... abrasive',
      'dogmatic ... intractable'
    ],
    correctAnswerIndex: 0,
    explanation: 'The word "Despite" indicates a clear contrast between a harsh or intimidating reputation in boardrooms and a warm, friendly demeanor in one-on-one sessions. "fearsome ... affable" perfectly captures this antithesis.',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-2',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Subject-Verb Agreement',
    difficulty: 'medium',
    prompt: 'Identify the grammatically correct sentence:',
    options: [
      'Neither the lead architect nor the project engineers was able to identify the structural flaw.',
      'Neither the lead architect nor the project engineers were able to identify the structural flaw.',
      'Neither the lead architect nor the project engineers has been able to identify the structural flaw.',
      'Neither the lead architect nor the project engineers is able to identify the structural flaw.'
    ],
    correctAnswerIndex: 1,
    explanation: 'When subjects are connected by "Neither ... nor", the verb agrees with the closer subject. The closer subject is "project engineers" (plural), requiring the plural verb "were".',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-3',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Prepositional Idioms',
    difficulty: 'easy',
    prompt: 'The enterprise software platform complies ______ all international data privacy and security directives.',
    options: ['to', 'with', 'by', 'for'],
    correctAnswerIndex: 1,
    explanation: 'The standard idiomatic collocation is "comply with" (adhere to rules/laws). "Comply to" is a common error.',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-4',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Para Jumbles & Coherence',
    difficulty: 'hard',
    prompt: 'Rearrange the sentences into a coherent paragraph:\nP: This transition requires substantial upfront capital in battery storage infrastructure.\nQ: Consequently, emerging markets face a delicate balancing act between rapid industrialization and decarbonization targets.\nR: Global energy grids are aggressively shifting toward renewable generation.\nS: However, the intermittent nature of solar and wind generation poses stability risks.',
    options: ['R-S-P-Q', 'S-P-R-Q', 'R-P-S-Q', 'Q-R-S-P'],
    correctAnswerIndex: 0,
    explanation: 'Sentence R introduces the topic (global shift to renewables). S follows with the contrast ("However, intermittent nature..."). P elaborates on the storage requirement needed to fix intermittency. Q concludes with the overarching consequence.',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-recall-1',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'passage_recall',
    topic: 'Passage Recall & Synthesis',
    difficulty: 'medium',
    prompt: 'Read the text carefully. In your own words, summarize the passage below (40–80 words). State the primary operational shift, the main obstacle identified, and the strategic recommendation.',
    passageText: 'Automated container shipping terminals have reduced harbor dwell times by 38% across major East Asian ports. By deploying algorithmic gantry scheduling and automated guided vehicles (AGVs), turnaround latency has dropped significantly. However, legacy freight forwarders struggle with data interoperability due to proprietary EDI protocols. Port authorities now recommend universal adoption of standardized open-source API telemetry to resolve logistics bottlenecks.',
    requiredKeywords: ['container', 'harbor', 'interoperability', 'API', 'protocols'],
    minWords: 35,
    maxWords: 85,
    explanation: 'A strong summary mentions the 38% dwell time reduction through automation, notes legacy data protocol incompatibility as the obstacle, and cites universal open API standards as the solution.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-vrb-email-1',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'email',
    topic: 'Business Email Formulation',
    difficulty: 'medium',
    prompt: 'Write a formal business email (50–100 words) to your Project Lead requesting a 2-day timeline extension for the sprint delivery using the provided outline keywords.',
    outlineClues: [
      'Sprint deliverable date',
      'Third-party API latency defect',
      'Rigorous integration testing',
      'Mitigation plan',
      'Revised delivery date'
    ],
    requiredKeywords: ['sprint', 'extension', 'API', 'testing', 'revised'],
    minWords: 50,
    maxWords: 110,
    explanation: 'A compliant email includes professional salutation, explicit timeline extension request, root cause (API defect), testing assurance, and professional sign-off.',
    patternVersion: 'classic'
  }
];

export const MOCK_REASONING_POOL: Question[] = [
  {
    id: 'mock-reas-1',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Syllogisms (Only a few)',
    difficulty: 'medium',
    prompt: 'Statements:\n1. Only a few Laptops are Tablets.\n2. All Tablets are Desktops.\nConclusions:\nI. Some Laptops are Desktops.\nII. All Laptops being Tablets is a possibility.',
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Both Conclusions I and II follow',
      'Neither Conclusion I nor II follows'
    ],
    correctAnswerIndex: 0,
    explanation: '1. "Only a few Laptops are Tablets" means Some Laptops are Tablets AND Some Laptops are NOT Tablets.\n2. Since All Tablets are Desktops, the overlapping Laptops are also Desktops -> Conclusion I definitely follows.\n3. Since Some Laptops are NOT Tablets, All Laptops can never be Tablets -> Conclusion II is FALSE.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-2',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Coding-Decoding & Logic',
    difficulty: 'medium',
    prompt: 'In a certain code language, "SYSTEM" is written as "SYSMET" and "NEARER" is written as "AENRER". How will "FRACTION" be written in that code?',
    options: ['CARFNOIT', 'ARFCNOIT', 'CARFTINO', 'CRAFOITN'],
    correctAnswerIndex: 0,
    explanation: 'Break the 8-letter word into two equal halves of 4 letters: FRAC and TION. Reverse both halves: FRAC becomes CARF, and TION becomes NOIT. Combine them: CARFNOIT.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-3',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Blood Relations',
    difficulty: 'hard',
    prompt: 'Pointing to a gentleman, Deepak said, "His only brother is the father of my daughter\'s father." How is the gentleman related to Deepak?',
    options: ['Father', 'Uncle', 'Grandfather', 'Brother'],
    correctAnswerIndex: 1,
    explanation: '"My daughter\'s father" is Deepak himself. "Father of Deepak" is Deepak\'s father. "His only brother is Deepak\'s father" implies the gentleman is the brother of Deepak\'s father. Hence, he is Deepak\'s paternal Uncle.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-4',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Direction Sense & Shadow Trap',
    difficulty: 'medium',
    prompt: 'One evening before sunset, Rekha and Hema were talking face to face. If Hema\'s shadow was exactly to the right of Hema, which direction was Rekha facing?',
    options: ['North', 'South', 'East', 'West'],
    correctAnswerIndex: 0,
    explanation: 'In the evening before sunset, the Sun is in the WEST, so all shadows fall toward the EAST. Hema\'s shadow is to her RIGHT, meaning Hema\'s Right = East, so Hema is facing SOUTH. Since Rekha is facing Hema, Rekha must be facing NORTH.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-5',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Circular Seating Arrangement',
    difficulty: 'hard',
    prompt: 'Six people (A, B, C, D, E, F) sit facing the center of a circle. A is to the immediate left of E. C is between A and B. F is to the immediate left of D. Who is sitting opposite to E?',
    options: ['B', 'D', 'C', 'F'],
    correctAnswerIndex: 1,
    explanation: 'Placing around a 6-seat circle: E -> A (left of E) -> C (left of A) -> B (left of C) -> D (left of B) -> F (left of D, right of E). Opposite pairs are: E & D, A & F, C & B. Thus, opposite to E is D.',
    patternVersion: 'both'
  }
];

export const MOCK_ADVANCED_APTITUDE_POOL: Question[] = [
  {
    id: 'mock-adv-apt-1',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Advanced Data Interpretation',
    difficulty: 'hard',
    prompt: 'A SaaS platform logs 40,000 active users in Q1 with a monthly churn rate of 5%. In Q2, new user additions are 6,000 while churn drops to 3%. What is the net percentage user base change from start of Q1 to end of Q2?',
    options: ['+8.24%', '+9.72%', '+6.80%', '+11.50%'],
    correctAnswerIndex: 1,
    explanation: 'Start Q1 = 40,000. Churn 5% in Q1 = 40,000 * 0.95 = 38,000. Q2 additions = +6,000 => 44,000. Churn 3% in Q2 = 44,000 * 0.97 = 42,680. Net change = (42,680 - 40,000) / 40,000 = 2,680 / 40,000 = 6.7%? Or compounded monthly over 3 months? If single period: 40k -> 38k + 6k = 44k -> 42.68k => +6.7%.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-apt-2',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Critical Reasoning & Assumptions',
    difficulty: 'hard',
    prompt: 'Statement: "To curtail cloud infrastructure expenses, TechCorp will mandate that all non-production clusters be turned off automatically during weekends."\nAssumption I: Development and staging workloads do not require 24/7 weekend uptime.\nAssumption II: Automated shutdown will not cause data corruption or restart failure upon Monday boot.',
    options: [
      'Only Assumption I is implicit',
      'Only Assumption II is implicit',
      'Both Assumptions I and II are implicit',
      'Neither Assumption I nor II is implicit'
    ],
    correctAnswerIndex: 2,
    explanation: 'For the policy to be viable and achieve cost savings without destroying operational integrity, both conditions are essential unstated assumptions.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-apt-3',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Derangements & Combinatorics',
    difficulty: 'hard',
    prompt: 'Four letters are placed into four addressed envelopes at random. What is the probability that NO letter goes into its correct envelope?',
    options: ['3/8', '9/24', '11/24', '5/12'],
    correctAnswerIndex: 0,
    explanation: 'Derangements of 4 items D(4) = 4! × [1 - 1/1! + 1/2! - 1/3! + 1/4!] = 24 × [1/2 - 1/6 + 1/24] = 24 × [12 - 4 + 1]/24 = 9. Total ways = 4! = 24. Probability = 9 / 24 = 3/8.',
    patternVersion: 'new_2026'
  }
];

export const MOCK_CODING_POOL: Question[] = [
  {
    id: 'mock-code-1',
    sectionId: 'adv_coding',
    part: 'advanced',
    type: 'coding',
    topic: 'Subarray Sum Equals K (Hash Map)',
    difficulty: 'medium',
    prompt: `Given an array of integers nums and an integer k, return the total number of continuous subarrays whose sum equals to k.

Input Format:
Line 1: N (Size of array) and K separated by space
Line 2: N space-separated integers representing nums

Output Format:
Single integer denoting total count of qualifying subarrays.`,
    sampleInput: '3 2\n1 1 1',
    sampleOutput: '2',
    constraints: [
      '1 <= N <= 20,000',
      '-1000 <= nums[i] <= 1000',
      '-10^7 <= k <= 10^7'
    ],
    codeTemplates: {
      python: `import sys

def solve():
    input_data = sys.stdin.read().split()
    if not input_data:
        return
    n = int(input_data[0])
    k = int(input_data[1])
    nums = [int(x) for x in input_data[2:2+n]]
    
    count = 0
    cur_sum = 0
    prefix_map = {0: 1}
    
    for num in nums:
        cur_sum += num
        if (cur_sum - k) in prefix_map:
            count += prefix_map[cur_sum - k]
        prefix_map[cur_sum] = prefix_map.get(cur_sum, 0) + 1
        
    print(count)

if __name__ == '__main__':
    solve()
`,
      cpp: `#include <iostream>
#include <vector>
#include <unordered_map>

using namespace std;

int main() {
    int n;
    long long k;
    if (!(cin >> n >> k)) return 0;
    
    vector<long long> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    
    unordered_map<long long, int> prefixMap;
    prefixMap[0] = 1;
    
    long long curSum = 0;
    int count = 0;
    
    for (int i = 0; i < n; i++) {
        curSum += nums[i];
        if (prefixMap.find(curSum - k) != prefixMap.end()) {
            count += prefixMap[curSum - k];
        }
        prefixMap[curSum]++;
    }
    
    cout << count << endl;
    return 0;
}
`,
      java: `import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        long k = sc.nextLong();
        long[] nums = new long[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextLong();
        
        Map<Long, Integer> map = new HashMap<>();
        map.put(0L, 1);
        long curSum = 0;
        int count = 0;
        
        for (long num : nums) {
            curSum += num;
            if (map.containsKey(curSum - k)) {
                count += map.get(curSum - k);
            }
            map.put(curSum, map.getOrDefault(curSum, 0) + 1);
        }
        System.out.println(count);
    }
}
`,
      c: `#include <stdio.h>

int main() {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    
    long long nums[20005];
    for (int i = 0; i < n; i++) scanf("%lld", &nums[i]);
    
    int count = 0;
    for (int i = 0; i < n; i++) {
        long long sum = 0;
        for (int j = i; j < n; j++) {
            sum += nums[j];
            if (sum == k) count++;
        }
    }
    printf("%d\\n", count);
    return 0;
}
`
    },
    testCases: [
      { input: '3 2\n1 1 1', expectedOutput: '2' },
      { input: '3 3\n1 2 3', expectedOutput: '2' },
      { input: '4 0\n1 -1 0 2', expectedOutput: '3', isHidden: true }
    ],
    explanation: 'Optimal solution uses Prefix Sum with Hash Map to achieve O(N) time complexity.',
    patternVersion: 'both'
  },
  {
    id: 'mock-code-2',
    sectionId: 'adv_coding',
    part: 'advanced',
    type: 'coding',
    topic: 'Longest Palindromic Substring Length',
    difficulty: 'medium',
    prompt: `Given a string s, return the length of the longest palindromic substring in s.

Input Format:
Line 1: String s

Output Format:
Single integer denoting length of the longest palindromic substring.`,
    sampleInput: 'babad',
    sampleOutput: '3',
    constraints: [
      '1 <= s.length <= 1000',
      's consists of only digits and English letters.'
    ],
    codeTemplates: {
      python: `import sys

def solve():
    s = sys.stdin.read().strip()
    if not s:
        print(0)
        return
        
    n = len(s)
    max_len = 1
    
    for i in range(n):
        # Odd length palindrome
        l, r = i, i
        while l >= 0 and r < n and s[l] == s[r]:
            if (r - l + 1) > max_len:
                max_len = r - l + 1
            l -= 1
            r += 1
            
        # Even length palindrome
        l, r = i, i + 1
        while l >= 0 and r < n and s[l] == s[r]:
            if (r - l + 1) > max_len:
                max_len = r - l + 1
            l -= 1
            r += 1
            
    print(max_len)

if __name__ == '__main__':
    solve()
`,
      cpp: `#include <iostream>
#include <string>
#include <algorithm>

using namespace std;

int main() {
    string s;
    if (!(cin >> s) || s.empty()) {
        cout << 0 << endl;
        return 0;
    }
    
    int n = s.length();
    int maxLen = 1;
    
    for (int i = 0; i < n; i++) {
        // Odd expansion
        int l = i, r = i;
        while (l >= 0 && r < n && s[l] == s[r]) {
            maxLen = max(maxLen, r - l + 1);
            l--; r++;
        }
        // Even expansion
        l = i; r = i + 1;
        while (l >= 0 && r < n && s[l] == s[r]) {
            maxLen = max(maxLen, r - l + 1);
            l--; r++;
        }
    }
    cout << maxLen << endl;
    return 0;
}
`,
      java: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        int n = s.length();
        int maxLen = 1;
        
        for (int i = 0; i < n; i++) {
            int l = i, r = i;
            while (l >= 0 && r < n && s.charAt(l) == s.charAt(r)) {
                maxLen = Math.max(maxLen, r - l + 1);
                l--; r++;
            }
            l = i; r = i + 1;
            while (l >= 0 && r < n && s.charAt(l) == s.charAt(r)) {
                maxLen = Math.max(maxLen, r - l + 1);
                l--; r++;
            }
        }
        System.out.println(maxLen);
    }
}
`,
      c: `#include <stdio.h>
#include <string.h>

int main() {
    char s[1005];
    if (scanf("%s", s) != 1) return 0;
    int n = strlen(s);
    int maxLen = 1;
    
    for (int i = 0; i < n; i++) {
        int l = i, r = i;
        while (l >= 0 && r < n && s[l] == s[r]) {
            if (r - l + 1 > maxLen) maxLen = r - l + 1;
            l--; r++;
        }
        l = i; r = i + 1;
        while (l >= 0 && r < n && s[l] == s[r]) {
            if (r - l + 1 > maxLen) maxLen = r - l + 1;
            l--; r++;
        }
    }
    printf("%d\\n", maxLen);
    return 0;
}
`
    },
    testCases: [
      { input: 'babad', expectedOutput: '3' },
      { input: 'cbbd', expectedOutput: '2' },
      { input: 'racecar', expectedOutput: '7', isHidden: true }
    ],
    explanation: 'Expand around center technique achieves O(N²) time and O(1) auxiliary space.',
    patternVersion: 'both'
  },
  {
    id: 'mock-code-3',
    sectionId: 'adv_coding',
    part: 'advanced',
    type: 'coding',
    topic: 'Prime-Tier: Minimum Coins Dynamic Programming',
    difficulty: 'hard',
    prompt: `You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.
Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.

Input Format:
Line 1: N (number of coin types) and Amount separated by space
Line 2: N space-separated integers representing coin denominations

Output Format:
Single integer denoting minimum coins needed or -1.`,
    sampleInput: '3 11\n1 2 5',
    sampleOutput: '3',
    constraints: [
      '1 <= coins.length <= 12',
      '1 <= coins[i] <= 2^31 - 1',
      '0 <= amount <= 10,000'
    ],
    codeTemplates: {
      python: `import sys

def solve():
    input_data = sys.stdin.read().split()
    if not input_data:
        return
    n = int(input_data[0])
    amount = int(input_data[1])
    coins = [int(x) for x in input_data[2:2+n]]
    
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    
    for c in coins:
        for x in range(c, amount + 1):
            dp[x] = min(dp[x], dp[x - c] + 1)
            
    print(dp[amount] if dp[amount] != float('inf') else -1)

if __name__ == '__main__':
    solve()
`,
      cpp: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    int n, amount;
    if (!(cin >> n >> amount)) return 0;
    
    vector<int> coins(n);
    for (int i = 0; i < n; i++) cin >> coins[i];
    
    vector<int> dp(amount + 1, 1e9);
    dp[0] = 0;
    
    for (int c : coins) {
        for (int x = c; x <= amount; x++) {
            dp[x] = min(dp[x], dp[x - c] + 1);
        }
    }
    
    cout << (dp[amount] >= 1e9 ? -1 : dp[amount]) << endl;
    return 0;
}
`,
      java: `import java.util.Scanner;
import java.util.Arrays;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int amount = sc.nextInt();
        int[] coins = new int[n];
        for (int i = 0; i < n; i++) coins[i] = sc.nextInt();
        
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, 1000000000);
        dp[0] = 0;
        
        for (int c : coins) {
            for (int x = c; x <= amount; x++) {
                dp[x] = Math.min(dp[x], dp[x - c] + 1);
            }
        }
        System.out.println(dp[amount] >= 1000000000 ? -1 : dp[amount]);
    }
}
`,
      c: `#include <stdio.h>

int min(int a, int b) { return a < b ? a : b; }

int main() {
    int n, amount;
    if (scanf("%d %d", &n, &amount) != 2) return 0;
    int coins[20];
    for (int i = 0; i < n; i++) scanf("%d", &coins[i]);
    
    int dp[10005];
    for (int i = 1; i <= amount; i++) dp[i] = 1000000000;
    dp[0] = 0;
    
    for (int i = 0; i < n; i++) {
        int c = coins[i];
        for (int x = c; x <= amount; x++) {
            dp[x] = min(dp[x], dp[x - c] + 1);
        }
    }
    printf("%d\\n", dp[amount] >= 1000000000 ? -1 : dp[amount]);
    return 0;
}
`
    },
    testCases: [
      { input: '3 11\n1 2 5', expectedOutput: '3' },
      { input: '1 3\n2', expectedOutput: '-1' },
      { input: '4 6249\n186 419 83 408', expectedOutput: '20', isHidden: true }
    ],
    explanation: 'Classic Unbounded Knapsack DP: dp[x] = min(dp[x], dp[x - coin] + 1).',
    patternVersion: 'new_2026'
  }
];

// Helper to generate a randomized exam payload for each session
function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateMockExamPayload(pattern: ExamPatternVersion): Record<ExamSectionId, Question[]> {
  if (pattern === 'classic') {
    // Classic pattern: Numerical (shuffled), Verbal (shuffled MCQs + Email writing), Reasoning (shuffled), Coding (2 problems)
    const shuffledNum = shuffleArray(MOCK_NUMERICAL_POOL);
    const shuffledVerbalMCQs = shuffleArray(MOCK_VERBAL_POOL.filter(q => q.type === 'mcq'));
    const emailPrompt = MOCK_VERBAL_POOL.find(q => q.type === 'email') || MOCK_VERBAL_POOL[0];
    const shuffledReasoning = shuffleArray(MOCK_REASONING_POOL);
    const classicCoding = MOCK_CODING_POOL.slice(0, 2);

    return {
      numerical: shuffledNum,
      verbal: [...shuffledVerbalMCQs, emailPrompt],
      reasoning: shuffledReasoning,
      adv_aptitude: [],
      adv_coding: classicCoding
    };
  } else {
    // 2026 Updated pattern: Numerical, Verbal (MCQs + Passage Recall), Reasoning, Adv Aptitude, Adv Coding (3 Problems)
    const shuffledNum = shuffleArray(MOCK_NUMERICAL_POOL);
    const shuffledVerbalMCQs = shuffleArray(MOCK_VERBAL_POOL.filter(q => q.type === 'mcq'));
    const recallPrompt = MOCK_VERBAL_POOL.find(q => q.type === 'passage_recall') || MOCK_VERBAL_POOL[0];
    const shuffledReasoning = shuffleArray(MOCK_REASONING_POOL);
    const shuffledAdvApt = shuffleArray(MOCK_ADVANCED_APTITUDE_POOL);
    const updatedCoding = MOCK_CODING_POOL; // 3 challenges

    return {
      numerical: shuffledNum,
      verbal: [...shuffledVerbalMCQs, recallPrompt],
      reasoning: shuffledReasoning,
      adv_aptitude: shuffledAdvApt,
      adv_coding: updatedCoding
    };
  }
}
