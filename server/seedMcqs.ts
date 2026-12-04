import type { ClassLevel } from '../src/types.ts';

export interface SeedMcq {
  class_level: ClassLevel;
  subject_name: string;
  chapter_number?: number;
  question: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_index: number; // 0..3
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export const SEED_MCQS: SeedMcq[] = [
  // SSC-1 Physics
  {
    class_level: 'SSC-1', subject_name: 'Physics', chapter_number: 1,
    question: 'Which of the following is an SI base physical quantity?',
    option_a: 'Force', option_b: 'Velocity', option_c: 'Electric Current', option_d: 'Pressure',
    correct_index: 2,
    explanation: 'Electric current (Ampere) is one of the seven fundamental SI base quantities; force, velocity, and pressure are derived quantities.',
    difficulty: 'easy'
  },
  {
    class_level: 'SSC-1', subject_name: 'Physics', chapter_number: 1,
    question: 'The least count of a standard micrometer screw gauge with 0.5 mm pitch and 50 circular divisions is:',
    option_a: '0.1 mm', option_b: '0.01 mm', option_c: '0.001 mm', option_d: '0.05 mm',
    correct_index: 1,
    explanation: 'Least Count = Pitch / Circular Scale Divisions = 0.5 mm / 50 = 0.01 mm (0.001 cm).',
    difficulty: 'medium'
  },
  {
    class_level: 'SSC-1', subject_name: 'Physics', chapter_number: 2,
    question: 'The area enclosed under a velocity-time graph represents:',
    option_a: 'Acceleration', option_b: 'Momentum', option_c: 'Distance / Displacement', option_d: 'Jerk',
    correct_index: 2,
    explanation: 'Integrating or multiplying velocity (m/s) by time (s) yields displacement/distance in meters.',
    difficulty: 'easy'
  },
  {
    class_level: 'SSC-1', subject_name: 'Physics', chapter_number: 2,
    question: 'A car accelerates uniformly from rest at 4 m/s² for 5 seconds. What distance does it cover?',
    option_a: '20 m', option_b: '40 m', option_c: '50 m', option_d: '100 m',
    correct_index: 2,
    explanation: 'Using S = v_i t + ½ a t² with v_i = 0: S = 0 + ½(4)(5²) = 2 × 25 = 50 m.',
    difficulty: 'medium'
  },
  // SSC-1 Mathematics
  {
    class_level: 'SSC-1', subject_name: 'Mathematics', chapter_number: 1,
    question: 'A square matrix A is called singular if its determinant |A| is equal to:',
    option_a: '1', option_b: '-1', option_c: '0', option_d: '2',
    correct_index: 2,
    explanation: 'When |A| = 0, dividing by |A| in A⁻¹ = Adj(A)/|A| is undefined, making the matrix singular.',
    difficulty: 'easy'
  },
  {
    class_level: 'SSC-1', subject_name: 'Mathematics', chapter_number: 1,
    question: 'If matrix A has order 3 × 2 and matrix B has order 2 × 4, what is the order of product AB?',
    option_a: '2 × 2', option_b: '3 × 4', option_c: '4 × 3', option_d: 'Product undefined',
    correct_index: 1,
    explanation: 'Inner dimensions (2 and 2) match; outer dimensions give the product order 3 × 4.',
    difficulty: 'medium'
  },
  // SSC-1 Chemistry
  {
    class_level: 'SSC-1', subject_name: 'Chemistry', chapter_number: 2,
    question: 'What is the maximum number of electrons accommodated in the M-shell (n = 3)?',
    option_a: '2', option_b: '8', option_c: '18', option_d: '32',
    correct_index: 2,
    explanation: 'Using 2n² for n = 3: 2(3²) = 2 × 9 = 18 electrons.',
    difficulty: 'easy'
  },
  {
    class_level: 'SSC-1', subject_name: 'Chemistry', chapter_number: 2,
    question: 'Which radioactive isotope is widely used in medical treatment of cancer?',
    option_a: 'Carbon-12', option_b: 'Cobalt-60', option_c: 'Deuterium', option_d: 'Nitrogen-14',
    correct_index: 1,
    explanation: 'Cobalt-60 emits high-energy gamma rays used in targeted radiation therapy.',
    difficulty: 'medium'
  },
  // SSC-1 Biology
  {
    class_level: 'SSC-1', subject_name: 'Biology', chapter_number: 4,
    question: 'Which organelle contains folded inner membranes called cristae for ATP synthesis?',
    option_a: 'Golgi apparatus', option_b: 'Ribosome', option_c: 'Mitochondrion', option_d: 'Lysosome',
    correct_index: 2,
    explanation: 'Mitochondrial inner cristae increase surface area for oxidative phosphorylation and ATP production.',
    difficulty: 'easy'
  },
  {
    class_level: 'SSC-1', subject_name: 'Biology', chapter_number: 4,
    question: 'Ribosomes are responsible for synthesizing which macromolecule?',
    option_a: 'Proteins', option_b: 'Cellulose', option_c: 'Glycogen', option_d: 'Steroids',
    correct_index: 0,
    explanation: 'Ribosomes translate mRNA codons into polypeptide chains (proteins).',
    difficulty: 'easy'
  },
  // SSC-1 Computer Science
  {
    class_level: 'SSC-1', subject_name: 'Computer Science', chapter_number: 2,
    question: 'What is the decimal equivalent of the binary number (10110)₂?',
    option_a: '18', option_b: '20', option_c: '22', option_d: '26',
    correct_index: 2,
    explanation: '1×16 + 0×8 + 1×4 + 1×2 + 0×1 = 16 + 4 + 2 = 22.',
    difficulty: 'medium'
  },
  {
    class_level: 'SSC-1', subject_name: 'Computer Science', chapter_number: 2,
    question: 'According to De Morgan’s Theorem, (A + B)’ is logically equivalent to:',
    option_a: 'A’ + B’', option_b: 'A · B', option_c: 'A’ · B’', option_d: '(A · B)’',
    correct_index: 2,
    explanation: 'De Morgan’s first law states the complement of an OR sum equals the AND product of complements.',
    difficulty: 'medium'
  },
  // SSC-1 English & Humanities
  {
    class_level: 'SSC-1', subject_name: 'English', chapter_number: 1,
    question: 'A standard précis should ideally be approximately what fraction of the original passage length?',
    option_a: 'One-half', option_b: 'One-third', option_c: 'Three-fourths', option_d: 'Equal length',
    correct_index: 1,
    explanation: 'Board examination guidelines specify condensing a précis to roughly one-third of the source word count.',
    difficulty: 'easy'
  },
  {
    class_level: 'SSC-1', subject_name: 'Pakistan Studies', chapter_number: 1,
    question: 'In which city was the historic Muslim League Resolution passed on 23 March 1940?',
    option_a: 'Karachi', option_b: 'Allahabad', option_c: 'Lahore', option_d: 'Dhaka',
    correct_index: 2,
    explanation: 'The Lahore Resolution (later termed Pakistan Resolution) was passed at Minto Park, Lahore.',
    difficulty: 'easy'
  },
  {
    class_level: 'SSC-1', subject_name: 'Islamic Studies', chapter_number: 1,
    question: 'Which term refers to conscious moral awareness of Allah that fosters integrity and restraint?',
    option_a: 'Taqwa', option_b: 'Hijrah', option_c: 'Qiyas', option_d: 'Tafsir',
    correct_index: 0,
    explanation: 'Taqwa represents God-consciousness and ethical self-discipline in thought and action.',
    difficulty: 'easy'
  },

  // SSC-2 Physics
  {
    class_level: 'SSC-2', subject_name: 'Physics', chapter_number: 12,
    question: 'Total internal reflection occurs when light travels from:',
    option_a: 'Rarer to denser medium at any angle',
    option_b: 'Denser to rarer medium at angle < critical angle',
    option_c: 'Denser to rarer medium at angle > critical angle',
    option_d: 'Vacuum into glass at 45°',
    correct_index: 2,
    explanation: 'Both conditions must hold: denser-to-rarer medium and angle of incidence exceeding the critical angle.',
    difficulty: 'medium'
  },
  {
    class_level: 'SSC-2', subject_name: 'Physics', chapter_number: 12,
    question: 'What is the power of a convex lens having focal length 50 cm (0.5 m)?',
    option_a: '+0.5 D', option_b: '+2.0 D', option_c: '-2.0 D', option_d: '+5.0 D',
    correct_index: 1,
    explanation: 'Power P = 1 / f(meters) = 1 / 0.5 = +2.0 dioptres.',
    difficulty: 'medium'
  },
  // SSC-2 Chemistry
  {
    class_level: 'SSC-2', subject_name: 'Chemistry', chapter_number: 9,
    question: 'For a reversible reaction at dynamic equilibrium:',
    option_a: 'Both forward and reverse reactions stop completely',
    option_b: 'Forward rate equals reverse rate',
    option_c: 'Reactant and product concentrations are always equal',
    option_d: 'Kc becomes zero',
    correct_index: 1,
    explanation: 'At dynamic equilibrium, forward and reverse reaction rates balance identically while macroscopic concentrations stay constant.',
    difficulty: 'easy'
  },
  {
    class_level: 'SSC-2', subject_name: 'Chemistry', chapter_number: 9,
    question: 'If reaction quotient Qc < Kc, the reversible reaction will proceed:',
    option_a: 'In the reverse direction', option_b: 'In the forward direction', option_c: 'No net change', option_d: 'Until reactants vanish completely',
    correct_index: 1,
    explanation: 'When Qc < Kc, more products must form for the ratio to reach equilibrium Kc, driving the reaction forward.',
    difficulty: 'medium'
  },
  // SSC-2 Mathematics
  {
    class_level: 'SSC-2', subject_name: 'Mathematics', chapter_number: 1,
    question: 'If the discriminant b² - 4ac of a quadratic equation is negative, the roots are:',
    option_a: 'Real and equal', option_b: 'Real and rational', option_c: 'Imaginary / complex conjugates', option_d: 'Real and irrational',
    correct_index: 2,
    explanation: 'Taking the square root of a negative discriminant produces imaginary complex conjugate roots.',
    difficulty: 'easy'
  },
  {
    class_level: 'SSC-2', subject_name: 'Mathematics', chapter_number: 1,
    question: 'For the equation 2x² - 8x + 5 = 0, the sum of roots (α + β) equals:',
    option_a: '-4', option_b: '4', option_c: '5/2', option_d: '-5/2',
    correct_index: 1,
    explanation: 'By Vieta’s relation, α + β = -b / a = -(-8) / 2 = 4.',
    difficulty: 'easy'
  },
  // SSC-2 Biology & CS
  {
    class_level: 'SSC-2', subject_name: 'Biology', chapter_number: 10,
    question: 'During inhalation in humans, the diaphragm:',
    option_a: 'Relaxes and becomes dome-shaped',
    option_b: 'Contracts and flattens downward',
    option_c: 'Moves upward into the throat',
    option_d: 'Closes the trachea',
    correct_index: 1,
    explanation: 'Contraction flattens the diaphragm while intercostal muscles lift ribs, expanding thoracic volume and lowering pressure.',
    difficulty: 'easy'
  },
  {
    class_level: 'SSC-2', subject_name: 'Computer Science', chapter_number: 3,
    question: 'Which C loop is guaranteed to execute its body at least once even if the condition is initially false?',
    option_a: 'for loop', option_b: 'while loop', option_c: 'do-while loop', option_d: 'nested if',
    correct_index: 2,
    explanation: 'do-while checks its loop condition at the bottom after executing the loop body once.',
    difficulty: 'easy'
  },
  {
    class_level: 'SSC-2', subject_name: 'Pakistan Studies', chapter_number: 2,
    question: 'Which house of Pakistan’s Parliament provides equal representation to all four provinces?',
    option_a: 'National Assembly', option_b: 'Senate', option_c: 'Provincial Assembly', option_d: 'Cabinet',
    correct_index: 1,
    explanation: 'The Senate (Upper House) guarantees equal provincial representation regardless of population.',
    difficulty: 'easy'
  },

  // HSS-1 Physics, Chemistry, Math, Bio, CS, Stats, Econ
  {
    class_level: 'HSS-1', subject_name: 'Physics', chapter_number: 3,
    question: 'At what launch angle does a projectile achieve maximum horizontal range (neglecting air drag)?',
    option_a: '30°', option_b: '45°', option_c: '60°', option_d: '90°',
    correct_index: 1,
    explanation: 'Range R = (v_i² sin 2θ)/g reaches maximum when sin 2θ = 1, i.e., 2θ = 90° ⇒ θ = 45°.',
    difficulty: 'easy'
  },
  {
    class_level: 'HSS-1', subject_name: 'Physics', chapter_number: 3,
    question: 'At the highest point of a projectile’s trajectory, its velocity and acceleration are:',
    option_a: 'Parallel', option_b: 'Anti-parallel', option_c: 'Perpendicular (90°)', option_d: 'Both zero',
    correct_index: 2,
    explanation: 'At peak height, vertical velocity is zero so velocity is purely horizontal (v_i cos θ) while gravity acts vertically downward.',
    difficulty: 'hard'
  },
  {
    class_level: 'HSS-1', subject_name: 'Chemistry', chapter_number: 6,
    question: 'The H–O–H bond angle in a water molecule is approximately:',
    option_a: '120°', option_b: '109.5°', option_c: '104.5°', option_d: '180°',
    correct_index: 2,
    explanation: 'Two lone pairs on oxygen exert stronger repulsion than bonding pairs, compressing the tetrahedral angle to 104.5°.',
    difficulty: 'medium'
  },
  {
    class_level: 'HSS-1', subject_name: 'Chemistry', chapter_number: 6,
    question: 'A triple covalent bond between two carbon atoms in ethyne (C₂H₂) consists of:',
    option_a: '3 sigma bonds', option_b: '2 sigma and 1 pi bond', option_c: '1 sigma and 2 pi bonds', option_d: '3 pi bonds',
    correct_index: 2,
    explanation: 'sp-sp axial overlap forms 1 sigma bond while two orthogonal unhybridized p-orbitals form 2 pi bonds.',
    difficulty: 'medium'
  },
  {
    class_level: 'HSS-1', subject_name: 'Mathematics', chapter_number: 9,
    question: 'What is the arc length of a circle of radius 10 cm subtended by an angle of 0.5 radians?',
    option_a: '5 cm', option_b: '20 cm', option_c: '2.5 cm', option_d: '50 cm',
    correct_index: 0,
    explanation: 'Using s = rθ: s = 10 cm × 0.5 rad = 5 cm.',
    difficulty: 'easy'
  },
  {
    class_level: 'HSS-1', subject_name: 'Biology', chapter_number: 11,
    question: 'How many net ATP molecules are produced directly by glycolysis per molecule of glucose?',
    option_a: '2 ATP', option_b: '8 ATP', option_c: '36 ATP', option_d: '38 ATP',
    correct_index: 0,
    explanation: 'Glycolysis invests 2 ATP and produces 4 ATP via substrate-level phosphorylation, yielding a net gain of 2 ATP.',
    difficulty: 'medium'
  },
  {
    class_level: 'HSS-1', subject_name: 'Computer Science', chapter_number: 5,
    question: 'At which layer of the OSI model do IP routers determine packet paths across networks?',
    option_a: 'Physical Layer', option_b: 'Data Link Layer', option_c: 'Network Layer', option_d: 'Transport Layer',
    correct_index: 2,
    explanation: 'Layer 3 (Network Layer) handles logical IP addressing and packet routing.',
    difficulty: 'medium'
  },
  {
    class_level: 'HSS-1', subject_name: 'Statistics', chapter_number: 3,
    question: 'Which measure equals zero when summed across all observations: Σ(xᵢ - x̄)?',
    option_a: 'Sum of squares', option_b: 'Sum of deviations from arithmetic mean', option_c: 'Variance', option_d: 'Coefficient of variation',
    correct_index: 1,
    explanation: 'A fundamental mathematical property of the arithmetic mean is that positive and negative deviations balance to exactly zero.',
    difficulty: 'medium'
  },
  {
    class_level: 'HSS-1', subject_name: 'Economics', chapter_number: 2,
    question: 'When Marginal Utility (MU) equals zero, Total Utility (TU) is:',
    option_a: 'Zero', option_b: 'Negative', option_c: 'At its maximum', option_d: 'Falling rapidly',
    correct_index: 2,
    explanation: 'Point of satiety occurs where the extra unit adds 0 utility (MU = 0), marking maximum Total Utility.',
    difficulty: 'easy'
  },

  // HSS-2 Physics, Chemistry, Math, Bio, CS, Stats, Econ
  {
    class_level: 'HSS-2', subject_name: 'Physics', chapter_number: 19,
    question: 'In Einstein’s photoelectric effect, increasing the frequency of incident light above threshold f₀:',
    option_a: 'Decreases stopping potential',
    option_b: 'Increases maximum kinetic energy of emitted photoelectrons',
    option_c: 'Halts emission completely',
    option_d: 'Changes work function Φ of the metal',
    correct_index: 1,
    explanation: 'Since K_max = hf - Φ, higher photon frequency increases K_max linearly.',
    difficulty: 'medium'
  },
  {
    class_level: 'HSS-2', subject_name: 'Physics', chapter_number: 19,
    question: 'Which equation gives the de Broglie wavelength of a particle of momentum p?',
    option_a: 'λ = h p', option_b: 'λ = h / p', option_c: 'λ = p / h', option_d: 'λ = h c / p',
    correct_index: 1,
    explanation: 'Matter-wave duality relates wavelength inversely to linear momentum: λ = h / (mv) = h / p.',
    difficulty: 'easy'
  },
  {
    class_level: 'HSS-2', subject_name: 'Chemistry', chapter_number: 9,
    question: 'The carbon-carbon bond length in benzene (1.397 Å) shows that benzene has:',
    option_a: 'Alternating localized single and double bonds',
    option_b: 'Delocalized pi-electrons giving all C–C bonds equal intermediate order',
    option_c: 'Pure sp³ hybridization',
    option_d: 'Triple bond character',
    correct_index: 1,
    explanation: 'Resonance delocalization makes all six C–C bonds identical and intermediate between single (1.54 Å) and double (1.34 Å).',
    difficulty: 'medium'
  },
  {
    class_level: 'HSS-2', subject_name: 'Chemistry', chapter_number: 9,
    question: 'Which substituent is a meta-directing deactivating group on the benzene ring?',
    option_a: '-CH₃', option_b: '-OH', option_c: '-NO₂', option_d: '-NH₂',
    correct_index: 2,
    explanation: 'The strongly electron-withdrawing nitro group (-NO₂) deactivates the ring and directs incoming electrophiles to meta positions.',
    difficulty: 'hard'
  },
  {
    class_level: 'HSS-2', subject_name: 'Mathematics', chapter_number: 2,
    question: 'What is the derivative of y = ln(3x) with respect to x?',
    option_a: '3 / x', option_b: '1 / (3x)', option_c: '1 / x', option_d: '3 ln x',
    correct_index: 2,
    explanation: 'By chain rule: (1 / 3x) × 3 = 1 / x (also ln(3x) = ln 3 + ln x whose derivative is 1/x).',
    difficulty: 'medium'
  },
  {
    class_level: 'HSS-2', subject_name: 'Mathematics', chapter_number: 2,
    question: 'At a critical point where f’(c) = 0, if f’’(c) > 0 then f(c) is a:',
    option_a: 'Local maximum', option_b: 'Local minimum', option_c: 'Point of inflection', option_d: 'Vertical asymptote',
    correct_index: 1,
    explanation: 'Positive second derivative indicates upward concavity (∪ shape), confirming a local minimum.',
    difficulty: 'easy'
  },
  {
    class_level: 'HSS-2', subject_name: 'Biology', chapter_number: 20,
    question: 'In a DNA strand, Adenine pairs with Thymine via:',
    option_a: 'Three hydrogen bonds', option_b: 'Two hydrogen bonds', option_c: 'One ionic bond', option_d: 'Disulfide bridges',
    correct_index: 1,
    explanation: 'A=T shares two hydrogen bonds, whereas G≡C shares three hydrogen bonds.',
    difficulty: 'easy'
  },
  {
    class_level: 'HSS-2', subject_name: 'Computer Science', chapter_number: 2,
    question: 'Third Normal Form (3NF) specifically eliminates which type of dependency?',
    option_a: 'Primary key dependency', option_b: 'Transitive dependency between non-key columns', option_c: 'Atomic column values', option_d: 'Foreign key indexing',
    correct_index: 1,
    explanation: '3NF requires 2NF plus removal of transitive dependencies where a non-key field determines another non-key field.',
    difficulty: 'medium'
  },
  {
    class_level: 'HSS-2', subject_name: 'Statistics', chapter_number: 10,
    question: 'In a standard normal distribution, approximately what percentage of observations lie within μ ± 2σ?',
    option_a: '68.3%', option_b: '95.4%', option_c: '99.7%', option_d: '50.0%',
    correct_index: 1,
    explanation: 'The empirical rule states ~68.3% within 1σ, ~95.4% within 2σ, and ~99.7% within 3σ.',
    difficulty: 'easy'
  },
  {
    class_level: 'HSS-2', subject_name: 'Economics', chapter_number: 1,
    question: 'Which formula correctly converts Gross Domestic Product (GDP) to Gross National Product (GNP)?',
    option_a: 'GDP - Depreciation',
    option_b: 'GDP + Net Factor Income from Abroad',
    option_c: 'GDP - Indirect Taxes',
    option_d: 'GDP + Imports - Exports',
    correct_index: 1,
    explanation: 'GNP adjusts domestic output by adding net factor income earned by residents abroad minus foreign remittances sent out.',
    difficulty: 'easy'
  }
];
