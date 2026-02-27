export interface Question {
  id: string;
  exam: string;
  subject: string;
  topic: string;
  difficulty: "easy" | "medium" | "hard";
  question: string;
  options: string[];
  correctAnswer: number;
  solution: string;
  approach: string;
  concept: string;
  shortcut: string;
  commonMistake: string;
  examTip: string;
}

export const questionDatabase: Question[] = [
  // JEE Physics Questions
  {
    id: "jee_phy_1",
    exam: "JEE",
    subject: "Physics",
    topic: "Thermodynamics",
    difficulty: "medium",
    question: "An ideal gas undergoes an isothermal expansion. Which of the following statements is true?",
    options: [
      "Internal energy increases",
      "Work done by gas is positive",
      "Temperature increases",
      "Entropy decreases"
    ],
    correctAnswer: 1,
    solution: "In an isothermal process, temperature remains constant. For an ideal gas, internal energy depends only on temperature, so ΔU = 0. During expansion, the gas does positive work on surroundings.",
    approach: "1. Identify process type (isothermal)\n2. Recall ΔU = 0 for isothermal ideal gas\n3. Expansion means positive work\n4. Apply first law: Q = W",
    concept: "First Law of Thermodynamics, Isothermal Process",
    shortcut: "Remember: Isothermal expansion → W > 0, ΔU = 0, Q = W > 0",
    commonMistake: "Confusing isothermal with adiabatic process",
    examTip: "Always check if the process maintains constant T, P, or V"
  },
  {
    id: "jee_phy_2",
    exam: "JEE",
    subject: "Physics",
    topic: "Mechanics",
    difficulty: "easy",
    question: "A ball is thrown vertically upward with velocity 20 m/s. What is the maximum height reached? (g = 10 m/s²)",
    options: ["10 m", "20 m", "30 m", "40 m"],
    correctAnswer: 1,
    solution: "Using v² = u² - 2gh, at maximum height v = 0. So 0 = (20)² - 2(10)h. Solving: h = 400/20 = 20 m",
    approach: "1. Identify given: u = 20 m/s, v = 0, g = 10 m/s²\n2. Use kinematic equation v² = u² - 2gh\n3. Substitute and solve for h",
    concept: "Kinematics - Vertical Motion Under Gravity",
    shortcut: "h_max = u²/2g = 400/20 = 20 m",
    commonMistake: "Using wrong sign for acceleration (should be -g for upward motion)",
    examTip: "For max height, final velocity is always zero"
  },
  {
    id: "jee_chem_1",
    exam: "JEE",
    subject: "Chemistry",
    topic: "Chemical Bonding",
    difficulty: "medium",
    question: "Which molecule has a linear shape?",
    options: ["H₂O", "CO₂", "NH₃", "CH₄"],
    correctAnswer: 1,
    solution: "CO₂ has sp hybridization with bond angle 180°, making it linear. H₂O is bent, NH₃ is pyramidal, and CH₄ is tetrahedral.",
    approach: "1. Determine central atom\n2. Count electron pairs\n3. Apply VSEPR theory\n4. Identify geometry",
    concept: "VSEPR Theory, Molecular Geometry",
    shortcut: "CO₂: C has 2 double bonds, no lone pairs → linear",
    commonMistake: "Confusing electron geometry with molecular geometry",
    examTip: "Draw Lewis structure first to identify lone pairs"
  },
  {
    id: "jee_math_1",
    exam: "JEE",
    subject: "Mathematics",
    topic: "Calculus",
    difficulty: "hard",
    question: "The derivative of f(x) = x^x at x = e is:",
    options: ["e^e", "e^(e+1)", "e^e(1 + ln e)", "2e^e"],
    correctAnswer: 2,
    solution: "For f(x) = x^x, take ln: ln f = x ln x. Differentiate: f'/f = ln x + 1. So f' = x^x(ln x + 1). At x = e: f'(e) = e^e(ln e + 1) = e^e(1 + 1) = 2e^e. Wait, ln e = 1, so e^e(1+1) = 2e^e. But option 2 shows e^e(1 + ln e) = e^e(1 + 1) = 2e^e.",
    approach: "1. Use logarithmic differentiation\n2. ln(y) = x ln(x)\n3. Differentiate both sides\n4. Solve for dy/dx",
    concept: "Logarithmic Differentiation, Exponential Functions",
    shortcut: "d/dx(x^x) = x^x(ln x + 1), then substitute x = e",
    commonMistake: "Treating x^x as x^n or a^x instead of using logarithmic differentiation",
    examTip: "Always use logarithmic differentiation for x^x type functions"
  },
  // NEET Questions
  {
    id: "neet_phy_1",
    exam: "NEET",
    subject: "Physics",
    topic: "Optics",
    difficulty: "easy",
    question: "The power of a lens with focal length 50 cm is:",
    options: ["+2 D", "-2 D", "+0.5 D", "+5 D"],
    correctAnswer: 0,
    solution: "Power P = 1/f (in meters). f = 50 cm = 0.5 m. P = 1/0.5 = 2 D. Since focal length is positive (convex lens), power is +2 D.",
    approach: "1. Convert focal length to meters\n2. Use formula P = 1/f\n3. Determine sign based on lens type",
    concept: "Lens Power, Ray Optics",
    shortcut: "P(D) = 100/f(cm) = 100/50 = 2 D",
    commonMistake: "Forgetting to convert cm to meters",
    examTip: "Convex lens → positive power, Concave lens → negative power"
  },
  {
    id: "neet_bio_1",
    exam: "NEET",
    subject: "Biology",
    topic: "Cell Biology",
    difficulty: "medium",
    question: "Which organelle is called the 'powerhouse of the cell'?",
    options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi apparatus"],
    correctAnswer: 1,
    solution: "Mitochondria produce ATP through cellular respiration, providing energy for cellular activities. Hence called 'powerhouse of the cell'.",
    approach: "1. Recall functions of each organelle\n2. Identify energy production site\n3. Match with common terminology",
    concept: "Cell Organelles, Cellular Respiration",
    shortcut: "Mitochondria = ATP production = Energy = Powerhouse",
    commonMistake: "Confusing with nucleus (control center) or ribosomes (protein synthesis)",
    examTip: "Remember organelle nicknames for quick recall"
  },
  // CAT Questions
  {
    id: "cat_varc_1",
    exam: "CAT",
    subject: "VARC",
    topic: "Reading Comprehension",
    difficulty: "medium",
    question: "Choose the word closest in meaning to 'EPHEMERAL':",
    options: ["Eternal", "Temporary", "Solid", "Ancient"],
    correctAnswer: 1,
    solution: "Ephemeral means lasting for a very short time, temporary or transient. The opposite would be eternal or permanent.",
    approach: "1. Break down the word (Greek: epi + hemera = for a day)\n2. Recall context usage\n3. Eliminate opposite meanings",
    concept: "Vocabulary, Synonyms",
    shortcut: "Ephemeral = Temporary (both start with 'e' and 't' sounds fleeting)",
    commonMistake: "Confusing with 'ethereal' which means delicate/heavenly",
    examTip: "Learn word roots to decode unfamiliar words"
  },
  {
    id: "cat_quant_1",
    exam: "CAT",
    subject: "Quant",
    topic: "Arithmetic",
    difficulty: "medium",
    question: "A sum of money doubles itself in 8 years at simple interest. In how many years will it become 4 times?",
    options: ["16 years", "20 years", "24 years", "32 years"],
    correctAnswer: 2,
    solution: "If amount doubles in 8 years, the interest equals principal. So rate r = 100/8 = 12.5% per year. For amount to become 4 times, interest = 3P. Time = (3P × 100)/(P × 12.5) = 24 years.",
    approach: "1. Find rate from doubling time\n2. Calculate interest needed for 4x\n3. Use SI formula: T = (I × 100)/(P × R)",
    concept: "Simple Interest",
    shortcut: "Doubling time = 8 years → 4x time = 3 × 8 = 24 years",
    commonMistake: "Thinking 4x would take 2 × doubling time (16 years)",
    examTip: "For 4x, you need 3P interest (not 2P)"
  },
  // GATE Questions
  {
    id: "gate_math_1",
    exam: "GATE",
    subject: "Engineering Mathematics",
    topic: "Linear Algebra",
    difficulty: "hard",
    question: "The rank of a 4×4 matrix with all elements equal to 1 is:",
    options: ["0", "1", "2", "4"],
    correctAnswer: 1,
    solution: "All rows are identical [1 1 1 1]. After row reduction, only one non-zero row remains. Hence rank = 1.",
    approach: "1. Observe row/column patterns\n2. Perform row operations\n3. Count non-zero rows in RREF",
    concept: "Matrix Rank, Row Reduction",
    shortcut: "All identical rows → rank = 1",
    commonMistake: "Thinking rank equals number of rows",
    examTip: "Rank cannot exceed min(rows, columns)"
  }
];

export function getQuestionsByExam(exam: string, count: number = 10): Question[] {
  const filtered = questionDatabase.filter(q => q.exam === exam);
  // Shuffle and return
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function getQuestionsBySubject(exam: string, subject: string): Question[] {
  return questionDatabase.filter(q => q.exam === exam && q.subject === subject);
}
