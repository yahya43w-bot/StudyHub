import type { ClassLevel, EnglishCategory, PastPaperSection } from '../src/types.ts';

export interface SeedPastPaper {
  class_level: ClassLevel;
  subject_name: string;
  board: string;
  year: number;
  paper_type: 'solved' | 'unsolved' | 'model';
  title: string;
  duration_minutes: number;
  total_marks: number;
  sections: PastPaperSection[];
  repeated_questions: string[];
}

export interface SeedEnglishResource {
  category: EnglishCategory;
  title: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
    rules?: string[];
  }[];
  examples: {
    prompt: string;
    result: string;
    note?: string;
  }[];
}

export interface SeedStudyTip {
  title: string;
  tip_text: string;
  category: string;
}

export const SEED_STUDY_TIPS: SeedStudyTip[] = [
  {
    title: 'Active Recall After Every Chapter',
    tip_text: 'After reading a chapter summary, close your notes and write down five key definitions and two formulas from memory before checking the solutions.',
    category: 'Memory'
  },
  {
    title: 'Solve Numericals With Unit Checks',
    tip_text: 'Always convert all given quantities to SI units in the Given step before substituting numbers into Physics or Chemistry formulas.',
    category: 'Science'
  },
  {
    title: 'Past Paper Time Boxing',
    tip_text: 'Practice Section B short questions with a strict 2-minute timer per answer so you leave adequate time for long structured responses.',
    category: 'Exam Strategy'
  },
  {
    title: 'Spaced Repetition for Organic & Equations',
    tip_text: 'Review chemical equations, trigonometric identities, and biological pathways at 1-day, 3-day, and 7-day intervals for long-term retention.',
    category: 'Revision'
  },
  {
    title: 'Structured Long Answers Score Higher',
    tip_text: 'Break 8-mark board answers into clear subheadings: Definition, Principle, Mathematical Derivation, Labeled Diagram, and Practical Application.',
    category: 'Presentation'
  },
  {
    title: 'Master High-Frequency Board Verbs',
    tip_text: 'Know the difference between "Define" (exact statement), "Derive" (full step-by-step proof), and "Distinguish" (comparative table).',
    category: 'Exam Technique'
  },
  {
    title: 'Diagram Clarity First',
    tip_text: 'Draw neat, large scientific diagrams in pencil with horizontal label lines on the right side so examiners can grade key parts immediately.',
    category: 'Biology & Physics'
  },
  {
    title: 'Daily 15-MCQ Warmup',
    tip_text: 'Attempt a 15-question mixed quiz every morning to sharpen speed on Section A objective board papers.',
    category: 'MCQs'
  }
];

export const SEED_PAST_PAPERS: SeedPastPaper[] = [
  {
    class_level: 'SSC-1',
    subject_name: 'Physics',
    board: 'Federal Board (FBISE)',
    year: 2025,
    paper_type: 'solved',
    title: 'SSC Part 1 Physics Annual Examination (Solved)',
    duration_minutes: 180,
    total_marks: 65,
    sections: [
      {
        section: 'Section A',
        title: 'Objective MCQs (12 Marks)',
        instructions: 'Choose the correct option for each statement.',
        questions: [
          { q: 'Which instrument is most suitable to measure the internal diameter of a test tube?', marks: 1, answer: 'Vernier Callipers (inside jaws measure internal diameter up to 0.1 mm).' },
          { q: 'The slope of a distance-time graph represents:', marks: 1, answer: 'Speed (v = Δs / Δt).' },
          { q: 'Newton’s First Law of Motion is also known as:', marks: 1, answer: 'Law of Inertia.' },
          { q: 'SI unit of momentum is:', marks: 1, answer: 'kg·m/s (or N·s).' }
        ]
      },
      {
        section: 'Section B',
        title: 'Short Questions (33 Marks)',
        instructions: 'Attempt any eleven questions. Each question carries 3 marks.',
        questions: [
          { q: 'Differentiate between base quantities and derived quantities with two examples each.', marks: 3, answer: 'Base quantities (e.g., length, mass) are independent physical quantities; derived quantities (e.g., velocity, force) are expressed in terms of base quantities.' },
          { q: 'Define uniform acceleration and write its SI unit.', marks: 3, answer: 'A body has uniform acceleration if its velocity changes by equal amounts in equal intervals of time. SI unit is m/s².' },
          { q: 'Why does a passenger fall forward when a moving bus stops suddenly?', marks: 3, answer: 'Due to inertia of motion: the lower part of the body comes to rest with the bus while the upper part continues moving forward.' },
          { q: 'Calculate the force needed to give a 5 kg mass an acceleration of 4 m/s².', marks: 3, answer: 'Using F = ma = 5 kg × 4 m/s² = 20 N.' }
        ]
      },
      {
        section: 'Section C',
        title: 'Long Questions (20 Marks)',
        instructions: 'Attempt any two questions. Each question carries 10 marks.',
        questions: [
          { q: 'Derive the second and third equations of motion graphically using a speed-time graph.', marks: 10, answer: 'Area under v-t graph equals distance S = area of rectangle + triangle = v_i t + 1/2 a t². Eliminating t gives 2aS = v_f² - v_i².' },
          { q: 'State Newton’s Second Law of Motion and prove F = ma. Explain momentum conservation with a bullet-gun recoil example.', marks: 10, answer: 'Rate of change of momentum is directly proportional to applied force: F = Δp/Δt = m(v_f - v_i)/t = ma. Total momentum before firing equals zero; M V + m v = 0.' }
        ]
      }
    ],
    repeated_questions: [
      'Derive equations of motion by graphical method (asked 6 times in 8 years)',
      'State and explain Law of Conservation of Momentum',
      'Difference between mass and weight',
      'Least count and zero error of Vernier Callipers & Screw Gauge'
    ]
  },
  {
    class_level: 'SSC-1',
    subject_name: 'Mathematics',
    board: 'BISE Lahore',
    year: 2025,
    paper_type: 'model',
    title: 'SSC Part 1 Mathematics Board Model Paper',
    duration_minutes: 180,
    total_marks: 75,
    sections: [
      {
        section: 'Section A',
        title: 'Multiple Choice Questions (15 Marks)',
        instructions: 'Select the correct option.',
        questions: [
          { q: 'If A is a 2×3 matrix and B is a 3×4 matrix, the order of AB is:', marks: 1, answer: '2 × 4' },
          { q: 'The value of i⁹ (where i = √-1) is:', marks: 1, answer: 'i (since i⁸ = (i²)⁴ = 1)' },
          { q: 'If log_x(81) = 4, then x equals:', marks: 1, answer: '3' }
        ]
      },
      {
        section: 'Section B',
        title: 'Short Questions (36 Marks)',
        instructions: 'Solve 18 short questions (4 marks each / structured parts).',
        questions: [
          { q: 'Find the multiplicative inverse of matrix M = [[3, 1], [5, 2]].', marks: 4, answer: '|M| = 6 - 5 = 1; Adj(M) = [[2, -1], [-5, 3]]; M⁻¹ = [[2, -1], [-5, 3]].' },
          { q: 'Simplify (2 + 3i)(4 - i) and express in standard form a + bi.', marks: 4, answer: '8 - 2i + 12i - 3i² = 8 + 10i + 3 = 11 + 10i.' },
          { q: 'Solve using laws of logarithms: log 2 + 2 log 3 - log 6.', marks: 4, answer: 'log(2 × 9 / 6) = log 3.' }
        ]
      },
      {
        section: 'Section C',
        title: 'Descriptive & Theorems (24 Marks)',
        instructions: 'Attempt three questions including the compulsory theorem.',
        questions: [
          { q: 'Solve the system of linear equations using Cramer’s Rule: 2x - y = 4, 3x + 2y = 13.', marks: 8, answer: 'D = 7, Dx = 21, Dy = 14 => x = 3, y = 2.' },
          { q: 'Theorem: Any point on the right bisector of a line segment is equidistant from its end points.', marks: 8, answer: 'Construct ΔACP ≅ ΔBCP via SAS postulate; therefore |PA| = |PB|.' }
        ]
      }
    ],
    repeated_questions: [
      'Cramer’s Rule and Matrix Inversion Method for linear systems',
      'Right bisector and angle bisector theorems',
      'Logarithmic simplification using 4th law of logarithms',
      'Factorization using Remainder & Factor Theorems'
    ]
  },
  {
    class_level: 'SSC-2',
    subject_name: 'Chemistry',
    board: 'Federal Board (FBISE)',
    year: 2025,
    paper_type: 'solved',
    title: 'SSC Part 2 Chemistry Annual Examination (Solved)',
    duration_minutes: 180,
    total_marks: 65,
    sections: [
      {
        section: 'Section A',
        title: 'Objective MCQs (12 Marks)',
        instructions: 'Choose the best option.',
        questions: [
          { q: 'At dynamic equilibrium, the rate of forward reaction is:', marks: 1, answer: 'Equal to the rate of reverse reaction.' },
          { q: 'The pH of a 0.001 M HCl solution is:', marks: 1, answer: '3 (since -log(10⁻³) = 3).' },
          { q: 'General formula for alkanes is:', marks: 1, answer: 'CₙH₂ₙ₊₂' }
        ]
      },
      {
        section: 'Section B',
        title: 'Short Questions (33 Marks)',
        instructions: 'Attempt any eleven questions.',
        questions: [
          { q: 'Write the equilibrium constant (Kc) expression for N₂ + 3H₂ ⇌ 2NH₃ with units.', marks: 3, answer: 'Kc = [NH₃]² / ([N₂][H₂]³), units: mol⁻²·dm⁶.' },
          { q: 'Explain Arrhenius concept of acids and bases with one example each.', marks: 3, answer: 'Acids produce H⁺ ions in aqueous solution (HCl → H⁺ + Cl⁻); bases produce OH⁻ ions (NaOH → Na⁺ + OH⁻).' },
          { q: 'Why are alkanes called paraffins?', marks: 3, answer: 'Because they have little affinity (parum affinis) toward chemical reagents due to strong single sigma bonds.' }
        ]
      },
      {
        section: 'Section C',
        title: 'Long Questions (20 Marks)',
        instructions: 'Attempt any two questions.',
        questions: [
          { q: 'State Law of Mass Action and derive the expression for equilibrium constant Kc for a general reversible reaction.', marks: 10, answer: 'For aA + bB ⇌ cC + dD: Rf = kf[A]^a[B]^b, Rr = kr[C]^c[D]^d. At equilibrium Rf = Rr => Kc = kf/kr = ([C]^c[D]^d)/([A]^a[B]^b).' },
          { q: 'Describe the Solvay Process for manufacturing sodium carbonate (Na₂CO₃) with balanced equations.', marks: 10, answer: 'Brine ammoniation, carbonation to precipitate NaHCO₃, calcination: 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂, and ammonia recovery.' }
        ]
      }
    ],
    repeated_questions: [
      'Derivation of Kc using Law of Mass Action',
      'Brønsted-Lowry & Lewis acid-base theories',
      'Solvay Process flowchart and reactions',
      'Preparation and halogenation of methane/ethene'
    ]
  },
  {
    class_level: 'SSC-2',
    subject_name: 'Computer Science',
    board: 'FBISE',
    year: 2024,
    paper_type: 'unsolved',
    title: 'SSC Part 2 Computer Science Board Paper (Unsolved)',
    duration_minutes: 150,
    total_marks: 55,
    sections: [
      {
        section: 'Section A',
        title: 'Objective MCQs (12 Marks)',
        instructions: 'Attempt all objective questions.',
        questions: [
          { q: 'In C language, which format specifier is used for a double-precision float?', marks: 1 },
          { q: 'A loop that executes at least once before testing the condition is:', marks: 1 },
          { q: 'Which logic gate outputs HIGH only when all inputs are HIGH?', marks: 1 }
        ]
      },
      {
        section: 'Section B',
        title: 'Short Questions (27 Marks)',
        instructions: 'Attempt any nine questions.',
        questions: [
          { q: 'Differentiate between compiler and interpreter.', marks: 3 },
          { q: 'Draw the truth table and logic symbol of NAND gate.', marks: 3 },
          { q: 'Write a C program segment using a for-loop to print even numbers from 2 to 20.', marks: 3 }
        ]
      },
      {
        section: 'Section C',
        title: 'Long Questions (16 Marks)',
        instructions: 'Attempt any two questions.',
        questions: [
          { q: 'Explain switch-case statement in C with syntax, flowchart, and a menu-driven calculator example.', marks: 8 },
          { q: 'What are functions in C? Explain function prototype, definition, and call by value with an example.', marks: 8 }
        ]
      }
    ],
    repeated_questions: [
      'Truth tables of AND, OR, NOT, NAND, NOR gates',
      'Difference between while and do-while loops',
      'Relational vs logical operators in C',
      'User-defined functions and return values'
    ]
  },
  {
    class_level: 'HSS-1',
    subject_name: 'Physics',
    board: 'FBISE / BISE',
    year: 2025,
    paper_type: 'solved',
    title: 'HSS Part 1 Physics Annual Paper (Solved)',
    duration_minutes: 180,
    total_marks: 85,
    sections: [
      {
        section: 'Section A',
        title: 'MCQs (17 Marks)',
        instructions: 'Select the most accurate answer.',
        questions: [
          { q: 'The scalar product of two perpendicular vectors A and B is:', marks: 1, answer: 'Zero (A·B = AB cos 90° = 0).' },
          { q: 'Escape velocity on Earth is approximately:', marks: 1, answer: '11.2 km/s.' },
          { q: 'Bernoulli’s equation is based on the conservation of:', marks: 1, answer: 'Energy.' }
        ]
      },
      {
        section: 'Section B',
        title: 'Short Questions (42 Marks)',
        instructions: 'Attempt any fourteen short questions.',
        questions: [
          { q: 'Show that the range of a projectile is maximum at 45°.', marks: 3, answer: 'R = (v_i² sin 2θ) / g. Maximum when sin 2θ = 1 => 2θ = 90° => θ = 45°.' },
          { q: 'State Work-Energy Principle and write its mathematical equation.', marks: 3, answer: 'Work done on a body equals the change in its kinetic energy: W = 1/2 m v_f² - 1/2 m v_i².' },
          { q: 'Why do geostationary satellites orbit over the equator?', marks: 3, answer: 'To remain fixed relative to a point on Earth, the orbital plane must contain Earth’s center and rotate with a 24-hour period in the equatorial plane.' }
        ]
      },
      {
        section: 'Section C',
        title: 'Long Questions (26 Marks)',
        instructions: 'Attempt any two questions.',
        questions: [
          { q: 'Derive Bernoulli’s Equation for steady, incompressible, non-viscous fluid flow and explain Torricelli’s Theorem.', marks: 13, answer: 'Using work-energy theorem on fluid element: P₁ + 1/2 ρv₁² + ρgh₁ = P₂ + 1/2 ρv₂² + ρgh₂. Speed of efflux v = √(2gh).' },
          { q: 'Explain projectile motion and derive expressions for time of flight, maximum height, and horizontal range.', marks: 13, answer: 'T = 2 v_i sin θ / g, H = (v_i² sin² θ)/(2g), R = (v_i² sin 2θ)/g.' }
        ]
      }
    ],
    repeated_questions: [
      'Addition of vectors by rectangular components',
      'Projectile motion derivations (Height, Time, Range)',
      'Bernoulli’s Equation and its applications',
      'First Law of Thermodynamics & Cp - Cv = R'
    ]
  },
  {
    class_level: 'HSS-1',
    subject_name: 'Mathematics',
    board: 'BISE Rawalpindi',
    year: 2025,
    paper_type: 'model',
    title: 'HSS Part 1 Mathematics Model Paper',
    duration_minutes: 180,
    total_marks: 100,
    sections: [
      {
        section: 'Section A',
        title: 'Objective MCQs (20 Marks)',
        instructions: 'Attempt all 20 MCQs.',
        questions: [
          { q: 'If ω is a complex cube root of unity, then 1 + ω + ω² equals:', marks: 1, answer: '0' },
          { q: 'The number of permutations of the letters in MISSISSIPPI is:', marks: 1, answer: '11! / (4! 4! 2!) = 34,650' },
          { q: 'sin²θ + cos²θ is equal to:', marks: 1, answer: '1' }
        ]
      },
      {
        section: 'Section B',
        title: 'Short Questions (50 Marks)',
        instructions: 'Solve 25 short questions from the three groups.',
        questions: [
          { q: 'Find the sum of infinite geometric series: 1 + 1/3 + 1/9 + ...', marks: 2, answer: 'a = 1, r = 1/3 => S_∞ = a / (1 - r) = 1 / (2/3) = 3/2.' },
          { q: 'Prove that tan θ + cot θ = sec θ csc θ.', marks: 2, answer: 'sin θ/cos θ + cos θ/sin θ = (sin²θ + cos²θ)/(sin θ cos θ) = 1/(sin θ cos θ) = sec θ csc θ.' }
        ]
      },
      {
        section: 'Section C',
        title: 'Long Questions (30 Marks)',
        instructions: 'Attempt any three questions.',
        questions: [
          { q: 'Prove the Fundamental Law of Trigonometry: cos(α - β) = cos α cos β + sin α sin β.', marks: 10, answer: 'Using unit circle coordinates P(cos α, sin α), Q(cos β, sin β) and distance formula.' },
          { q: 'Use Mathematical Induction to prove 1² + 2² + ... + n² = n(n+1)(2n+1)/6 for all n ∈ N.', marks: 10, answer: 'Verify n=1 (1=1), assume true for n=k, add (k+1)² and factor to obtain (k+1)(k+2)(2k+3)/6.' }
        ]
      }
    ],
    repeated_questions: [
      'Fundamental Law of Trigonometry cos(α - β)',
      'Principle of Mathematical Induction proofs',
      'Properties of Cube Roots of Unity (ω)',
      'Binomial Theorem middle term and independent term'
    ]
  },
  {
    class_level: 'HSS-2',
    subject_name: 'Chemistry',
    board: 'Federal Board (FBISE)',
    year: 2025,
    paper_type: 'solved',
    title: 'HSS Part 2 Organic & Inorganic Chemistry Paper (Solved)',
    duration_minutes: 180,
    total_marks: 85,
    sections: [
      {
        section: 'Section A',
        title: 'MCQs (17 Marks)',
        instructions: 'Choose the correct choice.',
        questions: [
          { q: 'Which hybridization occurs in the carbon atoms of benzene (C₆H₆)?', marks: 1, answer: 'sp² hybridization (trigonal planar, 120° bond angles).' },
          { q: 'Lucas test distinguishes between:', marks: 1, answer: 'Primary, secondary, and tertiary alcohols.' },
          { q: 'SN1 reactions proceed through a:', marks: 1, answer: 'Carbocation intermediate (two-step mechanism).' }
        ]
      },
      {
        section: 'Section B',
        title: 'Short Questions (42 Marks)',
        instructions: 'Attempt any fourteen questions.',
        questions: [
          { q: 'Why is benzene more stable than hypothetical cyclohexatriene?', marks: 3, answer: 'Due to delocalization of 6 pi-electrons across the ring (resonance energy ≈ 150.5 kJ/mol).' },
          { q: 'Write the Cannizzaro reaction of formaldehyde.', marks: 3, answer: '2 HCHO + NaOH (50%) → CH₃OH + HCOONa (disproportionation).' }
        ]
      },
      {
        section: 'Section C',
        title: 'Long Questions (26 Marks)',
        instructions: 'Attempt any two questions.',
        questions: [
          { q: 'Compare SN1 and SN2 mechanisms of alkyl halides with stereochemistry, kinetics, and solvent effects.', marks: 13, answer: 'SN2: single-step concerted backside attack, rate = k[RX][Nu], inversion of configuration, polar aprotic solvent. SN1: two-step via carbocation, rate = k[RX], racemization, polar protic solvent.' },
          { q: 'Explain the mechanism of Friedel-Crafts Alkylation and Nitration of Benzene.', marks: 13, answer: 'Electrophilic aromatic substitution: generation of electrophile (NO₂⁺ or R⁺), sigma-complex (arenium ion) formation, proton loss restoring aromaticity.' }
        ]
      }
    ],
    repeated_questions: [
      'SN1 vs SN2 reaction mechanisms',
      'Electrophilic substitution in Benzene (Nitration, Acylation)',
      'Aldol Condensation vs Cannizzaro Reaction',
      'Periodic trends of Group IIA and VIIA elements'
    ]
  },
  {
    class_level: 'HSS-2',
    subject_name: 'Biology',
    board: 'BISE Multan / FBISE',
    year: 2025,
    paper_type: 'model',
    title: 'HSS Part 2 Biology Model Paper & Repeated Questions',
    duration_minutes: 180,
    total_marks: 85,
    sections: [
      {
        section: 'Section A',
        title: 'Objective MCQs (17 Marks)',
        instructions: 'Choose the correct option.',
        questions: [
          { q: 'Functional unit of the mammalian kidney is:', marks: 1, answer: 'Nephron.' },
          { q: 'Okazaki fragments are synthesized on which DNA strand during replication?', marks: 1, answer: 'Lagging strand (3’ → 5’ template).' },
          { q: 'The hormone responsible for uterine contractions during childbirth is:', marks: 1, answer: 'Oxytocin.' }
        ]
      },
      {
        section: 'Section B',
        title: 'Short Questions (44 Marks)',
        instructions: 'Answer 22 short questions.',
        questions: [
          { q: 'Differentiate between osmoregulators and osmoconformers.', marks: 2, answer: 'Osmoconformers match internal body fluid osmolarity with environment (marine invertebrates); osmoregulators actively regulate internal solute balance (freshwater fish, mammals).' },
          { q: 'What is the role of DNA Polymerase III during DNA replication?', marks: 2, answer: 'Adds deoxyribonucleotides in the 5’ → 3’ direction to elongate leading and lagging strands.' }
        ]
      },
      {
        section: 'Section C',
        title: 'Long Questions (24 Marks)',
        instructions: 'Attempt any three questions.',
        questions: [
          { q: 'Describe the structure and function of a nephron and explain counter-current multiplier mechanism.', marks: 8, answer: 'Bowman’s capsule, PCT, Loop of Henle, DCT, Collecting Duct. Ultrafiltration, selective reabsorption, tubular secretion.' },
          { q: 'Explain the Sliding Filament Model of skeletal muscle contraction.', marks: 8, answer: 'Ca²⁺ binds troponin, exposes myosin-binding sites on actin, cross-bridge cycling powered by ATP pulls thin filaments toward M-line.' }
        ]
      }
    ],
    repeated_questions: [
      'Nephron structure and urine formation steps',
      'Sliding Filament Theory of muscle contraction',
      'Meselson-Stahl semi-conservative DNA replication',
      'Nerve impulse generation & synaptic transmission'
    ]
  }
];

export const SEED_ENGLISH_RESOURCES: SeedEnglishResource[] = [
  {
    category: 'grammar',
    title: 'Parts of Speech, Clauses & Sentence Structure',
    summary: 'Complete foundation covering nouns, pronouns, verbals, prepositions, conjunctions, independent vs. dependent clauses, and conditional sentences.',
    sections: [
      {
        heading: 'Core Parts of Speech',
        body: 'Words in English are classified into eight grammatical classes based on their syntactic function in a sentence. Recognizing how a word behaves inside a clause prevents common agreement and modifier errors.',
        rules: [
          'Subject-Verb Agreement: Singular subjects take singular verbs; collective nouns take singular verbs when acting as a unit.',
          'Pronoun Case: Use subjective case (I, he, they) as subjects and objective case (me, him, them) after prepositions.',
          'Parallelism: Items joined by coordinating conjunctions (and, but, or) must share the same grammatical form.'
        ]
      },
      {
        heading: 'Conditionals (Zero, First, Second, Third)',
        body: 'Conditional sentences express cause-and-effect relationships across factual, probable, hypothetical, and past counterfactual scenarios.',
        rules: [
          'Zero Conditional (General Truth): If + Present Simple, Present Simple.',
          'First Conditional (Real Future): If + Present Simple, will + Base Verb.',
          'Second Conditional (Unreal Present): If + Past Simple, would + Base Verb.',
          'Third Conditional (Unreal Past): If + Past Perfect, would have + Past Participle.'
        ]
      }
    ],
    examples: [
      {
        prompt: 'If she studies consistently, she ____ high marks in the board exam.',
        result: 'will score (First Conditional — real future possibility)',
        note: 'Do not use "will" inside the if-clause.'
      },
      {
        prompt: 'Neither the teacher nor the students ____ aware of the schedule change.',
        result: 'were (verb agrees with the nearer plural subject "students")',
        note: 'Rule of proximity for neither...nor / either...or.'
      }
    ]
  },
  {
    category: 'tenses',
    title: 'All 12 English Tenses — Structure & Usage Guide',
    summary: 'Exact auxiliary verbs, main verb forms, time markers, and board-exam error correction patterns across Present, Past, and Future tenses.',
    sections: [
      {
        heading: 'Present Tenses (Simple, Continuous, Perfect, Perfect Continuous)',
        body: 'Present tenses describe habitual facts, actions in progress, completed actions with present relevance, and durations continuing up to now.',
        rules: [
          'Present Simple: Subject + V1(s/es). Signals: always, daily, usually, universal truths.',
          'Present Continuous: Subject + is/am/are + V-ing. Signals: now, at the moment.',
          'Present Perfect: Subject + has/have + V3. Signals: already, yet, just, ever.',
          'Present Perfect Continuous: Subject + has/have been + V-ing + since/for.'
        ]
      },
      {
        heading: 'Past & Future Tenses',
        body: 'Use "since" with a point of time (since 2022, since morning) and "for" with a duration (for two hours, for five years). Never use Present Perfect with definite past time markers like "yesterday".',
        rules: [
          'Past Simple: Subject + V2 (did + V1 in negatives/questions). Signals: yesterday, ago, in 2020.',
          'Past Perfect: Subject + had + V3 (used for the earlier of two past actions).',
          'Future Perfect: Subject + will have + V3 (completed before a future deadline).'
        ]
      }
    ],
    examples: [
      {
        prompt: 'The train (leave) before we reached the station.',
        result: 'The train had left before we reached the station.',
        note: 'Earlier past action takes Past Perfect; later action takes Past Simple.'
      },
      {
        prompt: 'She (read) this textbook since 8 o’clock this morning.',
        result: 'She has been reading this textbook since 8 o’clock this morning.',
        note: 'Ongoing duration from a fixed starting point requires Present Perfect Continuous.'
      }
    ]
  },
  {
    category: 'voice',
    title: 'Active and Passive Voice Transformation Rules',
    summary: 'Systematic formula for converting transitive sentences, interrogatives, modals, and imperatives between Active and Passive voice.',
    sections: [
      {
        heading: 'Five-Step Conversion Formula',
        body: 'Only transitive verbs (verbs taking a direct object) can be converted into passive voice. The object of the active verb becomes the subject of the passive verb.',
        rules: [
          'Present Simple: is/am/are + V3 | Past Simple: was/were + V3',
          'Continuous Tenses: is/am/are/was/were + being + V3',
          'Perfect Tenses: has/have/had + been + V3',
          'Modals (can, must, should): modal + be + V3',
          'Imperative Sentences: Let + object + be + V3 (e.g., Let the door be opened).'
        ]
      }
    ],
    examples: [
      {
        prompt: 'Active: The principal awarded scholarships to the top students.',
        result: 'Passive: Scholarships were awarded to the top students by the principal.',
        note: 'Past Simple active converts to were + V3.'
      },
      {
        prompt: 'Active: Who wrote this physics solution?',
        result: 'Passive: By whom was this physics solution written?',
        note: '"Who" changes to "By whom" before the auxiliary verb.'
      }
    ]
  },
  {
    category: 'narration',
    title: 'Direct and Indirect Speech (Narration Rules)',
    summary: 'Complete rules for reporting statements, questions, commands, and exclamations with tense backshifting and pronoun adjustments.',
    sections: [
      {
        heading: 'Pronoun, Tense & Time Expression Shifts',
        body: 'When the reporting verb is in the past tense (said, told, asked), the reported clause shifts one step back in tense unless it states a universal truth.',
        rules: [
          'SON Rule for Pronouns: 1st person changes by Subject, 2nd person by Object, 3rd person remains No-change.',
          'Time Shifts: now → then, today → that day, yesterday → the previous day, tomorrow → the next day, here → there.',
          'Yes/No Questions: Use "if" or "whether" and convert question word order into statement order (subject before verb).'
        ]
      }
    ],
    examples: [
      {
        prompt: 'Direct: Ali said to Sara, "Have you revised the chemistry formulas?"',
        result: 'Indirect: Ali asked Sara if she had revised the chemistry formulas.',
        note: 'Reporting verb "said to" becomes "asked"; Present Perfect shifts to Past Perfect.'
      },
      {
        prompt: 'Direct: The teacher said, "Water boils at 100 degrees Celsius."',
        result: 'Indirect: The teacher said that water boils at 100 degrees Celsius.',
        note: 'Universal scientific truths retain Present Simple tense.'
      }
    ]
  },
  {
    category: 'essays',
    title: 'Board-Standard Essays (With Outlines & Quotations)',
    summary: 'High-scoring structured essays for SSC and HSS examinations covering Science & Technology, Education, Climate Change, and Time Management.',
    sections: [
      {
        heading: 'Essay 1: The Role of Science and Technology in Modern Education',
        body: 'Outline: Introduction · Digital Access to Knowledge · Interactive Simulations & Laboratories · Challenges of Distraction & Equity · Conclusion.\n\nScience and technology have transformed the traditional classroom from a static lecture hall into an interactive ecosystem of inquiry. Students preparing for secondary and higher secondary examinations today can verify complex physical laws through simulations, access curated digital libraries anywhere, and receive instant diagnostic feedback on objective assessments.\n\nAt the same time, technology demands disciplined habits. Digital tools multiply learning only when paired with critical reading, handwritten problem-solving, and structured revision schedules. As Francis Bacon famously observed, "Knowledge itself is power"—and modern educational technology places that power responsibly in the hands of every curious learner.',
        rules: [
          'Always begin with a clear thesis statement in the opening paragraph.',
          'Dedicate one focused body paragraph per key argument with transitions.',
          'Include 1–2 relevant literary or scholarly quotations accurately.'
        ]
      },
      {
        heading: 'Essay 2: Climate Change and Youth Responsibility',
        body: 'Outline: Global Environmental Shift · Causes & Local Impacts · Sustainable Practices in Schools · Policy & Community Action · Conclusion.\n\nRising global temperatures, unpredictable monsoon patterns, and receding glaciers present an urgent scientific and civic challenge. Students and young citizens play a decisive role by conserving water and energy, supporting urban afforestation drives, and applying scientific literacy to advocate for clean, renewable infrastructure.',
        rules: [
          'Keep essay length balanced between 350–450 words for SSC and 500–650 words for HSS.',
          'Conclude by synthesizing your main argument without introducing brand-new topics.'
        ]
      }
    ],
    examples: [
      {
        prompt: 'Topic: Importance of Time Management for Board Students',
        result: 'Opening Hook: "Lost time is never found again." Effective time management turns syllabus pressure into steady daily mastery through prioritized study blocks.',
        note: 'Use strong topic sentences at the start of every paragraph.'
      }
    ]
  },
  {
    category: 'letters',
    title: 'Formal Applications & Letters Format Pack',
    summary: 'Board-approved layouts for Principal applications, Newspaper Editor letters, and personal advisory letters.',
    sections: [
      {
        heading: 'Formal Application Format (Application for Fee Concession / Character Certificate)',
        body: 'The Principal,\nGovernment Model Higher Secondary School,\nCity A.B.C.\n\nSubject: Request for Issuance of Character Certificate / Merit Scholarship\n\nRespected Sir/Madam,\nWith due respect, I am a bona fide student of Class XII (Pre-Engineering) in your esteemed institution, bearing Roll No. 418. I have maintained an exemplary academic and disciplinary record throughout my two-year enrollment and need a Character Certificate for university admission.\n\nKindly issue the required certificate at your earliest convenience. I shall remain deeply grateful.\n\nYours obediently,\nX.Y.Z.\nDate: December 4, 2026',
        rules: [
          'Write examination-neutral placeholders (City A.B.C., X.Y.Z.) during board exams.',
          'Never place an apostrophe in "Yours obediently" or "Yours sincerely".'
        ]
      },
      {
        heading: 'Letter to the Editor Format',
        body: 'Examination Hall,\nCity A.B.C.\nDecember 4, 2026\n\nThe Editor,\nThe Daily Dawn,\nCity A.B.C.\n\nSubject: Urgent Need for Public Study Libraries\n\nSir,\nThrough the columns of your esteemed newspaper, I wish to draw the attention of municipal authorities toward the shortage of quiet, well-equipped public libraries for SSC and HSS students...',
        rules: [
          'Use "Yours truly," or "Yours sincerely," for letters to editors and officials.'
        ]
      }
    ],
    examples: [
      {
        prompt: 'Closing Salutation Check',
        result: 'Correct: Yours sincerely, / Yours obediently, | Incorrect: Your’s sincerely',
        note: 'Possessive pronoun "yours" never takes an apostrophe.'
      }
    ]
  },
  {
    category: 'translation',
    title: 'Urdu-to-English & Prose Translation Patterns',
    summary: 'High-yield sentence structures, idiomatic expressions, and tense mapping rules commonly tested in SSC and HSS translation sections.',
    sections: [
      {
        heading: 'Key Translation Principles',
        body: 'Translate meaning and tense accurately rather than word-for-word order. Urdu follows Subject-Object-Verb (SOV) order, whereas English follows Subject-Verb-Object (SVO) order.',
        rules: [
          'Habitual Past ("kia karta tha"): Use "used to + V1" or Past Simple.',
          'Compulsion ("parhta hai / parha"): Use "has/have to + V1" or "had to + V1".',
          'Causative Verbs: Use "make/get + object + verb" when someone causes another person to act.'
        ]
      }
    ],
    examples: [
      {
        prompt: 'Pattern: Hard work never goes unrewarded.',
        result: 'Expresses a universal proverb in Present Simple active/passive form.',
        note: 'Always identify the main verb and tense suffix before translating.'
      },
      {
        prompt: 'Pattern: It has been raining heavily since morning.',
        result: 'Uses "It" as dummy weather subject + Present Perfect Continuous + "since".',
        note: 'Weather, time, and distance statements use "It" as grammatical subject.'
      }
    ]
  },
  {
    category: 'vocabulary',
    title: 'High-Frequency Synonyms, Antonyms & Idioms',
    summary: 'Curated board exam vocabulary bank with precise definitions, synonyms, antonyms, and contextual sentences.',
    sections: [
      {
        heading: 'Essential Academic Vocabulary & Pairs',
        body: 'Mastering root words, prefixes (un-, dis-, anti-, sub-), and suffixes (-tion, -ous, -ity) allows you to decode unfamiliar words in comprehension passages.',
        rules: [
          'Verify part of speech: A noun must be matched with a noun synonym; an adjective with an adjective synonym.',
          'Read the surrounding sentence context to distinguish literal vs. figurative meaning.'
        ]
      }
    ],
    examples: [
      {
        prompt: 'Perseverance (noun)',
        result: 'Synonyms: persistence, diligence, determination | Antonyms: apathy, quit, indolence',
        note: 'Sentence: Steady perseverance turned his challenging syllabus into an A+ grade.'
      },
      {
        prompt: 'Meticulous (adj)',
        result: 'Synonyms: thorough, precise, scrupulous | Antonyms: careless, negligent, sloppy',
        note: 'Sentence: She kept meticulous diagrams in her biology practical notebook.'
      },
      {
        prompt: 'Benevolent (adj)',
        result: 'Synonyms: charitable, compassionate, generous | Antonyms: malevolent, stingy, cruel',
        note: 'Sentence: The benevolent philanthropist funded scholarships for rural students.'
      },
      {
        prompt: 'Ephemeral (adj)',
        result: 'Synonyms: transient, fleeting, short-lived | Antonyms: permanent, enduring, eternal',
        note: 'Sentence: Morning dew on the grass is ephemeral.'
      }
    ]
  }
];
