import { TopicItem } from '../types';

export const TOPIC_LIBRARY_DATA: TopicItem[] = [
  // --- NUMERICAL ABILITY ---
  {
    id: 'num-number-system',
    sectionId: 'numerical',
    category: 'Arithmetic & Number Theory',
    title: 'Number Systems, LCM/HCF & Remainder Theorem',
    frequencyRating: 'Very High',
    patternVersion: 'both',
    formulaSummary: 'Fundamental divisibility rules, cyclicity of units digits, Chinese Remainder Theorem, and LCM/HCF relations for fractions.',
    coreFormulas: [
      'LCM(a, b) × HCF(a, b) = a × b (Valid only for two positive integers)',
      'HCF of Fractions = HCF(Numerators) / LCM(Denominators)',
      'LCM of Fractions = LCM(Numerators) / HCF(Denominators)',
      'Euler’s Totient Remainder: If gcd(a, n) = 1, then a^φ(n) ≡ 1 (mod n)',
      'Unit digit cyclicity for 2, 3, 7, 8 is 4. For 4, 9 it is 2. For 0, 1, 5, 6 it is 1.'
    ],
    exceptionCases: [
      {
        caseTitle: 'Product Rule Failure with 3 or More Numbers',
        explanation: 'LCM(a, b, c) × HCF(a, b, c) ≠ a × b × c in general! The direct product rule strictly holds ONLY for 2 numbers.',
        trapAlert: 'Never use LCM × HCF = a × b × c for three variables. Instead, write prime factorizations: LCM takes max powers, HCF takes min powers.'
      },
      {
        caseTitle: 'Fractions in Non-Simplified Form',
        explanation: 'Before calculating LCM or HCF of fractions, ALL fractions MUST be reduced to their lowest coprime terms (e.g., 4/6 must be written as 2/3).',
        trapAlert: 'If fractions are not simplified first, HCF(Numerators) and LCM(Denominators) will produce an erroneous result.'
      },
      {
        caseTitle: 'Zero Remainder in Power Cyclicity',
        explanation: 'When power mod 4 == 0 (e.g. 7^48 mod 4 = 0), the effective power to use is 4 (not 0!).',
        trapAlert: '7^48 has the same unit digit as 7^4 (which is 1), not 7^0 (which would be 1 but fails for 2^4 = 16 -> 6 vs 2^0 = 1).'
      }
    ],
    workedExample: {
      problem: 'Find the unit digit of the expression: (234)^102 + (234)^103 + (877)^40',
      solutionSteps: [
        'Step 1: For base ending in 4, cyclicity is 2: 4^odd = 4, 4^even = 6.',
        'Step 2: 102 is even -> unit digit of (234)^102 is 6.',
        'Step 3: 103 is odd -> unit digit of (234)^103 is 4.',
        'Step 4: For base ending in 7, cyclicity is 4. Divide power 40 by 4: remainder is 0.',
        'Step 5: Remainder 0 implies effective power is 4. 7^4 = 2401 -> unit digit is 1.',
        'Step 6: Total unit digit = (6 + 4 + 1) = 11 -> unit digit is 1.'
      ],
      finalAnswer: '1',
      trickNote: 'Notice that 4^even + 4^odd always ends in 6 + 4 = 10 (unit digit 0), so you only needed to evaluate the 7^40 term!'
    }
  },
  {
    id: 'num-percentages-profit-loss',
    sectionId: 'numerical',
    category: 'Commercial Math',
    title: 'Percentages, Profit & Loss, Faulty Weights',
    frequencyRating: 'Very High',
    patternVersion: 'both',
    formulaSummary: 'Successive percentage changes, marked price to selling price relations, and true vs false weight equations.',
    coreFormulas: [
      'Net Successive Change: a + b + (ab / 100)%',
      'SP = CP × (100 + P%) / 100 = MP × (100 - D%) / 100',
      'Faulty Weight Profit % = [(True Weight - False Weight) / False Weight] × 100%',
      'If Price increases by R%, consumption must decrease by [R / (100 + R)] × 100% to keep expenditure constant.'
    ],
    exceptionCases: [
      {
        caseTitle: 'Combined False Weight + Marked Price Markup',
        explanation: 'When a dealer marks up price by x% AND uses a faulty weight that gives y grams instead of 1000g, the multiplying factors MUST be multiplied, not added.',
        trapAlert: 'Overall Multiplier = [ (100 + x) / 100 ] × [ 1000 / y ]. Do not simply sum percentages.'
      },
      {
        caseTitle: 'Successive Discount Non-Additivity',
        explanation: 'Two successive discounts of 20% and 10% do NOT equal a 30% discount. Net discount = 20 + 10 - (20×10)/100 = 28%.',
        trapAlert: 'Always subtract the product term (ab/100) when applying discounts.'
      }
    ],
    workedExample: {
      problem: 'A dishonest shopkeeper sells sugar at cost price but uses a false weight of 900g instead of 1kg. Furthermore, he adds 10% adulteration sand (free cost). What is his net profit percentage?',
      solutionSteps: [
        'Step 1: Due to false weight: He delivers 900g for the price of 1000g. Factor 1 = 1000 / 900.',
        'Step 2: Due to 10% adulteration: Out of 100 units sold, 10 units are zero-cost sand. Effectively, 90 units pure sugar yield price of 100 units. Factor 2 = 100 / 90 or 1.1.',
        'Step 3: Effective Selling Multiplier = (1000 / 900) × (10 / 9) = 100 / 81.',
        'Step 4: Profit % = [(100 - 81) / 81] × 100% = (19 / 81) × 100% ≈ 23.456%.'
      ],
      finalAnswer: '23.46%',
      trickNote: 'Never calculate profit on the marked target weight; profit percentage is always indexed to the actual merchant cost incurred.'
    }
  },
  {
    id: 'num-si-ci',
    sectionId: 'numerical',
    category: 'Commercial Math',
    title: 'Simple & Compound Interest Differentials',
    frequencyRating: 'High',
    patternVersion: 'both',
    formulaSummary: 'Standard SI/CI formulations, half-yearly and quarterly compounding, and shortcut difference formulas for 2 and 3 years.',
    coreFormulas: [
      'SI = (P × R × T) / 100',
      'CI Amount = P × (1 + R/100)^T',
      'Difference between CI and SI for 2 Years: D₂ = P × (R / 100)²',
      'Difference between CI and SI for 3 Years: D₃ = P × (R / 100)² × [3 + (R / 100)] = D₂ × (3 + R/100)',
      'Half-yearly compounding: Rate becomes R/2, Time becomes 2T.'
    ],
    exceptionCases: [
      {
        caseTitle: 'Fractional Time Periods in Compound Interest',
        explanation: 'For a time like 2 years 4 months (2 + 1/3 yrs), standard formula becomes: Amount = P × (1 + R/100)² × (1 + (R/3)/100).',
        trapAlert: 'Do not raise the power to 2.333 as a float; break the compounding into integer years plus simple interest for the remainder fraction.'
      },
      {
        caseTitle: 'Different Interest Rates across Consecutive Years',
        explanation: 'If rate is R₁ in year 1, R₂ in year 2, Amount = P(1 + R₁/100)(1 + R₂/100).',
        trapAlert: 'Do not average the rates (R₁+R₂)/2 because compounding amplifies earlier growth.'
      }
    ],
    workedExample: {
      problem: 'The difference between Compound Interest and Simple Interest on a certain principal for 3 years at 10% per annum is ₹620. Find the principal sum P.',
      solutionSteps: [
        'Step 1: Use 3-year difference formula: D₃ = P × (R / 100)² × (3 + R / 100).',
        'Step 2: Substitute given values: 620 = P × (10 / 100)² × (3 + 10 / 100).',
        'Step 3: 620 = P × (1 / 100) × (3.1).',
        'Step 4: 620 = P × (3.1 / 100) = P × (31 / 1000).',
        'Step 5: P = (620 × 1000) / 31 = 20 × 1000 = ₹20,000.'
      ],
      finalAnswer: '₹20,000',
      trickNote: 'Using the D₃ shortcut takes 15 seconds instead of calculating full 3-year CI and SI equations separately.'
    }
  },
  {
    id: 'num-time-speed-distance',
    sectionId: 'numerical',
    category: 'Kinematics & Motion',
    title: 'Time, Speed, Distance, Boats & Relative Speed',
    frequencyRating: 'Very High',
    patternVersion: 'both',
    formulaSummary: 'Speed-Time-Distance fundamentals, average speed for equal distances, relative speeds, and upstream/downstream river kinematics.',
    coreFormulas: [
      'Average Speed (Equal Distances d): V_avg = (2 × v₁ × v₂) / (v₁ + v₂)',
      'Relative Speed (Opposite Direction): v_rel = v₁ + v₂',
      'Relative Speed (Same Direction): v_rel = |v₁ - v₂|',
      'Boats: Downstream Speed (D) = u + v; Upstream Speed (U) = u - v (where u = boat speed in still water, v = stream speed)',
      'Still water speed u = (D + U) / 2; Stream speed v = (D - U) / 2',
      'Late/Early Formula: Distance = (v₁ × v₂) / |v₁ - v₂| × (Total Time Difference in hours)'
    ],
    exceptionCases: [
      {
        caseTitle: 'Average Speed over Equal Time vs Equal Distance',
        explanation: 'If a vehicle travels at v₁ for time t and v₂ for equal time t, Average Speed = (v₁ + v₂) / 2 (Arithmetic Mean). If it covers equal DISTANCES, Average Speed = 2v₁v₂/(v₁+v₂) (Harmonic Mean).',
        trapAlert: 'TCS questions often switch between "half the time" and "half the distance". Verify which dimension is equal before applying the formula.'
      },
      {
        caseTitle: 'Train Crossing a Platform vs Man on Platform',
        explanation: 'When crossing a platform of length L_p, Total Distance = L_train + L_p. When crossing a man standing on platform, Total Distance = L_train only.',
        trapAlert: 'Do not add platform length if the train is passing a person on the platform.'
      }
    ],
    workedExample: {
      problem: 'Walking at 3/4th of his usual speed, a candidate reaches the TCS NQT exam center 20 minutes late. What is his usual travel time?',
      solutionSteps: [
        'Step 1: Distance is constant. Speed ratio = 3/4 of usual.',
        'Step 2: Since Speed is inversely proportional to Time, Time ratio = 4/3 of usual.',
        'Step 3: Extra time taken = 4/3 T - T = 1/3 T = 20 minutes.',
        'Step 4: Usual time T = 20 × 3 = 60 minutes (1 hour).'
      ],
      finalAnswer: '60 minutes',
      trickNote: 'Whenever speed becomes (a/b), new time becomes (b/a). Extra time = |b - a|/a × T.'
    }
  },
  {
    id: 'num-work-chain-classic',
    sectionId: 'numerical',
    category: 'Work & Efficiency (Classic Focus)',
    title: 'Work Equivalence, Men-Women Chain Rule (Classic)',
    frequencyRating: 'High',
    patternVersion: 'classic',
    formulaSummary: 'Classic multi-worker equivalence, M₁D₁H₁/W₁ = M₂D₂H₂/W₂ formulations, and man-woman rate substitution equations.',
    coreFormulas: [
      'Chain Rule: (M₁ × D₁ × H₁ × E₁) / W₁ = (M₂ × D₂ × H₂ × E₂) / W₂',
      'If a Men = b Women = c Boys, normalize all efficiencies to a single base unit.'
    ],
    exceptionCases: [
      {
        caseTitle: 'Unbalanced Work Quantity W',
        explanation: 'If second group builds double the road or reaps half the field, W₂ must be adjusted in denominator.',
        trapAlert: 'Never forget to place the work quantity W in the denominator.'
      }
    ],
    workedExample: {
      problem: '12 men or 18 women can reap a field in 14 days. In how many days can 8 men and 16 women reap the same field?',
      solutionSteps: [
        'Step 1: 12 Men = 18 Women => 1 Man = 1.5 Women.',
        'Step 2: 8 Men + 16 Women = 8(1.5) + 16 = 28 Women equivalent.',
        'Step 3: Using M₁D₁ = M₂D₂ with Women: 18 × 14 = 28 × D₂.',
        'Step 4: D₂ = (18 × 14) / 28 = 252 / 28 = 9 days.'
      ],
      finalAnswer: '9 days',
      trickNote: 'Convert all entities into the entity with the simplest integer multiplier.'
    }
  },

  // --- VERBAL ABILITY ---
  {
    id: 'vrb-passage-recall-2026',
    sectionId: 'verbal',
    category: '2026 New Format Core',
    title: '30-Second Rapid Passage Recall & Synthesis (2026)',
    frequencyRating: 'Very High',
    patternVersion: 'new_2026',
    formulaSummary: 'Cognitive retention framework for the 30-second reading window followed by locked 90-second typing synthesis.',
    coreFormulas: [
      'First 10s: Identify core topic sentence & thesis statement',
      'Next 15s: Anchor key technical nouns, statistical figures, and causal transitions (However, Because, Consequently)',
      'Final 5s: Memorize concluding implication or strategic outcome',
      'Writing Phase (90s): 3-sentence structure (Topic anchor + Supporting causal logic + Concluding consequence) in 40–80 words'
    ],
    exceptionCases: [
      {
        caseTitle: 'Over-Focusing on Trivial Names vs Causal Logic',
        explanation: 'TCS iON passage recall scoring bot rewards technical keywords and causal transitions over spelling of minor names.',
        trapAlert: 'Do not waste memory on trivial names; retain the functional relationships and domain concepts.'
      },
      {
        caseTitle: 'Under Word Count Penalties',
        explanation: 'Writing fewer than 40 words triggers automatic length penalty from the automated scoring engine.',
        trapAlert: 'Ensure your summary exceeds 40 words with complete grammatical clauses.'
      }
    ],
    workedExample: {
      problem: 'Passage: "Deep transformers utilize self-attention to process tokens in parallel, bypassing RNN gradient bottlenecks. However, quadratic memory O(N²) limits ultra-long context, driving adoption of flash attention."',
      solutionSteps: [
        'Step 1: Extract anchors: Transformers, self-attention, parallel processing, RNN bottleneck, O(N²) quadratic memory, flash attention.',
        'Step 2: Draft Sentence 1: Transformers use self-attention for parallel computation without RNN bottlenecks.',
        'Step 3: Draft Sentence 2: Although effective, O(N²) quadratic memory scaling restricts long sequences, necessitating flash attention techniques.'
      ],
      finalAnswer: 'Synthesized 42-word concise summary meeting all keyword thresholds.',
      trickNote: 'Keep sentences active and directly linked with causal transition words.'
    }
  },
  {
    id: 'vrb-email-writing-classic',
    sectionId: 'verbal',
    category: 'Classic Format Core',
    title: 'Formal Business Email Writing with Clues (Classic)',
    frequencyRating: 'High',
    patternVersion: 'classic',
    formulaSummary: 'Classic 10-minute email writing prompt utilizing mandatory outline keywords with professional corporate etiquette.',
    coreFormulas: [
      'Standard Structure: Subject Line -> Formal Salutation -> Purpose Paragraph (incorporating Clues 1-2) -> Action/Mitigation Paragraph (Clues 3-4) -> Professional Sign-off (Clue 5)',
      'Word Count Window: Strict 50–100 words with zero grammatical errors'
    ],
    exceptionCases: [
      {
        caseTitle: 'Omitting Any Single Mandatory Clue',
        explanation: 'TCS evaluation algorithm automatically docks marks for every missing outline keyword.',
        trapAlert: 'Underline or mentally tick off each supplied clue word as you write.'
      }
    ],
    workedExample: {
      problem: 'Write an email to team lead requesting server maintenance window with clues: scheduled upgrade, downtime 2 hours, database indexing, Saturday midnight, backup verified.',
      solutionSteps: [
        'Step 1: Craft clear subject line with purpose.',
        'Step 2: Use formal salutation "Dear Mr. / Ms. [Name]".',
        'Step 3: Weave all 5 mandatory phrases naturally without changing their core grammatical meaning.',
        'Step 4: Verify word count sits between 50 and 100 words.'
      ],
      finalAnswer: 'Completed 68-word compliant business communication.',
      trickNote: 'Do not use colloquial slang ("Hey guys", "cheers", emojis).'
    }
  },
  {
    id: 'vrb-grammar-concord',
    sectionId: 'verbal',
    category: 'Grammar & Syntax',
    title: 'Subject-Verb Concord, Inversions & Prepositions',
    frequencyRating: 'Very High',
    patternVersion: 'both',
    formulaSummary: 'Proximity rules for disjunctive subjects, negative introductory inversions, and standard prepositional collocations.',
    coreFormulas: [
      'Neither A nor B + Verb -> Verb agrees strictly with subject B (closest)',
      'A as well as B + Verb -> Verb agrees strictly with primary subject A',
      'Negative Adverb Inversions: "No sooner had... than", "Hardly had... when", "Scarcely had... when"',
      'Collocations: Comply with, Abide by, Accused of, Prevent from, Prohibit from'
    ],
    exceptionCases: [
      {
        caseTitle: 'No Sooner Paired with "When" or "Then"',
        explanation: '"No sooner" MUST ALWAYS pair with "than". Pairing with "when" or "then" is a classic TCS error trap.',
        trapAlert: 'Never select "No sooner ... when". It is always "No sooner ... than".'
      }
    ],
    workedExample: {
      problem: 'Correct the sentence: "Neither the project director nor the systems architects was aware of the network outage."',
      solutionSteps: [
        'Step 1: Identify connective: "Neither ... nor".',
        'Step 2: Identify closer subject: "the systems architects" (plural).',
        'Step 3: Plural subject requires plural auxiliary verb "were aware".'
      ],
      finalAnswer: 'Neither the project director nor the systems architects were aware of the network outage.',
      trickNote: 'Ignore the singular "project director"; only the subject adjacent to the verb governs the agreement in "neither/nor".'
    }
  },

  // --- REASONING ABILITY ---
  {
    id: 'reas-syllogisms-few',
    sectionId: 'reasoning',
    category: 'Deductive Logic',
    title: 'Syllogisms (Only a Few & Possibility Traps)',
    frequencyRating: 'Very High',
    patternVersion: 'both',
    formulaSummary: 'Deconstruction of "Only a few" compound statements and possibility boundary rules.',
    coreFormulas: [
      '"Only a few A are B" = "Some A are B" + "Some A are NOT B"',
      'If "Some A are NOT B" is true, then "All A can be B is a possibility" is ALWAYS FALSE',
      'However, "All B can be A is a possibility" CAN BE TRUE'
    ],
    exceptionCases: [
      {
        caseTitle: 'Asymmetric Possibility in "Only a few"',
        explanation: 'In "Only a few A are B", A can never be fully inside B, but B CAN be fully inside A.',
        trapAlert: 'Pay close attention to direction: All A in B is impossible; All B in A is possible!'
      }
    ],
    workedExample: {
      problem: 'Statements: Only a few Routers are Switches. All Switches are Hubs.\nConclusion I: Some Routers are Hubs.\nConclusion II: All Routers can be Switches.',
      solutionSteps: [
        'Step 1: "Only a few Routers are Switches" means some routers are switches and some routers are NOT switches.',
        'Step 2: Since all switches are hubs, the router-switch overlap is also in Hubs -> Conclusion I follows.',
        'Step 3: Since some routers are definitely NOT switches, all routers can NEVER be switches -> Conclusion II does NOT follow.'
      ],
      finalAnswer: 'Only Conclusion I follows',
      trickNote: '"Only a few" is a definitive restriction that blocks universal affirmative possibility.'
    }
  },
  {
    id: 'reas-seating-circular',
    sectionId: 'reasoning',
    category: 'Analytical Puzzles',
    title: 'Circular & Linear Seating Arrangements',
    frequencyRating: 'Very High',
    patternVersion: 'both',
    formulaSummary: 'Clockwise vs Anti-clockwise orientation for facing center vs facing outward, and linear dual-row coordinate mapping.',
    coreFormulas: [
      'Facing Center: Left is Clockwise, Right is Anti-Clockwise',
      'Facing Outward: Left is Anti-Clockwise, Right is Clockwise',
      'Linear North: Left is West, Right is East. Linear South: Left is East, Right is West.'
    ],
    exceptionCases: [
      {
        caseTitle: 'Mixed Facing Directions in Circle',
        explanation: 'When some people face center and some face outward, always mark the individual’s inward/outward arrow before evaluating left/right.',
        trapAlert: 'Never assume uniform clockwise direction when orientations are mixed.'
      }
    ],
    workedExample: {
      problem: 'Six people A, B, C, D, E, F sit in a circle facing center. A is 2nd to left of C. D is opposite A. B is between A and E. Who is to immediate right of D?',
      solutionSteps: [
        'Step 1: Fix C at bottom position (pos 1). Facing center, Left is clockwise -> A is at pos 5.',
        'Step 2: D is opposite A -> D is at pos 2.',
        'Step 3: B is between A and E -> B at pos 6, E at pos 4. F takes pos 3.',
        'Step 4: Immediate right of D (pos 2 facing center) is pos 1 (C).'
      ],
      finalAnswer: 'C',
      trickNote: 'Always place the first fixed reference anchor at the bottom of your sketch.'
    }
  },
  {
    id: 'reas-machine-cycles-classic',
    sectionId: 'reasoning',
    category: 'Classic Sorting Logic',
    title: 'Machine Input-Output Sequential Sorting (Classic)',
    frequencyRating: 'Medium',
    patternVersion: 'classic',
    formulaSummary: 'Classic word and number alternating shifting rules, inward-outward rearrangement, and step count prediction.',
    coreFormulas: [
      'Left-Right Alternating: Largest Number Left, Alphabetically Last Word Right',
      'Auto-Shift: If an item lands in its target position naturally, it does not consume a separate step.'
    ],
    exceptionCases: [
      {
        caseTitle: 'Auto-Shift Counting Error',
        explanation: 'If a step naturally positions the subsequent required element, it is processed simultaneously.',
        trapAlert: 'Always inspect if the remaining elements are already in order before declaring total step count.'
      }
    ],
    workedExample: {
      problem: 'Input: 54 zoo 12 apple 88 lion. What is Step 1 for descending number / ascending word rearrangement?',
      solutionSteps: [
        'Step 1: Identify highest number: 88.',
        'Step 2: Shift 88 to leftmost index: "88 54 zoo 12 apple lion".'
      ],
      finalAnswer: '88 54 zoo 12 apple lion',
      trickNote: 'Trace step-by-step without skipping intermediate states.'
    }
  },

  // --- ADVANCED APTITUDE (2026 FOCUS) ---
  {
    id: 'adv-radar-di-2026',
    sectionId: 'adv_aptitude',
    category: '2026 Advanced Quant',
    title: 'Advanced Data Interpretation (Radars & Multi-Tier)',
    frequencyRating: 'Very High',
    patternVersion: 'new_2026',
    formulaSummary: 'Interpreting radar charts, multivariable tables, CAGR, weighted profitability, and rapid ratio estimation.',
    coreFormulas: [
      'CAGR = [(Final / Initial)^(1/n) - 1] × 100%',
      'Percentage Point Differential = |Rate A - Rate B|',
      'Weighted Average = (w₁x₁ + w₂x₂) / (w₁ + w₂)'
    ],
    exceptionCases: [
      {
        caseTitle: 'Percentage Increase vs Percentage Point Increase',
        explanation: 'If profit margin increases from 10% to 12%, percentage point change is 2%, but percentage growth is (2/10) × 100 = 20%.',
        trapAlert: 'Verify whether the question demands "percentage growth" or "percentage point change".'
      }
    ],
    workedExample: {
      problem: 'Company revenue in 2022 was $40M with 15% margin. In 2024, revenue was $60M with 20% margin. Find the CAGR of net profit.',
      solutionSteps: [
        'Step 1: 2022 Profit = $40M × 15% = $6.0M.',
        'Step 2: 2024 Profit = $60M × 20% = $12.0M.',
        'Step 3: Growth Factor = 12 / 6 = 2.0 over 2 years.',
        'Step 4: CAGR = (2.0)^(1/2) - 1 = 1.4142 - 1 = 41.42%.'
      ],
      finalAnswer: '41.42%',
      trickNote: 'Profit grew by 100% total, so annual CAGR is √2 - 1 ≈ 41.4%.'
    }
  },
  {
    id: 'adv-prime-coding-2026',
    sectionId: 'adv_coding',
    category: '2026 Prime-Tier Coding',
    title: 'Prime-Cadre Algorithmic Problem Solving (DP & Hashing)',
    frequencyRating: 'Very High',
    patternVersion: 'new_2026',
    formulaSummary: 'Knapsack DP, Prefix Sums with Hash Maps, Sliding Window, Expand Around Center, and O(N) linear time optimization.',
    coreFormulas: [
      'Prefix Sum Subarray: cur_sum - k in Map => count += map[cur_sum - k]',
      'Unbounded Knapsack: dp[x] = min(dp[x], dp[x - coin] + 1)',
      'Expand Around Center Palindrome: O(N²) time with O(1) space'
    ],
    exceptionCases: [
      {
        caseTitle: 'Integer Overflow in Large Summations',
        explanation: 'Cumulative prefix sums can exceed 2×10^9. In C++/Java, use long long / long.',
        trapAlert: 'Always declare accumulator sums as 64-bit integers to prevent hidden test case failures.'
      }
    ],
    workedExample: {
      problem: 'Find continuous subarrays summing to K in [1, 1, 1] with K = 2.',
      solutionSteps: [
        'Step 1: Initialize map = {0: 1}, cur_sum = 0, count = 0.',
        'Step 2: Element 1: sum=1, (1-2)=-1 not in map. map={0:1, 1:1}.',
        'Step 3: Element 1: sum=2, (2-2)=0 is in map (count+=1). map={0:1, 1:1, 2:1}.',
        'Step 4: Element 1: sum=3, (3-2)=1 is in map (count+=1). Total count = 2.'
      ],
      finalAnswer: '2',
      trickNote: 'Map lookup provides O(N) performance vs O(N²) nested loops.'
    }
  }
];
