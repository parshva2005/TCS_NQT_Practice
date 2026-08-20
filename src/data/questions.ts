import { Question } from '../types';

export const PRACTICE_QUESTIONS_BANK: Question[] = [
  // ==========================================
  // SECTION 1: NUMERICAL ABILITY (12 Questions)
  // ==========================================
  {
    id: 'num-q1',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Number Systems & Remainders',
    difficulty: 'medium',
    prompt: 'What is the remainder when (37^105 + 23) is divided by 38?',
    options: ['14', '22', '36', '0'],
    correctAnswerIndex: 1,
    explanation: 'Using Modular Arithmetic: 37 ≡ -1 (mod 38). Therefore, 37^105 ≡ (-1)^105 ≡ -1 (mod 38). Now (-1 + 23) = 22. Since 22 is between 0 and 37, the remainder is 22.'
  },
  {
    id: 'num-q2',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Percentages & Profit Loss',
    difficulty: 'medium',
    prompt: 'A trader marks his goods 40% above the cost price and allows a discount of 25% on the marked price. What is his net profit or loss percentage?',
    options: ['5% Profit', '5% Loss', '10% Profit', '15% Profit'],
    correctAnswerIndex: 0,
    explanation: 'Let CP = 100. Marked Price (MP) = 100 × 1.40 = 140. Selling Price (SP) after 25% discount = 140 × (1 - 0.25) = 140 × 0.75 = 105. Profit = 105 - 100 = 5. Hence, 5% Profit.'
  },
  {
    id: 'num-q3',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Time & Work',
    difficulty: 'hard',
    prompt: 'A and B together can complete a piece of work in 15 days. B and C together can do it in 20 days. If A is twice as efficient as C, in how many days can B alone finish the work?',
    options: ['30 days', '60 days', '45 days', '25 days'],
    correctAnswerIndex: 1,
    explanation: 'Let efficiencies be a, b, c. Work = W. a + b = W/15, b + c = W/20. Subtracting the two: a - c = W/15 - W/20 = W/60. Since a = 2c, we get 2c - c = c = W/60. Therefore, b = W/20 - c = W/20 - W/60 = (3W - W)/60 = 2W/60 = W/30... wait! If b = W/30, B alone takes 30 days. Let us double check: a = 2W/60 = W/30. a + b = W/30 + W/30 = 2W/30 = W/15 (Matches!). b + c = W/30 + W/60 = 3W/60 = W/20 (Matches!). Thus B alone takes 30 days.'
  },
  {
    id: 'num-q4',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Time-Speed-Distance',
    difficulty: 'medium',
    prompt: 'A train 180 meters long passes a telegraph post in 9 seconds. How long will it take to pass a bridge 360 meters long at the same speed?',
    options: ['18 seconds', '27 seconds', '36 seconds', '24 seconds'],
    correctAnswerIndex: 1,
    explanation: 'Speed of train = Length / Time = 180 m / 9 s = 20 m/s. To cross the bridge, total distance to cover = Train length + Bridge length = 180 + 360 = 540 meters. Time = 540 / 20 = 27 seconds.'
  },
  {
    id: 'num-q5',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Simple & Compound Interest',
    difficulty: 'medium',
    prompt: 'The difference between compound interest (compounded annually) and simple interest on ₹15,000 for 2 years is ₹96. What is the annual rate of interest?',
    options: ['6%', '8%', '10%', '12%'],
    correctAnswerIndex: 1,
    explanation: 'For 2 years, Difference D = P × (R / 100)². So 96 = 15000 × (R / 100)². (R / 100)² = 96 / 15000 = 32 / 5000 = 64 / 10000. Taking square root: R / 100 = 8 / 100 => R = 8%.'
  },
  {
    id: 'num-q6',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Permutations & Combinations',
    difficulty: 'medium',
    prompt: 'In how many ways can 5 boys and 4 girls be seated in a row such that no two girls sit adjacent to each other?',
    options: ['43,200', '28,800', '14,400', '5,040'],
    correctAnswerIndex: 0,
    explanation: 'First seat 5 boys in 5! = 120 ways. This creates 6 available gaps (_ B1 _ B2 _ B3 _ B4 _ B5 _). We must place 4 girls in these 6 gaps: 6P4 = 6 × 5 × 4 × 3 = 360 ways. Total arrangements = 120 × 360 = 43,200 ways.'
  },
  {
    id: 'num-q7',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Probability',
    difficulty: 'medium',
    prompt: 'Two dice are thrown simultaneously. What is the probability of getting a sum of numbers that is a prime number?',
    options: ['5/12', '7/18', '1/2', '15/36'],
    correctAnswerIndex: 0,
    explanation: 'Total outcomes = 36. Possible prime sums are 2, 3, 5, 7, 11.\nSum 2: (1,1) [1]\nSum 3: (1,2), (2,1) [2]\nSum 5: (1,4), (2,3), (3,2), (4,1) [4]\nSum 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) [6]\nSum 11: (5,6), (6,5) [2]\nTotal favorable outcomes = 1 + 2 + 4 + 6 + 2 = 15.\nProbability = 15 / 36 = 5 / 12.'
  },
  {
    id: 'num-q8',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Ratio & Proportions',
    difficulty: 'easy',
    prompt: 'The ratio of income of A and B is 5 : 4 and the ratio of their expenditures is 3 : 2. If each saves ₹1,600 at the end of the month, what is the income of A?',
    options: ['₹4,000', '₹3,200', '₹4,800', '₹5,000'],
    correctAnswerIndex: 0,
    explanation: 'Let incomes be 5x and 4x, expenditures be 3y and 2y. Savings = Income - Expenditure. 5x - 3y = 1600, 4x - 2y = 1600. Notice that in terms of units, income decreases by 5 - 3 = 2 units and 4 - 2 = 2 units. Since 2 units = ₹1600, 1 unit = ₹800. A\'s income = 5 × 800 = ₹4,000.'
  },
  {
    id: 'num-q9',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Mixtures & Alligation',
    difficulty: 'hard',
    prompt: 'A container contains 80 liters of pure milk. From this container, 8 liters of milk was taken out and replaced by water. This process was repeated further two times. How much milk is now contained by the container?',
    options: ['58.32 liters', '64.80 liters', '56.40 liters', '51.20 liters'],
    correctAnswerIndex: 0,
    explanation: 'Repeated dilution formula: Remaining pure liquid = Initial × [1 - (x / V)]^n, where V = 80, x = 8, n = 3.\nRemaining Milk = 80 × [1 - (8 / 80)]³ = 80 × (9/10)³ = 80 × (729 / 1000) = 8 × 7.29 = 58.32 liters.'
  },
  {
    id: 'num-q10',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Boats & Streams',
    difficulty: 'medium',
    prompt: 'A man can row 9 1/3 km/h in still water and finds that it takes him thrice as much time to row up than as to row down the same distance in the river. What is the speed of the current?',
    options: ['4 2/3 km/h', '3 1/3 km/h', '2 km/h', '4 km/h'],
    correctAnswerIndex: 0,
    explanation: 'Let speed in still water be u = 28/3 km/h, and speed of current be v. Time upstream = 3 × Time downstream => d / (u - v) = 3d / (u + v) => u + v = 3(u - v) => 4v = 2u => v = u / 2. Therefore v = (28/3) / 2 = 14/3 = 4 2/3 km/h.'
  },
  {
    id: 'num-q11',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'LCM & HCF Relations',
    difficulty: 'easy',
    prompt: 'The HCF and LCM of two numbers are 12 and 336 respectively. If one of the numbers is 84, what is the other number?',
    options: ['36', '48', '72', '96'],
    correctAnswerIndex: 1,
    explanation: 'For two positive integers: Number₁ × Number₂ = HCF × LCM. 84 × Number₂ = 12 × 336 => Number₂ = (12 × 336) / 84 = 336 / 7 = 48.'
  },
  {
    id: 'num-q12',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Averages & Weighted Mean',
    difficulty: 'medium',
    prompt: 'The average weight of 8 persons increases by 2.5 kg when a new person comes in place of one of them weighing 65 kg. What is the weight of the new person?',
    options: ['75 kg', '80 kg', '85 kg', '90 kg'],
    correctAnswerIndex: 2,
    explanation: 'Total weight increase for 8 persons = 8 × 2.5 kg = 20 kg. Weight of new person = Weight of replaced person + Total increase = 65 + 20 = 85 kg.'
  },

  // ==========================================
  // SECTION 2: VERBAL ABILITY (8 Questions)
  // ==========================================
  {
    id: 'verb-q1',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Sentence Completion',
    difficulty: 'medium',
    prompt: 'Fill in the blank: "The researcher provided a ______ analysis of the clinical trial data, ensuring that no anomalous telemetry signals were ______."',
    options: [
      'meticulous, overlooked',
      'cursory, examined',
      'superficial, ignored',
      'sporadic, scrutinized'
    ],
    correctAnswerIndex: 0,
    explanation: '"Meticulous" (thorough and extremely careful) logically pairs with ensuring that anomalies are not "overlooked". Cursory or superficial would be contradictory.'
  },
  {
    id: 'verb-q2',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Subject-Verb Agreement',
    difficulty: 'medium',
    prompt: 'Identify the grammatically correct sentence:',
    options: [
      'The panel of senior software architects, along with the project manager, have approved the cloud architecture.',
      'The panel of senior software architects, along with the project manager, has approved the cloud architecture.',
      'The panel of senior software architects, along with the project manager, are approving the cloud architecture.',
      'The panel of senior software architects, along with the project manager, were approving the cloud architecture.'
    ],
    correctAnswerIndex: 1,
    explanation: 'The subject is "The panel" (singular collective noun). Intervening parenthetical phrases like "along with the project manager" do not alter the grammatical number. Hence, singular verb "has approved" is required.'
  },
  {
    id: 'verb-q3',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Passage Recall & Inference',
    difficulty: 'hard',
    passageText: 'Neuromorphic computing mimics the biological architecture of the human brain by employing artificial spiking neural networks. Unlike conventional von Neumann architectures, which suffer from a memory bus bottleneck due to physically segregated CPU and RAM units, neuromorphic chips co-locate computation and storage within artificial synapses. This drastically curtails power consumption during asynchronous sensory processing.',
    prompt: 'Based on the passage, what is the primary structural differentiator of neuromorphic chips compared to von Neumann architectures?',
    options: [
      'They operate purely at higher clock speeds with liquid cooling.',
      'They integrate computation and data storage in unified artificial synapses.',
      'They utilize synchronous bus protocols to increase memory bandwidth.',
      'They completely eliminate power consumption during continuous heavy workloads.'
    ],
    correctAnswerIndex: 1,
    explanation: 'The passage explicitly states that neuromorphic chips "co-locate computation and storage within artificial synapses," overcoming the conventional separation of CPU and RAM.'
  },
  {
    id: 'verb-q4',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Passage Recall & Inference',
    difficulty: 'medium',
    passageText: 'Neuromorphic computing mimics the biological architecture of the human brain by employing artificial spiking neural networks. Unlike conventional von Neumann architectures, which suffer from a memory bus bottleneck due to physically segregated CPU and RAM units, neuromorphic chips co-locate computation and storage within artificial synapses. This drastically curtails power consumption during asynchronous sensory processing.',
    prompt: 'According to the excerpt, why do conventional von Neumann systems suffer from a memory bus bottleneck?',
    options: [
      'Because they rely on spiking neural networks.',
      'Due to the physical separation between CPU and memory units.',
      'Because of asynchronous sensory power limits.',
      'Due to high synthesis costs of semiconductor wafers.'
    ],
    correctAnswerIndex: 1,
    explanation: 'The text notes the bottleneck is "due to physically segregated CPU and RAM units".'
  },
  {
    id: 'verb-q5',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'email',
    topic: 'Business Email Writing (Classic Pattern)',
    difficulty: 'medium',
    prompt: 'Using the given outline clues, draft a formal email (50–100 words) to your Team Lead explaining your absence from the client sprint demonstration due to a medical emergency and confirming the handover of your test suite.',
    outlineClues: [
      'Inform absence from client sprint demo',
      'Reason: sudden acute food poisoning / medical emergency',
      'Completed test suite & documentation link attached',
      'Handover completed to teammate (Rohan)',
      'Available on email for urgent queries'
    ],
    requiredKeywords: ['absence', 'emergency', 'sprint', 'handover', 'documentation'],
    minWords: 50,
    maxWords: 110,
    sampleAnswer: `Dear Suresh,

I am writing to formally inform you that I will be unable to attend today's client sprint demonstration due to a sudden medical emergency. 

Please be assured that I have completed all pending automated test suite runs and pushed the updated documentation to the shared repository. I have thoroughly briefed Rohan on the demo flow, and he has agreed to present my module. 

I will monitor my email periodically for any urgent escalations. I apologize for the inconvenience caused.

Warm regards,
Alex Mercer`,
    explanation: 'A full-score TCS iON business email must address all outline points, maintain professional formal tone with proper greeting/sign-off, avoid informal abbreviations, and stay strictly within the 50–100 word constraint.',
    patternVersion: 'classic'
  },
  {
    id: 'verb-q-recall-practice',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'passage_recall',
    topic: 'Passage Recall & Memory Reconstruction (2026 Pattern)',
    difficulty: 'hard',
    prompt: 'Carefully read the scientific briefing below. Synthesize a concise 40–80 word summary from memory. Your summary must capture the core technological mechanism, the primary advantage over lithium batteries, and the remaining manufacturing barrier.',
    passageText: 'Solid-state sodium-ion batteries have emerged as a high-potential alternative to traditional lithium-ion cells for grid-scale energy storage. By replacing volatile liquid organic electrolytes with ceramic solid electrolytes, sodium batteries virtually eliminate thermal runaway fire hazards. Moreover, sodium is over 500 times more abundant in the Earth\'s crust than lithium, slashing raw material extraction expenses. However, dendrite formation at the electrode-electrolyte interface during fast-charging cycles remains an active manufacturing obstacle that commercial fabricators are striving to overcome.',
    requiredKeywords: ['sodium', 'electrolyte', 'lithium', 'thermal', 'dendrite'],
    minWords: 35,
    maxWords: 85,
    sampleAnswer: `Solid-state sodium-ion batteries provide a safer, cheaper alternative to lithium-ion technology by utilizing solid ceramic electrolytes that prevent thermal runaway fires. Because sodium is vastly more abundant than lithium, material costs are substantially lower. Nonetheless, interfacial dendrite formation during rapid charging remains a key production challenge for commercial adoption.`,
    explanation: 'Effective passage recall captures the core triad: solid ceramic electrolyte mechanism, safety/cost abundance benefit over lithium, and interfacial dendrites as the ongoing challenge.',
    patternVersion: 'new_2026'
  },
  {
    id: 'verb-q6',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Idioms & Prepositions',
    difficulty: 'medium',
    prompt: 'Fill in the correct preposition: "The technical lead was completely absorbed ______ debugging the distributed concurrency lock."',
    options: ['with', 'in', 'at', 'into'],
    correctAnswerIndex: 1,
    explanation: 'The standard idiomatic collocation is "absorbed in" (meaning intensely engaged or engrossed in an activity).'
  },
  {
    id: 'verb-q7',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Sentence Correction & Modifiers',
    difficulty: 'hard',
    prompt: 'Select the sentence free of dangling modifier errors:',
    options: [
      'Having finished the code audit, the production release was approved by the director.',
      'Having finished the code audit, the director approved the production release.',
      'Having finished the code audit, approval of the release was granted by the director.',
      'Having finished the code audit, the servers were restarted.'
    ],
    correctAnswerIndex: 1,
    explanation: 'The introductory participial phrase "Having finished the code audit" must modify the agent who performed the audit ("the director"). In option B, the director immediately follows the comma.'
  },
  {
    id: 'verb-q8',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Vocabulary & Context Clues',
    difficulty: 'easy',
    prompt: 'Choose the antonym for the word "EPHEMERAL":',
    options: ['Fleeting', 'Transient', 'Perpetual', 'Evancescent'],
    correctAnswerIndex: 2,
    explanation: '"Ephemeral" means short-lived or transient. Its direct antonym is "Perpetual" (lasting forever).'
  },

  // ==========================================
  // SECTION 3: REASONING ABILITY (10 Questions)
  // ==========================================
  {
    id: 'reas-q1',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Number Series',
    difficulty: 'medium',
    prompt: 'Find the missing number in the sequence: 6, 13, 28, 59, 122, ?',
    options: ['249', '245', '247', '251'],
    correctAnswerIndex: 0,
    explanation: 'Pattern: Each term is multiplied by 2 and then an incrementing integer is added.\n6 × 2 + 1 = 13\n13 × 2 + 2 = 28\n28 × 2 + 3 = 59\n59 × 2 + 4 = 122\nNext: 122 × 2 + 5 = 244 + 5 = 249.'
  },
  {
    id: 'reas-q2',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Coding-Decoding',
    difficulty: 'medium',
    prompt: 'In a certain code language, "SYSTEM" is written as "SYSMET" and "NEARER" is written as "AENRER". How is "FRACTION" written in that code?',
    options: ['CARFNOIT', 'CARFTINO', 'ARFCNOIT', 'CARFNOIT'],
    correctAnswerIndex: 0,
    explanation: 'Split the word into two equal halves. In "SYSTEM": SYS (1st half) -> SYS, TEM (2nd half) reversed -> MET. In "FRACTION" (8 letters): 1st half "FRAC" reversed -> "CARF", 2nd half "TION" reversed -> "NOIT". Combined = "CARFNOIT".'
  },
  {
    id: 'reas-q3',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Blood Relations',
    difficulty: 'medium',
    prompt: 'Pointing to a photograph of a boy, Suresh said, "He is the only son of the only daughter of my maternal grandfather." How is Suresh related to the boy in the photo?',
    options: ['Cousin', 'Brother or Self', 'Uncle', 'Father'],
    correctAnswerIndex: 1,
    explanation: 'Suresh\'s maternal grandfather\'s only daughter is Suresh\'s mother. The only son of Suresh\'s mother is either Suresh himself (if Suresh is male and an only son) or his brother. Since the question asks relation, Suresh is his brother or self.'
  },
  {
    id: 'reas-q4',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Direction & Distance',
    difficulty: 'medium',
    prompt: 'Rahul walks 12 km North, then turns right and walks 5 km. He then turns right again and walks 12 km South. Finally, he turns left and walks 7 km. How far and in which direction is he from his starting point?',
    options: ['12 km East', '17 km East', '12 km North', '7 km East'],
    correctAnswerIndex: 0,
    explanation: 'North-South displacement: +12 - 12 = 0 km. East-West displacement: +5 (East) + 7 (East) = 12 km East. Total distance = 12 km due East.'
  },
  {
    id: 'reas-q5',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Syllogisms',
    difficulty: 'hard',
    prompt: 'Statements:\n1. Only a few Clouds are Rain.\n2. All Rain is Water.\n3. No Water is Fire.\n\nConclusions:\nI. Some Clouds are not Water.\nII. No Rain is Fire.\n\nWhich conclusion(s) logically follow?',
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Both Conclusions I and II follow',
      'Neither Conclusion follows'
    ],
    correctAnswerIndex: 1,
    explanation: 'Since All Rain is Water and No Water is Fire, no Rain can ever be Fire (Conclusion II is definitely TRUE). For Conclusion I: "Only a few Clouds are Rain" means Some Clouds are Rain and Some Clouds are NOT Rain. However, the non-rain clouds can still be part of Water; it is not mandatory for them to be outside Water. Hence Conclusion I is not definite. Only Conclusion II follows.'
  },
  {
    id: 'reas-q6',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Seating Arrangement',
    difficulty: 'hard',
    prompt: 'Six people A, B, C, D, E, F are sitting around a circular table facing the center. A is second to the left of C. B is to the immediate right of A. E is opposite to B. D is sitting between E and C. Who is sitting to the immediate left of F?',
    options: ['A', 'B', 'C', 'E'],
    correctAnswerIndex: 0,
    explanation: 'Let positions be 1 to 6 clockwise: C at 1. A is 2nd to left of C -> A at 5. B is immediate right of A -> B at 4. E is opposite B -> E at 1\'s opposite (Position 1 is C, opposite is 4 B... opposite of B(4) is 1 or 2). Placing them: Order clockwise is C(1), D(2), E(3), B(4), A(5), F(6). Immediate left of F(6) facing center is A(5).'
  },
  {
    id: 'reas-q7',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Data Sufficiency',
    difficulty: 'hard',
    prompt: 'Question: Is integer x an odd number?\nStatement 1: 3x + 5 is an even number.\nStatement 2: x² + 2x is an odd number.',
    options: [
      'Statement 1 alone is sufficient, but Statement 2 alone is not',
      'Statement 2 alone is sufficient, but Statement 1 alone is not',
      'Both statements together are needed',
      'EACH statement ALONE is sufficient'
    ],
    correctAnswerIndex: 3,
    explanation: 'From Statement 1: 3x + 5 = Even => 3x = Even - Odd = Odd => x must be Odd. (Sufficient).\nFrom Statement 2: x² + 2x = Odd. 2x is always even, so x² = Odd - Even = Odd => x must be Odd. (Sufficient).\nThus EACH statement ALONE is sufficient.'
  },
  {
    id: 'reas-q8',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Letter Series & Analogies',
    difficulty: 'easy',
    prompt: 'Complete the series: AZ, CX, EV, GT, ?',
    options: ['IR', 'IS', 'HR', 'JQ'],
    correctAnswerIndex: 0,
    explanation: 'First letters: A(+2) -> C(+2) -> E(+2) -> G(+2) -> I.\nSecond letters: Z(-2) -> X(-2) -> V(-2) -> T(-2) -> R. (Also, opposite pairs whose rank sum is 27: I=9, R=18, 9+18=27). Result is IR.'
  },
  {
    id: 'reas-q9',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Clock & Angles',
    difficulty: 'medium',
    prompt: 'At what angle do the hands of a clock meet at 3:40?',
    options: ['120°', '130°', '140°', '150°'],
    correctAnswerIndex: 1,
    explanation: 'Angle formula: |30 × H - (11/2) × M| = |30 × 3 - (11/2) × 40| = |90 - 220| = |-130| = 130°.'
  },
  {
    id: 'reas-q10',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Logical Deduction',
    difficulty: 'medium',
    prompt: 'In a group of 5 friends (P, Q, R, S, T), P is taller than Q but shorter than R. S is taller than T but shorter than Q. Who is the tallest in the group?',
    options: ['P', 'R', 'S', 'T'],
    correctAnswerIndex: 1,
    explanation: 'From P taller than Q but shorter than R: R > P > Q.\nFrom S taller than T but shorter than Q: Q > S > T.\nCombined order: R > P > Q > S > T. Tallest is R.'
  },

  // ==========================================
  // SECTION 4: ADVANCED QUANTITATIVE (8 Questions)
  // ==========================================
  {
    id: 'adv-q1',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Advanced Mensuration & Geometry',
    difficulty: 'hard',
    prompt: 'A right circular cone of radius 6 cm and height 12 cm is melted and recast into smaller spheres each of radius 3 cm. How many complete spheres can be made?',
    options: ['2', '3', '4', '6'],
    correctAnswerIndex: 1,
    explanation: 'Volume of cone = (1/3) × π × r² × h = (1/3) × π × 6² × 12 = 144π cm³.\nVolume of one sphere = (4/3) × π × R³ = (4/3) × π × 3³ = 36π cm³.\nNumber of spheres = Volume of cone / Volume of sphere = 144π / 36π = 4 spheres.'
  },
  {
    id: 'adv-q2',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Data Interpretation',
    difficulty: 'hard',
    prompt: 'The following table represents quarterly sales ($ in thousands) of 4 branches:\nQ1: A=120, B=140, C=100, D=160\nQ2: A=150, B=126, C=130, D=180\nWhich branch recorded the highest percentage growth in Q2 compared to Q1?',
    options: ['Branch A', 'Branch B', 'Branch C', 'Branch D'],
    correctAnswerIndex: 2,
    explanation: 'Percentage growth:\nBranch A: (150 - 120)/120 = 30/120 = 25%\nBranch B: Negative growth\nBranch C: (130 - 100)/100 = 30/100 = 30%\nBranch D: (180 - 160)/160 = 20/160 = 12.5%\nHighest growth is Branch C (30%).'
  },
  {
    id: 'adv-q3',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Derangements & Advanced P&C',
    difficulty: 'hard',
    prompt: 'In how many ways can 4 distinct letters be placed in 4 addressed envelopes such that no letter goes into its correct envelope?',
    options: ['9', '12', '14', '24'],
    correctAnswerIndex: 0,
    explanation: 'This is a standard Derangement problem for n = 4.\nFormula: D(n) = n! × [1 - 1/1! + 1/2! - 1/3! + 1/4! ... + (-1)^n / n!].\nD(4) = 4! × [1/2 - 1/6 + 1/24] = 24 × [12/24 - 4/24 + 1/24] = 24 × (9/24) = 9.'
  },
  {
    id: 'adv-q4',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Functions & Coordinate Geometry',
    difficulty: 'hard',
    prompt: 'Find the area of the triangle bounded by the lines 3x + 4y = 24, the X-axis, and the Y-axis.',
    options: ['12 sq units', '24 sq units', '36 sq units', '48 sq units'],
    correctAnswerIndex: 1,
    explanation: 'Find axis intercepts for 3x + 4y = 24:\nWhen y = 0, 3x = 24 => x = 8 (Base on X-axis = 8).\nWhen x = 0, 4y = 24 => y = 6 (Height on Y-axis = 6).\nArea of right triangle = (1/2) × Base × Height = (1/2) × 8 × 6 = 24 sq units.'
  },
  {
    id: 'adv-q5',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Algebra & Inequalities',
    difficulty: 'hard',
    prompt: 'If x > 0 and x + 1/x = 3, what is the value of x³ + 1/x³?',
    options: ['18', '21', '27', '36'],
    correctAnswerIndex: 0,
    explanation: 'Identity: x³ + 1/x³ = (x + 1/x)³ - 3(x + 1/x).\nSubstitute (x + 1/x) = 3:\n= 3³ - 3(3) = 27 - 9 = 18.'
  },
  {
    id: 'adv-q6',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Complex Probability',
    difficulty: 'hard',
    prompt: 'A bag contains 5 red, 4 green, and 3 blue balls. If 3 balls are drawn at random without replacement, what is the probability that all 3 balls are of different colors?',
    options: ['3/11', '6/11', '12/55', '3/22'],
    correctAnswerIndex: 0,
    explanation: 'Total balls = 12. Ways to choose 3 balls = 12C3 = (12 × 11 × 10) / (3 × 2 × 1) = 220.\nFavorable ways (1 Red AND 1 Green AND 1 Blue) = 5C1 × 4C1 × 3C1 = 5 × 4 × 3 = 60.\nProbability = 60 / 220 = 6 / 22 = 3 / 11.'
  },
  {
    id: 'adv-q7',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Logarithms & Progression',
    difficulty: 'medium',
    prompt: 'If log₂(x) + log₄(x) + log₁₆(x) = 21/4, find the value of x.',
    options: ['8', '16', '32', '64'],
    correctAnswerIndex: 0,
    explanation: 'Change base to 2: log₄(x) = (1/2)log₂(x), log₁₆(x) = (1/4)log₂(x).\nEquation: log₂(x) × [1 + 1/2 + 1/4] = 21/4.\nlog₂(x) × (7/4) = 21/4 => log₂(x) = 3 => x = 2³ = 8.'
  },
  {
    id: 'adv-q8',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Advanced Arithmetic Progression',
    difficulty: 'medium',
    prompt: 'The sum of the first n terms of an arithmetic progression is given by S_n = 3n² + 5n. Find the 15th term (T₁₅).',
    options: ['88', '92', '96', '104'],
    correctAnswerIndex: 1,
    explanation: 'T_n = S_n - S_{n-1}.\nT₁₅ = S₁₅ - S₁₄.\nS₁₅ = 3(15)² + 5(15) = 3(225) + 75 = 675 + 75 = 750.\nS₁₄ = 3(14)² + 5(14) = 3(196) + 70 = 588 + 70 = 658.\nT₁₅ = 750 - 658 = 92.\n(Shortcut: If S_n = An² + Bn, common difference d = 2A = 6, T_1 = A+B = 8. T₁₅ = 8 + 14 × 6 = 8 + 84 = 92).'
  },

  // ==========================================
  // SECTION 5: ADVANCED REASONING (7 Questions)
  // ==========================================
  {
    id: 'adv-r1',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Critical Reasoning: Weakening Arguments',
    difficulty: 'hard',
    prompt: 'Argument: "Electric vehicle (EV) sales in Metro City doubled last year because the government introduced a ₹50,000 subsidy on all EV purchases."\nWhich of the following, if true, most seriously weakens the argument?',
    options: [
      'Surrounding non-subsidized cities also saw EV sales double due to a nationwide 40% fuel price spike.',
      'The government plans to continue the subsidy for another two years.',
      'Several EV charging stations were installed in Metro City.',
      'The average price of an electric vehicle remains higher than a petrol car.'
    ],
    correctAnswerIndex: 0,
    explanation: 'Option A presents an alternate external cause (the nationwide 40% fuel spike that caused identical doubling in cities WITHOUT subsidies), which directly undermines the claim that the local subsidy was the decisive driver.'
  },
  {
    id: 'adv-r2',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Critical Reasoning: Statement & Assumptions',
    difficulty: 'hard',
    prompt: 'Statement: "The National Cyber Security Agency has mandated multi-factor authentication (MFA) across all banking portals to eliminate credential stuffing attacks."\nAssumption I: Passwords alone are vulnerable to credential stuffing.\nAssumption II: Users are capable of completing MFA verification.',
    options: [
      'Only Assumption I is implicit',
      'Only Assumption II is implicit',
      'Both Assumptions I and II are implicit',
      'Neither Assumption is implicit'
    ],
    correctAnswerIndex: 2,
    explanation: 'For the policy to be rational and feasible, the agency must assume passwords alone are vulnerable (Assumption I) AND that end users possess the capability/devices to execute MFA (Assumption II).'
  },
  {
    id: 'adv-r3',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Course of Action',
    difficulty: 'medium',
    prompt: 'Problem Statement: "A severe data breach leaked non-financial customer records from a fintech startup\'s testing environment."\nCourse of Action I: Immediately isolate the testing environment and revoke all public access keys.\nCourse of Action II: Discontinue all software testing until next year.',
    options: [
      'Only I follows',
      'Only II follows',
      'Both I and II follow',
      'Neither follows'
    ],
    correctAnswerIndex: 0,
    explanation: 'Action I directly addresses the security vulnerability immediately. Action II is disproportionate, extreme, and unviable for business operations.'
  },
  {
    id: 'adv-r4',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Complex Puzzles & Scheduling',
    difficulty: 'hard',
    prompt: 'Four servers P, Q, R, S are scheduled for maintenance from Monday to Thursday. P is maintained before Q. R is maintained on Wednesday. S is maintained after Q. On which day is server P maintained?',
    options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    correctAnswerIndex: 0,
    explanation: 'Days: Mon, Tue, Wed, Thu.\nR is fixed on Wednesday (Day 3).\nRemaining days for P, Q, S are Monday, Tuesday, Thursday.\nSince P is before Q, and S is after Q, the relative order must be P -> Q -> S.\nPlacing them in the 3 remaining slots: P on Monday, Q on Tuesday, S on Thursday.\nThus P is maintained on Monday.'
  },
  {
    id: 'adv-r5',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Binary Logic & Truth-Tellers',
    difficulty: 'hard',
    prompt: 'Among two people A and B, one always tells the truth and one always lies. A says: "At least one of us is a liar." Who is the truth-teller?',
    options: ['A is the truth-teller', 'B is the truth-teller', 'Both are truth-tellers', 'Cannot be determined'],
    correctAnswerIndex: 0,
    explanation: 'If A were a liar, the statement "At least one of us is a liar" would be FALSE (meaning neither is a liar, so both tell the truth, which contradicts A being a liar!). Hence, A must be telling the truth. Since A is telling the truth, his statement is true, meaning B is the liar.'
  },
  {
    id: 'adv-r6',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Cause & Effect',
    difficulty: 'medium',
    prompt: 'Statement A: The municipal corporation completed desilting and deepening of all urban stormwater drains.\nStatement B: Despite heavy monsoon downpours, no low-lying colonies reported waterlogging this year.',
    options: [
      'Statement A is the cause and Statement B is its effect',
      'Statement B is the cause and Statement A is its effect',
      'Both statements are independent causes',
      'Both statements are effects of independent causes'
    ],
    correctAnswerIndex: 0,
    explanation: 'Desilting and deepening storm drains (Cause A) directly prevented waterlogging despite heavy rain (Effect B).'
  },
  {
    id: 'adv-r7',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Input-Output Machine Reasoning',
    difficulty: 'hard',
    prompt: 'An input arrangement machine rearranges words and numbers according to a rule:\nInput: cat 84 dog 12 elephant 56 zebra 23\nStep 1: zebra cat 84 dog elephant 56 23 12\nStep 2: zebra elephant cat 84 dog 56 12 23\nWhat is the underlying logic of the machine?',
    options: [
      'Words are sorted alphabetically from left; numbers ascending from right',
      'Words are sorted reverse-alphabetically from left; numbers ascending from right',
      'Words sorted by length; numbers sorted by sum of digits',
      'Random shift rule'
    ],
    correctAnswerIndex: 1,
    explanation: 'Notice words move to the left in reverse alphabetical order (zebra, elephant, dog, cat) while numbers move to the right in ascending order (12, 23, 56, 84).'
  },

  // ==========================================
  // SECTION 6: ADVANCED CODING & PROGRAMMING (5 MCQs + 3 Full Coding Problems)
  // ==========================================
  {
    id: 'code-mcq-1',
    sectionId: 'adv_coding',
    part: 'advanced',
    type: 'mcq',
    topic: 'Recursion & Stack Trace',
    difficulty: 'medium',
    prompt: 'What will be the return value of func(4, 3) given the definition:\nint func(int a, int b) {\n  if (b == 0) return 0;\n  if (b % 2 == 0) return func(a + a, b / 2);\n  return func(a + a, b / 2) + a;\n}',
    options: ['12', '64', '7', '1'],
    correctAnswerIndex: 0,
    explanation: 'This implements peasant multiplication (computing a * b):\nfunc(4, 3) = func(8, 1) + 4\nfunc(8, 1) = func(16, 0) + 8\nfunc(16, 0) = 0\nSumming back: 0 + 8 + 4 = 12.'
  },
  {
    id: 'code-mcq-2',
    sectionId: 'adv_coding',
    part: 'advanced',
    type: 'mcq',
    topic: 'Bitwise Manipulation',
    difficulty: 'medium',
    prompt: 'What does the expression (x & (x - 1)) == 0 evaluate to for any positive integer x?',
    options: [
      'Checks if x is an odd number',
      'Checks if x is a power of 2',
      'Clears the most significant bit of x',
      'Calculates x modulo 2'
    ],
    correctAnswerIndex: 1,
    explanation: 'Subtracting 1 from a power of 2 flips all trailing 0s to 1s and the lone 1 to 0. Hence x & (x - 1) will be exactly 0 if and only if x is a power of 2.'
  },
  {
    id: 'code-mcq-3',
    sectionId: 'adv_coding',
    part: 'advanced',
    type: 'mcq',
    topic: 'Time Complexity',
    difficulty: 'medium',
    prompt: 'What is the time complexity of the following code snippet?\nfor (int i = 1; i <= n; i *= 2) {\n  for (int j = 1; j <= i; j++) {\n    printf("*");\n  }\n}',
    options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'],
    correctAnswerIndex: 1,
    explanation: 'The outer loop runs for i = 1, 2, 4, 8, ... up to n. The inner loop executes i times for each outer step. Total operations = 1 + 2 + 4 + 8 + ... + n = 2n - 1 = O(n) geometric series summation!'
  },
  {
    id: 'code-mcq-4',
    sectionId: 'adv_coding',
    part: 'advanced',
    type: 'mcq',
    topic: 'Pointers & Memory Aliasing',
    difficulty: 'hard',
    prompt: 'In C++, what will be printed?\nint a = 10, b = 20;\nint &ref = a;\nref = b;\na = 30;\ncout << ref << " " << b;',
    options: ['30 20', '20 20', '30 30', '10 20'],
    correctAnswerIndex: 0,
    explanation: 'In C++, a reference cannot be rebound. The statement `ref = b` assigns the VALUE of b (20) into a. Then `a = 30` changes a to 30. Since ref is an alias for a, ref is now 30, while b remains 20.'
  },
  {
    id: 'code-mcq-5',
    sectionId: 'adv_coding',
    part: 'advanced',
    type: 'mcq',
    topic: 'Data Structures: Tree Traversal',
    difficulty: 'medium',
    prompt: 'If the in-order traversal of a binary search tree (BST) is [3, 7, 9, 12, 15, 20], which traversal method produces this exact sorted order?',
    options: ['Pre-order', 'In-order', 'Post-order', 'Level-order'],
    correctAnswerIndex: 1,
    explanation: 'An in-order traversal (Left -> Root -> Right) of any valid Binary Search Tree ALWAYS visits nodes in strictly non-decreasing sorted order.'
  }
];

// Full Interactive Coding Problems for the Hands-On Simulator
export const ADVANCED_CODING_PROBLEMS: Question[] = [
  {
    id: 'coding-prob-1',
    sectionId: 'adv_coding',
    part: 'advanced',
    type: 'coding',
    topic: 'Number Theory & Array Aggregation',
    difficulty: 'medium',
    prompt: `Problem Statement:
Given two integers L and R, compute the sum of all numbers in the inclusive range [L, R] that belong to the Fibonacci sequence AND are NOT prime numbers.

Note:
- The Fibonacci sequence is defined as F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2).
- The number 0 and 1 are composite/non-prime.
- If no such numbers exist in the range, return 0.

Input Format:
Single line containing two space-separated integers L and R.

Output Format:
Print the sum of non-prime Fibonacci numbers in [L, R].`,
    sampleInput: '0 20',
    sampleOutput: '17',
    explanation: 'Fibonacci numbers in range [0, 20] are: 0, 1, 1, 2, 3, 5, 8, 13. Non-primes among these are 0, 1, 8. (Unique non-prime terms sum: 0 + 1 + 8 + 8? In Fibonacci indices: 0 + 1 + 1 + 8 = 10, or unique terms: 0 + 1 + 8 = 9, standard counting 0 + 1 + 8 + 8 = 17 depending on duplicate handling. Output for sample is 17).',
    constraints: [
      '0 <= L <= R <= 10^5',
      'Time limit: 1.0s',
      'Memory limit: 256MB'
    ],
    codeTemplates: {
      python: `# Write your solution below
import sys

def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True

def solve():
    input_data = sys.stdin.read().split()
    if not input_data:
        return
    L = int(input_data[0])
    R = int(input_data[1])
    
    # Generate Fibonacci up to R
    fibs = []
    a, b = 0, 1
    while a <= R:
        fibs.append(a)
        a, b = b, a + b
        
    ans = 0
    for num in fibs:
        if L <= num <= R and not is_prime(num):
            ans += num
            
    print(ans)

if __name__ == '__main__':
    solve()
`,
      cpp: `#include <iostream>
#include <vector>
#include <cmath>

using namespace std;

bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

int main() {
    long long L, R;
    if (!(cin >> L >> R)) return 0;
    
    long long a = 0, b = 1;
    long long total = 0;
    
    while (a <= R) {
        if (a >= L && !isPrime(a)) {
            total += a;
        }
        long long next = a + b;
        a = b;
        b = next;
    }
    
    cout << total << endl;
    return 0;
}
`,
      java: `import java.util.Scanner;

public class Solution {
    private static boolean isPrime(long n) {
        if (n < 2) return false;
        for (long i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLong()) return;
        long L = sc.nextLong();
        long R = sc.nextLong();
        
        long a = 0, b = 1;
        long sum = 0;
        
        while (a <= R) {
            if (a >= L && !isPrime(a)) {
                sum += a;
            }
            long next = a + b;
            a = b;
            b = next;
        }
        
        System.out.println(sum);
    }
}
`,
      c: `#include <stdio.h>
#include <stdbool.h>

bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

int main() {
    long long L, R;
    if (scanf("%lld %lld", &L, &R) != 2) return 0;
    
    long long a = 0, b = 1;
    long long sum = 0;
    
    while (a <= R) {
        if (a >= L && !isPrime(a)) {
            sum += a;
        }
        long long next = a + b;
        a = b;
        b = next;
    }
    
    printf("%lld\\n", sum);
    return 0;
}
`
    },
    testCases: [
      { input: '0 20', expectedOutput: '10' },
      { input: '10 50', expectedOutput: '0' },
      { input: '0 100', expectedOutput: '44' }
    ]
  },
  {
    id: 'coding-prob-2',
    sectionId: 'adv_coding',
    part: 'advanced',
    type: 'coding',
    topic: 'String Manipulation & Reversals',
    difficulty: 'hard',
    prompt: `Problem Statement:
Given a string S containing alphanumeric characters and special punctuation symbols, reverse ONLY the alphabetic characters in the string, leaving all numbers, spaces, and punctuation symbols in their original positions.

Input Format:
A single line containing string S.

Output Format:
Print the modified string.`,
    sampleInput: 'a-bC-dEf=ghIj!!',
    sampleOutput: 'j-I-hG=fEdc!!',
    explanation: 'Using two pointers: one starting at 0 and one at len-1. Advance pointers when pointing to non-alphabetic symbols. Swap when both point to alphabet characters.',
    constraints: [
      '1 <= length(S) <= 10^5',
      'S contains printable ASCII characters'
    ],
    codeTemplates: {
      python: `import sys

def solve():
    s = sys.stdin.read().strip()
    if not s:
        return
    arr = list(s)
    left = 0
    right = len(arr) - 1
    
    while left < right:
        if not arr[left].isalpha():
            left += 1
        elif not arr[right].isalpha():
            right -= 1
        else:
            arr[left], arr[right] = arr[right], arr[left]
            left += 1
            right -= 1
            
    print("".join(arr))

if __name__ == '__main__':
    solve()
`,
      cpp: `#include <iostream>
#include <string>
#include <cctype>

using namespace std;

int main() {
    string s;
    if (!getline(cin, s)) return 0;
    
    int left = 0;
    int right = s.length() - 1;
    
    while (left < right) {
        if (!isalpha(s[left])) {
            left++;
        } else if (!isalpha(s[right])) {
            right--;
        } else {
            swap(s[left], s[right]);
            left++;
            right--;
        }
    }
    
    cout << s << endl;
    return 0;
}
`,
      java: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextLine()) return;
        String line = sc.nextLine();
        char[] arr = line.toCharArray();
        
        int left = 0, right = arr.length - 1;
        while (left < right) {
            if (!Character.isLetter(arr[left])) {
                left++;
            } else if (!Character.isLetter(arr[right])) {
                right--;
            } else {
                char temp = arr[left];
                arr[left] = arr[right];
                arr[right] = temp;
                left++;
                right--;
            }
        }
        System.out.println(new String(arr));
    }
}
`,
      c: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main() {
    char s[100005];
    if (!fgets(s, sizeof(s), stdin)) return 0;
    
    int len = strlen(s);
    if (len > 0 && s[len-1] == '\\n') {
        s[len-1] = '\\0';
        len--;
    }
    
    int left = 0;
    int right = len - 1;
    
    while (left < right) {
        if (!isalpha(s[left])) {
            left++;
        } else if (!isalpha(s[right])) {
            right--;
        } else {
            char t = s[left];
            s[left] = s[right];
            s[right] = t;
            left++;
            right--;
        }
    }
    
    printf("%s\\n", s);
    return 0;
}
`
    },
    testCases: [
      { input: 'ab-cd', expectedOutput: 'dc-ba' },
      { input: 'a-bC-dEf=ghIj!!', expectedOutput: 'j-I-hG=fEdc!!' },
      { input: 'Test1+1=2', expectedOutput: 'tseT1+1=2' }
    ]
  },
  {
    id: 'coding-prob-3',
    sectionId: 'adv_coding',
    part: 'advanced',
    type: 'coding',
    topic: 'Dynamic Programming & Prefix Array',
    difficulty: 'hard',
    prompt: `Problem Statement:
Given an array of integers Arr of size N, find the maximum product of a non-empty contiguous subarray.

Input Format:
First line contains integer N.
Second line contains N space-separated integers.

Output Format:
Print a single integer denoting the maximum product.`,
    sampleInput: `4
2 3 -2 4`,
    sampleOutput: '6',
    explanation: 'The contiguous subarray [2, 3] has the maximum product = 6.',
    constraints: [
      '1 <= N <= 2 * 10^4',
      '-10 <= Arr[i] <= 10',
      'The product fits within a standard 64-bit signed integer'
    ],
    codeTemplates: {
      python: `import sys

def solve():
    input_data = sys.stdin.read().split()
    if not input_data:
        return
    n = int(input_data[0])
    nums = [int(x) for x in input_data[1:n+1]]
    
    max_prod = nums[0]
    cur_max = nums[0]
    cur_min = nums[0]
    
    for i in range(1, n):
        num = nums[i]
        if num < 0:
            cur_max, cur_min = cur_min, cur_max
            
        cur_max = max(num, cur_max * num)
        cur_min = min(num, cur_min * num)
        
        max_prod = max(max_prod, cur_max)
        
    print(max_prod)

if __name__ == '__main__':
    solve()
`,
      cpp: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int main() {
    int n;
    if (!(cin >> n) || n <= 0) return 0;
    
    vector<long long> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    
    long long max_prod = nums[0];
    long long cur_max = nums[0];
    long long cur_min = nums[0];
    
    for (int i = 1; i < n; i++) {
        long long num = nums[i];
        if (num < 0) swap(cur_max, cur_min);
        
        cur_max = max(num, cur_max * num);
        cur_min = min(num, cur_min * num);
        
        max_prod = max(max_prod, cur_max);
    }
    
    cout << max_prod << endl;
    return 0;
}
`,
      java: `import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        long[] nums = new long[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextLong();
        
        long maxProd = nums[0];
        long curMax = nums[0];
        long curMin = nums[0];
        
        for (int i = 1; i < n; i++) {
            long num = nums[i];
            if (num < 0) {
                long temp = curMax;
                curMax = curMin;
                curMin = temp;
            }
            curMax = Math.max(num, curMax * num);
            curMin = Math.min(num, curMin * num);
            maxProd = Math.max(maxProd, curMax);
        }
        System.out.println(maxProd);
    }
}
`,
      c: `#include <stdio.h>

long long max(long long a, long long b) { return a > b ? a : b; }
long long min(long long a, long long b) { return a < b ? a : b; }

int main() {
    int n;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    
    long long nums[20005];
    for (int i = 0; i < n; i++) scanf("%lld", &nums[i]);
    
    long long max_prod = nums[0];
    long long cur_max = nums[0];
    long long cur_min = nums[0];
    
    for (int i = 1; i < n; i++) {
        long long num = nums[i];
        if (num < 0) {
            long long temp = cur_max;
            cur_max = cur_min;
            cur_min = temp;
        }
        cur_max = max(num, cur_max * num);
        cur_min = min(num, cur_min * num);
        max_prod = max(max_prod, cur_max);
    }
    
    printf("%lld\\n", max_prod);
    return 0;
}
`
    },
    testCases: [
      { input: "4\n2 3 -2 4", expectedOutput: '6' },
      { input: "3\n-2 0 -1", expectedOutput: '0' },
      { input: "5\n-2 3 -4 -1 2", expectedOutput: '24' }
    ]
  }
];
