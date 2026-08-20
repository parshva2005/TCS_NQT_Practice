import { TopicItem } from '../types';

export const TOPIC_LIBRARY_DATA: TopicItem[] = [
  // --- NUMERICAL ABILITY ---
  {
    id: 'num-number-system',
    sectionId: 'numerical',
    category: 'Arithmetic & Number Theory',
    title: 'Number Systems, LCM/HCF & Remainder Theorem',
    frequencyRating: 'Very High',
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
      problem: 'A man travels from A to B at 40 km/h and reaches 15 minutes late. If he travels at 60 km/h, he reaches 5 minutes early. Find the distance between A and B.',
      solutionSteps: [
        'Step 1: Time difference Δt = 15 min late - (-5 min early) = 20 minutes.',
        'Step 2: Convert Δt to hours: 20 / 60 = 1/3 hour.',
        'Step 3: Apply Late/Early shortcut: Distance = (v₁ × v₂) / (v₂ - v₁) × Δt.',
        'Step 4: Distance = (40 × 60) / (60 - 40) × (1/3) = (2400 / 20) × (1/3) = 120 × (1/3) = 40 km.'
      ],
      finalAnswer: '40 km',
      trickNote: 'Total time difference is 15 + 5 = 20 min (not 15 - 5 = 10 min), because late (+15) and early (-5) lie on opposite sides of the scheduled arrival time.'
    }
  },
  {
    id: 'num-time-work',
    sectionId: 'numerical',
    category: 'Arithmetic & Rates',
    title: 'Time & Work, Alternate Days, Pipes & Cisterns',
    frequencyRating: 'Very High',
    formulaSummary: 'Work efficiency mapping, LCM work units method, negative work rates in cistern leakages, and group efficiency formulas (M₁D₁H₁/W₁ = M₂D₂H₂/W₂).',
    coreFormulas: [
      'Total Work = LCM of individual times taken (standard units approach)',
      'Daily Work Rate = Total Work Units / Total Days required',
      'Chain Rule: (M₁ × D₁ × H₁ × E₁) / W₁ = (M₂ × D₂ × H₂ × E₂) / W₂',
      'Pipes & Cisterns: Net Rate = Filling Rate - Emptying Rate'
    ],
    exceptionCases: [
      {
        caseTitle: 'Alternate Day Work with Unequal Efficiencies',
        explanation: 'When workers alternate (A on day 1, B on day 2), calculate the progress in 2-day cycles. When near completion, calculate the exact fraction of the day needed by the active worker.',
        trapAlert: 'Never divide the remainder work by the combined 2-day rate; evaluate who takes the final shift individually.'
      },
      {
        caseTitle: 'Negative Efficiency Exceeding Reservoir Capacity',
        explanation: 'A leak can only drain water that is currently present in the tank.',
        trapAlert: 'If tank starts empty and filling rate > leak rate, the net positive rate applies. If leak rate > filling rate, the tank will never fill.'
      }
    ],
    workedExample: {
      problem: 'A can complete a job in 12 days, and B can complete it in 18 days. If they work on alternate days starting with A, in how many days will the work be finished?',
      solutionSteps: [
        'Step 1: Total Work = LCM(12, 18) = 36 units.',
        'Step 2: Efficiency of A = 36 / 12 = 3 units/day. Efficiency of B = 36 / 18 = 2 units/day.',
        'Step 3: In 1 cycle of 2 days (A + B), work completed = 3 + 2 = 5 units.',
        'Step 4: Number of complete 2-day cycles: 36 / 5 = 7 cycles (35 units completed in 14 days).',
        'Step 5: Remaining work = 36 - 35 = 1 unit.',
        'Step 6: Day 15 is A\'s turn. Time needed by A = 1 unit / 3 units per day = 1/3 day.',
        'Step 7: Total time taken = 14 + 1/3 = 14 1/3 days (or 14.33 days).'
      ],
      finalAnswer: '14 1/3 days (14.33 days)',
      trickNote: 'Do not extrapolate 36/2.5 = 14.4 days! Exact integer cycle counting is mandatory for alternate work.'
    }
  },
  {
    id: 'num-pandc-prob',
    sectionId: 'numerical',
    category: 'Combinatorics',
    title: 'Permutations, Combinations & Probability',
    frequencyRating: 'High',
    formulaSummary: 'Arrangement of distinct and identical items, circular permutations, selection rules, independent events, and conditional probability.',
    coreFormulas: [
      'nPr = n! / (n - r)! ; nCr = n! / [r! (n - r)!]',
      'Permutation of repeated items: n! / (p! × q! × r!)',
      'Circular Permutation: (n - 1)! for asymmetric objects; (n - 1)! / 2 for necklaces/beads',
      'Complementary Probability: P(At least one occurrence) = 1 - P(None occurs)',
      'P(A ∪ B) = P(A) + P(B) - P(A ∩ B)'
    ],
    exceptionCases: [
      {
        caseTitle: 'Circular Permutations with Flip Symmetry',
        explanation: 'If a circular arrangement can be flipped over (like a necklace, garland, or key ring), clockwise and counter-clockwise arrangements are identical.',
        trapAlert: 'Use (n-1)!/2 for necklaces, but (n-1)! for people seated around a circular table.'
      },
      {
        caseTitle: 'Vowels Coming Together vs Never Coming Together',
        explanation: 'To find "never together", calculate Total Arrangements - Arrangements where they ARE together (tie them in a bundle).',
        trapAlert: 'Never attempt to place consonants first and then calculate vowel slots unless strict alternation is explicitly asked.'
      }
    ],
    workedExample: {
      problem: 'In how many different ways can the letters of the word "ENGINEERING" be arranged such that all the 3 E\'s are never together?',
      solutionSteps: [
        'Step 1: Total letters in ENGINEERING = 11. Counts: E=3, N=3, G=2, I=2, R=1.',
        'Step 2: Total unrestricted arrangements = 11! / (3! × 3! × 2! × 2! × 1!) = 39,916,800 / (6 × 6 × 2 × 2) = 277,200.',
        'Step 3: Bundle all 3 E\'s as one single entity [EEE]. Total entities = (11 - 3 + 1) = 9 entities (counts: [EEE]=1, N=3, G=2, I=2, R=1).',
        'Step 4: Arrangements where all 3 E\'s are together = 9! / (3! × 2! × 2! × 1!) = 362,880 / 24 = 15,120.',
        'Step 5: Never together = Total - Together = 277,200 - 15,120 = 262,080.'
      ],
      finalAnswer: '262,080 ways',
      trickNote: 'The [EEE] bundle internal arrangement is 3!/3! = 1 (identical letters), so no internal multiplier is needed.'
    }
  },

  // --- VERBAL ABILITY ---
  {
    id: 'verb-sentence-completion',
    sectionId: 'verbal',
    category: 'Grammar & Context',
    title: 'Sentence Completion & Context Clues',
    frequencyRating: 'Very High',
    formulaSummary: 'Identifying pivot transition words (However, Although, Despite vs Furthermore, Consequently) and tonal coherence.',
    coreFormulas: [
      'Contrast Markers (Reverse polarity): Although, Despite, In contrast, Paradoxically, While, Nonetheless',
      'Support Markers (Maintain polarity): Furthermore, Consequently, In addition, In fact, Because, Since',
      'Subject-Verb Agreement Inversion: "Neither the manager nor the engineers [were/was] present" -> Verb agrees with closest subject (engineers -> were).'
    ],
    exceptionCases: [
      {
        caseTitle: 'Parenthetical Interruptions in Subject-Verb Agreement',
        explanation: 'Phrases like "as well as", "along with", "together with", "in addition to", and "accompanied by" do NOT alter the number of the subject.',
        trapAlert: '"The CEO, along with his five vice presidents, [is / are] attending." Correct is IS, because CEO is singular!'
      },
      {
        caseTitle: 'Correlative Conjunction Closest-Noun Rule',
        explanation: 'For "Neither...nor", "Either...or", "Not only...but also", the verb must agree in number and person with the noun closest to it.',
        trapAlert: '"Either the students or the professor [has / have] the key." Professor is closest, so HAS is correct.'
      }
    ],
    workedExample: {
      problem: 'Fill in the blank: "Despite the board’s ______ initial reception of the proposal, the team’s persistence eventually ______ overwhelming support across all executive divisions."',
      solutionSteps: [
        'Step 1: Notice the contrast pivot word "Despite".',
        'Step 2: The second clause ends with "overwhelming support", which is strongly positive.',
        'Step 3: "Despite" requires the first blank to be negative or skeptical, while the second blank should mean "garnered", "secured", or "earned".',
        'Step 4: Ideal pair match: "lukewarm / secured" or "skeptical / garnered".'
      ],
      finalAnswer: 'lukewarm ... secured',
      trickNote: 'Always establish the polarity (+ or -) of each clause before evaluating word options.'
    }
  },
  {
    id: 'verb-passage-recall',
    sectionId: 'verbal',
    category: 'Comprehension Strategy',
    title: 'Passage Recall & Inference Technique',
    frequencyRating: 'High',
    formulaSummary: 'TCS iON often uses a passage-recall format where text may be viewed before answering related recall questions.',
    coreFormulas: [
      'Scanning for Proper Nouns, Dates, Quantitative figures, and causal relationships',
      'Distinguishing Direct Recall vs Inference: Recall questions must match facts stated; Inference questions extrapolate logical intent without introducing external assumptions.'
    ],
    exceptionCases: [
      {
        caseTitle: 'Over-generalization Traps (Extreme Words)',
        explanation: 'Options containing absolute qualifiers like "Always", "Never", "Only", "Completely", or "Solely" are almost invariably wrong unless the passage explicitly used those exact words.',
        trapAlert: 'Look for nuanced modal qualifiers like "often", "can lead to", "tends to", or "suggests".'
      }
    ],
    workedExample: {
      problem: 'Passage excerpt: "Quantum dot displays enhance color gamut by utilizing nanometer-sized semiconductor crystals that emit specific frequencies of light when energized. While currently more expensive to synthesize than conventional OLED layers, their inorganic core resists burn-in degradation."\nQuestion: Which statement is directly supported by the text?',
      solutionSteps: [
        'Step 1: Check facts: QD uses nanometer semiconductors; emits light when energized; more expensive than OLED; resists burn-in.',
        'Step 2: Evaluate options: Option A: "QD is cheaper to manufacture than OLED." (Contradicts text).',
        'Step 3: Option B: "Inorganic composition gives QD displays greater resistance to burn-in compared to organic layers." (Directly supported by the text).',
        'Step 4: Option C: "QD displays will completely replace OLED in 2 years." (Unsubstantiated speculation).'
      ],
      finalAnswer: 'Option B (Inorganic composition provides burn-in resistance)',
      trickNote: 'Never bring outside technical knowledge; rely strictly on verbatim causal links in the provided passage.'
    }
  },
  {
    id: 'verb-email-writing',
    sectionId: 'verbal',
    category: 'Business Communication',
    title: 'Professional Email Writing Architecture',
    frequencyRating: 'High',
    formulaSummary: 'Structuring formal correspondence: Subject Line -> Professional Salutation -> Purpose -> Context/Action Items -> Professional Sign-off.',
    coreFormulas: [
      'Standard Structure: [Clear Action-Oriented Subject] -> [Formal Salutation (Dear Mr./Ms. Lastname or Dear Team)] -> [Opening Intent Statement] -> [Bullet Points for Key Details] -> [Clear Call-to-Action with Deadline] -> [Professional Sign-off (Best regards, Sincerely)]',
      'Mandatory Tone: Formal, polite, concise, active voice, devoid of informal slang (no "hey", "thx", "asap" in caps).'
    ],
    exceptionCases: [
      {
        caseTitle: 'Tone Mismatch in Escalation Emails',
        explanation: 'Even when communicating urgent project delays or client disputes, the email must remain objective and solutions-oriented rather than accusatory.',
        trapAlert: 'Avoid emotional verbs like "You failed to deliver". Use neutral passive or process-oriented phrasing: "The deliverables for milestone 2 remain pending review."'
      }
    ],
    workedExample: {
      problem: 'You must compose an email requesting an extension for a client milestone due to unexpected server downtime. Identify the most professional opening sentence.',
      solutionSteps: [
        'Step 1: Compare candidates: Candidate A: "Hey team, server died so we can\'t finish on time."',
        'Step 2: Candidate B: "I am writing to formally request a 48-hour extension on the Phase 2 milestone deliverable due to unexpected infrastructure maintenance."',
        'Step 3: Candidate B clearly specifies the request, the timeframe (48 hours), the specific milestone (Phase 2), and the root cause in professional register.'
      ],
      finalAnswer: 'Candidate B (Clear, quantified, respectful formal request)',
      trickNote: 'In TCS email MCQs, the correct option always contains an explicit timeframe and actionable resolution.'
    }
  },

  // --- REASONING ABILITY ---
  {
    id: 'reas-series-coding',
    sectionId: 'reasoning',
    category: 'Logical Deduction',
    title: 'Number/Letter Series & Coding-Decoding',
    frequencyRating: 'Very High',
    formulaSummary: 'Difference of differences, prime step progressions, twin interleaved series, and reverse alphabetical position mapping (A=1...Z=26, A=Z, B=Y via Sum=27 rule).',
    coreFormulas: [
      'Sum of Opposite Letters in Alphabet = 27 (e.g. A(1) + Z(26) = 27; C(3) + X(24) = 27)',
      'Letter Shift Rules: Forward Shift (+k), Backward Shift (-k), Alternating (+k, -m)',
      'Double Difference Series: When first differences are not obvious, check Δ₂ (second order differences).'
    ],
    exceptionCases: [
      {
        caseTitle: 'Interleaved (Twin) Series Hidden Traps',
        explanation: 'If numbers fluctuate up and down (e.g., 4, 18, 7, 15, 10, 12...), it is almost always TWO interleaved independent series at odd and even positions.',
        trapAlert: 'Do not calculate difference between adjacent terms in an oscillating sequence; split into odd-indexed and even-indexed sub-series.'
      }
    ],
    workedExample: {
      problem: 'Find the next term in the sequence: 3, 7, 15, 31, 63, ?',
      solutionSteps: [
        'Step 1: Method 1: Differences: 7-3=4, 15-7=8, 31-15=16, 63-31=32.',
        'Step 2: The differences double at each step: next difference = 32 × 2 = 64.',
        'Step 3: Next term = 63 + 64 = 127.',
        'Step 4: Method 2 (Formula): Term(n) = 2 × Term(n-1) + 1. (63 × 2) + 1 = 127.'
      ],
      finalAnswer: '127',
      trickNote: 'Recognizing patterns as (2^k - 1) gives an immediate answer in under 5 seconds.'
    }
  },
  {
    id: 'reas-blood-relations',
    sectionId: 'reasoning',
    category: 'Deductive Logic',
    title: 'Blood Relations & Direction Sense Traps',
    frequencyRating: 'Very High',
    formulaSummary: 'Hierarchical family tree notation (+ for Male, - for Female, = for Married, | for Generation gap) and cardinal direction vector summation with shadow rules.',
    coreFormulas: [
      'Generation Map: Grandparents (+2) -> Parents/Uncles (+1) -> Siblings/Self (0) -> Children (-1)',
      'Shadow Rules: At Sunrise (Sun in East), Shadow falls towards WEST. At Sunset (Sun in West), Shadow falls towards EAST.',
      'Pythagorean Distance: D = √(Δx² + Δy²)'
    ],
    exceptionCases: [
      {
        caseTitle: 'Assuming Gender from Name in Blood Relations',
        explanation: 'In logical reasoning, NEVER assume gender from a person\'s name (e.g., "Kiran" or "Robin") unless explicitly qualified by a pronoun or relationship descriptor (brother, mother).',
        trapAlert: 'If question asks "How is A related to B?" and gender of A is undetermined, the answer is "Cannot be determined" or "Sibling/Cousin".'
      },
      {
        caseTitle: 'Shadow at 12:00 Noon',
        explanation: 'At exactly 12:00 PM noon, the sun is directly overhead, so no lateral shadow is cast in cardinal directions.',
        trapAlert: 'If a question asks for shadow direction at 12 noon, the answer is "No shadow formed".'
      }
    ],
    workedExample: {
      problem: 'One morning after sunrise, Suresh was standing facing a pole. The shadow of the pole fell exactly to his right. Which direction was Suresh facing?',
      solutionSteps: [
        'Step 1: Morning after sunrise implies Sun is in the EAST.',
        'Step 2: Therefore, all shadows fall towards the WEST.',
        'Step 3: The shadow falls to Suresh\'s RIGHT side, which means Suresh\'s Right is pointing WEST.',
        'Step 4: If Right = West, then Left = East, Facing Direction = SOUTH, and Back = North.'
      ],
      finalAnswer: 'South',
      trickNote: 'Quick physical check: Turn so your right hand points West (away from morning sun). Your face will point South.'
    }
  },
  {
    id: 'reas-syllogisms',
    sectionId: 'reasoning',
    category: 'Deductive Logic',
    title: 'Syllogisms: Only a Few & Possibility Rules',
    frequencyRating: 'Very High',
    formulaSummary: 'Modern syllogism rules: "Only a few A are B" means both "Some A are B" AND "Some A are NOT B". "All A can be B is a possibility".',
    coreFormulas: [
      '"Only a few A are B" = (Some A are B) + (Some A are NOT B)',
      '"Only A are B" = "All B are A" (and B cannot be anything else)',
      'Complementary Pairs for "Either-Or": 1. (Some + No), 2. (All + Some Not) with same subject and predicate.'
    ],
    exceptionCases: [
      {
        caseTitle: '"Only a few" vs "Some"',
        explanation: '"Some A are B" allows the possibility of "All A are B". But "ONLY A FEW A are B" strictly forbids "All A are B".',
        trapAlert: 'If statement says "Only a few A are B", then the conclusion "All A being B is a possibility" is FALSE.'
      },
      {
        caseTitle: 'Definite Conclusion vs Possibility',
        explanation: 'If a conclusion is definitely true from Venn diagram overlap, saying "X being Y is a possibility" is considered FALSE/redundant in formal logic exams.',
        trapAlert: 'A possibility can only hold if it is not already a definite certainty.'
      }
    ],
    workedExample: {
      problem: 'Statements:\n1. Only a few Pens are Pencils.\n2. All Pencils are Erasers.\nConclusions:\nI. Some Pens are Erasers.\nII. All Pens being Pencils is a possibility.',
      solutionSteps: [
        'Step 1: Statement 1 means Some Pens are Pencils AND Some Pens are NOT Pencils.',
        'Step 2: Since All Pencils are Erasers, the part of Pens that are Pencils must also be Erasers. -> Conclusion I is DEFINITELY TRUE.',
        'Step 3: Statement 1 explicitly dictates that Some Pens are NOT Pencils. Therefore, All Pens can NEVER be Pencils. -> Conclusion II is FALSE.'
      ],
      finalAnswer: 'Only Conclusion I follows',
      trickNote: '"Only a few" is the #1 tested syllogism concept in TCS NQT.'
    }
  },

  // --- ADVANCED APTITUDE (QUANT & REASONING) ---
  {
    id: 'adv-data-interpretation',
    sectionId: 'adv_aptitude',
    category: 'Advanced Quantitative',
    title: 'Advanced Data Interpretation & Growth Rates',
    frequencyRating: 'Very High',
    formulaSummary: 'Multi-table cross-referencing, CAGR vs Simple Annual Growth, percentage point differentials, and rapid ratio approximations.',
    coreFormulas: [
      'Percentage Growth = [(Final - Initial) / Initial] × 100%',
      'Percentage Point Difference = |Percentage A - Percentage B| (Not a percentage of a percentage)',
      'CAGR = [(Final / Initial)^(1/n) - 1] × 100%'
    ],
    exceptionCases: [
      {
        caseTitle: 'Percentage Increase vs Percentage Point Increase',
        explanation: 'If interest rate increases from 10% to 12%, the percentage point increase is 2%, but the percentage increase in rate is (2/10) × 100 = 20%.',
        trapAlert: 'Always check if the question requests "percentage growth" or "percentage point change".'
      }
    ],
    workedExample: {
      problem: 'Company revenue in 2022 was $40M with profit margin 15%. In 2023, revenue grew by 25% and profit margin increased to 20%. What was the percentage increase in total profit from 2022 to 2023?',
      solutionSteps: [
        'Step 1: 2022 Profit = $40M × 15% = $6.0M.',
        'Step 2: 2023 Revenue = $40M × 1.25 = $50M.',
        'Step 3: 2023 Profit = $50M × 20% = $10.0M.',
        'Step 4: Percentage increase in profit = [(10 - 6) / 6] × 100% = (4 / 6) × 100% = 66.67%.'
      ],
      finalAnswer: '66.67%',
      trickNote: 'Notice profit growth (66.7%) is much higher than individual revenue growth (25%) or margin growth (33.3%) because they multiply!'
    }
  },
  {
    id: 'adv-critical-reasoning',
    sectionId: 'adv_aptitude',
    category: 'Advanced Reasoning',
    title: 'Critical Reasoning, Assumptions & Course of Action',
    frequencyRating: 'High',
    formulaSummary: 'Identifying underlying unstated assumptions, strengthening vs weakening arguments, and practical course-of-action validation.',
    coreFormulas: [
      'Negation Test for Assumptions: If negating the assumption collapses the author\'s main conclusion, the assumption is MANDATORY (Valid).',
      'Course of Action Test: A valid course of action must be feasible, directly address the root problem, and not introduce a worse secondary crisis.'
    ],
    exceptionCases: [
      {
        caseTitle: 'Restating the Premise is NOT an Assumption',
        explanation: 'An assumption must be an UNSTATED bridge between premise and conclusion. If an option simply paraphrases what was already stated in the text, it is not an assumption.',
        trapAlert: 'Reject options that merely repeat verbatim statements already present in the prompt.'
      }
    ],
    workedExample: {
      problem: 'Statement: "The city municipal corporation has decided to levy a 5% congestion fee on all private cars entering the central commercial district during peak hours to reduce traffic gridlock."\nAssumption I: Commuters have alternative modes of transport or budget flexibility to alter travel behavior.\nAssumption II: The congestion fee will generate excessive revenue for metro rail expansion.',
      solutionSteps: [
        'Step 1: Test Assumption I with Negation: If commuters have NO alternative transport or flexibility, traffic will remain identical (people have no choice). The plan fails. Therefore Assumption I is REQUIRED.',
        'Step 2: Test Assumption II: The statement\'s goal is reducing traffic gridlock, not funding metro rails. Metro rail expansion is an extraneous unstated topic.',
        'Step 3: Conclusion: Only Assumption I is implicit.'
      ],
      finalAnswer: 'Only Assumption I is implicit',
      trickNote: 'Always apply the Negation Test to confirm assumption necessity.'
    }
  },

  // --- PROGRAMMING LOGIC & ADVANCED CODING ---
  {
    id: 'code-complexity-logic',
    sectionId: 'adv_coding',
    category: 'Programming & Logic',
    title: 'Algorithm Complexity, Edge Traps & Recursion Trace',
    frequencyRating: 'Very High',
    formulaSummary: 'Time & Space complexity calculation, boundary edge cases (0, empty, negative, integer overflow), recursion call stack depth, and two-pointer optimizations.',
    coreFormulas: [
      'Integer Limits in C++/Java: 32-bit signed int max = 2^31 - 1 ≈ 2.14 × 10^9. Use long long (C++) or long (Java) for sums/products exceeding 2×10^9.',
      'Sum of first N natural numbers = N(N+1)/2 -> Complexity O(1) time, O(1) space',
      'Binary Search Condition: Array must be monotonically sorted or monotonic predicate function.',
      'Two Pointer Technique: Reduces O(N²) nested loops to O(N) linear time for pair sum / subarray problems on sorted data.'
    ],
    exceptionCases: [
      {
        caseTitle: 'Integer Overflow in (mid = (low + high) / 2)',
        explanation: 'In languages like Java or C++, if low and high are large (e.g., 1.5×10^9), low + high overflows the 32-bit signed integer into negative territory.',
        trapAlert: 'Always calculate mid using: mid = low + (high - low) / 2 or using unsigned bitshift: (low + high) >>> 1.'
      },
      {
        caseTitle: 'String Immutability in Concatenation Loops',
        explanation: 'In Java or Python, concatenating strings inside a loop of length N (s += char) creates a new string object each iteration, ballooning complexity to O(N²).',
        trapAlert: 'Use StringBuilder in Java or list appending + "".join(list) in Python to maintain strict O(N) runtime.'
      },
      {
        caseTitle: 'Modulus of Negative Numbers in C++ vs Python',
        explanation: 'In C++ and Java, (-7 % 3) returns -1. In Python, (-7 % 3) returns 2 (floored modulo).',
        trapAlert: 'In C++/Java, to get positive mathematical modulo: ((val % m) + m) % m.'
      }
    ],
    workedExample: {
      problem: 'What is the time complexity of the following recursive function?\nvoid solve(int n) {\n  if (n <= 1) return;\n  for(int i = 0; i < n; i++) printf("%d", i);\n  solve(n / 2);\n  solve(n / 2);\n}',
      solutionSteps: [
        'Step 1: Formulate recurrence relation: T(n) = 2T(n/2) + O(n).',
        'Step 2: Apply Master Theorem: a = 2, b = 2, f(n) = O(n^1).',
        'Step 3: log_b(a) = log₂(2) = 1.',
        'Step 4: Since f(n) = Θ(n^(log_b a)) = Θ(n^1), this falls under Case 2 of the Master Theorem.',
        'Step 5: T(n) = Θ(n * log n).'
      ],
      finalAnswer: 'O(n log n)',
      trickNote: 'This recurrence is the exact signature of Merge Sort\'s divide-and-conquer partition step.'
    }
  }
];
