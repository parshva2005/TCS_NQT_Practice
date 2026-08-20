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
    topic: 'Remainder Theorem & Cyclicity',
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
    topic: 'Percentages & Successive Discounts',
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
    topic: 'Profit & Loss & Faulty Balance',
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
    topic: 'Time & Work (Alternate Days)',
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
    topic: 'Time, Speed & Relative Velocity',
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
    topic: 'Pipes & Cisterns with Leak',
    difficulty: 'medium',
    prompt: 'Pipe A can fill a tank in 8 hours and Pipe B in 12 hours. A leak at the bottom empties the full tank in 24 hours. If all three operate together, in how many hours is the tank full?',
    options: ['6.0 hours', '4.8 hours', '5.2 hours', '7.2 hours'],
    correctAnswerIndex: 0,
    explanation: 'Tank capacity = LCM(8, 12, 24) = 24L. A fills 3L/h, B fills 2L/h, Leak drains 1L/h. Net rate = 3 + 2 - 1 = 4L/h. Time = 24 / 4 = 6.0 hours.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-8',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Simple & Compound Interest Differentials',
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
    topic: 'Averages & Replacements',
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
    topic: 'Logarithms & Base Operations',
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
  },
  {
    id: 'mock-num-15',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Surds and Indices',
    difficulty: 'medium',
    prompt: 'Evaluate: (256)^0.16 × (256)^0.09',
    options: ['4', '16', '64', '256.25'],
    correctAnswerIndex: 0,
    explanation: '(256)^(0.16 + 0.09) = (256)^0.25 = (4^4)^(1/4) = 4.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-16',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Boats & Streams Kinematics',
    difficulty: 'hard',
    prompt: 'A boat travels 24 km upstream and 36 km downstream in 6 hours. If still water speed is 10 km/h, what is the speed of the stream?',
    options: ['2 km/h', '3 km/h', '4 km/h', '5 km/h'],
    correctAnswerIndex: 0,
    explanation: 'Let stream speed be v. 24/(10 - v) + 36/(10 + v) = 6. Trying v = 2: 24/8 + 36/12 = 3 + 3 = 6 hours. Thus v = 2 km/h.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-17',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'HCF and LCM of Polynomials',
    difficulty: 'medium',
    prompt: 'What is the HCF of 2/3, 8/9, 64/81, and 10/27?',
    options: ['2/81', '2/3', '160/81', '160/3'],
    correctAnswerIndex: 0,
    explanation: 'HCF of fractions = HCF(Numerators) / LCM(Denominators) = HCF(2, 8, 64, 10) / LCM(3, 9, 81, 27) = 2 / 81.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-18',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Compound Partnership',
    difficulty: 'medium',
    prompt: 'A invests ₹10,000 for 8 months, and B invests ₹15,000 for 6 months in a business. In what ratio should the annual profit of ₹34,000 be divided?',
    options: ['8:9', '4:3', '1:1', '2:3'],
    correctAnswerIndex: 0,
    explanation: 'Ratio of investments × time = (10000 × 8) : (15000 × 6) = 80000 : 90000 = 8:9.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-19',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Circular Permutations',
    difficulty: 'hard',
    prompt: 'In how many ways can 7 people be seated around a round table if 2 particular persons must never sit together?',
    options: ['480', '720', '240', '120'],
    correctAnswerIndex: 0,
    explanation: 'Total circular arrangements = (7 - 1)! = 6! = 720. Arrangements where the 2 sit together = (6 - 1)! × 2! = 5! × 2 = 240. Never together = 720 - 240 = 480.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-20',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Algebraic Identities & Simplification',
    difficulty: 'medium',
    prompt: 'If x + 1/x = 3, find the numerical value of x³ + 1/x³.',
    options: ['18', '27', '24', '21'],
    correctAnswerIndex: 0,
    explanation: 'x³ + 1/x³ = (x + 1/x)³ - 3(x + 1/x) = 3³ - 3(3) = 27 - 9 = 18.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-21',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Work Equivalence & Chain Rule',
    difficulty: 'medium',
    prompt: '12 men or 18 women can reap a field in 14 days. In how many days can 8 men and 16 women reap the same field?',
    options: ['9 days', '8 days', '10 days', '12 days'],
    correctAnswerIndex: 0,
    explanation: '12 Men = 18 Women => 1 Man = 1.5 Women. 8 Men + 16 Women = 8(1.5) + 16 = 28 Women. If 18 Women take 14 days, 28 Women take: (18 × 14) / 28 = 9 days.',
    patternVersion: 'classic'
  },
  {
    id: 'mock-num-22',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Races & Head Starts',
    difficulty: 'hard',
    prompt: 'In a 1000m race, A beats B by 100m and B beats C by 100m. By how many meters does A beat C in the same race?',
    options: ['190m', '200m', '180m', '210m'],
    correctAnswerIndex: 0,
    explanation: 'When A covers 1000m, B covers 900m (ratio A:B = 10:9). When B covers 1000m, C covers 900m (ratio B:C = 10:9). A:C = (10/9) × (10/9) = 100:81. For A = 1000m, C = 810m. Distance beaten by = 1000 - 810 = 190m.',
    patternVersion: 'classic'
  },
  {
    id: 'mock-num-23',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Clock Angle Traps',
    difficulty: 'medium',
    prompt: 'At what acute angle do the hands of a clock meet at 4:20?',
    options: ['10°', '0°', '20°', '15°'],
    correctAnswerIndex: 0,
    explanation: 'Angle = |30H - (11/2)M| = |30(4) - (11/2)(20)| = |120 - 110| = 10°.',
    patternVersion: 'classic'
  },
  {
    id: 'mock-num-24',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Calendar Day Calculation',
    difficulty: 'medium',
    prompt: 'If 15th August 2011 was a Monday, what day of the week was 15th August 2012?',
    options: ['Wednesday', 'Tuesday', 'Thursday', 'Friday'],
    correctAnswerIndex: 0,
    explanation: '2012 was a leap year, and the period includes 29th February 2012. A leap year contributes 2 odd days. Monday + 2 days = Wednesday.',
    patternVersion: 'classic'
  },
  {
    id: 'mock-num-25',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Ages Problem',
    difficulty: 'easy',
    prompt: 'The ratio of present ages of father and son is 7:3. After 10 years, the ratio becomes 2:1. What is the father’s present age?',
    options: ['70 years', '56 years', '42 years', '63 years'],
    correctAnswerIndex: 0,
    explanation: 'Let ages be 7x and 3x. (7x + 10)/(3x + 10) = 2/1 => 7x + 10 = 6x + 20 => x = 10. Father’s age = 7(10) = 70 years.',
    patternVersion: 'classic'
  },
  {
    id: 'mock-num-26',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'mcq',
    topic: 'Coordinate Slope and Intercept',
    difficulty: 'medium',
    prompt: 'Find the area of the triangle formed by the straight line 3x + 4y = 24 with the coordinate axes.',
    options: ['24 sq units', '48 sq units', '12 sq units', '36 sq units'],
    correctAnswerIndex: 0,
    explanation: 'x-intercept (y=0): 3x = 24 => x = 8. y-intercept (x=0): 4y = 24 => y = 6. Area = 1/2 × base × height = 1/2 × 8 × 6 = 24 sq units.',
    patternVersion: 'classic'
  },
  // Numerical Type-In (Fill in the Blank) Questions
  {
    id: 'mock-num-fitb-1',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'fill_in_the_blank',
    topic: 'Time & Distance: Train Length Calculation',
    difficulty: 'medium',
    prompt: 'A train moving at a constant speed of 72 km/h crosses a standing electrical pole in exactly 7 seconds. What is the total length of the train in meters? (Enter numerical value only)',
    correctBlankAnswer: ['140', '140m', '140 meters'],
    blankPlaceholder: 'Type numerical value in meters...',
    unitSuffix: 'meters',
    explanation: 'Speed in m/s = 72 × (5/18) = 20 m/s. Length of train = Speed × Time = 20 × 7 = 140 meters.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-fitb-2',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'fill_in_the_blank',
    topic: 'Number Theory: Divisibility Remainder',
    difficulty: 'medium',
    prompt: 'When a positive integer N is divided by 899, the remainder is 63. What is the remainder when the exact same integer N is divided by 29? (Enter integer value)',
    correctBlankAnswer: ['5'],
    blankPlaceholder: 'Type remainder integer...',
    unitSuffix: '',
    explanation: '899 is exactly divisible by 29 (899 = 29 × 31). Therefore, remainder of N ÷ 29 = remainder of 63 ÷ 29 = 5 (since 63 = 29 × 2 + 5).',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-fitb-3',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'fill_in_the_blank',
    topic: 'Time & Work: Combined Efficiency',
    difficulty: 'easy',
    prompt: 'Pipe A can fill a tank in 12 hours, while Pipe B can fill the same tank in 24 hours. If both pipes operate simultaneously, in how many hours will the tank be completely filled? (Enter integer hours)',
    correctBlankAnswer: ['8', '8 hours'],
    blankPlaceholder: 'Type hours...',
    unitSuffix: 'hours',
    explanation: 'Combined rate = 1/12 + 1/24 = 3/24 = 1/8 tank per hour. Total time = 8 hours.',
    patternVersion: 'both'
  },
  {
    id: 'mock-num-fitb-4',
    sectionId: 'numerical',
    part: 'foundation',
    type: 'fill_in_the_blank',
    topic: 'Mensuration: Cuboid Edge Calculation',
    difficulty: 'hard',
    prompt: 'A solid metal cuboid of dimensions 18 cm × 12 cm × 8 cm is melted and recast into a single solid cube. What is the length of each edge of the recast cube in centimeters? (Enter integer value)',
    correctBlankAnswer: ['12', '12cm', '12 cm'],
    blankPlaceholder: 'Type edge length in cm...',
    unitSuffix: 'cm',
    explanation: 'Volume of cuboid = 18 × 12 × 8 = 1728 cm³. Volume of cube a³ = 1728 => a = ∛1728 = 12 cm.',
    patternVersion: 'both'
  }
];

export const MOCK_VERBAL_POOL: Question[] = [
  {
    id: 'mock-vrb-1',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Sentence Completion & Context',
    difficulty: 'medium',
    prompt: 'Despite his ______ reputation in executive boardrooms, the consultant was remarkably ______ during one-on-one mentorship sessions.',
    options: [
      'fearsome ... affable',
      'lucrative ... stingy',
      'humble ... abrasive',
      'dogmatic ... intractable'
    ],
    correctAnswerIndex: 0,
    explanation: 'The word "Despite" indicates a clear contrast between an intimidating reputation in boardrooms and a warm, friendly demeanor in one-on-one sessions. "fearsome ... affable" perfectly captures this antithesis.',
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
      'Neither the lead architect nor the project engineers were able to identify the structural flaw.',
      'Neither the lead architect nor the project engineers was able to identify the structural flaw.',
      'Neither the lead architect nor the project engineers has been able to identify the structural flaw.',
      'Neither the lead architect nor the project engineers is able to identify the structural flaw.'
    ],
    correctAnswerIndex: 0,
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
    options: ['with', 'to', 'by', 'for'],
    correctAnswerIndex: 0,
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
    id: 'mock-vrb-5',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Vocabulary & Analogy',
    difficulty: 'medium',
    prompt: 'EPHEMERAL is antonymous to:',
    options: ['PERPETUAL', 'TRANSIENT', 'FLEETING', 'EVANESCENT'],
    correctAnswerIndex: 0,
    explanation: 'Ephemeral means lasting for a very short time. Perpetual means never ending or changing, which is its direct antonym.',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-6',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Idioms and Phrases',
    difficulty: 'medium',
    prompt: 'What does the idiom "burn the midnight oil" mean?',
    options: [
      'To work or study late into the night',
      'To waste valuable resources unnecessarily',
      'To create friction among colleagues',
      'To illuminate an office building'
    ],
    correctAnswerIndex: 0,
    explanation: '"Burn the midnight oil" originates from working late by the light of an oil lamp.',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-7',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Spotting Errors',
    difficulty: 'medium',
    prompt: 'Find the error part: "The manager, (A) as well as his staff, (B) were congratulated (C) on the project completion. (D)"',
    options: ['(C) were congratulated', '(A) The manager,', '(B) as well as his staff,', '(D) on the project completion.'],
    correctAnswerIndex: 0,
    explanation: 'When subject is joined with "as well as", the verb agrees with the primary subject ("The manager" - singular). It must be "was congratulated".',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-8',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Direct and Indirect Speech',
    difficulty: 'medium',
    prompt: 'She said to me, "Where are you going tomorrow?" Identify the correct indirect speech form:',
    options: [
      'She asked me where I was going the next day.',
      'She asked me where was I going the next day.',
      'She inquired where am I going tomorrow.',
      'She told me where I was going tomorrow.'
    ],
    correctAnswerIndex: 0,
    explanation: 'In indirect interrogatives, wh-word is followed by assertive order (Subject + Verb: "where I was going"), and "tomorrow" shifts to "the next day".',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-9',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Active and Passive Voice',
    difficulty: 'easy',
    prompt: 'Convert to passive voice: "The algorithmic engine verified all payment transactions."',
    options: [
      'All payment transactions were verified by the algorithmic engine.',
      'All payment transactions are verified by the algorithmic engine.',
      'All payment transactions had verified by the algorithmic engine.',
      'The algorithmic engine was verified by payment transactions.'
    ],
    correctAnswerIndex: 0,
    explanation: 'Simple past "verified" converts to "were verified by".',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-10',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Cloze Test & Contextual Choice',
    difficulty: 'medium',
    prompt: 'The research institute published a ______ report documenting the irreversible impacts of rising temperatures on coral reefs.',
    options: ['comprehensive', 'comprehensible', 'complacent', 'compulsive'],
    correctAnswerIndex: 0,
    explanation: '"Comprehensive" means complete, detailed, and thorough.',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-11',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Conditional Sentences',
    difficulty: 'hard',
    prompt: 'If the distributed database ______ properly calibrated, the data replication failure ______ avoided.',
    options: [
      'had been ... would have been',
      'was ... will be',
      'has been ... would be',
      'is ... will have been'
    ],
    correctAnswerIndex: 0,
    explanation: 'Third conditional (unreal past): "If + past perfect (had been), ... would have + past participle (would have been)".',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-12',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Word Usage & Nuance',
    difficulty: 'medium',
    prompt: 'Choose the word that best fits: "The automated auditor was able to ______ several anomalies in the annual ledger."',
    options: ['detect', 'invent', 'originate', 'fabricate'],
    correctAnswerIndex: 0,
    explanation: '"Detect" means discover or identify the presence of anomalies.',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-13',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'One Word Substitution',
    difficulty: 'easy',
    prompt: 'A person who speaks many languages fluently is termed a:',
    options: ['Polyglot', 'Philanthropist', 'Polymath', 'Plutocrat'],
    correctAnswerIndex: 0,
    explanation: 'Polyglot = person who knows and uses several languages.',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-14',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Synonym Identification',
    difficulty: 'medium',
    prompt: 'Select the closest synonym for METICULOUS:',
    options: ['Painstaking', 'Careless', 'Hasty', 'Superficial'],
    correctAnswerIndex: 0,
    explanation: 'Meticulous means showing great attention to detail; painstaking.',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-15',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Sentence Improvement',
    difficulty: 'medium',
    prompt: 'Improve the underlined phrase: "No sooner had the alarm sounded *when the security guards arrived*."',
    options: [
      'than the security guards arrived',
      'then the security guards arrived',
      'as the security guards arrived',
      'No improvement needed'
    ],
    correctAnswerIndex: 0,
    explanation: '"No sooner" is strictly followed by "than", never "when" or "then".',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-16',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Logical Deductions in Text',
    difficulty: 'medium',
    prompt: 'Sentence: "The proprietary encryption cipher was rendered obsolete when quantum supremacy was experimentally demonstrated." What is implied?',
    options: [
      'Quantum computation can break the previous encryption cipher.',
      'The previous cipher was physically destroyed by lasers.',
      'Quantum computers cannot execute traditional mathematical ciphers.',
      'Encryption is no longer needed in modern networks.'
    ],
    correctAnswerIndex: 0,
    explanation: 'Quantum supremacy breaking previous cryptography makes the cipher obsolete.',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-17',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Spelling Precision',
    difficulty: 'easy',
    prompt: 'Identify the correctly spelled word:',
    options: ['Maintenance', 'Maintainance', 'Maintenence', 'Maintanence'],
    correctAnswerIndex: 0,
    explanation: 'Correct spelling is M-A-I-N-T-E-N-A-N-C-E.',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-18',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Modal Verbs',
    difficulty: 'medium',
    prompt: 'You ______ submit the compliance documentation before the midnight deadline, or the account will be locked.',
    options: ['must', 'might', 'could', 'may'],
    correctAnswerIndex: 0,
    explanation: '"Must" conveys strict mandatory requirement.',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-19',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Parallelism in Writing',
    difficulty: 'hard',
    prompt: 'Identify the sentence with correct grammatical parallel structure:',
    options: [
      'The software engineer likes designing architectures, debugging code, and optimizing queries.',
      'The software engineer likes to design architectures, debugging code, and optimize queries.',
      'The software engineer likes designing architectures, to debug code, and optimization of queries.',
      'The software engineer likes design of architectures, debugging code, and to optimize queries.'
    ],
    correctAnswerIndex: 0,
    explanation: 'Parallel gerund phrases: "designing...", "debugging...", and "optimizing...".',
    patternVersion: 'both'
  },
  // 2026 Pattern Specific: Authentic 30s-to-90s Passage Recall Synthesis 1
  {
    id: 'mock-vrb-recall-1',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'passage_recall',
    topic: '30s Para Recall: Transformer Architecture & Attention (2026)',
    difficulty: 'hard',
    prompt: 'Recall the core facts, technical causal relationships, and strategic insights from the passage you memorized during the 30-second reading window. Synthesize a concise 40–80 word summary.',
    passageText: 'Deep neural models leverage transformer architectures utilizing self-attention mechanisms to process contextual embeddings across non-sequential token streams. Unlike recurrent neural networks that process sequential inputs step-by-step with vanishing gradient bottlenecks, transformers enable massively parallel training across distributed GPU clusters. However, transformer quadratic memory complexity O(N²) regarding sequence length poses substantial computational bottlenecks for ultra-long context inference, prompting modern adoption of flash attention and sparse kernel approximations.',
    requiredKeywords: ['transformer', 'self-attention', 'parallel', 'quadratic', 'bottleneck', 'embeddings'],
    minWords: 40,
    maxWords: 80,
    sampleAnswer: 'Transformers utilize self-attention mechanisms to generate contextual embeddings concurrently across tokens. While parallel training overcomes recurrent network gradient bottlenecks, quadratic memory scaling O(N²) limits ultra-long context sequences, driving optimizations like flash attention.',
    explanation: 'Full credit rubric: Mentions self-attention vs RNN bottlenecks, parallel computation benefit, O(N²) quadratic scaling limitation, and length between 40-80 words.',
    patternVersion: 'new_2026'
  },
  // 2026 Pattern Specific: Authentic 30s-to-90s Passage Recall Synthesis 2
  {
    id: 'mock-vrb-recall-2',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'passage_recall',
    topic: '30s Para Recall: Distributed Consensus & Raft Protocol (2026)',
    difficulty: 'hard',
    prompt: 'Recall the core facts, technical causal relationships, and strategic insights from the passage you memorized during the 30-second reading window. Synthesize a concise 40–80 word summary.',
    passageText: 'Distributed database consensus protocols ensure state machine replication across partitioned server clusters. Traditional Paxos provided provable correctness but suffered from extreme operational implementation complexity. The Raft consensus algorithm decomposes consensus into leader election, log replication, and safety invariants. By enforcing strict majority quorums, Raft prevents split-brain anomalies during network partitions. However, asymmetric network latencies can trigger frequent election timeouts, requiring randomized election jitter to stabilize cluster leadership.',
    requiredKeywords: ['consensus', 'Paxos', 'Raft', 'leader election', 'quorum', 'partition', 'split-brain'],
    minWords: 40,
    maxWords: 80,
    sampleAnswer: 'Raft consensus simplifies state machine replication by decomposing protocol logic into leader election, log replication, and safety. Strict majority quorums prevent split-brain anomalies during network partitions, while randomized election timers mitigate latency-induced election storms.',
    explanation: 'Full credit rubric: Mentions Raft vs Paxos decomposition, quorum consensus preventing split-brain, and randomized election jitter.',
    patternVersion: 'new_2026'
  },
  // 2026 Pattern Specific: Authentic 30s-to-90s Passage Recall Synthesis 3
  {
    id: 'mock-vrb-recall-3',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'passage_recall',
    topic: '30s Para Recall: Post-Quantum Cryptography & Lattice Encryption (2026)',
    difficulty: 'hard',
    prompt: 'Recall the core facts, technical causal relationships, and strategic insights from the passage you memorized during the 30-second reading window. Synthesize a concise 40–80 word summary.',
    passageText: 'Modern asymmetric encryption standards including RSA and Elliptic Curve Cryptography rely on the computational hardness of integer factorization and discrete logarithms. The advent of fault-tolerant quantum computers running Shor algorithm will reduce these polynomial problems to trivial time bounds, rendering current public-key infrastructure obsolete. Consequently, NIST has standardized post-quantum cryptography algorithms based on lattice-based problems like Learning With Errors (LWE), which exhibit no known quantum speedup.',
    requiredKeywords: ['quantum', 'RSA', 'Shor', 'factorization', 'lattice', 'post-quantum', 'NIST'],
    minWords: 40,
    maxWords: 80,
    sampleAnswer: 'Quantum computing running Shor algorithm will break RSA and elliptic curve encryption by solving factorization in polynomial time. To protect global communications, NIST is standardizing post-quantum lattice-based algorithms like Learning With Errors, which resist quantum cryptanalysis.',
    explanation: 'Full credit rubric: Identifies quantum threat to RSA via Shor algorithm, public key obsolescence, and adoption of lattice-based post-quantum standards.',
    patternVersion: 'new_2026'
  },
  // 2026 Pattern Specific: Authentic 30s-to-90s Passage Recall Synthesis 4
  {
    id: 'mock-vrb-recall-4',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'passage_recall',
    topic: '30s Para Recall: Microservices & Event-Driven Resilience (2026)',
    difficulty: 'hard',
    prompt: 'Recall the core facts, technical causal relationships, and strategic insights from the passage you memorized during the 30-second reading window. Synthesize a concise 40–80 word summary.',
    passageText: 'Transitioning monolithic enterprise software architectures toward distributed microservices unlocks independent team velocity and modular continuous deployment. However, distributed services introduce network unreliability, data consistency hurdles governed by the CAP theorem, and complex cascading failure modes. Resilient microservice platforms implement asynchronous event-driven messaging with idempotent consumers, distributed tracing correlation IDs, and circuit breaker patterns to isolate failing downstream dependencies and preserve high availability.',
    requiredKeywords: ['microservices', 'monolithic', 'CAP theorem', 'cascading failure', 'circuit breaker', 'event-driven', 'idempotent'],
    minWords: 40,
    maxWords: 80,
    sampleAnswer: 'Microservices improve deployment velocity but introduce network unreliability and cascading failures under CAP theorem constraints. Engineering resilience requires asynchronous event-driven messaging with idempotent consumers, distributed tracing, and circuit breakers to isolate downstream faults.',
    explanation: 'Full credit rubric: Captures microservice benefits vs CAP theorem challenges, cascading failure risks, and circuit breaker/event-driven resilience mechanisms.',
    patternVersion: 'new_2026'
  },
  // 2026 & Classic Business Email Writing Prompt
  {
    id: 'mock-vrb-email-1',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'email',
    topic: 'Formal Business Email Writing: Migration Timeline Adjustment',
    difficulty: 'medium',
    prompt: 'Draft a formal business email to your project director requesting a 48-hour timeline adjustment on your cloud database migration deliverable using all mandatory outline clues below.',
    outlineClues: [
      'Unanticipated schema inconsistency between legacy SQL and Cloud Spanner',
      'Data integrity validation taking longer than modeled',
      'Remediation action: overnight parallel indexing script executing',
      'Revised handover target: Friday 4:00 PM',
      'Guarantee of zero regression or downtime on client APIs'
    ],
    requiredKeywords: ['schema', 'inconsistency', 'Spanner', 'extension', 'Friday', 'validation', 'downtime'],
    minWords: 50,
    maxWords: 100,
    sampleAnswer: `Subject: Formal Request for 48-Hour Milestone Adjustment: Cloud Spanner Migration
    
Dear Director Vance,

I am writing to formally request a 48-hour timeline adjustment for the database migration module. During integration benchmarks, we uncovered an unanticipated schema inconsistency between legacy SQL tables and Cloud Spanner, requiring extended data integrity validation.

To remediate this, our team has deployed an overnight parallel batch indexing script. Our revised deliverable handover is this Friday by 4:00 PM. We guarantee zero regression and zero downtime across all client APIs.

Sincerely,
Lead Software Engineer`,
    explanation: 'Evaluation Rubric: Professional subject line, formal salutation, incorporation of all 5 outline clues, actionable deadline, and professional sign-off.',
    patternVersion: 'both'
  },
  // Fill in the Blank Verbal Questions (TCS iON Cloze Sentence Fill-Ins)
  {
    id: 'mock-vrb-fitb-1',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'fill_in_the_blank',
    topic: 'Cloze Test: Grammatical Preposition',
    difficulty: 'medium',
    prompt: 'Fill in the blank with the appropriate single preposition:\n"The enterprise security team was held responsible ______ the unpatched cryptographic vulnerability that led to the incident."',
    correctBlankAnswer: ['for'],
    blankPlaceholder: 'Type preposition here (e.g. for, of, to)...',
    explanation: 'The adjective "responsible" takes the preposition "for" ("responsible for something").',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-fitb-2',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'fill_in_the_blank',
    topic: 'Cloze Test: Vocabulary Precision',
    difficulty: 'hard',
    prompt: 'Complete the sentence with the single most precise word:\n"An algorithm with O(1) time complexity is characterized as having ______ time complexity."',
    correctBlankAnswer: ['constant', 'constant time'],
    blankPlaceholder: 'Type word here (e.g. constant)...',
    explanation: 'O(1) denotes "constant" time complexity, where run time is independent of input size.',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-fitb-3',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'fill_in_the_blank',
    topic: 'Cloze Test: Phrasal Verb Form',
    difficulty: 'medium',
    prompt: 'Type the missing single word to complete the standard business idiom:\n"Due to the server outage, the technical team had to call ______ the scheduled maintenance until next Tuesday."',
    correctBlankAnswer: ['off'],
    blankPlaceholder: 'Type word here (e.g. off)...',
    explanation: 'The phrasal verb "call off" means to cancel or postpone an event.',
    patternVersion: 'both'
  },
  {
    id: 'mock-vrb-21',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Conjunction Usage',
    difficulty: 'easy',
    prompt: 'Scarcely had the keynote begun ______ the projector malfunctioned.',
    options: ['when', 'than', 'then', 'while'],
    correctAnswerIndex: 0,
    explanation: '"Scarcely" is paired with "when" ("Scarcely ... when").',
    patternVersion: 'classic'
  },
  {
    id: 'mock-vrb-22',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Correlative Conjunctions',
    difficulty: 'medium',
    prompt: 'Not only ______ the deadline, but he also exceeded all performance targets.',
    options: [
      'did he meet',
      'he met',
      'he has met',
      'did he met'
    ],
    correctAnswerIndex: 0,
    explanation: 'Inversion occurs after negative introductory phrases like "Not only": "Not only did he meet...".',
    patternVersion: 'classic'
  },
  {
    id: 'mock-vrb-23',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Homophones and Confusables',
    difficulty: 'medium',
    prompt: 'The board members were asked to ______ their signatures to the amended charter.',
    options: ['affix', 'afflict', 'annex', 'inflict'],
    correctAnswerIndex: 0,
    explanation: '"Affix" means stick, attach, or write (signatures).',
    patternVersion: 'classic'
  },
  {
    id: 'mock-vrb-24',
    sectionId: 'verbal',
    part: 'foundation',
    type: 'mcq',
    topic: 'Articles and Determiners',
    difficulty: 'easy',
    prompt: 'He holds ______ M.Tech degree in Computer Science from ______ prestigious institution.',
    options: ['an ... a', 'a ... a', 'the ... an', 'an ... the'],
    correctAnswerIndex: 0,
    explanation: '"M.Tech" starts with a vowel sound "Em" -> "an M.Tech". "prestigious" starts with a consonant sound -> "a prestigious".',
    patternVersion: 'classic'
  }
];

export const MOCK_REASONING_POOL: Question[] = [
  {
    id: 'mock-reas-1',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Interleaved Number Series',
    difficulty: 'medium',
    prompt: 'Find the missing number in the sequence: 4, 18, 7, 15, 10, 12, 13, ?',
    options: ['9', '11', '8', '10'],
    correctAnswerIndex: 0,
    explanation: 'Two interleaved series: Odd positions: 4, 7, 10, 13 (+3 progression). Even positions: 18, 15, 12, ? (-3 progression). Next even term = 12 - 3 = 9.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-2',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Syllogisms (Only a Few Traps)',
    difficulty: 'hard',
    prompt: `Statements:
1. Only a few Servers are Routers.
2. All Routers are Gateways.
Conclusions:
I. Some Servers are Gateways.
II. All Servers can be Routers is a possibility.`,
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Both Conclusions I and II follow',
      'Neither Conclusion follows'
    ],
    correctAnswerIndex: 0,
    explanation: 'Statement 1 means "Some Servers are Routers" AND "Some Servers are NOT Routers". Since All Routers are Gateways, the server-router overlap is also a Gateway (Conclusion I definitely holds). Since Some Servers are NOT Routers, All Servers can NEVER be Routers (Conclusion II is impossible).',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-3',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Blood Relations Coded Logic',
    difficulty: 'medium',
    prompt: 'If P + Q means P is mother of Q; P - Q means P is brother of Q; P × Q means P is father of Q. Which expression proves that M is the paternal uncle of T?',
    options: [
      'M - K × T',
      'M + K - T',
      'M × K - T',
      'K × M - T'
    ],
    correctAnswerIndex: 0,
    explanation: 'In M - K × T: M is brother of K, and K is father of T. Brother of father is paternal uncle. Thus M is paternal uncle of T.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-4',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Direction Sense & Shadow at Sunrise',
    difficulty: 'medium',
    prompt: 'One morning after sunrise, Rohan was standing facing a utility pole. The shadow of the pole fell exactly to his right. Which direction was Rohan facing?',
    options: ['South', 'North', 'East', 'West'],
    correctAnswerIndex: 0,
    explanation: 'In the morning, the Sun is in the East, so all shadows fall towards the West. If the shadow is to Rohan\'s Right, his Right side points West. If Right = West, facing direction = South.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-5',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Circular Seating Arrangement',
    difficulty: 'hard',
    prompt: 'Six people A, B, C, D, E, and F are seated in a circle facing the center. A is second to the left of C. B is between A and E. D is opposite to A. Who is seated to the immediate right of D?',
    options: ['C', 'F', 'E', 'B'],
    correctAnswerIndex: 0,
    explanation: 'Placing C at position 1: A is at pos 5. D opposite A -> D at pos 2. B is between A and E -> B at pos 6, E at pos 4. F takes remaining pos 3. Right of D (facing center) is C.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-6',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Coding-Decoding with Alphabet Inversion',
    difficulty: 'medium',
    prompt: 'In a certain code, SYSTEM is written as SYSMET and NEARER is written as AENRER. How is FRACTION written in that code?',
    options: ['CARFNOIT', 'CRAFNOIT', 'CARFTION', 'ARFCNOIT'],
    correctAnswerIndex: 0,
    explanation: 'Split the 8-letter word into two halves of 4 letters: FRAC and TION. Reverse each half: FRAC -> CARF, TION -> NOIT. Combined = CARFNOIT.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-7',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Data Sufficiency on Order & Rank',
    difficulty: 'hard',
    prompt: `What is the rank of Vikas from the top in a class of 40 students?
Statement I: Vikas is 6 ranks ahead of Suresh, who is 18th from the bottom.
Statement II: Neha is 12th from the top and 8 ranks above Vikas.`,
    options: [
      'Either Statement I alone or Statement II alone is sufficient',
      'Statement I alone is sufficient',
      'Statement II alone is sufficient',
      'Both Statements together are NOT sufficient'
    ],
    correctAnswerIndex: 0,
    explanation: 'From I: Suresh is 18th from bottom => rank from top = 40 - 18 + 1 = 23. Vikas is 6 ranks ahead = 23 - 6 = 17th. Sufficient. From II: Vikas rank = 12 + 8 = 20th. Sufficient on its own. Either statement alone yields a definite answer.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-8',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Statement and Assumptions',
    difficulty: 'medium',
    prompt: `Statement: "The metropolitan transport authority has introduced 500 electric feeder buses to reduce last-mile connectivity friction to metro stations."
Assumption I: Commuters will utilize feeder buses instead of personal motorized two-wheelers.
Assumption II: Electric feeder buses operate at zero carbon emissions at the point of use.`,
    options: [
      'Only Assumption I is implicit',
      'Only Assumption II is implicit',
      'Both Assumptions I and II are implicit',
      'Neither Assumption is implicit'
    ],
    correctAnswerIndex: 0,
    explanation: 'The authority assumes people will use the buses (Assumption I). Assumption II mentions tailpipe physics, which is not the policy assumption for resolving last-mile friction.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-9',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Matrix & Grid Deductions',
    difficulty: 'medium',
    prompt: 'In a 3x3 grid, rows follow an arithmetic progression while columns follow geometric multiplication. If row 1 is [2, 4, 6] and col 1 is [2, 6, 18], what is the center element (row 2, col 2)?',
    options: ['12', '10', '16', '14'],
    correctAnswerIndex: 0,
    explanation: 'Col 2 multiplier is ×3 (since Col 1 is ×3: 2, 6, 18). Row 1 Col 2 is 4. Center element = 4 × 3 = 12. Row 2 becomes [6, 12, 18], which is an AP with difference 6.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-10',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Logical Venn Diagrams',
    difficulty: 'easy',
    prompt: 'Which diagram relationship best represents: Engineers, Software Developers, and Musicians?',
    options: [
      'All Software Developers are Engineers, and some of both can be Musicians.',
      'Three completely disjoint circles.',
      'One circle completely enclosing two non-overlapping circles.',
      'Three circles completely concentric inside one another.'
    ],
    correctAnswerIndex: 0,
    explanation: 'Software Developers are a subset of Engineers (in professional domain classifications), and individuals in either group can pursue music as a hobby/vocation.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-11',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Letter Analogies',
    difficulty: 'medium',
    prompt: 'AZBY : CXDW :: EVFU : ?',
    options: ['GTHS', 'GTSH', 'TGHS', 'HTGS'],
    correctAnswerIndex: 0,
    explanation: 'Pattern: Pairs are opposites (A-Z, B-Y, C-X, D-W, E-V, F-U). First letters: A(+2)->C(+2)->E(+2)->G. Opposites: G-T, H-S -> GTHS.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-12',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Odd One Out',
    difficulty: 'easy',
    prompt: 'Find the odd one out among the given options: 121, 169, 289, 361, 512',
    options: ['512', '121', '289', '361'],
    correctAnswerIndex: 0,
    explanation: '121 (11²), 169 (13²), 289 (17²), and 361 (19²) are all perfect squares of prime numbers. 512 is 8³ (a cube), not a square of a prime.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-13',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Dice and Cubes',
    difficulty: 'medium',
    prompt: 'A standard cubic die has numbers 1 to 6. If adjacent faces of 1 are 2, 3, 4, and 5, which number is on the face opposite to 1?',
    options: ['6', '2', '4', '5'],
    correctAnswerIndex: 0,
    explanation: 'The face opposite to 1 must be the only non-adjacent face, which is 6.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-14',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Linear Order and Ranking',
    difficulty: 'medium',
    prompt: 'In a row of 25 trees, a banyan tree is 11th from the left end. What is its position from the right end?',
    options: ['15th', '14th', '16th', '13th'],
    correctAnswerIndex: 0,
    explanation: 'Position from right = Total - Left + 1 = 25 - 11 + 1 = 15th.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-15',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Inequalities and Logical Comparison',
    difficulty: 'medium',
    prompt: 'Statements: A ≥ B > C = D ≤ E. Conclusions: I. A > D, II. B ≤ E',
    options: ['Only Conclusion I is true', 'Only Conclusion II is true', 'Both are true', 'Neither is true'],
    correctAnswerIndex: 0,
    explanation: 'A ≥ B > C = D gives A > D (Conclusion I is true). Between B and E, relation is B > C and C ≤ E (conflicting signs, so B ≤ E is uncertain).',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-16',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Calendar Day Matching',
    difficulty: 'medium',
    prompt: 'Which year will have the exact same calendar as the year 2024?',
    options: ['2052', '2048', '2030', '2036'],
    correctAnswerIndex: 0,
    explanation: 'A leap year calendar repeats after 28 years: 2024 + 28 = 2052.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-17',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Alphabetical Reverse Position',
    difficulty: 'easy',
    prompt: 'What is the 10th letter to the left of the 18th letter from the left in English alphabet?',
    options: ['H', 'J', 'G', 'F'],
    correctAnswerIndex: 0,
    explanation: '18 - 10 = 8th letter from left = H.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-18',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Number Analogy',
    difficulty: 'medium',
    prompt: '6 : 222 :: 7 : ?',
    options: ['350', '343', '336', '352'],
    correctAnswerIndex: 0,
    explanation: '6³ + 6 = 216 + 6 = 222. Similarly, 7³ + 7 = 343 + 7 = 350.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-19',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Statement and Course of Action',
    difficulty: 'medium',
    prompt: `Statement: Severe air pollution levels in winter have exceeded emergency thresholds in major industrial hubs.
Course of Action I: Impose a temporary ban on heavy diesel freight vehicles during daytime.
Course of Action II: Shut down all power grids permanently.`,
    options: ['Only Action I is feasible', 'Only Action II is feasible', 'Both are feasible', 'Neither is feasible'],
    correctAnswerIndex: 0,
    explanation: 'Action I is targeted and feasible. Action II creates an extreme collapse of civilization and is not a valid course of action.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-20',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Critical Path / Flow Logic',
    difficulty: 'hard',
    prompt: 'If Task A must precede B, Task C must precede D, and B must precede C, what is the valid topological execution order?',
    options: ['A -> B -> C -> D', 'C -> D -> A -> B', 'B -> A -> C -> D', 'A -> C -> B -> D'],
    correctAnswerIndex: 0,
    explanation: 'A -> B -> C -> D satisfies all directed acyclic precedence rules.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-21',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Pseudocode and Output Trace',
    difficulty: 'medium',
    prompt: `What will be the output of the following pseudocode?
Integer a, b, c
Set a = 5, b = 10
c = (a ^ b) + (a & b)
Print c`,
    options: ['15', '10', '5', '20'],
    correctAnswerIndex: 0,
    explanation: 'For any integers, (a ^ b) + 2(a & b) = a + b, but (a ^ b) + (a & b) where a=5 (0101), b=10 (1010): 5^10 = 15 (1111), 5&10 = 0 (0000). Total = 15 + 0 = 15.',
    patternVersion: 'classic'
  },
  {
    id: 'mock-reas-22',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Classic Analytical Puzzle',
    difficulty: 'medium',
    prompt: 'Among five friends P, Q, R, S, and T, P is taller than Q but shorter than T. R is the shortest. S is shorter than T but taller than P. Who is the second tallest?',
    options: ['S', 'P', 'T', 'Q'],
    correctAnswerIndex: 0,
    explanation: 'Order from tallest to shortest: T > S > P > Q > R. Second tallest is S.',
    patternVersion: 'classic'
  },
  {
    id: 'mock-reas-23',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Coded Inequalities',
    difficulty: 'medium',
    prompt: 'Statement: M @ N means M ≥ N; M # N means M < N; M $ N means M = N. If P @ Q and Q $ R and R @ S, what is relation between P and S?',
    options: ['P ≥ S (P @ S)', 'P < S (P # S)', 'P = S (P $ S)', 'Cannot be determined'],
    correctAnswerIndex: 0,
    explanation: 'P ≥ Q = R ≥ S => P ≥ S (P @ S).',
    patternVersion: 'classic'
  },
  {
    id: 'mock-reas-24',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Input-Output Machine Cycle',
    difficulty: 'hard',
    prompt: `A word-number sorting machine rearranges inputs:
Input: 45 zebra 12 lion 89 tiger
Step 1: 89 45 zebra 12 lion tiger
Step 2: 89 zebra 45 12 lion tiger
What is Step 3?`,
    options: [
      '89 zebra 45 tiger 12 lion',
      '89 zebra 12 lion 45 tiger',
      '89 zebra 45 lion 12 tiger',
      '89 zebra tiger 45 12 lion'
    ],
    correctAnswerIndex: 0,
    explanation: 'Rule: Alternating largest number and alphabetically reverse word. Step 3 takes next largest number (45) followed by next reverse word (tiger).',
    patternVersion: 'classic'
  },
  {
    id: 'mock-reas-25',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Clock Hands Overlap',
    difficulty: 'medium',
    prompt: 'How many times do the hands of a clock overlap (0° angle) in a 24-hour period?',
    options: ['22 times', '24 times', '44 times', '48 times'],
    correctAnswerIndex: 0,
    explanation: 'Between 11 and 1, the hands overlap only once at 12:00. Hence 11 times per 12 hours, which is 22 times in 24 hours.',
    patternVersion: 'classic'
  },
  {
    id: 'mock-reas-26',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Alphabetical Word Formation',
    difficulty: 'easy',
    prompt: 'From the word "COMMUNICATION", which word CANNOT be formed?',
    options: ['ACTION', 'MOTION', 'NATION', 'COMMERCE'],
    correctAnswerIndex: 3,
    explanation: '"COMMERCE" contains the letter "E" and "R", which are not in COMMUNICATION.',
    patternVersion: 'classic'
  },
  {
    id: 'mock-reas-27',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Blood Relations Direct Statement',
    difficulty: 'easy',
    prompt: 'Pointing to a photograph, a woman says: "He is the only son of my mother\'s only daughter." How is the boy related to the woman?',
    options: ['Son', 'Nephew', 'Brother', 'Grandson'],
    correctAnswerIndex: 0,
    explanation: 'Mother\'s only daughter = the woman herself. Only son of herself = her son.',
    patternVersion: 'classic'
  },
  {
    id: 'mock-reas-28',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Number Matrix Grid Missing Term',
    difficulty: 'medium',
    prompt: `Find the missing value:
[3, 4, 25]
[5, 12, 169]
[7, 24, ?]`,
    options: ['625', '576', '600', '650'],
    correctAnswerIndex: 0,
    explanation: 'Pythagorean squares: 3² + 4² = 9 + 16 = 25. 5² + 12² = 25 + 144 = 169. 7² + 24² = 49 + 576 = 625.',
    patternVersion: 'classic'
  },
  {
    id: 'mock-reas-29',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Mirror Image Identification',
    difficulty: 'easy',
    prompt: 'Which capital letter has the identical mirror image to itself?',
    options: ['A', 'B', 'C', 'D'],
    correctAnswerIndex: 0,
    explanation: 'Letter "A" possesses vertical bilateral symmetry, making its mirror reflection identical.',
    patternVersion: 'classic'
  },
  {
    id: 'mock-reas-30',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'mcq',
    topic: 'Seating Line Facing North/South',
    difficulty: 'hard',
    prompt: 'Eight people are seated in a straight line. Four face North and four face South. P is 3rd from the left end and faces North. If no two adjacent persons face the same direction, which direction does the 7th person face?',
    options: ['North', 'South', 'East', 'West'],
    correctAnswerIndex: 0,
    explanation: 'Alternating directions: Pos 1(N), Pos 2(S), Pos 3(N), Pos 4(S), Pos 5(N), Pos 6(S), Pos 7(N). 7th person faces North.',
    patternVersion: 'classic'
  },
  // Reasoning Fill-in-the-blank / Alphanumeric Type-In
  {
    id: 'mock-reas-fitb-1',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'fill_in_the_blank',
    topic: 'Alphanumeric Series: Missing Term',
    difficulty: 'medium',
    prompt: 'Find the missing term in the sequence: 2, 6, 12, 20, 30, ______ (Enter integer value)',
    correctBlankAnswer: ['42'],
    blankPlaceholder: 'Type missing number...',
    unitSuffix: '',
    explanation: 'Differences are +4, +6, +8, +10, +12. 30 + 12 = 42 (or n(n+1): 1×2, 2×3, 3×4, 4×5, 5×6, 6×7=42).',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-fitb-2',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'fill_in_the_blank',
    topic: 'Coded Operations Evaluation',
    difficulty: 'medium',
    prompt: 'If "+" means "×", "-" means "÷", "×" means "+", and "÷" means "-", evaluate: 20 - 4 + 3 × 6 ÷ 2 (Enter integer value)',
    correctBlankAnswer: ['19'],
    blankPlaceholder: 'Type numerical result...',
    unitSuffix: '',
    explanation: 'Substituting operators: 20 ÷ 4 × 3 + 6 - 2 = 5 × 3 + 6 - 2 = 15 + 6 - 2 = 19.',
    patternVersion: 'both'
  },
  {
    id: 'mock-reas-fitb-3',
    sectionId: 'reasoning',
    part: 'foundation',
    type: 'fill_in_the_blank',
    topic: 'Cube Cutting and Painting Logic',
    difficulty: 'hard',
    prompt: 'A large wooden cube painted red on all 6 faces is sliced into 64 identical small cubes. How many of these smaller cubes have exactly ONE face painted red? (Enter integer value)',
    correctBlankAnswer: ['24'],
    blankPlaceholder: 'Type count of single-face painted cubes...',
    unitSuffix: 'cubes',
    explanation: 'For n = 4 (since 4³ = 64): Cubes with exactly 1 painted face = 6 × (n - 2)² = 6 × (4 - 2)² = 6 × 4 = 24 cubes.',
    patternVersion: 'both'
  }
];

export const MOCK_ADVANCED_APTITUDE_POOL: Question[] = [
  {
    id: 'mock-adv-1',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Multi-Tier Data Interpretation & CAGR',
    difficulty: 'hard',
    prompt: `Company X recorded revenue of $40M with a 15% profit margin in 2022. In 2024, revenue grew by 50% while profit margin expanded to 20%. What is the Compound Annual Growth Rate (CAGR) of total net profit over the 2-year period?`,
    options: ['41.42%', '35.00%', '50.00%', '28.50%'],
    correctAnswerIndex: 0,
    explanation: '2022 Profit = $40M × 15% = $6.0M. 2024 Revenue = $40M × 1.5 = $60M. 2024 Profit = $60M × 20% = $12.0M. Growth Factor = 12 / 6 = 2.0. CAGR = (2.0)^(1/2) - 1 = √2 - 1 = 1.4142 - 1 = 41.42%.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-2',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Derangements & Combinatorial Probability',
    difficulty: 'hard',
    prompt: 'Four distinct letters are addressed to four different individuals with matching envelopes. If the letters are inserted into the envelopes completely at random, what is the probability that NO letter goes into its correct envelope (Complete Derangement D₄)?',
    options: ['3/8', '1/4', '9/24', '1/3'],
    correctAnswerIndex: 0,
    explanation: 'Number of derangements of 4 items D₄ = 4! × [1 - 1/1! + 1/2! - 1/3! + 1/4!] = 24 × [1/2 - 1/6 + 1/24] = 24 × (9/24) = 9. Total ways = 4! = 24. Probability = 9 / 24 = 3 / 8 = 37.5%.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-3',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Critical Reasoning (Negation Test on Assumptions)',
    difficulty: 'hard',
    prompt: `Statement: "Implementing an AI code-review assistant will reduce production bug incidents by 40% across all engineering squads."
Which unstated assumption is mandatory for this conclusion to hold?`,
    options: [
      'Developers will actively review and address the warnings surfaced by the AI assistant rather than bypassing them.',
      'The AI code-review assistant was trained on over one billion lines of open-source code.',
      'Human quality assurance engineers will be reassigned to sales operations.',
      'All bugs in production originate exclusively from algorithmic complexity errors.'
    ],
    correctAnswerIndex: 0,
    explanation: 'Apply Negation Test: If developers bypass/ignore the AI warnings, production bugs will NOT decrease, collapsing the author’s conclusion. Hence Option A is mandatory.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-4',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Data Sufficiency on Coordinate Geometry',
    difficulty: 'hard',
    prompt: `What is the equation of the line L in the Cartesian coordinate plane?
Statement I: Line L passes through points (2, 5) and (6, 13).
Statement II: Line L has a y-intercept of -1 and slope of 2.`,
    options: [
      'Either Statement I alone or Statement II alone is sufficient',
      'Statement I alone is sufficient, but II is not',
      'Statement II alone is sufficient, but I is not',
      'Both statements together are required'
    ],
    correctAnswerIndex: 0,
    explanation: 'From I: Slope = (13 - 5)/(6 - 2) = 8/4 = 2. Equation: y - 5 = 2(x - 2) => y = 2x + 1 (or -1). From II: y = 2x - 1 directly. Both statements independently provide sufficient information.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-5',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Geometric Mensuration & Frustum Volume',
    difficulty: 'hard',
    prompt: 'A bucket in the shape of a frustum of a cone has top radius 20 cm, bottom radius 10 cm, and vertical height 21 cm. What is its capacity in liters? (Use π = 22/7)',
    options: ['15.4 Liters', '14.2 Liters', '16.8 Liters', '12.6 Liters'],
    correctAnswerIndex: 0,
    explanation: 'Volume = (1/3)πh(R² + r² + Rr) = (1/3) × (22/7) × 21 × (400 + 100 + 200) = 22 × 700 = 15,400 cm³. 15,400 cm³ = 15.4 Liters.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-6',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Cryptarithmetic Logic',
    difficulty: 'hard',
    prompt: `In the cryptarithm:
  SEND
+ MORE
------
 MONEY
What single digit does the letter M represent?`,
    options: ['1', '2', '0', '9'],
    correctAnswerIndex: 0,
    explanation: 'In the addition of two 4-digit numbers, the carry over to the 5th digit (M) can only be 1.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-7',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Bitwise Inversion and Logic Equations',
    difficulty: 'hard',
    prompt: 'If f(x) = (x ^ (x >> 1)), for an 8-bit unsigned integer x = 182 (binary 10110110), what is the decimal value of f(x)?',
    options: ['219', '195', '241', '178'],
    correctAnswerIndex: 0,
    explanation: 'x = 10110110 (182). x >> 1 = 01011011 (91). XOR: 10110110 ^ 01011011 = 11011011 = 128 + 64 + 16 + 8 + 2 + 1 = 219.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-8',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'System Reliability and Redundancy',
    difficulty: 'hard',
    prompt: 'A mission-critical server cluster has 3 independent nodes, each with a 90% uptime probability (0.9). The cluster operates if at least one node is operational. What is the cluster overall availability?',
    options: ['99.9%', '97.2%', '90.0%', '99.0%'],
    correctAnswerIndex: 0,
    explanation: 'Probability of all 3 failing = (1 - 0.9)³ = (0.1)³ = 0.001. System availability = 1 - 0.001 = 0.999 = 99.9%.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-9',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Modulus Arithmetic and Fermat Little Theorem',
    difficulty: 'hard',
    prompt: 'What is the remainder when 3^2026 is divided by 13?',
    options: ['9', '3', '1', '4'],
    correctAnswerIndex: 0,
    explanation: 'By Fermat’s Little Theorem: 3^12 ≡ 1 (mod 13). 2026 = 12 × 168 + 10. 3^2026 ≡ 3^10 (mod 13). 3^3 = 27 ≡ 1 => 3^9 = (3^3)³ ≡ 1. 3^10 = 3^9 × 3 ≡ 1 × 3 = 3? Wait: 3^3=27=2(13)+1=1. 3^9=1 => 3^10 = 3*1=3. Wait, 3^2=9, 3^3=27≡1 mod 13! 2026 mod 3 = 10 mod 3 = 1? 2026 = 3 × 675 + 1. 3^1 = 3 mod 13? But with 3^12=1: 2026 mod 12 = 10. (3^3)³ * 3 = 1^3 * 3 = 3 mod 13.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-10',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Critical Reasoning: Strengthen and Weaken',
    difficulty: 'hard',
    prompt: `Argument: "A pharmaceutical lab found that Compound X lowers blood pressure in 85% of clinical trial participants. Therefore, Compound X should be approved immediately as a primary hypertension therapy."
Which fact most severely weakens this argument?`,
    options: [
      'Compound X causes severe renal toxicity in 40% of patients within 30 days of continuous dosage.',
      'The trial was conducted across multiple university hospitals.',
      'Compound X costs 10% less to manufacture than existing drugs.',
      'Hypertension affects over 30% of adults globally.'
    ],
    correctAnswerIndex: 0,
    explanation: 'Severe toxicity directly invalidates safety and efficacy for broad therapeutic approval.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-11',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Advanced Mixture Allegations with Sequential Replacement',
    difficulty: 'hard',
    prompt: 'A container contains 80 liters of pure alcohol. 8 liters of alcohol are extracted and replaced with water. This process is repeated twice more. How much pure alcohol remains in the container?',
    options: ['58.32 Liters', '64.00 Liters', '56.00 Liters', '54.20 Liters'],
    correctAnswerIndex: 0,
    explanation: 'Formula: Remaining = Initial × (1 - x/V)^n = 80 × (1 - 8/80)³ = 80 × (0.9)³ = 80 × 0.729 = 58.32 Liters.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-12',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Tournament Combinatorics',
    difficulty: 'hard',
    prompt: 'In a single-elimination knockout tournament with 64 players, how many total matches must be played to determine the champion?',
    options: ['63', '64', '32', '128'],
    correctAnswerIndex: 0,
    explanation: 'In any single-elimination tournament of N players, every match eliminates exactly 1 player. To leave 1 champion, N - 1 players must be eliminated. Total matches = 64 - 1 = 63.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-13',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Advanced Logic Puzzle with Contradictions',
    difficulty: 'hard',
    prompt: `Three boxes are labeled: "Apples", "Oranges", and "Apples & Oranges". Every label is known to be incorrect. You may draw one fruit from one box without looking inside. Which box should you sample to determine all correct labels?`,
    options: ['"Apples & Oranges" Box', '"Apples" Box', '"Oranges" Box', 'Cannot be determined with 1 draw'],
    correctAnswerIndex: 0,
    explanation: 'Since all labels are incorrect, the box labeled "Apples & Oranges" contains only one fruit type (say Apple). Then the box labeled "Oranges" cannot be Oranges and cannot be Apples, so it must be "Apples & Oranges". The remaining box must be "Oranges".',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-14',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Data Interpretation: Radar & Profitability Ratio',
    difficulty: 'hard',
    prompt: 'If Product A generates ₹120 revenue per unit with ₹80 variable cost, and Product B generates ₹200 revenue with ₹120 variable cost, what is the combined contribution margin ratio if units are sold in ratio 2:1 (A:B)?',
    options: ['36.36%', '40.00%', '33.33%', '42.50%'],
    correctAnswerIndex: 0,
    explanation: 'Contribution of A = 120 - 80 = 40. Contribution of B = 200 - 120 = 80. For 2 units of A and 1 of B: Total Contribution = 2(40) + 80 = 160. Total Revenue = 2(120) + 200 = 440. CM Ratio = 160 / 440 = 36.36%.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-15',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'mcq',
    topic: 'Recursion Depth Analysis',
    difficulty: 'hard',
    prompt: 'What is the maximum call stack depth for binary search on an array of 1,000,000 elements?',
    options: ['20', '10', '100', '1000'],
    correctAnswerIndex: 0,
    explanation: 'log₂(1,000,000) ≈ 19.93, so maximum recursion depth is 20 stack frames.',
    patternVersion: 'new_2026'
  },
  // Advanced Aptitude Fill-in-the-Blank / Numeric Type-In
  {
    id: 'mock-adv-fitb-1',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'fill_in_the_blank',
    topic: 'Sequential Replacement & Residual Purity',
    difficulty: 'hard',
    prompt: 'A vessel contains 80 liters of pure chemical. 8 liters are drawn off and replaced with solvent. This operation is repeated twice more (total 3 operations). How many liters of pure chemical remain in the vessel? (Enter exact decimal value, e.g. 58.32)',
    correctBlankAnswer: ['58.32', '58.32 liters', '58.32L'],
    blankPlaceholder: 'Type exact decimal liters (e.g. 58.32)...',
    unitSuffix: 'liters',
    explanation: 'Formula: Remaining = Initial × (1 - x/V)ⁿ = 80 × (1 - 8/80)³ = 80 × (0.9)³ = 80 × 0.729 = 58.32 Liters.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-fitb-2',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'fill_in_the_blank',
    topic: 'Knockout Tournament Combinatorics',
    difficulty: 'hard',
    prompt: 'In a single-elimination tournament with 64 players, how many total matches must be played to determine the single undisputed champion? (Enter integer value)',
    correctBlankAnswer: ['63', '63 matches'],
    blankPlaceholder: 'Type total matches...',
    unitSuffix: 'matches',
    explanation: 'Every match eliminates exactly 1 player. To eliminate 63 players and leave 1 champion requires 64 - 1 = 63 matches.',
    patternVersion: 'new_2026'
  },
  {
    id: 'mock-adv-fitb-3',
    sectionId: 'adv_aptitude',
    part: 'advanced',
    type: 'fill_in_the_blank',
    topic: 'Number Theory: Fermat Theorem Remainder',
    difficulty: 'hard',
    prompt: 'Find the integer remainder when 3^2026 is divided by 13. (Enter integer value between 0 and 12)',
    correctBlankAnswer: ['3'],
    blankPlaceholder: 'Type remainder (0-12)...',
    unitSuffix: '',
    explanation: 'By Fermat’s Little Theorem: 3^12 ≡ 1 (mod 13). 2026 = 12 × 168 + 10. 3^10 = (3^3)³ × 3 = (27)³ × 3 ≡ (1)³ × 3 = 3 (mod 13).',
    patternVersion: 'new_2026'
  }
];

export const MOCK_CODING_POOL: Question[] = [
  {
    id: 'mock-code-1',
    sectionId: 'adv_coding',
    part: 'advanced',
    type: 'coding',
    topic: 'Subarray Sum Equals K (Prefix Sum + Hashing)',
    difficulty: 'medium',
    prompt: `Given an array of integers nums and an integer k, return the total number of continuous subarrays whose sum equals to k.

Input Format:
Line 1: N (number of elements) and K separated by space
Line 2: N space-separated integers representing the array

Output Format:
Single integer denoting the count of continuous subarrays whose sum equals k.`,
    sampleInput: '3 2\n1 1 1',
    sampleOutput: '2',
    constraints: [
      '1 <= nums.length <= 20,000',
      '-1000 <= nums[i] <= 1000',
      '-10^7 <= k <= 10^7'
    ],
    codeTemplates: {
      python: `import sys

def solve():
    # Read all inputs from stdin
    input_data = sys.stdin.read().split()
    if not input_data:
        return
        
    n = int(input_data[0])
    k = int(input_data[1])
    nums = [int(x) for x in input_data[2:2+n]]
    
    # Write your solution here
    prefix_map = {0: 1}
    cur_sum = 0
    count = 0
    for x in nums:
        cur_sum += x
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
    
    // Write your solution here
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
        
        // Write your solution here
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
    
    // Write your solution here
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
        
    # Write your solution here
    n = len(s)
    max_len = 1
    for i in range(n):
        # Odd length
        l, r = i, i
        while l >= 0 and r < n and s[l] == s[r]:
            max_len = max(max_len, r - l + 1)
            l -= 1
            r += 1
        # Even length
        l, r = i, i + 1
        while l >= 0 and r < n and s[l] == s[r]:
            max_len = max(max_len, r - l + 1)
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
    
    // Write your solution here
    int n = s.length();
    int maxLen = 1;
    for (int i = 0; i < n; i++) {
        int l = i, r = i;
        while (l >= 0 && r < n && s[l] == s[r]) {
            maxLen = max(maxLen, r - l + 1);
            l--; r++;
        }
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
        
        // Write your solution here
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
    
    // Write your solution here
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
    
    # Write your solution here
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
    
    // Write your solution here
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
        
        // Write your solution here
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
    
    // Write your solution here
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
    // Classic pattern:
    // Numerical: 26 Questions
    // Verbal: 25 Questions (24 MCQs/Blanks + 1 Email Writing)
    // Reasoning: 30 Questions
    // Coding: 2 Problems
    const numList = MOCK_NUMERICAL_POOL.slice(0, 26);
    const verbalMCQs = MOCK_VERBAL_POOL.filter(q => q.type === 'mcq' || q.type === 'fill_in_the_blank').slice(0, 24);
    const emailPrompt = MOCK_VERBAL_POOL.find(q => q.type === 'email') || MOCK_VERBAL_POOL[0];
    const reasoningList = MOCK_REASONING_POOL.slice(0, 30);
    const classicCoding = MOCK_CODING_POOL.slice(0, 2);

    return {
      numerical: shuffleArray(numList),
      verbal: [...shuffleArray(verbalMCQs), emailPrompt],
      reasoning: shuffleArray(reasoningList),
      adv_aptitude: [],
      adv_coding: classicCoding
    };
  } else {
    // 2026 Updated Blueprint pattern:
    // Numerical: 20 Questions (16 MCQs + 4 Numeric Blanks)
    // Verbal: 20 Questions (4 Passage Recalls + 1 Email Writing + 15 MCQs & Cloze Blanks)
    // Reasoning: 20 Questions (17 MCQs + 3 Alphanumeric Blanks)
    // Adv Aptitude: 15 Questions (12 MCQs + 3 Numeric Blanks)
    // Adv Coding: 3 Problems
    const numBlanks = MOCK_NUMERICAL_POOL.filter(q => q.type === 'fill_in_the_blank').slice(0, 4);
    const numMCQs = MOCK_NUMERICAL_POOL.filter(q => q.type === 'mcq').slice(0, 16);
    const numList = [...numMCQs, ...numBlanks];

    const recallPrompts = MOCK_VERBAL_POOL.filter(q => q.type === 'passage_recall').slice(0, 4);
    const emailPrompt = MOCK_VERBAL_POOL.find(q => q.type === 'email') || MOCK_VERBAL_POOL[0];
    const verbalStandard = MOCK_VERBAL_POOL.filter(q => q.type === 'mcq' || q.type === 'fill_in_the_blank').slice(0, 15);
    const verbalList = [...shuffleArray(verbalStandard), ...recallPrompts, emailPrompt];

    const reasBlanks = MOCK_REASONING_POOL.filter(q => q.type === 'fill_in_the_blank').slice(0, 3);
    const reasMCQs = MOCK_REASONING_POOL.filter(q => q.type === 'mcq').slice(0, 17);
    const reasoningList = [...reasMCQs, ...reasBlanks];

    const advBlanks = MOCK_ADVANCED_APTITUDE_POOL.filter(q => q.type === 'fill_in_the_blank').slice(0, 3);
    const advMCQs = MOCK_ADVANCED_APTITUDE_POOL.filter(q => q.type === 'mcq').slice(0, 12);
    const advAptList = [...advMCQs, ...advBlanks];

    const updatedCoding = MOCK_CODING_POOL.slice(0, 3);

    return {
      numerical: shuffleArray(numList),
      verbal: verbalList,
      reasoning: shuffleArray(reasoningList),
      adv_aptitude: shuffleArray(advAptList),
      adv_coding: updatedCoding
    };
  }
}
