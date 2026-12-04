import type { ClassLevel, DefinitionItem, FormulaItem, NumericalItem, QaItem } from '../src/types.ts';

export interface SeedSubject {
  class_level: ClassLevel;
  name: string;
  code: string;
  icon_key: string;
  description: string;
  sort_order: number;
}

export interface SeedChapter {
  class_level: ClassLevel;
  subject_name: string;
  chapter_number: number;
  title: string;
  overview: string;
  complete_notes: string;
  definitions: DefinitionItem[];
  short_questions: QaItem[];
  long_questions: QaItem[];
  formulas: FormulaItem[];
  numericals: NumericalItem[];
  key_points: string[];
  exam_questions: string[];
  diagram_url: string | null;
  diagram_caption: string | null;
  diagram_svg_type?: string | null;
}

export const SEED_SUBJECTS: SeedSubject[] = [
  // SSC Part 1 (9th)
  { class_level: 'SSC-1', name: 'English', code: 'ENG-9', icon_key: 'book', description: 'Prose, poetry comprehension, grammar foundations, and structured composition.', sort_order: 1 },
  { class_level: 'SSC-1', name: 'Urdu', code: 'URD-9', icon_key: 'feather', description: 'Classical prose analysis, Nazm & Ghazal appreciation, and grammar taught in English.', sort_order: 2 },
  { class_level: 'SSC-1', name: 'Mathematics', code: 'MTH-9', icon_key: 'calculator', description: 'Matrices, logarithms, algebraic expressions, linear equations, and congruent triangles.', sort_order: 3 },
  { class_level: 'SSC-1', name: 'Physics', code: 'PHY-9', icon_key: 'atom', description: 'Physical quantities, kinematics, dynamics, turning effects of forces, and gravitation.', sort_order: 4 },
  { class_level: 'SSC-1', name: 'Chemistry', code: 'CHM-9', icon_key: 'flask', description: 'Atomic structure, periodicity, chemical bonding, physical states of matter, and solutions.', sort_order: 5 },
  { class_level: 'SSC-1', name: 'Biology', code: 'BIO-9', icon_key: 'dna', description: 'Biodiversity, cell structure & organelles, enzymes, bioenergetics, and nutrition.', sort_order: 6 },
  { class_level: 'SSC-1', name: 'Computer Science', code: 'CSC-9', icon_key: 'cpu', description: 'Problem solving, binary number systems, Boolean logic, networks, and HTML basics.', sort_order: 7 },
  { class_level: 'SSC-1', name: 'Pakistan Studies', code: 'PST-9', icon_key: 'globe', description: 'Ideological foundations, constitutional milestones, and physical geography of Pakistan.', sort_order: 8 },
  { class_level: 'SSC-1', name: 'Islamic Studies', code: 'ISL-9', icon_key: 'compass', description: 'Quranic teachings, Hadith ethics, Seerah principles, and moral responsibility.', sort_order: 9 },

  // SSC Part 2 (10th)
  { class_level: 'SSC-2', name: 'English', code: 'ENG-10', icon_key: 'book', description: 'Advanced prose synthesis, formal essays, narration, active/passive voice, and pairs of words.', sort_order: 1 },
  { class_level: 'SSC-2', name: 'Urdu', code: 'URD-10', icon_key: 'feather', description: 'Literary criticism, poetic devices, stanza interpretation, and composition guides in English.', sort_order: 2 },
  { class_level: 'SSC-2', name: 'Mathematics', code: 'MTH-10', icon_key: 'calculator', description: 'Quadratic equations, theory of quadratics, variations, partial fractions, sets, and trigonometry.', sort_order: 3 },
  { class_level: 'SSC-2', name: 'Physics', code: 'PHY-10', icon_key: 'atom', description: 'Simple harmonic motion, sound, geometrical optics, electrostatics, and electromagnetism.', sort_order: 4 },
  { class_level: 'SSC-2', name: 'Chemistry', code: 'CHM-10', icon_key: 'flask', description: 'Chemical equilibrium, acids/bases/salts, organic hydrocarbons, biochemistry, and atmosphere.', sort_order: 5 },
  { class_level: 'SSC-2', name: 'Biology', code: 'BIO-10', icon_key: 'dna', description: 'Gaseous exchange, homeostasis, coordination & control, support/movement, and inheritance.', sort_order: 6 },
  { class_level: 'SSC-2', name: 'Computer Science', code: 'CSC-10', icon_key: 'cpu', description: 'C programming fundamentals, decision control, loops, arrays, functions, and logic gates.', sort_order: 7 },
  { class_level: 'SSC-2', name: 'Pakistan Studies', code: 'PST-10', icon_key: 'globe', description: 'Constitutional development (1973), foreign relations, economic sectors, and population.', sort_order: 8 },
  { class_level: 'SSC-2', name: 'Islamic Studies', code: 'ISL-10', icon_key: 'compass', description: 'Surah Al-Ahzab themes, social justice, family ethics, and civic duties in Islam.', sort_order: 9 },

  // HSS Part 1 (11th)
  { class_level: 'HSS-1', name: 'English', code: 'ENG-11', icon_key: 'book', description: 'Modern short stories, one-act plays, poetry analysis, précis writing, and formal correspondence.', sort_order: 1 },
  { class_level: 'HSS-1', name: 'Urdu', code: 'URD-11', icon_key: 'feather', description: 'Classical prose genres, literary history, ghazal structure, and rhetoric explained in English.', sort_order: 2 },
  { class_level: 'HSS-1', name: 'Mathematics', code: 'MTH-11', icon_key: 'calculator', description: 'Complex numbers, sequences & series, permutations, mathematical induction, and trigonometry.', sort_order: 3 },
  { class_level: 'HSS-1', name: 'Physics', code: 'PHY-11', icon_key: 'atom', description: 'Vectors & equilibrium, projectile motion, work & energy, fluid dynamics, waves, and thermodynamics.', sort_order: 4 },
  { class_level: 'HSS-1', name: 'Chemistry', code: 'CHM-11', icon_key: 'flask', description: 'Stoichiometry, gas laws, thermochemistry, chemical bonding, kinetics, and electrochemistry.', sort_order: 5 },
  { class_level: 'HSS-1', name: 'Biology', code: 'BIO-11', icon_key: 'dna', description: 'Biological molecules, cell biology, enzymes, diversity of life, photosynthesis, and transport.', sort_order: 6 },
  { class_level: 'HSS-1', name: 'Computer Science', code: 'CSC-11', icon_key: 'cpu', description: 'Computer architecture, memory hierarchy, OSI networking model, SDLC, and cybersecurity.', sort_order: 7 },
  { class_level: 'HSS-1', name: 'Statistics', code: 'STA-11', icon_key: 'chart', description: 'Measures of central tendency, dispersion, index numbers, probability, and random variables.', sort_order: 8 },
  { class_level: 'HSS-1', name: 'Economics', code: 'ECO-11', icon_key: 'trending', description: 'Consumer utility, demand & supply elasticity, production laws, market structures, and pricing.', sort_order: 9 },
  { class_level: 'HSS-1', name: 'Pakistan Studies', code: 'PST-11', icon_key: 'globe', description: 'Two-Nation Theory, constitutional evolution, federalism, and regional geography.', sort_order: 10 },
  { class_level: 'HSS-1', name: 'Islamic Studies', code: 'ISL-11', icon_key: 'compass', description: 'Foundations of Islamic belief, Quranic sciences, Sunnah authority, and Islamic civilization.', sort_order: 11 },

  // HSS Part 2 (12th)
  { class_level: 'HSS-2', name: 'English', code: 'ENG-12', icon_key: 'book', description: 'Reflective essays, biographical prose, novel study, idioms, and analytical essay composition.', sort_order: 1 },
  { class_level: 'HSS-2', name: 'Urdu', code: 'URD-12', icon_key: 'feather', description: 'Modern Urdu essays, Iqbal’s philosophical poetry, literary criticism, and thematic synthesis in English.', sort_order: 2 },
  { class_level: 'HSS-2', name: 'Mathematics', code: 'MTH-12', icon_key: 'calculator', description: 'Limits & continuity, differentiation, integration, analytic geometry, conic sections, and vectors.', sort_order: 3 },
  { class_level: 'HSS-2', name: 'Physics', code: 'PHY-12', icon_key: 'atom', description: 'Electrostatics, current electricity, electromagnetism, AC circuits, modern physics, and nuclear energy.', sort_order: 4 },
  { class_level: 'HSS-2', name: 'Chemistry', code: 'CHM-12', icon_key: 'flask', description: 'Periodic classification, s/p/d-block elements, hydrocarbons, benzene, alkyl halides, and carbonyls.', sort_order: 5 },
  { class_level: 'HSS-2', name: 'Biology', code: 'BIO-12', icon_key: 'dna', description: 'Homeostasis, support & movement, nervous & chemical coordination, genetics, and biotechnology.', sort_order: 6 },
  { class_level: 'HSS-2', name: 'Computer Science', code: 'CSC-12', icon_key: 'cpu', description: 'Relational databases, ER modeling, SQL queries, structured C++ / C programming, and file handling.', sort_order: 7 },
  { class_level: 'HSS-2', name: 'Statistics', code: 'STA-12', icon_key: 'chart', description: 'Normal distribution, sampling theory, point & interval estimation, hypothesis testing, and regression.', sort_order: 8 },
  { class_level: 'HSS-2', name: 'Economics', code: 'ECO-12', icon_key: 'trending', description: 'National income accounting (GDP/GNP), monetary & fiscal policy, banking, inflation, and trade.', sort_order: 9 },
  { class_level: 'HSS-2', name: 'Pakistan Studies', code: 'PST-12', icon_key: 'globe', description: 'Islamic provisions of the 1973 Constitution, national integration, agriculture, and CPEC/trade.', sort_order: 10 },
  { class_level: 'HSS-2', name: 'Islamic Studies', code: 'ISL-12', icon_key: 'compass', description: 'Islamic economic principles, human rights, governance ethics, and scholarly heritage.', sort_order: 11 }
];

// Curated curriculum-aligned chapters for every single one of the 40 subjects.
// Each chapter includes all 9 required study dimensions.
export const SEED_CHAPTERS: SeedChapter[] = [
  // ================= SSC PART 1 =================
  {
    class_level: 'SSC-1',
    subject_name: 'Physics',
    chapter_number: 1,
    title: 'Physical Quantities & Measurement',
    overview: 'Foundations of physical measurement, SI base and derived units, scientific notation, Vernier Callipers, Screw Gauge, and significant figures.',
    complete_notes: `Physics relies on precise quantitative observation. Every measurable property of matter or energy is a physical quantity expressed as a numerical magnitude paired with a standard unit.\n\n1. Base vs. Derived Quantities\nSeven SI base quantities form the foundation of measurement: Length (meter, m), Mass (kilogram, kg), Time (second, s), Electric Current (ampere, A), Thermodynamic Temperature (kelvin, K), Amount of Substance (mole, mol), and Luminous Intensity (candela, cd). Derived quantities such as speed (m/s), force (N = kg·m/s²), and pressure (Pa) combine base units algebraically.\n\n2. Precision Instruments\n• Meter Rule: Least count = 1 mm (0.1 cm).\n• Vernier Callipers: Consists of a main scale and sliding vernier scale; measures internal/external diameters and depth with Least Count = 0.1 mm (0.01 cm).\n• Micrometer Screw Gauge: Measures thin wires and sheet thickness to 0.01 mm (0.001 cm) using pitch / number of circular scale divisions.\n\n3. Zero Error & Significant Figures\nAlways inspect instruments for positive or negative zero error before taking readings. In calculations, all accurately known digits plus the first doubtful digit constitute significant figures.`,
    definitions: [
      { term: 'Physical Quantity', definition: 'Any observable property of a physical system that can be measured quantitatively using a standard unit.' },
      { term: 'Least Count', definition: 'The smallest measurement that an instrument can read accurately without estimation.' },
      { term: 'Zero Error', definition: 'Systematic offset error occurring when the zero marks of main and vernier/circular scales fail to coincide at closed position.' },
      { term: 'Significant Figures', definition: 'All reliably known digits and the first uncertain digit in a measured numerical value.' }
    ],
    short_questions: [
      { question: 'Differentiate between base and derived quantities with examples.', answer: 'Base quantities are fundamental independent quantities (e.g., length, mass, time). Derived quantities are formed by multiplying or dividing base quantities (e.g., velocity = length/time, force = mass × acceleration).', marks: '3' },
      { question: 'What is the least count of a Vernier Callipers and how is it calculated?', answer: 'Least Count = 1 Main Scale Division / Total Vernier Scale Divisions = 1 mm / 10 = 0.1 mm (0.01 cm).', marks: '3' },
      { question: 'How many significant figures are in 0.00450 kg?', answer: 'Three significant figures (4, 5, and the trailing 0). Leading zeros only locate the decimal point.', marks: '2' }
    ],
    long_questions: [
      { question: 'Describe the construction, working, least count, and zero error correction of a Micrometer Screw Gauge.', answer: 'A Screw Gauge consists of a U-shaped frame, anvil, spindle, sleeve (main scale in mm), circular thimble (50 divisions), and ratchet. One complete rotation advances the spindle by 0.5 mm (pitch). Least Count = 0.5 mm / 50 = 0.01 mm. If circular zero stays below datum line, zero error is positive and subtracted; if above, negative and added.', marks: '8' }
    ],
    formulas: [
      { name: 'Vernier Least Count', expression: 'LC = Smallest MSD / N', variables: 'MSD = main scale division (1 mm), N = divisions on vernier scale (10)' },
      { name: 'Screw Gauge Least Count', expression: 'LC = Pitch / Divisions on Circular Scale', variables: 'Pitch = 0.5 mm, Divisions = 50 ⇒ LC = 0.01 mm' },
      { name: 'Corrected Reading', expression: 'R_true = R_observed - (± Zero Error)', variables: 'R_observed = MSR + (VSR × LC)' }
    ],
    numericals: [
      {
        title: 'Vernier Callipers Cylinder Diameter',
        problem: 'The main scale reading of a Vernier Callipers for a metal cylinder is 2.4 cm and the 7th vernier division coincides with a main scale division. If zero error is +0.02 cm, find the true diameter.',
        given: 'MSR = 2.4 cm, VSR = 7, LC = 0.01 cm, Zero Error = +0.02 cm',
        formula: 'Observed = MSR + (VSR × LC); True = Observed - Zero Error',
        solution: 'Observed = 2.4 + (7 × 0.01) = 2.47 cm. True Diameter = 2.47 - (+0.02) = 2.45 cm.',
        result: '2.45 cm'
      }
    ],
    key_points: [
      'SI prefix ladder: kilo (10³), mega (10⁶), milli (10⁻³), micro (10⁻⁶), nano (10⁻⁹).',
      '1 micrometer (μm) = 10⁻⁶ m; 1 nanometer (nm) = 10⁻⁹ m.',
      'Ratchet knob on a screw gauge prevents over-tightening and mechanical deformation.'
    ],
    exam_questions: [
      'Write down the rules for identifying significant figures in measured data.',
      'Calculate the least count of a screw gauge having 100 circular divisions and 1 mm pitch.',
      'Why is the use of zero correction necessary in precision laboratory instruments?'
    ],
    diagram_url: null,
    diagram_caption: 'Vernier Callipers scale alignment and zero-error inspection schematic',
    diagram_svg_type: 'vernier'
  },
  {
    class_level: 'SSC-1',
    subject_name: 'Physics',
    chapter_number: 2,
    title: 'Kinematics & Equations of Motion',
    overview: 'Scalar vs. vector quantities, displacement-time and velocity-time graphs, acceleration, and graphical derivation of equations of motion.',
    complete_notes: `Kinematics studies motion of objects without considering the forces causing them.\n\n1. Rest, Motion, and Vectors\nDistance is total path length (scalar), whereas displacement is the shortest directed straight-line path from initial to final position (vector). Speed is rate of distance (v = s/t), while velocity is rate of displacement.\n\n2. Acceleration & Motion Graphs\nAcceleration is rate of change of velocity: a = (v_f - v_i)/t. On a speed-time graph, the slope gives acceleration and the total area enclosed beneath the line equals distance covered.\n\n3. Three Equations of Uniformly Accelerated Motion\nDerived geometrically from a linear speed-time graph starting at v_i and reaching v_f in time t.`,
    definitions: [
      { term: 'Displacement', definition: 'The shortest directed distance between two points, measured in meters.' },
      { term: 'Uniform Velocity', definition: 'Velocity of a body covering equal displacements in equal intervals of time, regardless of interval size.' },
      { term: 'Gravitational Acceleration (g)', definition: 'Uniform downward acceleration experienced by freely falling bodies near Earth’s surface (≈ 9.8 m/s²).' }
    ],
    short_questions: [
      { question: 'Can a body have zero velocity yet nonzero acceleration?', answer: 'Yes. At the highest point of vertical upward throw, instantaneous velocity is zero while gravitational acceleration remains 9.8 m/s² downward.', marks: '3' },
      { question: 'Convert 72 km/h into m/s.', answer: '72 × (1000 / 3600) = 72 × (5/18) = 20 m/s.', marks: '2' }
    ],
    long_questions: [
      { question: 'Derive all three equations of motion graphically using a velocity-time graph.', answer: 'Let initial velocity be v_i at t = 0 and final velocity v_f at t = t. Slope = (v_f - v_i)/t = a ⇒ v_f = v_i + at. Area = rectangle (v_i t) + triangle (1/2 · t · at) ⇒ S = v_i t + 1/2 at². Using trapezium area S = (v_i + v_f)/2 · t and substituting t = (v_f - v_i)/a gives 2aS = v_f² - v_i².', marks: '10' }
    ],
    formulas: [
      { name: '1st Equation of Motion', expression: 'v_f = v_i + a t', variables: 'v_i = initial velocity, v_f = final velocity, a = acceleration, t = time' },
      { name: '2nd Equation of Motion', expression: 'S = v_i t + ½ a t²', variables: 'S = displacement/distance' },
      { name: '3rd Equation of Motion', expression: '2 a S = v_f² - v_i²', variables: 'Relates velocity and distance independently of time' }
    ],
    numericals: [
      {
        title: 'Train Braking Distance',
        problem: 'A train moving at 36 km/h accelerates uniformly at 0.5 m/s² for 20 seconds. Find its final velocity and distance covered.',
        given: 'v_i = 36 km/h = 10 m/s, a = 0.5 m/s², t = 20 s',
        formula: 'v_f = v_i + at; S = v_i t + ½ at²',
        solution: 'v_f = 10 + (0.5)(20) = 20 m/s. S = (10)(20) + ½(0.5)(20)² = 200 + 100 = 300 m.',
        result: 'v_f = 20 m/s, S = 300 m'
      }
    ],
    key_points: [
      'Negative acceleration (retardation/deceleration) opposes velocity.',
      'Slope of distance-time graph = speed; slope of speed-time graph = acceleration.',
      'For free fall from rest: v_i = 0 and a = +g (downward) or -g (upward).'
    ],
    exam_questions: [
      'Derive S = v_i t + ½ at² from a speed-time graph.',
      'Distinguish between distance and displacement with vector examples.'
    ],
    diagram_url: null,
    diagram_caption: 'Velocity-time graph showing area under curve equal to distance S',
    diagram_svg_type: 'kinematics'
  },
  {
    class_level: 'SSC-1',
    subject_name: 'Mathematics',
    chapter_number: 1,
    title: 'Matrices & Determinants',
    overview: 'Matrix order, types of matrices, matrix multiplication, determinants, singular vs. non-singular matrices, and solving linear systems via Cramer’s Rule.',
    complete_notes: `A matrix is a rectangular array of real numbers arranged in rows and columns enclosed in square brackets.\n\n1. Order & Types\nA matrix with m rows and n columns has order m × n. Key types include row, column, square (m = n), identity (I, diagonal 1s), zero/null, and transpose (Aᵀ obtained by interchanging rows and columns).\n\n2. Determinant & Adjoint of a 2×2 Matrix\nFor A = [[a, b], [c, d]], determinant |A| = ad - bc. If |A| = 0, A is singular (no inverse). If |A| ≠ 0, A is non-singular and A⁻¹ = Adj(A) / |A|, where Adj(A) = [[d, -b], [-c, a]].\n\n3. Solving Simultaneous Linear Equations\nSystems a₁x + b₁y = c₁ and a₂x + b₂y = c₂ can be solved using Matrix Inversion (X = A⁻¹B) or Cramer’s Rule (x = |A_x|/|A|, y = |A_y|/|A|).`,
    definitions: [
      { term: 'Symmetric Matrix', definition: 'A square matrix A that equals its own transpose (Aᵀ = A).' },
      { term: 'Singular Matrix', definition: 'A square matrix whose determinant equals zero (|A| = 0), hence lacking a multiplicative inverse.' },
      { term: 'Multiplicative Identity', definition: 'Square diagonal matrix I with 1s on the main diagonal such that AI = IA = A.' }
    ],
    short_questions: [
      { question: 'State the condition for matrix product AB to be conformable.', answer: 'Number of columns of matrix A must equal the number of rows of matrix B.', marks: '2' },
      { question: 'Verify (AB)ᵀ = BᵀAᵀ property meaning.', answer: 'The transpose of a product of two conformable matrices equals the product of their transposes in reverse order.', marks: '3' }
    ],
    long_questions: [
      { question: 'Solve 3x - 2y = 4 and -6x + 4y = 7 or explain when Cramer’s Rule fails.', answer: 'Compute |A| = (3)(4) - (-2)(-6) = 12 - 12 = 0. Since |A| = 0, the coefficient matrix is singular and lines are parallel, so no unique solution exists.', marks: '8' }
    ],
    formulas: [
      { name: '2×2 Determinant', expression: '|A| = ad - bc', variables: 'For A = [[a, b], [c, d]]' },
      { name: 'Matrix Inverse', expression: 'A⁻¹ = (1 / |A|) · [[d, -b], [-c, a]]', variables: 'Valid only when |A| ≠ 0' },
      { name: 'Cramer’s Rule', expression: 'x = |Aₓ| / |A|,  y = |Aᵧ| / |A|', variables: 'Aₓ replaces column 1 of A with constant vector B' }
    ],
    numericals: [
      {
        title: 'Linear System by Cramer’s Rule',
        problem: 'Solve 4x + 2y = 8 and 3x - y = -1 using Cramer’s Rule.',
        given: 'A = [[4, 2], [3, -1]], B = [[8], [-1]]',
        formula: 'x = |Ax|/|A|, y = |Ay|/|A|',
        solution: '|A| = (4)(-1) - (2)(3) = -10. |Ax| = (8)(-1) - (2)(-1) = -6. |Ay| = (4)(-1) - (8)(3) = -28. x = -6/-10 = 3/5, y = -28/-10 = 14/5.',
        result: 'x = 0.6, y = 2.8'
      }
    ],
    key_points: [
      'Matrix multiplication is generally NOT commutative (AB ≠ BA).',
      'Always interchange main diagonal entries and negate off-diagonal entries to form Adj(A).',
      '(A⁻¹)⁻¹ = A and (AB)⁻¹ = B⁻¹A⁻¹.'
    ],
    exam_questions: [
      'Solve two simultaneous linear equations by both Matrix Inversion and Cramer’s Rule.',
      'Find k if [[k, 3], [4, 6]] is a singular matrix.'
    ],
    diagram_url: null,
    diagram_caption: '2×2 Determinant & Cramer substitution grid',
    diagram_svg_type: 'matrix'
  },
  {
    class_level: 'SSC-1',
    subject_name: 'Chemistry',
    chapter_number: 2,
    title: 'Structure of Atoms & Electronic Configuration',
    overview: 'Discovery of subatomic particles, Rutherford and Bohr atomic models, shells/subshells (s, p, d, f), and isotopes.',
    complete_notes: `Atoms consist of a dense positively charged nucleus (protons + neutrons) surrounded by electrons occupying quantized energy shells.\n\n1. Bohr’s Atomic Model (1913)\n• Electrons revolve in fixed circular orbits (shells K, L, M, N) with discrete angular momentum mvr = nh / 2π.\n• Electrons do not radiate energy while staying in a stationary orbit; energy ΔE = E₂ - E₁ = hν is absorbed or emitted only during transitions.\n\n2. Shells & Subshells\nMaximum electrons in shell n equals 2n² (K=2, L=8, M=18, N=32). Subshells hold s=2, p=6, d=10, f=14 electrons filled via Aufbau order.\n\n3. Isotopes\nAtoms of the same element sharing atomic number Z (protons) but differing in mass number A (neutrons). Example: Carbon-12, Carbon-13, Carbon-14; Uranium-235 for nuclear fission.`,
    definitions: [
      { term: 'Atomic Number (Z)', definition: 'Total number of protons present in the nucleus of an atom; defines chemical identity.' },
      { term: 'Mass Number (A)', definition: 'Sum of protons and neutrons (nucleons) in an atomic nucleus (A = Z + n).' },
      { term: 'Isotopes', definition: 'Atoms of the same element with identical atomic number Z and chemical properties but different mass numbers.' }
    ],
    short_questions: [
      { question: 'Write the electronic configuration of Chlorine (Z = 17) and Sodium (Z = 11).', answer: 'Na (11): 1s² 2s² 2p⁶ 3s¹. Cl (17): 1s² 2s² 2p⁶ 3s² 3p⁵.', marks: '3' },
      { question: 'State two defects of Rutherford’s nuclear atomic model.', answer: '1) According to classical electrodynamics, accelerating electrons should spiral into the nucleus. 2) It predicted a continuous spectrum instead of observed line spectra.', marks: '3' }
    ],
    long_questions: [
      { question: 'Explain Bohr’s postulates and compare them with Rutherford’s atomic model.', answer: 'Discuss quantized orbits, energy absorption/emission ΔE = hν, angular momentum quantization, and stability of hydrogen spectrum vs. Rutherford’s classical collapse issue.', marks: '8' }
    ],
    formulas: [
      { name: 'Shell Electron Capacity', expression: 'Max e⁻ = 2n²', variables: 'n = principal shell number (1, 2, 3, ...)' },
      { name: 'Photon Energy Transition', expression: 'ΔE = E₂ - E₁ = h ν', variables: 'h = 6.626 × 10⁻³⁴ J·s, ν = frequency' }
    ],
    numericals: [
      {
        title: 'Subatomic Particle Count',
        problem: 'An ion ³⁵₁₇Cl⁻ has atomic number 17 and mass number 35. Calculate protons, neutrons, and electrons.',
        given: 'Z = 17, A = 35, charge = -1',
        formula: 'Protons = Z; Neutrons = A - Z; Electrons = Z + 1',
        solution: 'Protons = 17, Neutrons = 35 - 17 = 18, Electrons = 17 + 1 = 18.',
        result: '17p, 18n, 18e⁻'
      }
    ],
    key_points: [
      'Isotopes of Hydrogen: Protium (¹H), Deuterium (²H), Tritium (³H).',
      'Cobalt-60 is used in cancer radiotherapy; Iodine-131 diagnoses thyroid disorders.',
      's-subshell has 1 orbital (max 2 e⁻); p-subshell has 3 orbitals (max 6 e⁻).'
    ],
    exam_questions: [
      'Give three medical and industrial applications of radioactive isotopes.',
      'Draw the atomic shell diagram for Magnesium (Z = 12) and Oxygen (Z = 8).'
    ],
    diagram_url: '/src/assets/images/diagram_chemistry_atomic_1796380308604.jpg',
    diagram_caption: 'Molecular orbitals, sp³ hybridization, and atomic bonding structure'
  },
  {
    class_level: 'SSC-1',
    subject_name: 'Biology',
    chapter_number: 4,
    title: 'Cells and Tissues',
    overview: 'Light and electron microscopy, prokaryotic vs. eukaryotic cells, organelle functions, mitosis overview, and plant/animal tissues.',
    complete_notes: `The cell is the fundamental structural and functional unit of all living organisms.\n\n1. Cell Theory & Microscopy\nAll living organisms consist of one or more cells; all cells arise from pre-existing cells (Virchow). Electron microscopes achieve ~250,000× magnification with 0.2 nm resolving power.\n\n2. Eukaryotic Organelles\n• Nucleus: Contains chromatin DNA and nucleolus (rRNA synthesis); controls cellular activities.\n• Mitochondria: Double-membraned powerhouse producing ATP via aerobic respiration across folded cristae.\n• Endoplasmic Reticulum: Rough ER (studded with ribosomes) synthesizes proteins; Smooth ER synthesizes lipids and detoxifies.\n• Golgi Apparatus: Modifies, sorts, and packages proteins into secretory vesicles.\n• Chloroplasts (plants): Contain chlorophyll in thylakoids for photosynthesis.\n\n3. Plant & Animal Tissues\nPlant meristematic vs. permanent tissues (xylem conducts water upward; phloem translocates sugars). Animal tissues: epithelial, connective, muscular, nervous.`,
    definitions: [
      { term: 'Resolution', definition: 'Minimum distance at which two adjacent points can be clearly distinguished as separate objects.' },
      { term: 'Fluid Mosaic Model', definition: 'Model describing the plasma membrane as a phospholipid bilayer with embedded mobile proteins.' },
      { term: 'Osmosis', definition: 'Net movement of water molecules across a selectively permeable membrane from higher to lower water potential.' }
    ],
    short_questions: [
      { question: 'Give three differences between prokaryotic and eukaryotic cells.', answer: 'Prokaryotes lack a membrane-bound nucleus, lack membrane-bound organelles (like mitochondria), and possess 70S ribosomes; eukaryotes have a true nucleus, membrane-bound organelles, and 80S ribosomes.', marks: '3' },
      { question: 'Why are mitochondria called the powerhouse of the cell?', answer: 'Because cellular aerobic respiration (Krebs cycle & oxidative phosphorylation) occurs inside mitochondria to generate ATP energy.', marks: '2' }
    ],
    long_questions: [
      { question: 'Describe the structure and functions of Nucleus, Mitochondria, and Plastids with labeled diagrams.', answer: 'Explain nuclear envelope pores, nucleolus, chromatin; mitochondrial outer smooth membrane, inner cristae, matrix DNA; chloroplast, chromoplast, and leucoplast roles.', marks: '8' }
    ],
    formulas: [
      { name: 'Total Microscope Magnification', expression: 'M_total = M_ocular × M_objective', variables: 'Example: 10× eyepiece × 40× objective = 400×' }
    ],
    numericals: [
      {
        title: 'Microscope Specimen Size Calculation',
        problem: 'A plant cell image measures 45 mm under a magnification of 1500×. Calculate its actual diameter in micrometers (μm).',
        given: 'Image size = 45 mm = 45,000 μm, Magnification = 1500',
        formula: 'Actual Size = Image Size / Magnification',
        solution: 'Actual Size = 45,000 μm / 1500 = 30 μm.',
        result: '30 μm'
      }
    ],
    key_points: [
      'Plant cells have a cellulose cell wall, large central vacuole, and plastids; animal cells have centrioles and lysosomes.',
      'Xylem vessels are dead lignified tubes; phloem sieve tubes are living cells assisted by companion cells.',
      'Active transport moves ions against the concentration gradient using ATP.'
    ],
    exam_questions: [
      'Explain the structure of the plasma membrane according to the Fluid Mosaic Model.',
      'Differentiate between xylem and phloem tissues in vascular plants.'
    ],
    diagram_url: '/src/assets/images/diagram_biology_cell_1796380309392.jpg',
    diagram_caption: 'Labeled Eukaryotic Cell Cross-Section showing Nucleus, Mitochondria, ER & Golgi Apparatus'
  },
  {
    class_level: 'SSC-1',
    subject_name: 'Computer Science',
    chapter_number: 2,
    title: 'Binary Systems & Boolean Algebra',
    overview: 'Decimal, binary, and hexadecimal number conversions, binary memory units, ASCII encoding, truth tables, and basic logic gates.',
    complete_notes: `Digital computers store and process all instructions, text, and media in binary (base-2) using digits 0 and 1.\n\n1. Number System Conversions\n• Decimal to Binary: Repeated division by 2 recording remainders bottom-to-top.\n• Binary to Decimal: Multiply each bit by positional powers of 2 (2⁰, 2¹, 2², ...).\n• Hexadecimal (Base-16): Uses digits 0–9 and A–F (each hex digit represents exactly 4 binary bits).\n\n2. Boolean Logic & Truth Tables\nBoolean algebra operates on TRUE (1) and FALSE (0) values using fundamental operators:\n• AND (A · B): 1 only if both A and B are 1.\n• OR (A + B): 1 if at least one input is 1.\n• NOT (Ā): Inverts 0 to 1 and 1 to 0.`,
    definitions: [
      { term: 'Bit & Byte', definition: 'A bit is a single binary digit (0 or 1); 1 Byte equals 8 bits and stores one ASCII character.' },
      { term: 'Truth Table', definition: 'A systematic table listing every possible input combination and the resulting Boolean output.' }
    ],
    short_questions: [
      { question: 'Convert (45)₁₀ into binary.', answer: '45 ÷ 2 = 22 R1, 11 R0, 5 R1, 2 R1, 1 R0, 0 R1 ⇒ (101101)₂.', marks: '3' },
      { question: 'Convert (110101)₂ into decimal.', answer: '1×32 + 1×16 + 0×8 + 1×4 + 0×2 + 1×1 = 53.', marks: '2' }
    ],
    long_questions: [
      { question: 'Explain Boolean operators AND, OR, NOT with truth tables and verify De Morgan’s First Law (A+B)’ = A’·B’.', answer: 'Construct 4-row truth table for A, B ∈ {0,1}; show columns (A+B), (A+B)’, A’, B’, and A’·B’ match identically across all rows.', marks: '8' }
    ],
    formulas: [
      { name: 'Max Unsigned Integer (n bits)', expression: 'Max = 2ⁿ - 1', variables: 'For 8 bits: 2⁸ - 1 = 255' },
      { name: 'De Morgan’s Laws', expression: '(A + B)’ = A’ · B’  and  (A · B)’ = A’ + B’', variables: 'Fundamental Boolean simplification identities' }
    ],
    numericals: [
      {
        title: 'Hexadecimal to Binary Conversion',
        problem: 'Convert (2F)₁₆ to binary and decimal.',
        given: 'Hex = 2F₁₆ (2 = 0010, F = 15 = 1111)',
        formula: 'Each hex digit = 4 bits; Decimal = 2×16¹ + 15×16⁰',
        solution: 'Binary = 0010 1111₂ = 101111₂. Decimal = 32 + 15 = 47₁₀.',
        result: '101111₂ (47₁₀)'
      }
    ],
    key_points: [
      '1 Kilobyte (KB) = 1024 Bytes (2¹⁰); 1 Megabyte (MB) = 1024 KB.',
      'ASCII uses 7 or 8 bits per character; Unicode supports global scripts.',
      'NAND and NOR are universal logic gates.'
    ],
    exam_questions: [
      'Construct a truth table for (A · B) + Ā.',
      'Convert (255)₁₀ to both binary and hexadecimal.'
    ],
    diagram_url: null,
    diagram_caption: 'Digital logic gate symbols & truth-table signal flow',
    diagram_svg_type: 'logic'
  },
  {
    class_level: 'SSC-1',
    subject_name: 'English',
    chapter_number: 1,
    title: 'Reading Comprehension, Summary & Vocabulary Craft',
    overview: 'Academic reading strategies, central-idea extraction, contextual vocabulary inference, and concise summary writing for board exams.',
    complete_notes: `Strong English comprehension depends on identifying the author’s thesis, supporting arguments, tone, and lexical clues.\n\n1. Active Passage Reading\nSkim the passage once for topic scope, then scan paragraph-by-paragraph to locate topic sentences (usually the opening sentence of each paragraph).\n\n2. Summary Writing Rules\n• Condense the passage to roughly one-third of its original length.\n• Write strictly in third person and indirect speech.\n• Omit illustrations, repetitive statistics, and direct quotations; preserve core ideas in your own prose.`,
    definitions: [
      { term: 'Topic Sentence', definition: 'The sentence expressing the main controlling idea of a paragraph.' },
      { term: 'Précis / Summary', definition: 'A concise, objective restatement of a passage’s essential meaning in one’s own words.' }
    ],
    short_questions: [
      { question: 'Why should direct quotes be avoided in a board summary?', answer: 'Summaries assess comprehension and paraphrasing mastery; copying verbatim signals reliance on the source rather than synthesis.', marks: '2' }
    ],
    long_questions: [
      { question: 'Outline the five-step method for writing an accurate 1/3rd summary with a suitable title.', answer: '1) Read twice for central theme. 2) Underline core propositions. 3) Draft in third-person indirect style. 4) Check word count (≈33%). 5) Add a concise noun-phrase title.', marks: '8' }
    ],
    formulas: [
      { name: 'Summary Length Target', expression: 'Target Words ≈ Original Words / 3', variables: 'Example: 180-word passage → ~60-word summary' }
    ],
    numericals: [
      {
        title: 'Paragraph Condensation Exercise',
        problem: 'Condense: "Reading daily expands vocabulary, sharpens focus, and strengthens empathy across cultures, which helps students write with greater clarity." (20 words)',
        given: 'Original length = 20 words',
        formula: 'Compress list into unified core claim',
        solution: 'Daily reading improves students’ vocabulary, concentration, empathy, and writing clarity. (10 words)',
        result: '50% reduction preserving all 4 points'
      }
    ],
    key_points: [
      'Always answer comprehension questions in complete grammatical sentences using the tense of the question.',
      'Check prefix/suffix roots when deducing unfamiliar vocabulary.'
    ],
    exam_questions: [
      'Write a précis of an unseen 150-word passage and propose an appropriate title.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'SSC-1',
    subject_name: 'Urdu',
    chapter_number: 1,
    title: 'Prose Analysis, Nazm Appreciation & Grammar Foundations',
    overview: 'English-medium study guide to Urdu classical prose structure, Nazm theme analysis, Ism/Fail/Harf parts of speech, and Tashreeh framework.',
    complete_notes: `This English-medium Urdu guide breaks down curriculum prose lessons, poetic forms (Nazm and Ghazal), and grammatical structures tested in SSC Part 1.\n\n1. Structure of Stanza Explanation (Tashreeh)\nEvery stanza explanation should contain three crisp components:\n• Reference to Context: Title of the poem and the poet’s name.\n• Central Theme: One-sentence distillation of the moral, spiritual, or patriotic message.\n• Literary Analysis: Explanation of metaphors (Istiara), similes (Tashbeeh), rhyme (Qafia), and refrain (Radeef).\n\n2. Foundational Urdu Grammar (Qawaid)\nWords (Kalma) fall into three categories: Ism (Noun), Fail (Verb), and Harf (Preposition/Particle). Recognizing Masdar (infinitive ending in "-na") helps derive active and passive verb forms accurately.`,
    definitions: [
      { term: 'Qafia (Rhyme)', definition: 'Rhyming words appearing just before the refrain at the end of poetic couplets.' },
      { term: 'Radeef (Refrain)', definition: 'Exact word or phrase repeated identically at the end of every couplet in a Ghazal.' },
      { term: 'Tashbeeh (Simile)', definition: 'Comparing two distinct things sharing a common quality using words like "like" or "as".' }
    ],
    short_questions: [
      { question: 'Differentiate between Nazm and Ghazal in two sentences.', answer: 'A Nazm develops a single continuous theme from beginning to end under a title. A Ghazal consists of independent couplets (Ashar) united by meter, Qafia, and Radeef.', marks: '3' }
    ],
    long_questions: [
      { question: 'Explain the standard board format for prose passage explanation (Siyaq-o-Sabaq and Tashreeh).', answer: 'Include lesson title and author name, brief pre- and post-passage context (Siyaq-o-Sabaq), clear paraphrase of idioms/metaphors, and concluding moral takeaway.', marks: '8' }
    ],
    formulas: [
      { name: 'Ghazal Couplet Formula', expression: 'Matla (AA) → Ashar (BA, CA) → Maqta (takhallus)', variables: 'Matla opens with double rhyme; Maqta includes poet’s pen-name' }
    ],
    numericals: [
      {
        title: 'Metaphor vs Simile Classification Drill',
        problem: 'Classify "The brave soldier is a lion in battle" vs "The soldier fought like a lion".',
        given: 'Two figurative expressions',
        formula: 'Direct equation = Istiara (Metaphor); Comparison word = Tashbeeh (Simile)',
        solution: '"is a lion" is Istiara (Metaphor); "like a lion" is Tashbeeh (Simile).',
        result: '1 Metaphor, 1 Simile'
      }
    ],
    key_points: [
      'Always verify poet and author names before writing Tashreeh.',
      'Highlight idioms and literary devices to earn full presentation marks.'
    ],
    exam_questions: [
      'Define Matla, Maqta, Qafia, and Radeef with clear examples.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'SSC-1',
    subject_name: 'Pakistan Studies',
    chapter_number: 1,
    title: 'Ideological Basis & Making of Pakistan',
    overview: 'Two-Nation Theory, speeches of Quaid-e-Azam & Allama Iqbal, 1940 Lahore Resolution, and 3rd June 1947 Plan.',
    complete_notes: `Pakistan emerged on 14 August 1947 on the foundation of a distinct religious, cultural, and constitutional identity.\n\n1. Two-Nation Theory\nArticulated by Sir Syed Ahmad Khan and crystallized in Allama Iqbal’s 1930 Allahabad Address, the Two-Nation Theory asserted that Muslims and Hindus in South Asia constituted two distinct nations with different social codes, histories, and legal traditions.\n\n2. Key Constitutional Milestones\n• 1940 Lahore Resolution (23 March): Demanded independent autonomous states in Muslim-majority northwestern and eastern zones.\n• 1945–46 Elections: Confirmed the All-India Muslim League as the sole representative party of Muslims.\n• 3rd June 1947 Plan & Indian Independence Act: Established the sovereign states of Pakistan and India.`,
    definitions: [
      { term: 'Ideology', definition: 'A shared system of beliefs, principles, and constitutional ideals guiding a nation’s collective purpose.' },
      { term: 'Lahore Resolution (1940)', definition: 'Historic resolution passed on 23 March 1940 at Minto Park demanding sovereign Muslim-majority homelands.' }
    ],
    short_questions: [
      { question: 'What did Allama Iqbal propose in his 1930 Allahabad Address?', answer: 'He envisioned amalgamating Punjab, NWFP, Sindh, and Balochistan into a consolidated self-governing Muslim state.', marks: '3' }
    ],
    long_questions: [
      { question: 'Discuss the core principles of the Ideology of Pakistan in light of Quaid-e-Azam’s speeches.', answer: 'Cover equality before law, social justice, economic fairness, protection of minorities (11 August 1947 speech), and constitutional democracy.', marks: '8' }
    ],
    formulas: [
      { name: 'Freedom Timeline', expression: '1930 (Allahabad) → 1940 (Lahore) → 1946 (Cabinet Mission) → 14 Aug 1947', variables: 'Core chronological sequence for board essays' }
    ],
    numericals: [
      {
        title: 'Chronology Verification Exercise',
        problem: 'Arrange: Cabinet Mission Plan, Lahore Resolution, Quaid’s 14 Points, Cripps Mission.',
        given: 'Four historical milestones (1929–1946)',
        formula: 'Order earliest to latest',
        solution: '1929 (14 Points) → 1940 (Lahore Resolution) → 1942 (Cripps Mission) → 1946 (Cabinet Mission).',
        result: '1929 → 1940 → 1942 → 1946'
      }
    ],
    key_points: [
      'Sir Syed Ahmad Khan pioneered modern education through MAO College Aligarh (1875).',
      'Minar-e-Pakistan commemorates the 23 March 1940 Resolution.'
    ],
    exam_questions: [
      'Write a comprehensive note on the significance of the Lahore Resolution 1940.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'SSC-1',
    subject_name: 'Islamic Studies',
    chapter_number: 1,
    title: 'Quranic Teachings, Faith & Civic Ethics',
    overview: 'Foundational articles of faith (Aqaid), Quranic emphasis on knowledge, honesty, fulfillment of covenants, and social harmony.',
    complete_notes: `Islamic Studies in SSC Part 1 emphasizes moral character, sincerity in worship, and civic accountability.\n\n1. Articles of Faith (Aqaid)\n• Tawheed (Oneness of Allah): Foundation of human equality and moral accountability.\n• Risalah (Prophethood): Finality of Prophethood in Muhammad (PBUH) as universal ethical exemplar.\n• Akhirah (Hereafter): Encourages justice, honesty, and restraint even when unobserved.\n\n2. Social & Academic Ethics\nSurah Al-Anfal and selected Hadiths stress truthfulness, honoring agreements, seeking beneficial knowledge, and kindness to parents, neighbors, and teachers.`,
    definitions: [
      { term: 'Tawheed', definition: 'Absolute belief in the Oneness of Allah in Essence, Attributes, and Sovereignty.' },
      { term: 'Taqwa', definition: 'Conscious awareness of Allah guiding ethical restraint, justice, and integrity.' }
    ],
    short_questions: [
      { question: 'How does belief in Akhirah promote social honesty?', answer: 'Awareness of moral accountability in the Hereafter deters corruption, deceit, and injustice even without external policing.', marks: '3' }
    ],
    long_questions: [
      { question: 'Explain the importance of fulfilling promises and speaking truth in building a just society.', answer: 'Reference Quranic injunctions and Prophetic Sunnah showing how trust sustains commerce, governance, and community peace.', marks: '8' }
    ],
    formulas: [
      { name: 'Three Dimensions of Ethics', expression: 'Huqooq Allah + Huqooq-ul-Ibad + Self-Purification', variables: 'Balanced worship, social duty, and character discipline' }
    ],
    numericals: [
      {
        title: 'Rights Classification Exercise',
        problem: 'Categorize Prayer (Salah), Fair Trade, Charity (Zakat), and Respecting Teachers.',
        given: 'Four moral/religious obligations',
        formula: 'Separate worship vs interpersonal duties',
        solution: 'Salah = Huqooq Allah; Zakat = Dual (worship & social welfare); Fair Trade & Respecting Teachers = Huqooq-ul-Ibad.',
        result: 'Balanced classification'
      }
    ],
    key_points: [
      'Seeking knowledge is declared an obligation upon every Muslim.',
      'Justice and truthfulness apply equally toward friends and adversaries.'
    ],
    exam_questions: [
      'Explain the impact of Tawheed on human dignity and equality.'
    ],
    diagram_url: null,
    diagram_caption: null
  },

  // ================= SSC PART 2 =================
  {
    class_level: 'SSC-2',
    subject_name: 'Physics',
    chapter_number: 12,
    title: 'Geometrical Optics & Refraction',
    overview: 'Laws of reflection and refraction, Snell’s Law, total internal reflection, prism dispersion, convex/concave lenses, and human eye defects.',
    complete_notes: `Geometrical optics models light propagation using straight-line rays to analyze mirrors, prisms, and lenses.\n\n1. Refraction & Snell’s Law\nWhen light crosses from one transparent medium to another, its speed changes and the ray bends. Snell’s Law states n₁ sin θ₁ = n₂ sin θ₂, where refractive index n = c / v.\n\n2. Total Internal Reflection (TIR)\nOccurs when light travels from denser to rarer medium at an angle of incidence exceeding the critical angle (sin θ_c = 1/n). Applications include optical fibers and periscope prisms.\n\n3. Thin Lens Formula\n1/f = 1/p + 1/q, where f is focal length (positive for convex converging lens, negative for concave diverging lens).`,
    definitions: [
      { term: 'Refractive Index (n)', definition: 'Ratio of speed of light in vacuum (c) to speed of light in the medium (v): n = c / v.' },
      { term: 'Critical Angle (θ_c)', definition: 'Angle of incidence in a denser medium for which the refracted angle in the rarer medium equals 90°.' },
      { term: 'Power of a Lens (D)', definition: 'Reciprocal of focal length in meters (P = 1/f), measured in dioptres (D).' }
    ],
    short_questions: [
      { question: 'State two necessary conditions for Total Internal Reflection.', answer: '1) Light must travel from an optically denser to a rarer medium. 2) Angle of incidence must exceed the critical angle.', marks: '3' },
      { question: 'How is myopia (short-sightedness) corrected?', answer: 'By using spectacles fitted with a diverging (concave) lens of suitable focal length.', marks: '2' }
    ],
    long_questions: [
      { question: 'Explain dispersion of white light through a glass prism and describe the working of optical fibers.', answer: 'Different wavelengths refract by different angles (violet bends most, red least). Optical fibers trap laser pulses via repeated TIR inside a high-index glass core surrounded by lower-index cladding.', marks: '8' }
    ],
    formulas: [
      { name: 'Snell’s Law', expression: 'n₁ sin θ₁ = n₂ sin θ₂', variables: 'n = refractive index, θ = angle with normal' },
      { name: 'Lens Equation', expression: '1/f = 1/p + 1/q', variables: 'f = focal length, p = object distance, q = image distance' },
      { name: 'Magnification', expression: 'm = hᵢ / hₒ = q / p', variables: 'Ratio of image height to object height' }
    ],
    numericals: [
      {
        title: 'Convex Lens Image Distance',
        problem: 'An object is placed 30 cm in front of a convex lens of focal length 10 cm. Find the position and magnification of the image.',
        given: 'p = +30 cm, f = +10 cm',
        formula: '1/q = 1/f - 1/p',
        solution: '1/q = 1/10 - 1/30 = 2/30 = 1/15 ⇒ q = +15 cm (real, inverted). Magnification m = q/p = 15/30 = 0.5.',
        result: 'q = 15 cm (real), m = 0.5'
      }
    ],
    key_points: [
      'Critical angle of crown glass (n = 1.52) in air is ≈ 41.1°; diamond (n = 2.42) is ≈ 24.4°.',
      'Convex lenses correct hypermetropia (long-sightedness); concave lenses correct myopia.',
      'Endoscopes use bundles of optical fibers for medical imaging.'
    ],
    exam_questions: [
      'Derive or apply the thin lens formula for real and virtual image cases.',
      'Explain why diamond sparkles brilliantly using critical angle.'
    ],
    diagram_url: '/src/assets/images/diagram_physics_optics_1796380307874.jpg',
    diagram_caption: 'Prism light dispersion, incident/refracted rays, and electromagnetic wavelength spectrum'
  },
  {
    class_level: 'SSC-2',
    subject_name: 'Chemistry',
    chapter_number: 9,
    title: 'Chemical Equilibrium & Law of Mass Action',
    overview: 'Reversible reactions, dynamic equilibrium, Law of Mass Action, derivation of Kc, units of Kc, and predicting reaction direction.',
    complete_notes: `In closed systems, reversible reactions proceed simultaneously in forward and reverse directions until their rates become equal.\n\n1. Dynamic Equilibrium\nAt equilibrium, macroscopic concentrations of reactants and products stay constant while forward and reverse reactions continue at identical rates (R_f = R_r).\n\n2. Law of Mass Action (Guldberg & Waage)\nThe rate at which a substance reacts is directly proportional to its active mass (molar concentration in mol/dm³). For aA + bB ⇌ cC + dD:\nKc = ([C]^c [D]^d) / ([A]^a [B]^b).\n\n3. Interpreting Kc & Reaction Quotient Qc\n• Large Kc (> 10³): Products dominate at equilibrium.\n• Small Kc (< 10⁻³): Reactants dominate.\n• If Qc < Kc, reaction shifts forward; if Qc > Kc, reaction shifts backward.`,
    definitions: [
      { term: 'Dynamic Equilibrium', definition: 'State of a reversible reaction where forward and reverse reaction rates are equal and concentrations remain constant.' },
      { term: 'Equilibrium Constant (Kc)', definition: 'Ratio of product molar concentrations to reactant molar concentrations, each raised to its stoichiometric coefficient, at constant temperature.' }
    ],
    short_questions: [
      { question: 'Why does Kc have no units for H₂(g) + I₂(g) ⇌ 2HI(g)?', answer: 'Because total moles of products (2) equal total moles of reactants (1+1=2), so (mol/dm³)² cancels out completely.', marks: '3' }
    ],
    long_questions: [
      { question: 'State Law of Mass Action and derive the expression for Kc for a general reversible reaction.', answer: 'Write R_f = k_f[A]^a[B]^b and R_r = k_r[C]^c[D]^d. At equilibrium R_f = R_r, yielding k_f/k_r = Kc = ([C]^c[D]^d)/([A]^a[B]^b).', marks: '8' }
    ],
    formulas: [
      { name: 'Equilibrium Constant', expression: 'Kc = [C]^c [D]^d / ([A]^a [B]^b)', variables: 'Square brackets denote molar concentration (mol·dm⁻³)' }
    ],
    numericals: [
      {
        title: 'Calculating Kc for Haber Process',
        problem: 'At equilibrium for N₂ + 3H₂ ⇌ 2NH₃, concentrations are [N₂]=0.5 M, [H₂]=0.5 M, [NH₃]=0.25 M. Find Kc.',
        given: '[N₂]=0.5, [H₂]=0.5, [NH₃]=0.25',
        formula: 'Kc = [NH₃]² / ([N₂][H₂]³)',
        solution: 'Kc = (0.25)² / (0.5 × 0.5³) = 0.0625 / 0.0625 = 1.0 mol⁻²·dm⁶.',
        result: 'Kc = 1.0 mol⁻²·dm⁶'
      }
    ],
    key_points: [
      'Kc depends only on temperature, not on initial concentrations or catalysts.',
      'A catalyst speeds up both forward and reverse rates equally, reaching equilibrium faster.'
    ],
    exam_questions: [
      'How do we predict the direction and extent of a chemical reaction using Qc and Kc?'
    ],
    diagram_url: null,
    diagram_caption: 'Forward vs reverse reaction rate convergence at dynamic equilibrium',
    diagram_svg_type: 'equilibrium'
  },
  {
    class_level: 'SSC-2',
    subject_name: 'Mathematics',
    chapter_number: 1,
    title: 'Quadratic Equations & Nature of Roots',
    overview: 'Standard form ax² + bx + c = 0, factorization, completing the square, quadratic formula, and discriminant analysis.',
    complete_notes: `A second-degree polynomial equation in one variable is written in standard form as ax² + bx + c = 0, where a ≠ 0.\n\n1. Solution Methods\n• Factorization: Split middle term bx into two terms whose product equals acx².\n• Completing the Square: Divide by a, isolate constant, and add (b/2a)² to both sides.\n• Quadratic Formula: x = (-b ± √(b² - 4ac)) / (2a).\n\n2. Discriminant (Δ = b² - 4ac)\n• Δ > 0 and perfect square → Real, rational, unequal roots.\n• Δ > 0 and not perfect square → Real, irrational, unequal roots.\n• Δ = 0 → Real, rational, equal roots.\n• Δ < 0 → Imaginary / complex conjugate roots.`,
    definitions: [
      { term: 'Discriminant', definition: 'Expression Δ = b² - 4ac determining the nature of roots of ax² + bx + c = 0.' },
      { term: 'Extraneous Root', definition: 'An apparent solution produced by squaring an equation that fails to satisfy the original equation.' }
    ],
    short_questions: [
      { question: 'Find sum and product of roots of 3x² - 7x + 12 = 0.', answer: 'Sum (α+β) = -b/a = 7/3. Product (αβ) = c/a = 12/3 = 4.', marks: '2' }
    ],
    long_questions: [
      { question: 'Derive the Quadratic Formula from ax² + bx + c = 0 using Completing the Square.', answer: 'Divide by a: x² + (b/a)x = -c/a. Add (b/2a)² to get (x + b/2a)² = (b² - 4ac)/(4a²). Take square root to obtain x = (-b ± √(b² - 4ac))/(2a).', marks: '8' }
    ],
    formulas: [
      { name: 'Quadratic Formula', expression: 'x = (-b ± √(b² - 4ac)) / 2a', variables: 'a ≠ 0' },
      { name: 'Vieta’s Relations', expression: 'α + β = -b/a,   αβ = c/a', variables: 'α, β are roots; new equation: x² - Sx + P = 0' }
    ],
    numericals: [
      {
        title: 'Discriminant & Roots Solver',
        problem: 'Solve 2x² - 5x + 2 = 0 using the quadratic formula.',
        given: 'a = 2, b = -5, c = 2',
        formula: 'x = (-b ± √(b² - 4ac)) / 2a',
        solution: 'Δ = (-5)² - 4(2)(2) = 25 - 16 = 9. x = (5 ± 3) / 4 ⇒ x = 2 or x = 1/2.',
        result: '{1/2, 2}'
      }
    ],
    key_points: [
      'Always verify solutions of radical equations by substituting back into the original equation.',
      'Cube roots of unity satisfy 1 + ω + ω² = 0 and ω³ = 1.'
    ],
    exam_questions: [
      'Find k if the roots of x² + 2(k+1)x + k² = 0 are equal.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'SSC-2',
    subject_name: 'Biology',
    chapter_number: 10,
    title: 'Gaseous Exchange & Respiratory Mechanism',
    overview: 'Stomata & lenticels in plants, human respiratory tract, alveoli gas exchange, breathing mechanics, and respiratory disorders.',
    complete_notes: `Cellular respiration requires continuous oxygen intake and carbon dioxide removal.\n\n1. Human Air Passageway\nNostrils (filtered & warmed) → Pharynx → Larynx (voice box) → Trachea (C-shaped cartilage rings) → Bronchi → Bronchioles → Alveoli (thin one-cell-thick sacs surrounded by capillaries).\n\n2. Breathing Mechanics\n• Inhalation (Active): External intercostal muscles contract lifting ribs upward/outward, diaphragm contracts and flattens, thoracic volume increases, pressure drops, air rushes in.\n• Exhalation (Passive): Muscles relax, ribs drop, diaphragm domes upward, thoracic volume decreases, pushing air out.`,
    definitions: [
      { term: 'Alveoli', definition: 'Microscopic grape-like air sacs in lungs providing huge surface area for O₂/CO₂ diffusion.' },
      { term: 'Bronchitis', definition: 'Inflammation of bronchi/bronchioles causing excess mucus and chronic cough.' }
    ],
    short_questions: [
      { question: 'Why does the trachea have C-shaped cartilaginous rings?', answer: 'To prevent the windpipe from collapsing during inhalation pressure drops while allowing esophagus expansion behind it.', marks: '2' }
    ],
    long_questions: [
      { question: 'Explain the mechanism of inhalation and exhalation in humans and list two effects of smoking on lungs.', answer: 'Detail ribcage & diaphragm pressure-volume shifts (Boyle’s law). Smoking damages cilia, deposits tar causing emphysema/lung cancer, and binds CO to hemoglobin.', marks: '8' }
    ],
    formulas: [
      { name: 'Boyle’s Breathing Law', expression: 'P₁V₁ = P₂V₂ (at constant T)', variables: 'Increasing thoracic volume lowers intrapulmonary pressure below atmospheric pressure' }
    ],
    numericals: [
      {
        title: 'Minute Ventilation Calculation',
        problem: 'If a resting student breathes 16 times per minute with a tidal volume of 500 mL, calculate minute ventilation in liters/min.',
        given: 'Rate = 16 breaths/min, Tidal Volume = 500 mL = 0.5 L',
        formula: 'Minute Ventilation = Rate × Tidal Volume',
        solution: '16 × 0.5 L = 8.0 L/min.',
        result: '8.0 L/min'
      }
    ],
    key_points: [
      'Inspired air contains 21% O₂ and 0.04% CO₂; expired air contains 16% O₂ and 4% CO₂.',
      'Diaphragm relaxation makes it dome-shaped during exhalation.'
    ],
    exam_questions: [
      'Compare inspired and expired air composition and explain emphysema symptoms.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'SSC-2',
    subject_name: 'Computer Science',
    chapter_number: 3,
    title: 'Conditional Logic & Loops in C Language',
    overview: 'if-else, switch-case, for/while/do-while loops, break/continue control flow, and structured C coding exercises.',
    complete_notes: `Control structures allow C programs to make decisions and repeat computational blocks efficiently.\n\n1. Selection Statements\n• if / else if / else: Evaluates Boolean expressions using relational (<, >, ==, !=) and logical (&&, ||, !) operators.\n• switch-case: Multi-way branching on integer or char expressions; requires break to prevent fall-through.\n\n2. Iteration (Loops)\n• for loop: Best when iteration count is known (initialization; condition; increment).\n• while loop: Entry-controlled loop testing condition before execution.\n• do-while loop: Exit-controlled loop guaranteed to execute at least once.`,
    definitions: [
      { term: 'Sentinel Value', definition: 'A special input value (e.g., -1) used to terminate an indefinite while loop.' },
      { term: 'Nested Loop', definition: 'A loop placed completely inside the body of another outer loop, commonly used for matrices and patterns.' }
    ],
    short_questions: [
      { question: 'Differentiate between = and == in C language.', answer: '= is the assignment operator storing a value into a variable; == is the relational equality operator comparing two expressions.', marks: '2' }
    ],
    long_questions: [
      { question: 'Compare while and do-while loops with syntax and a C program calculating factorial of N.', answer: 'while tests condition first (0 or more runs); do-while executes body then tests condition (1 or more runs). Include full C main() with scanf, loop, and printf.', marks: '8' }
    ],
    formulas: [
      { name: 'For Loop Syntax', expression: 'for (init; cond; step) { body; }', variables: 'Executes step after each iteration' }
    ],
    numericals: [
      {
        title: 'Loop Dry-Run Trace',
        problem: 'Find the output of: int s = 0; for(int i=1; i<=4; i++) s += i*2; printf("%d", s);',
        given: 'i iterates 1, 2, 3, 4',
        formula: 's = 2 + 4 + 6 + 8',
        solution: 'i=1→s=2, i=2→s=6, i=3→s=12, i=4→s=20.',
        result: '20'
      }
    ],
    key_points: [
      'Always end C statements with semicolons; do-while requires a semicolon after while(cond);.',
      'Forgetting break inside switch causes unintended fall-through.'
    ],
    exam_questions: [
      'Write a C program to print the multiplication table of a number entered by the user.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'SSC-2',
    subject_name: 'English',
    chapter_number: 2,
    title: 'Synthesis, Narration & Idiomatic Expression',
    overview: 'Direct-to-indirect speech conversion, complex/compound sentence synthesis, and commonly confused pairs of words.',
    complete_notes: `SSC Part 2 English builds fluency in transforming sentence voice and narration while distinguishing nuanced homophones.\n\n1. Narration Mastery\nConvert imperative sentences using reporting verbs like ordered, requested, advised, or forbade + to-infinitive. Convert exclamatory sentences using exclaimed with joy/sorrow/wonder.\n\n2. Pairs of Words\nMemorize subtle distinctions: Affect (verb: to influence) vs. Effect (noun: result); Principal (head of school/main) vs. Principle (moral rule); Stationary (unmoving) vs. Stationery (writing materials).`,
    definitions: [
      { term: 'Complex Sentence', definition: 'A sentence containing one independent clause and at least one dependent (subordinate) clause.' }
    ],
    short_questions: [
      { question: 'Change into indirect speech: He said to me, "Please lend me your notes."', answer: 'He requested me to lend him my notes.', marks: '2' }
    ],
    long_questions: [
      { question: 'Use five high-frequency pairs of words in sentences demonstrating clear contrast in meaning.', answer: 'Provide clear contextual sentences for Affect/Effect, Accept/Except, Advice/Advise, Break/Brake, and Complement/Compliment.', marks: '8' }
    ],
    formulas: [
      { name: 'Imperative Indirect Pattern', expression: 'Subject + requested/ordered + Object + (not) to + V1', variables: 'Removes quotation marks and "please"' }
    ],
    numericals: [
      {
        title: 'Tense Backshift Check',
        problem: 'Convert: She said, "I finished my homework yesterday."',
        given: 'Past Simple ("finished") + "yesterday"',
        formula: 'Past Simple → Past Perfect; yesterday → the previous day',
        solution: 'She said that she had finished her homework the previous day.',
        result: 'Accurate Past Perfect backshift'
      }
    ],
    key_points: [
      'Advice is a noun; Advise is a verb.',
      'Practice is a noun; Practise is a verb (British/Board convention).'
    ],
    exam_questions: [
      'Convert ten direct speech sentences covering statements, questions, and commands.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'SSC-2',
    subject_name: 'Urdu',
    chapter_number: 2,
    title: 'Poetic Devices, Essay Structure & Literary Idioms',
    overview: 'English-medium study notes on poetic imagery, formal Urdu essay organization, letter conventions, and classical idioms.',
    complete_notes: `In SSC Part 2, examiners reward analytical appreciation of literary imagery (Tashbeeh, Istiara, Talmih) alongside clean formal essay structure.\n\n1. Talmih (Historical Allusion)\nA single word or phrase evoking a famous historical, Quranic, or literary event (e.g., referencing Musa’s staff or Karbala) to pack deep cultural meaning into one couplet.\n\n2. Formal Essay Composition\nOrganize essays into Introduction (with proverb or verse), 3–4 thematic body paragraphs, and a decisive conclusion.`,
    definitions: [
      { term: 'Talmih (Allusion)', definition: 'Reference to a well-known historical or religious event within poetry or prose.' }
    ],
    short_questions: [
      { question: 'What makes a Ghazal couplet self-contained?', answer: 'Each couplet conveys a complete independent thought or emotion without needing surrounding couplets.', marks: '2' }
    ],
    long_questions: [
      { question: 'Outline how to structure a high-scoring literary appreciation of a Ghazal.', answer: 'Identify poet, clarify literal meaning, unpack metaphors/allusions, link to universal human experience.', marks: '8' }
    ],
    formulas: [
      { name: 'Literary Analysis Triad', expression: 'Literal Meaning + Poetic Device + Universal Message', variables: 'Ensures full marks in Tashreeh' }
    ],
    numericals: [
      {
        title: 'Device Identification Practice',
        problem: 'Identify the device when a poet mentions "Fire of Nimrod" inside a single line.',
        given: 'Historical reference condensed into two words',
        formula: 'Historical/Quranic reference = Talmih',
        solution: 'It is an example of Talmih (Allusion).',
        result: 'Talmih'
      }
    ],
    key_points: [
      'Never mix up the author of a prose lesson when writing Khulasa (summary).'
    ],
    exam_questions: [
      'Explain the difference between Tashbeeh, Istiara, and Talmih.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'SSC-2',
    subject_name: 'Pakistan Studies',
    chapter_number: 2,
    title: '1973 Constitution, Foreign Policy & Economy',
    overview: 'Salient features of the 1973 Constitution, foreign policy principles, agricultural/industrial sectors, and regional cooperation.',
    complete_notes: `Adopted unanimously on 14 August 1973, the Constitution of Pakistan establishes a federal parliamentary democracy.\n\n1. Salient Features of the 1973 Constitution\n• Written & Federal: Divides legislative authority between Federation and four Provinces via bicameral Parliament (National Assembly & Senate).\n• Islamic Republic: Objectives Resolution forms a substantive part (Article 2A); laws must conform to Quran and Sunnah.\n• Fundamental Rights: Guarantees freedom of speech, equality, movement, and fair trial.\n\n2. Foreign Policy Pillars\nPeaceful coexistence, non-interference, support for Kashmir self-determination, friendship with China, Muslim world solidarity (OIC), and regional connectivity.`,
    definitions: [
      { term: 'Bicameral Legislature', definition: 'Parliament consisting of two houses: Lower House (National Assembly) and Upper House (Senate).' }
    ],
    short_questions: [
      { question: 'Why was the Senate created in the 1973 Constitution?', answer: 'To ensure equal provincial representation regardless of population size.', marks: '3' }
    ],
    long_questions: [
      { question: 'Describe six salient features of the 1973 Constitution of Pakistan.', answer: 'Discuss Written/Rigid nature, Parliamentary system, Federalism, Fundamental Rights, Independent Judiciary, and Islamic provisions.', marks: '8' }
    ],
    formulas: [
      { name: 'Parliament Structure', expression: 'Majlis-e-Shoora = President + National Assembly + Senate', variables: 'Article 50 constitutional composition' }
    ],
    numericals: [
      {
        title: 'Constitutional Timeline Check',
        problem: 'Identify the years of Pakistan’s three Constitutions.',
        given: '1956, 1962, 1973',
        formula: 'Match system type to year',
        solution: '1956 (Parliamentary), 1962 (Presidential), 1973 (Federal Parliamentary).',
        result: '1956, 1962, 1973'
      }
    ],
    key_points: [
      'Urdu is the national language under Article 251.',
      'A 2/3rd majority of total membership of both Houses is required for constitutional amendment.'
    ],
    exam_questions: [
      'Explain the basic principles of Pakistan’s foreign policy.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'SSC-2',
    subject_name: 'Islamic Studies',
    chapter_number: 2,
    title: 'Family Ethics, Justice & Social Responsibility',
    overview: 'Rights of parents, spouses, and neighbors, economic honesty, prohibition of usury/hoarding, and community welfare.',
    complete_notes: `SSC Part 2 Islamic Studies translates Quranic guidance into everyday family harmony and economic integrity.\n\n1. Family & Community Cohesion\nIslam commands ihsan (excellence and kindness) toward parents, mutual compassion between spouses, and respect for neighbors regardless of faith.\n\n2. Economic Morality\nProhibits hoarding, fraud in weights and measures, bribery, and exploitation; promotes Zakat, Sadaqah, and transparent contracts.`,
    definitions: [
      { term: 'Ihsan', definition: 'Doing good with excellence, sincerity, and generosity beyond minimal obligation.' }
    ],
    short_questions: [
      { question: 'Why does Islam forbid hoarding and adulteration?', answer: 'They artificially inflate prices, harm vulnerable consumers, and violate market fairness.', marks: '2' }
    ],
    long_questions: [
      { question: 'Discuss the role of Zakat and mutual solidarity in reducing poverty.', answer: 'Explain Zakat as an obligatory 2.5% annual wealth purification distributed across eight Quranic categories to circulate capital.', marks: '8' }
    ],
    formulas: [
      { name: 'Standard Zakat Rate on Savings', expression: 'Zakat = 2.5% of eligible annual wealth (1/40)', variables: 'Subject to Nisab threshold held for one lunar year' }
    ],
    numericals: [
      {
        title: 'Zakat Calculation Exercise',
        problem: 'Calculate Zakat due on eligible savings of PKR 400,000 held for one full lunar year.',
        given: 'Wealth = 400,000, Rate = 2.5%',
        formula: 'Zakat = Wealth × 0.025',
        solution: '400,000 × 0.025 = 10,000.',
        result: 'PKR 10,000'
      }
    ],
    key_points: [
      'Respecting parents is linked directly after worship of Allah in the Quran.'
    ],
    exam_questions: [
      'Write a note on the rights of neighbors in light of Prophetic Hadith.'
    ],
    diagram_url: null,
    diagram_caption: null
  },

  // ================= HSS PART 1 =================
  {
    class_level: 'HSS-1',
    subject_name: 'Physics',
    chapter_number: 3,
    title: 'Motion, Force & Projectile Dynamics',
    overview: 'Momentum & impulse, conservation of linear momentum, elastic vs. inelastic collisions, and 2D projectile motion derivations.',
    complete_notes: `HSS Part 1 deepens Newtonian mechanics into two-dimensional kinematics and collision conservation laws.\n\n1. Impulse & Momentum Conservation\nImpulse J = F × Δt = Δp. In an isolated system with zero net external force, total linear momentum before collision equals total momentum after collision: m₁v₁ + m₂v₂ = m₁v₁’ + m₂v₂’.\n\n2. Projectile Motion\nMotion under constant downward gravity (a_y = -g) and zero horizontal acceleration (a_x = 0). Horizontal velocity v_x = v_i cos θ remains constant while vertical velocity v_y = v_i sin θ - gt varies linearly.\n• Time of Flight: T = 2 v_i sin θ / g\n• Maximum Height: H = (v_i² sin² θ) / (2g)\n• Horizontal Range: R = (v_i² sin 2θ) / g (Maximum at θ = 45°).`,
    definitions: [
      { term: 'Impulse', definition: 'Product of average force and brief contact duration, equal to total change in linear momentum (J = Δp).' },
      { term: 'Elastic Collision', definition: 'Collision in which both linear momentum and total kinetic energy are conserved.' },
      { term: 'Projectile', definition: 'An object launched into two-dimensional motion under gravity alone (ignoring air drag).' }
    ],
    short_questions: [
      { question: 'At what launch angles do two projectiles with equal speed achieve the same horizontal range?', answer: 'Complementary angles θ and (90° - θ), e.g., 30° and 60°, because sin 2(90°-θ) = sin(180°-2θ) = sin 2θ.', marks: '3' }
    ],
    long_questions: [
      { question: 'Derive expressions for Maximum Height, Time of Flight, and Horizontal Range of a projectile launched at angle θ.', answer: 'Split v_i into v_i cos θ and v_i sin θ. Set v_fy = 0 at peak for t_up = v_i sin θ / g ⇒ T = 2t_up. Use 2(-g)H = 0 - (v_i sin θ)² for H. Multiply R = (v_i cos θ) × T and apply 2 sin θ cos θ = sin 2θ.', marks: '10' }
    ],
    formulas: [
      { name: 'Projectile Range', expression: 'R = (v_i² sin 2θ) / g', variables: 'R_max = v_i² / g at θ = 45°' },
      { name: 'Maximum Height', expression: 'H = (v_i² sin² θ) / 2g', variables: 'Peak vertical displacement' },
      { name: 'Elastic 1D Collision', expression: 'v₁ - v₂ = -(v₁’ - v₂’)', variables: 'Relative speed of approach equals relative speed of separation' }
    ],
    numericals: [
      {
        title: 'Ballistic Projectile Range & Height',
        problem: 'A football is kicked at 20 m/s at 30° above horizontal (g = 9.8 m/s²). Find maximum height and horizontal range.',
        given: 'v_i = 20 m/s, θ = 30°, g = 9.8 m/s²',
        formula: 'H = (v_i² sin²θ)/(2g); R = (v_i² sin 2θ)/g',
        solution: 'H = (400 × 0.25) / 19.6 = 5.10 m. R = (400 × sin 60°) / 9.8 = (400 × 0.866) / 9.8 = 35.35 m.',
        result: 'H = 5.10 m, R = 35.35 m'
      }
    ],
    key_points: [
      'Trajectory of a projectile in uniform gravity is a parabola.',
      'At peak height, vertical velocity is zero while horizontal velocity remains v_i cos θ.'
    ],
    exam_questions: [
      'Show that for elastic collision of equal masses, the bodies exchange velocities.'
    ],
    diagram_url: null,
    diagram_caption: 'Parabolic projectile trajectory showing horizontal and vertical velocity components',
    diagram_svg_type: 'projectile'
  },
  {
    class_level: 'HSS-1',
    subject_name: 'Chemistry',
    chapter_number: 6,
    title: 'Chemical Bonding & Hybridization',
    overview: 'Ionic, covalent, and coordinate covalent bonds, VSEPR geometry, Valence Bond Theory, sigma/pi bonds, and sp³/sp²/sp hybridization.',
    complete_notes: `Atoms combine to attain lower potential energy and stable valence configurations.\n\n1. VSEPR Theory (Valence Shell Electron Pair Repulsion)\nElectron pairs around a central atom arrange themselves as far apart as possible to minimize repulsion: Lone pair–Lone pair > Lone pair–Bond pair > Bond pair–Bond pair. Thus CH₄ is tetrahedral (109.5°), NH₃ is trigonal pyramidal (107.5°), and H₂O is bent (104.5°).\n\n2. Hybridization\n• sp³ (1 s + 3 p): Four equivalent orbitals at 109.5° (e.g., Methane, Diamond).\n• sp² (1 s + 2 p): Three planar orbitals at 120° plus one unhybridized p-orbital forming a pi bond (e.g., Ethene, Benzene).\n• sp (1 s + 1 p): Two linear orbitals at 180° plus two pi bonds (e.g., Ethyne).`,
    definitions: [
      { term: 'Sigma (σ) Bond', definition: 'Strong covalent bond formed by head-on overlap of atomic orbitals along the internuclear axis.' },
      { term: 'Pi (π) Bond', definition: 'Covalent bond formed by sideways (parallel) overlap of unhybridized p-orbitals above and below the bond axis.' }
    ],
    short_questions: [
      { question: 'Why is the H–O–H bond angle in water 104.5° instead of 109.5°?', answer: 'Oxygen has two lone pairs whose stronger mutual repulsion compresses the two O–H bonding pairs inward from 109.5° to 104.5°.', marks: '3' }
    ],
    long_questions: [
      { question: 'Explain sp³, sp², and sp hybridization with orbital geometry and bond angles in CH₄, C₂H₄, and C₂H₂.', answer: 'Detail promotion of 2s electron in carbon, orbital mixing ratios, sigma frameworks, and unhybridized p-orbital pi overlaps.', marks: '10' }
    ],
    formulas: [
      { name: 'Bond Order (MO Theory)', expression: 'BO = (N_b - N_a) / 2', variables: 'N_b = bonding electrons, N_a = antibonding electrons' }
    ],
    numericals: [
      {
        title: 'Molecular Orbital Bond Order of O₂',
        problem: 'Calculate the bond order of O₂ (16 electrons: 10 bonding, 6 antibonding).',
        given: 'N_b = 10, N_a = 6',
        formula: 'BO = (N_b - N_a) / 2',
        solution: 'BO = (10 - 6) / 2 = 2 (double bond; two unpaired π* electrons make O₂ paramagnetic).',
        result: 'Bond Order = 2'
      }
    ],
    key_points: [
      'A single bond has 1σ; double bond has 1σ + 1π; triple bond has 1σ + 2π.',
      'Sigma bonds permit free rotation; pi bonds restrict rotation around the C=C axis.'
    ],
    exam_questions: [
      'Why is O₂ paramagnetic according to Molecular Orbital Theory?'
    ],
    diagram_url: '/src/assets/images/diagram_chemistry_atomic_1796380308604.jpg',
    diagram_caption: 'sp³ Hybridization, Sigma/Pi Bonding, and Carbon Tetrahedral Geometry'
  },
  {
    class_level: 'HSS-1',
    subject_name: 'Mathematics',
    chapter_number: 9,
    title: 'Fundamentals of Trigonometry & Identities',
    overview: 'Radian vs. degree measure, arc length s = rθ, fundamental trigonometric identities, allied angles, and sum/difference formulas.',
    complete_notes: `Trigonometry bridges angular measurement, circular geometry, and oscillatory functions.\n\n1. Angular Units & Arc Length\n180° = π radians ⇒ 1 rad ≈ 57.296°. For a circle of radius r, arc length s = rθ and sector area A = ½ r²θ (with θ strictly in radians).\n\n2. Fundamental Identities\n• sin²θ + cos²θ = 1\n• 1 + tan²θ = sec²θ\n• 1 + cot²θ = csc²θ\n\n3. Compound Angle Identities\n• cos(α - β) = cos α cos β + sin α sin β\n• sin(α + β) = sin α cos β + cos α sin β\n• tan(α + β) = (tan α + tan β) / (1 - tan α tan β)`,
    definitions: [
      { term: 'Radian', definition: 'Angle subtended at the center of a circle by an arc equal in length to the circle’s radius.' }
    ],
    short_questions: [
      { question: 'In which quadrant does θ lie if sin θ < 0 and cos θ > 0?', answer: 'Quadrant IV (since cosine/secant are positive and sine/tangent are negative in Q-IV).', marks: '2' }
    ],
    long_questions: [
      { question: 'Prove cos(α - β) = cos α cos β + sin α sin β using the unit circle.', answer: 'Place P(cos α, sin α) and Q(cos β, sin β) on unit circle; equate chord PQ² to chord RS² at angle (α - β) using distance formula.', marks: '10' }
    ],
    formulas: [
      { name: 'Arc Length & Sector Area', expression: 's = r θ,   A = ½ r² θ', variables: 'θ must be in radians' },
      { name: 'Double Angle Identities', expression: 'sin 2θ = 2 sin θ cos θ,   cos 2θ = cos²θ - sin²θ', variables: 'Derived from compound angle formulas' }
    ],
    numericals: [
      {
        title: 'Sector Arc Length & Area',
        problem: 'Find the arc length and sector area of a circle of radius 14 cm subtending an angle of 60° (use π = 22/7).',
        given: 'r = 14 cm, θ = 60° = π/3 rad',
        formula: 's = rθ, A = ½r²θ',
        solution: 's = 14 × (π/3) ≈ 14.67 cm. A = ½ × 196 × (π/3) ≈ 102.67 cm².',
        result: 's = 14.67 cm, A = 102.67 cm²'
      }
    ],
    key_points: [
      'ASTC Quadrant Rule: All (Q1), Sine (Q2), Tangent (Q3), Cosine (Q4).',
      'Always convert degrees to radians before using s = rθ.'
    ],
    exam_questions: [
      'Prove (1 - sin θ)/(1 + sin θ) = (sec θ - tan θ)².'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'HSS-1',
    subject_name: 'Biology',
    chapter_number: 11,
    title: 'Bioenergetics: Photosynthesis & Cellular Respiration',
    overview: 'Chlorophyll pigments, light-dependent Z-scheme, Calvin cycle (C3), glycolysis, Krebs cycle, and oxidative phosphorylation.',
    complete_notes: `Living cells capture solar energy in photosynthesis and release usable ATP energy via cellular respiration.\n\n1. Photosynthesis (6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂)\n• Light Reactions (Thylakoid Membranes): Photosystems II and I absorb light, split water (photolysis releasing O₂), and generate ATP and NADPH.\n• Dark Reactions / Calvin Cycle (Stroma): RuBisCO fixes CO₂ to RuBP, reducing 3-PGA to G3P using ATP and NADPH.\n\n2. Aerobic Cellular Respiration\n• Glycolysis (Cytosol): Breaks 1 glucose (6C) into 2 pyruvate (3C), netting 2 ATP and 2 NADH.\n• Krebs Cycle (Mitochondrial Matrix): Oxidizes acetyl-CoA, generating CO₂, NADH, FADH₂, and 2 ATP.\n• Electron Transport Chain (Inner Membrane Cristae): Chemiosmosis yields ~32–34 ATP (total ~36–38 ATP/glucose).`,
    definitions: [
      { term: 'Photophosphorylation', definition: 'Light-driven synthesis of ATP from ADP and inorganic phosphate inside chloroplasts.' },
      { term: 'Chemiosmosis', definition: 'ATP synthesis powered by proton (H⁺) flow down an electrochemical gradient through ATP synthase.' }
    ],
    short_questions: [
      { question: 'Where do glycolysis and the Krebs cycle occur inside a eukaryotic cell?', answer: 'Glycolysis occurs in the cytosol (anaerobic); the Krebs cycle occurs inside the mitochondrial matrix.', marks: '2' }
    ],
    long_questions: [
      { question: 'Explain the Light-Dependent Reactions (non-cyclic electron flow) and Calvin Cycle phases.', answer: 'Detail PS-II P680 excitation, photolysis, plastoquinone/cytochrome complex proton pumping, PS-I P700 reduction of NADP⁺ to NADPH, followed by carbon fixation, reduction, and RuBP regeneration.', marks: '10' }
    ],
    formulas: [
      { name: 'Photosynthesis Net Equation', expression: '6 CO₂ + 12 H₂O —(light, chlorophyll)→ C₆H₁₂O₆ + 6 O₂ + 6 H₂O', variables: 'O₂ released originates strictly from H₂O' }
    ],
    numericals: [
      {
        title: 'Net ATP Yield Accounting',
        problem: 'Compare net ATP produced from 1 molecule of glucose under anaerobic lactic acid fermentation vs aerobic respiration.',
        given: '1 Glucose (6C)',
        formula: 'Anaerobic = Glycolysis only; Aerobic = Glycolysis + Link + Krebs + ETC',
        solution: 'Anaerobic yields 2 net ATP. Aerobic yields 2 (glycolysis) + 2 (Krebs) + 32–34 (ETC) = 36–38 ATP.',
        result: '2 ATP vs 36–38 ATP'
      }
    ],
    key_points: [
      'Chlorophyll a is the primary reaction-center pigment; chlorophyll b and carotenoids are accessory pigments.',
      'Oxygen is the final electron acceptor in the mitochondrial electron transport chain, forming water.'
    ],
    exam_questions: [
      'Trace the fate of pyruvate under aerobic and anaerobic conditions.'
    ],
    diagram_url: '/src/assets/images/diagram_biology_cell_1796380309392.jpg',
    diagram_caption: 'Cellular organelles highlighting Mitochondria (respiration) and internal membranes'
  },
  {
    class_level: 'HSS-1',
    subject_name: 'Computer Science',
    chapter_number: 5,
    title: 'Computer Architecture & OSI Networking Model',
    overview: 'Von Neumann architecture, CPU registers & buses, cache/RAM hierarchy, fetch-decode-execute cycle, and 7-layer OSI model.',
    complete_notes: `Modern computers implement the stored-program Von Neumann architecture where instructions and data share memory.\n\n1. CPU Components & System Buses\n• ALU (Arithmetic Logic Unit): Executes arithmetic and bitwise comparisons.\n• CU (Control Unit): Coordinates instruction fetching and timing signals.\n• Registers: High-speed internal storage (PC, MAR, MDR, IR, Accumulator).\n• Buses: Data Bus (bidirectional), Address Bus (unidirectional), Control Bus.\n\n2. Seven-Layer OSI Model\n7. Application (HTTP, SMTP) → 6. Presentation (Encryption/Compression) → 5. Session → 4. Transport (TCP/UDP) → 3. Network (IP Routing) → 2. Data Link (MAC Frames/Switches) → 1. Physical (Cables/Signals).`,
    definitions: [
      { term: 'Program Counter (PC)', definition: 'Special-purpose CPU register holding the memory address of the next instruction to be fetched.' },
      { term: 'Cache Memory', definition: 'Ultra-fast SRAM positioned between CPU and main DRAM to store frequently accessed instructions.' }
    ],
    short_questions: [
      { question: 'Differentiate between RAM and ROM.', answer: 'RAM is volatile read/write working memory erased on power loss; ROM is non-volatile read-only memory storing boot firmware (BIOS/UEFI).', marks: '3' }
    ],
    long_questions: [
      { question: 'Explain the Fetch-Decode-Execute machine cycle and describe the functions of the seven OSI layers.', answer: 'Walk through PC → MAR → Memory → MDR → IR → CU decode → ALU execute. List all 7 OSI layers from Physical up to Application with protocols.', marks: '10' }
    ],
    formulas: [
      { name: 'Addressable Memory Space', expression: 'Max Addresses = 2^w', variables: 'w = width of Address Bus in bits (e.g., 32-bit addresses 4 GB)' }
    ],
    numericals: [
      {
        title: 'Address Bus Capacity',
        problem: 'How many distinct memory locations can a CPU access if it has a 16-bit address bus?',
        given: 'w = 16 bits',
        formula: 'Locations = 2^16',
        solution: '2^16 = 65,536 bytes = 64 KB.',
        result: '64 KB (65,536 locations)'
      }
    ],
    key_points: [
      'TCP guarantees reliable ordered delivery; UDP favors low-latency streaming.',
      'Routers operate at Layer 3 (Network); Switches operate at Layer 2 (Data Link).'
    ],
    exam_questions: [
      'Explain the difference between Data Bus, Address Bus, and Control Bus.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'HSS-1',
    subject_name: 'Statistics',
    chapter_number: 3,
    title: 'Measures of Central Tendency & Dispersion',
    overview: 'Arithmetic mean, median, mode, geometric & harmonic means, variance, standard deviation, and coefficient of variation.',
    complete_notes: `Descriptive statistics summarizes large datasets using a single representative center value and a measure of spread.\n\n1. Central Tendency\n• Arithmetic Mean (x̄): Sum of values divided by count; sensitive to extreme outliers.\n• Median: Middle value of ordered data; robust against skewness.\n• Mode: Most frequently occurring observation.\n\n2. Measures of Dispersion\nVariance (s²) averages squared deviations from the mean; Standard Deviation (s) restores original data units. Coefficient of Variation (CV = (s / x̄) × 100%) compares relative consistency across datasets with different units.`,
    definitions: [
      { term: 'Standard Deviation', definition: 'Positive square root of the arithmetic mean of squared deviations from the mean.' },
      { term: 'Coefficient of Variation', definition: 'Dimensionless percentage ratio of standard deviation to arithmetic mean used to compare variability.' }
    ],
    short_questions: [
      { question: 'What is the empirical relationship between Mean, Median, and Mode for moderately skewed distributions?', answer: 'Mode ≈ 3(Median) - 2(Mean).', marks: '2' }
    ],
    long_questions: [
      { question: 'Distinguish between absolute and relative measures of dispersion with formulas and applications.', answer: 'Absolute (Range, Quartile Deviation, Variance, SD) share data units; Relative (Coefficient of Range, CV) are unit-free ratios for comparing disparate datasets.', marks: '8' }
    ],
    formulas: [
      { name: 'Population/Sample Variance', expression: 's² = Σ(xᵢ - x̄)² / n', variables: 'Computational form: (Σx² / n) - (Σx / n)²' },
      { name: 'Coefficient of Variation', expression: 'CV = (s / x̄) × 100%', variables: 'Lower CV indicates higher consistency' }
    ],
    numericals: [
      {
        title: 'Mean & Standard Deviation Calculation',
        problem: 'Find the arithmetic mean and standard deviation of scores: 4, 6, 8, 10, 12.',
        given: 'n = 5, x = {4, 6, 8, 10, 12}',
        formula: 'x̄ = Σx/n; s = √[Σ(x-x̄)²/n]',
        solution: 'x̄ = 40/5 = 8. Deviations squared: (-4)²+(-2)²+0²+2²+4² = 16+4+0+4+16 = 40. s² = 40/5 = 8 ⇒ s = √8 ≈ 2.83.',
        result: 'Mean = 8, SD = 2.83'
      }
    ],
    key_points: [
      'Sum of deviations from the arithmetic mean is always zero: Σ(x - x̄) = 0.',
      'Sum of squared deviations is minimum when taken from the arithmetic mean.'
    ],
    exam_questions: [
      'Compare two stocks’ volatility using Coefficient of Variation.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'HSS-1',
    subject_name: 'Economics',
    chapter_number: 2,
    title: 'Consumer Utility, Demand & Elasticity',
    overview: 'Law of Diminishing Marginal Utility, Law of Demand, price elasticity of demand (Ed), and shifts vs. movements along demand curve.',
    complete_notes: `Microeconomics examines how households allocate limited income across competing goods to maximize satisfaction.\n\n1. Law of Diminishing Marginal Utility\nAs a consumer consumes successive identical units of a commodity within a fixed period, total utility rises at a diminishing rate while marginal utility (MU = ΔTU / ΔQ) continuously declines.\n\n2. Law of Demand & Elasticity\nCeteris paribus, quantity demanded varies inversely with price. Price Elasticity of Demand measures responsiveness: Ed = (% ΔQ) / (% ΔP).\n• |Ed| > 1: Elastic (luxuries)\n• |Ed| < 1: Inelastic (necessities like insulin, salt)\n• |Ed| = 1: Unitary elastic.`,
    definitions: [
      { term: 'Marginal Utility (MU)', definition: 'Additional satisfaction derived from consuming one more unit of a good or service.' },
      { term: 'Price Elasticity of Demand', definition: 'Percentage change in quantity demanded divided by percentage change in price.' }
    ],
    short_questions: [
      { question: 'Distinguish between movement along a demand curve and shift of a demand curve.', answer: 'A change in the good’s own price causes movement along the curve (expansion/contraction); changes in income, tastes, or related prices shift the entire curve.', marks: '3' }
    ],
    long_questions: [
      { question: 'State and illustrate the Law of Diminishing Marginal Utility with a schedule, diagram, and exceptions.', answer: 'Build 6-unit schedule showing TU peaking when MU = 0 and falling when MU < 0; list assumptions (homogeneous units, continuous consumption, rational consumer).', marks: '10' }
    ],
    formulas: [
      { name: 'Point Price Elasticity', expression: 'Ed = (ΔQ / ΔP) × (P / Q)', variables: 'Usually negative due to inverse demand slope' },
      { name: 'Consumer Equilibrium', expression: 'MUₓ / Pₓ = MUᵧ / Pᵧ', variables: 'Equi-marginal utility condition' }
    ],
    numericals: [
      {
        title: 'Price Elasticity Calculation',
        problem: 'When price of notebooks rises from $10 to $12, weekly demand falls from 100 to 70 units. Compute Ed.',
        given: 'P₁=10, P₂=12 (ΔP=+2), Q₁=100, Q₂=70 (ΔQ=-30)',
        formula: 'Ed = (ΔQ / ΔP) × (P₁ / Q₁)',
        solution: 'Ed = (-30 / 2) × (10 / 100) = -15 × 0.1 = -1.5 (|Ed| = 1.5 > 1, Elastic).',
        result: 'Ed = -1.5 (Elastic)'
      }
    ],
    key_points: [
      'When MU = 0, Total Utility is at its maximum.',
      'Availability of close substitutes increases price elasticity of demand.'
    ],
    exam_questions: [
      'Explain Total Outlay method for measuring price elasticity of demand.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'HSS-1',
    subject_name: 'English',
    chapter_number: 1,
    title: 'Short Story Craft, Précis & Formal Letters',
    overview: 'Plot arc, characterization, irony, précis rules, and formal official letters for HSS Part 1.',
    complete_notes: `HSS Part 1 English sharpens critical literary interpretation alongside disciplined academic précis writing.\n\n1. Elements of Short Fiction\nEvery narrative progresses from Exposition → Rising Action → Climax → Falling Action → Resolution. Recognize dramatic, situational, and verbal irony.\n\n2. Précis & Stanza Reference\nAlways explain poetic lines using Reference (poem & poet), Context (thematic setting), and Explanation (literal + symbolic significance).`,
    definitions: [
      { term: 'Situational Irony', definition: 'Literary contrast between what characters or readers expect to happen and what actually occurs.' }
    ],
    short_questions: [
      { question: 'What is the climax of a short story?', answer: 'The turning point of highest narrative tension where the central conflict reaches a decisive shift.', marks: '2' }
    ],
    long_questions: [
      { question: 'Outline the rules of a formal précis and explain common pitfalls to avoid.', answer: 'Stick strictly to 1/3 word count, avoid personal commentary, preserve author’s tone in indirect past tense, and craft a concise title.', marks: '8' }
    ],
    formulas: [
      { name: 'Stanza Scoring Framework', expression: 'Reference + Context + Paraphrase + Poetic Imagery', variables: 'Standard HSS stanza scoring structure' }
    ],
    numericals: [
      {
        title: 'Sentence Tightening Drill',
        problem: 'Replace wordy clause: "In view of the fact that the electricity failed, the lab test was postponed."',
        given: '15 words',
        formula: 'Convert prepositional verbosity to subordinating conjunction',
        solution: 'Because the electricity failed, the lab test was postponed. (9 words)',
        result: '40% cleaner academic prose'
      }
    ],
    key_points: [
      'Avoid contractions (don’t, can’t) in formal letters and essays.'
    ],
    exam_questions: [
      'Explain the difference between theme and plot in literary prose.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'HSS-1',
    subject_name: 'Urdu',
    chapter_number: 1,
    title: 'Classical Prose Genres & Rhetoric (English Guide)',
    overview: 'Evolution of Dastan, Inshaiya, Safarnama, and Ghazal meters explained clearly in English for HSS Part 1.',
    complete_notes: `HSS Part 1 Urdu surveys foundational prose genres and classical rhetoric.\n\n1. Key Prose Genres\n• Dastan: Extended romantic/heroic narrative rich in imagination and ornate diction.\n• Inshaiya: Light, reflective personal essay blending humor with philosophical insight.\n• Safarnama: Literary travelogue uniting observation, culture, and historical memory.\n\n2. Poetic Craft\nAnalyze San’at-e-Tazad (antithesis/contrasting pairs like night/day) and Husn-e-Taleel (imaginative poetic causation).`,
    definitions: [
      { term: 'San’at-e-Tazad', definition: 'Rhetorical pairing of opposite concepts (e.g., light and darkness) within a single poetic line for emphasis.' }
    ],
    short_questions: [
      { question: 'What distinguishes an Inshaiya from an academic article?', answer: 'An Inshaiya offers personal, witty, conversational reflection without rigid scholarly formality.', marks: '3' }
    ],
    long_questions: [
      { question: 'Explain the essential traits of classical Ghazal poetry and how to structure an HSS Tashreeh.', answer: 'Detail symbolic vocabulary, structural unity of individual couplets, contextual background, and critical evaluation.', marks: '8' }
    ],
    formulas: [
      { name: 'Essay Coherence Rule', expression: 'Thesis → Chronological/Thematic Body → Reflective Synthesis', variables: 'Applies to literary criticism essays' }
    ],
    numericals: [
      {
        title: 'Rhetoric Matching Check',
        problem: 'Identify the poetic device in contrasting "autumn" and "spring" within one couplet.',
        given: 'Opposing seasonal imagery',
        formula: 'Opposite pairs = Tazad',
        solution: 'San’at-e-Tazad (Antithesis).',
        result: 'Tazad'
      }
    ],
    key_points: [
      'Always cite exact genre characteristics when summarizing an author’s style.'
    ],
    exam_questions: [
      'Compare Dastan and modern short story (Afsana) in narrative structure.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'HSS-1',
    subject_name: 'Pakistan Studies',
    chapter_number: 1,
    title: 'Constitutional Evolution & Federal Structure',
    overview: 'Objectives Resolution 1949, 1956 & 1962 Constitutions, 1973 Federalism, and 18th Amendment provincial autonomy.',
    complete_notes: `Pakistan’s constitutional history reflects ongoing efforts to balance strong federal unity with provincial autonomy.\n\n1. Objectives Resolution (12 March 1949)\nProclaimed that sovereignty over the entire universe belongs to Allah Almighty, with state authority exercised by the people through chosen representatives within Islamic principles of democracy, freedom, equality, and minority protection.\n\n2. From 1956 to the 18th Amendment (2010)\nThe 18th Constitutional Amendment abolished the Concurrent Legislative List, transferring education, health, and environment primarily to provinces and renaming NWFP as Khyber Pakhtunkhwa.`,
    definitions: [
      { term: 'Provincial Autonomy', definition: 'Constitutional authority enabling provincial legislatures and governments to manage regional subjects independently.' }
    ],
    short_questions: [
      { question: 'State two major outcomes of the 18th Constitutional Amendment (2010).', answer: '1) Abolition of Concurrent List empowering provinces. 2) Restored parliamentary supremacy and strengthened the Council of Common Interests.', marks: '3' }
    ],
    long_questions: [
      { question: 'Evaluate the significance of the Objectives Resolution 1949 in Pakistan’s constitutional framework.', answer: 'Explain its synthesis of Islamic ethical norms, parliamentary sovereignty, independent judiciary, and minority safeguards; incorporated under Article 2A.', marks: '8' }
    ],
    formulas: [
      { name: 'Constitutional Evolution', expression: '1949 Objectives Res. → 1956 → 1962 → 1973 → 18th Amendment (2010)', variables: 'Key constitutional milestones' }
    ],
    numericals: [
      {
        title: 'Legislative Structure Summary',
        problem: 'Identify which constitutional body resolves inter-provincial water and resource disputes.',
        given: 'Federal-provincial coordination body',
        formula: 'Article 153 institution',
        solution: 'Council of Common Interests (CCI).',
        result: 'CCI'
      }
    ],
    key_points: [
      'Objectives Resolution became a substantive part of the Constitution via Article 2A.'
    ],
    exam_questions: [
      'Compare the presidential 1962 Constitution with the parliamentary 1973 Constitution.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'HSS-1',
    subject_name: 'Islamic Studies',
    chapter_number: 1,
    title: 'Quranic Sciences, Sunnah & Islamic Ethics',
    overview: 'Revelation & compilation of the Quran, Hadith authentication, Makki vs. Madani Surahs, and human brotherhood.',
    complete_notes: `HSS Part 1 Islamic Studies explores the primary sources of Islamic jurisprudence and ethical philosophy.\n\n1. Compilation of the Holy Quran\nRevealed over 23 years; preserved both by memorization (Hifz) and written scribes under Prophetic supervision, compiled into a single bound Mushaf during the Caliphate of Abu Bakr (RA), and standardized under Uthman (RA).\n\n2. Makki vs. Madani Surahs\nMakki revelations emphasize Tawheed, Akhirah, and moral resilience; Madani revelations legislate community governance, contracts, inheritance, and civic justice.`,
    definitions: [
      { term: 'Wahi (Revelation)', definition: 'Divine guidance communicated by Allah to Prophets, culminating in the Holy Quran.' },
      { term: 'Sunnah', definition: 'Authentic sayings, actions, and tacit approvals of Prophet Muhammad (PBUH).' }
    ],
    short_questions: [
      { question: 'Who headed the compilation committee under Caliph Abu Bakr (RA)?', answer: 'Zayd ibn Thabit (RA), the chief scribe of revelation.', marks: '2' }
    ],
    long_questions: [
      { question: 'Explain the three stages of preservation and standardization of the Holy Quran.', answer: '1) Prophetic era (memorization + parchment scribes). 2) Abu Bakr (RA) compilation after Battle of Yamama. 3) Uthman (RA) standardized copies distributed across provinces.', marks: '8' }
    ],
    formulas: [
      { name: 'Primary Legal Sources', expression: 'Holy Quran → Authentic Sunnah → Ijma → Qiyas', variables: 'Hierarchy of Islamic jurisprudence' }
    ],
    numericals: [
      {
        title: 'Makki vs Madani Classification',
        problem: 'Identify whether a Surah addressing inheritance laws and state treaties is Makki or Madani.',
        given: 'Civic and legal legislation',
        formula: 'Social/legal legislation = Madani period',
        solution: 'Madani Surah (revealed after Hijrah to Madinah).',
        result: 'Madani'
      }
    ],
    key_points: [
      'Hadith scholars verified chains of narration (Isnad) and textual integrity (Matn).'
    ],
    exam_questions: [
      'Contrast the thematic focus of Makki and Madani Surahs.'
    ],
    diagram_url: null,
    diagram_caption: null
  },

  // ================= HSS PART 2 =================
  {
    class_level: 'HSS-2',
    subject_name: 'Physics',
    chapter_number: 19,
    title: 'Dawn of Modern Physics & Quantum Theory',
    overview: 'Blackbody radiation, Planck’s quantum hypothesis, photoelectric effect, Compton scattering, de Broglie matter waves, and uncertainty principle.',
    complete_notes: `Classical physics failed to explain blackbody spectra and instantaneous electron emission by light, ushering in Quantum Physics.\n\n1. Photoelectric Effect (Einstein, 1905)\nElectrons are ejected from a metal surface only when incident light frequency exceeds a threshold frequency f₀, regardless of intensity. Einstein proposed light travels in energy quanta (photons) of energy E = hf:\nhf = Φ + K_max = hf₀ + ½ m v_max².\n\n2. Wave-Particle Duality\nLouis de Broglie proposed all moving particles possess wavelength λ = h / p = h / (mv), confirmed experimentally by Davisson-Germer electron diffraction.\n\n3. Heisenberg Uncertainty Principle\nΔx · Δp ≥ ħ (or h / 4π): position and momentum cannot be simultaneously measured to arbitrary precision.`,
    definitions: [
      { term: 'Work Function (Φ)', definition: 'Minimum photon energy required to liberate an electron from a specific metal surface (Φ = hf₀).' },
      { term: 'Stopping Potential (V₀)', definition: 'Reverse retarding voltage sufficient to stop the fastest photoelectrons (eV₀ = K_max).' },
      { term: 'Compton Shift', definition: 'Increase in X-ray wavelength after elastic scattering off free electrons: Δλ = (h / m_e c)(1 - cos θ).' }
    ],
    short_questions: [
      { question: 'Why does increasing light intensity increase photocurrent but not maximum kinetic energy?', answer: 'Higher intensity means more photons per second (ejecting more electrons), whereas each electron’s maximum energy depends strictly on single-photon frequency (hf - Φ).', marks: '3' }
    ],
    long_questions: [
      { question: 'Explain Einstein’s Photoelectric Equation and show how it resolves three failures of classical wave theory.', answer: 'Explain threshold frequency f₀, instantaneous emission (< 10⁻⁹ s), and linear dependence of K_max on frequency f with slope h.', marks: '10' }
    ],
    formulas: [
      { name: 'Einstein Photoelectric Equation', expression: 'K_max = e V₀ = h f - Φ', variables: 'h = 6.626 × 10⁻³⁴ J·s, Φ = work function' },
      { name: 'de Broglie Wavelength', expression: 'λ = h / (m v)', variables: 'Links particle momentum to wave wavelength' }
    ],
    numericals: [
      {
        title: 'Photoelectric Kinetic Energy',
        problem: 'Light of photon energy 4.2 eV strikes sodium (work function Φ = 2.3 eV). Find maximum kinetic energy and stopping potential.',
        given: 'hf = 4.2 eV, Φ = 2.3 eV',
        formula: 'K_max = hf - Φ; V₀ = K_max / e',
        solution: 'K_max = 4.2 - 2.3 = 1.9 eV. Stopping potential V₀ = 1.9 Volts.',
        result: 'K_max = 1.9 eV, V₀ = 1.9 V'
      }
    ],
    key_points: [
      '1 eV = 1.602 × 10⁻¹⁹ Joules.',
      'Compton wavelength of electron h/(m_e c) = 2.43 × 10⁻¹² m.'
    ],
    exam_questions: [
      'Derive Compton wavelength shift equation or explain Davisson-Germer experiment.'
    ],
    diagram_url: '/src/assets/images/diagram_physics_optics_1796380307874.jpg',
    diagram_caption: 'Electromagnetic spectrum frequency/wavelength scale governing quantum photon energy'
  },
  {
    class_level: 'HSS-2',
    subject_name: 'Chemistry',
    chapter_number: 9,
    title: 'Aromatic Hydrocarbons & Benzene Chemistry',
    overview: 'Kekulé vs. delocalized molecular orbital structure of benzene, resonance energy, electrophilic substitution, and ortho/para/meta orientation.',
    complete_notes: `Benzene (C₆H₆) is the parent aromatic hydrocarbon exhibiting remarkable thermodynamic stability despite high unsaturation.\n\n1. Structure & Resonance\nAll six carbons are sp² hybridized in a planar hexagon (120°, C–C bond length 1.397 Å, intermediate between single 1.54 Å and double 1.34 Å). Six unhybridized p-orbitals overlap continuously to form a delocalized pi-electron cloud, granting 150.5 kJ/mol resonance stabilization.\n\n2. Electrophilic Aromatic Substitution (EAS)\nRather than addition reactions (which would destroy aromaticity), benzene undergoes substitution:\n• Nitration (HNO₃ / H₂SO₄ at 55°C → Nitrobenzene)\n• Friedel-Crafts Alkylation (R-Cl / AlCl₃)\n• Halogenation (Cl₂ / FeCl₃).`,
    definitions: [
      { term: 'Resonance Energy', definition: 'Extra stabilization energy by which a delocalized aromatic molecule is lower in energy than a hypothetical localized Kekulé structure (150.5 kJ/mol for benzene).' },
      { term: 'Ortho/Para Directors', definition: 'Electron-donating substituents (-OH, -NH₂, -CH₃) that activate the ring and direct incoming electrophiles to positions 2, 4, and 6.' }
    ],
    short_questions: [
      { question: 'Why does benzene resist addition with bromine water yet undergo substitution with Br₂/FeBr₃?', answer: 'Addition destroys the stable aromatic sextet; FeBr₃ polarizes Br₂ into strong electrophile Br⁺ enabling substitution that preserves aromaticity.', marks: '3' }
    ],
    long_questions: [
      { question: 'Explain the mechanism of Nitration and Friedel-Crafts Acylation of Benzene.', answer: 'Show step 1 generation of NO₂⁺ (using H₂SO₄ protonating HNO₃) or acylium ion R-C⁺=O; step 2 formation of resonance-stabilized arenium ion; step 3 deprotonation restoring the aromatic ring.', marks: '10' }
    ],
    formulas: [
      { name: 'Nitronium Ion Generation', expression: 'HNO₃ + 2H₂SO₄ ⇌ NO₂⁺ + 2HSO₄⁻ + H₃O⁺', variables: 'NO₂⁺ is the active nitrating electrophile' }
    ],
    numericals: [
      {
        title: 'Resonance Stabilization Calculation',
        problem: 'Cyclohexene hydrogenation releases -119.5 kJ/mol. Hypothetical cyclohexatriene predicts 3×(-119.5) = -358.5 kJ/mol, whereas observed hydrogenation of benzene releases -208.0 kJ/mol. Find resonance energy.',
        given: 'Predicted ΔH = -358.5 kJ/mol, Observed ΔH = -208.0 kJ/mol',
        formula: 'Resonance Energy = |Predicted| - |Observed|',
        solution: '358.5 - 208.0 = 150.5 kJ/mol.',
        result: '150.5 kJ/mol'
      }
    ],
    key_points: [
      'Meta directors (-NO₂, -COOH, -CN) deactivate the benzene ring and direct to positions 3 and 5.',
      'Side-chain oxidation of toluene with KMnO₄ yields benzoic acid.'
    ],
    exam_questions: [
      'Compare activating ortho/para groups vs deactivating meta-directing groups.'
    ],
    diagram_url: '/src/assets/images/diagram_chemistry_atomic_1796380308604.jpg',
    diagram_caption: 'Hybridized carbon orbitals and bond lengths in covalent structures'
  },
  {
    class_level: 'HSS-2',
    subject_name: 'Mathematics',
    chapter_number: 2,
    title: 'Differentiation & Applications of Calculus',
    overview: 'First principles derivative, product/quotient/chain rules, trigonometric & exponential derivatives, Taylor series, and maxima/minima.',
    complete_notes: `Differential calculus measures instantaneous rates of change and slopes of tangent lines to smooth curves.\n\n1. Derivative by First Principles\nf’(x) = lim(Δx→0) [f(x + Δx) - f(x)] / Δx.\n\n2. Core Rules\n• Power Rule: d/dx (xⁿ) = n xⁿ⁻¹\n• Product Rule: (uv)’ = u’v + uv’\n• Quotient Rule: (u/v)’ = (u’v - uv’) / v²\n• Chain Rule: dy/dx = (dy/du) · (du/dx).\n\n3. Optimization (Maxima & Minima)\nCritical points occur where f’(x) = 0. By Second Derivative Test: if f’’(c) < 0 → local maximum; if f’’(c) > 0 → local minimum.`,
    definitions: [
      { term: 'Critical Point', definition: 'Point c in the domain of f where f’(c) = 0 or f’(c) is undefined.' }
    ],
    short_questions: [
      { question: 'Differentiate y = e^(3x) sin(2x) with respect to x.', answer: 'Using product & chain rules: dy/dx = 3e^(3x) sin(2x) + 2e^(3x) cos(2x) = e^(3x)(3 sin 2x + 2 cos 2x).', marks: '3' }
    ],
    long_questions: [
      { question: 'Find the extreme values (local maximum and minimum) of f(x) = x³ - 3x² - 9x + 5.', answer: 'f’(x) = 3x² - 6x - 9 = 3(x - 3)(x + 1) = 0 ⇒ x = -1, 3. f’’(x) = 6x - 6. At x=-1, f’’=-12 < 0 (local max = 10). At x=3, f’’=12 > 0 (local min = -22).', marks: '10' }
    ],
    formulas: [
      { name: 'Chain Rule', expression: 'd/dx [f(g(x))] = f’(g(x)) · g’(x)', variables: 'Essential for composite functions' },
      { name: 'Log & Exp Derivatives', expression: 'd/dx (ln x) = 1/x,   d/dx (eˣ) = eˣ', variables: 'Natural base e ≈ 2.71828' }
    ],
    numericals: [
      {
        title: 'Rectangle Area Optimization',
        problem: 'Find dimensions of a rectangle with perimeter 40 m that encloses the maximum possible area.',
        given: '2x + 2y = 40 ⇒ y = 20 - x',
        formula: 'A(x) = x(20 - x) = 20x - x²',
        solution: 'A’(x) = 20 - 2x = 0 ⇒ x = 10 m, y = 10 m. A’’(x) = -2 < 0 confirms maximum. Max Area = 100 m².',
        result: '10 m × 10 m (100 m²)'
      }
    ],
    key_points: [
      'd/dx (tan x) = sec²x; d/dx (sec x) = sec x tan x.',
      'Maclaurin series for eˣ = 1 + x + x²/2! + x³/3! + ...'
    ],
    exam_questions: [
      'Use implicit differentiation to find dy/dx for x² + y² = 25.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'HSS-2',
    subject_name: 'Biology',
    chapter_number: 20,
    title: 'Chromosomes, DNA Replication & Gene Expression',
    overview: 'Watson-Crick double helix, Meselson-Stahl semi-conservative replication, transcription, genetic code, and protein translation.',
    complete_notes: `Molecular genetics explains how hereditary information encoded in DNA directs cellular protein synthesis.\n\n1. DNA Structure & Semi-Conservative Replication\nTwo antiparallel sugar-phosphate strands (5’→3’ and 3’→5’) linked by complementary base pairs (A=T with 2 H-bonds, G≡C with 3 H-bonds). Helicase unwinds the fork; DNA Polymerase III synthesizes the leading strand continuously (5’→3’) and lagging strand discontinuously as Okazaki fragments joined by DNA Ligase.\n\n2. Central Dogma: DNA → mRNA → Polypeptide\n• Transcription: RNA Polymerase builds complementary mRNA from DNA template in nucleus.\n• Translation: Ribosomes read 3-base mRNA codons (start codon AUG = Methionine) paired with tRNA anticodons to assemble amino acids.`,
    definitions: [
      { term: 'Okazaki Fragments', definition: 'Short DNA segments synthesized discontinuously on the lagging strand during replication.' },
      { term: 'Codon', definition: 'Three-nucleotide triplet on mRNA specifying a particular amino acid or stop signal.' }
    ],
    short_questions: [
      { question: 'What did the Meselson-Stahl experiment prove?', answer: 'Using ¹⁵N and ¹⁴N density-gradient centrifugation in E. coli, they proved DNA replicates semi-conservatively (each daughter helix retains one parental strand).', marks: '3' }
    ],
    long_questions: [
      { question: 'Explain the complete mechanism of DNA replication citing the roles of Helicase, Primase, DNA Polymerase III, and Ligase.', answer: 'Cover origin unwinding, SSB stabilization, RNA primer synthesis, 5’→3’ elongation on leading vs lagging strands, primer replacement by Pol I, and nick sealing by Ligase.', marks: '10' }
    ],
    formulas: [
      { name: 'Chargaff’s Base Pairing Rule', expression: '%A = %T  and  %G = %C', variables: 'Total purines (A+G) = Total pyrimidines (T+C)' }
    ],
    numericals: [
      {
        title: 'Base Composition Calculation',
        problem: 'If a double-stranded DNA molecule contains 22% Adenine, calculate the percentages of Thymine, Guanine, and Cytosine.',
        given: 'A = 22%',
        formula: 'A = T; G = C; A + T + G + C = 100%',
        solution: 'T = 22% (A+T = 44%). Remaining G+C = 56% ⇒ G = 28%, C = 28%.',
        result: 'T = 22%, G = 28%, C = 28%'
      }
    ],
    key_points: [
      '64 total codons: 61 sense codons + 3 stop codons (UAA, UAG, UGA).',
      'Sickle-cell anemia results from a single point mutation changing Glutamate to Valine in beta-globin.'
    ],
    exam_questions: [
      'Compare replication, transcription, and translation enzymes and locations.'
    ],
    diagram_url: '/src/assets/images/diagram_biology_cell_1796380309392.jpg',
    diagram_caption: 'Cell nucleus housing chromatin DNA (transcription) and cytoplasmic ribosomes (translation)'
  },
  {
    class_level: 'HSS-2',
    subject_name: 'Computer Science',
    chapter_number: 2,
    title: 'Relational Databases, ER Modeling & SQL',
    overview: 'Primary/foreign keys, entity-relationship diagrams, 1NF/2NF/3NF normalization, and SELECT/INSERT/JOIN SQL queries.',
    complete_notes: `Relational databases organize structured institutional data into tables (relations) linked by keys to eliminate redundancy.\n\n1. Keys & Integrity\n• Primary Key: Uniquely identifies each tuple (non-null, unique).\n• Foreign Key: Attribute referencing a primary key in another table to enforce referential integrity.\n\n2. Normalization (1NF → 3NF)\n• 1NF: Atomic cell values, no repeating groups.\n• 2NF: In 1NF with zero partial dependency on composite primary keys.\n• 3NF: In 2NF with zero transitive dependencies between non-key attributes.\n\n3. Essential SQL\nSELECT name, marks FROM students WHERE marks >= 80 ORDER BY marks DESC;`,
    definitions: [
      { term: 'Referential Integrity', definition: 'Constraint ensuring every foreign key value corresponds to an existing primary key in the referenced table.' },
      { term: 'Transitive Dependency', definition: 'When a non-key attribute depends indirectly on the primary key through another non-key attribute (removed in 3NF).' }
    ],
    short_questions: [
      { question: 'Differentiate between Candidate Key and Primary Key.', answer: 'Candidate keys are all minimal attribute sets capable of uniquely identifying rows; the Primary Key is the single candidate key selected by the designer.', marks: '3' }
    ],
    long_questions: [
      { question: 'Explain 1NF, 2NF, and 3NF normalization with a concrete Student-Course enrollment table example.', answer: 'Show unnormalized multi-valued courses → split atomic rows (1NF) → remove partial dependency of StudentName on StudentID (2NF) → remove transitive dependency of DeptHead on DeptID (3NF).', marks: '10' }
    ],
    formulas: [
      { name: 'SQL Query Clause Order', expression: 'SELECT cols FROM table WHERE cond GROUP BY col ORDER BY col', variables: 'Standard relational projection and selection syntax' }
    ],
    numericals: [
      {
        title: 'SQL Aggregate Query Trace',
        problem: 'Write an SQL query to count students per class_level having score > 75.',
        given: 'Table: results(student_id, class_level, score)',
        formula: 'GROUP BY + WHERE + COUNT(*)',
        solution: 'SELECT class_level, COUNT(*) AS top_students FROM results WHERE score > 75 GROUP BY class_level;',
        result: 'Valid grouped aggregate SQL'
      }
    ],
    key_points: [
      'Use INNER JOIN to combine matching rows across related tables.',
      'WHERE filters rows before grouping; HAVING filters groups after GROUP BY.'
    ],
    exam_questions: [
      'Draw an ERD for Library Books, Members, and Loans showing cardinalities.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'HSS-2',
    subject_name: 'Statistics',
    chapter_number: 10,
    title: 'Normal Distribution & Hypothesis Testing',
    overview: 'Standard normal Z-score properties, empirical 68-95-99.7 rule, null vs. alternative hypotheses, Type I/II errors, and z/t tests.',
    complete_notes: `Inferential statistics uses sample statistics to draw rigorous conclusions about unknown population parameters.\n\n1. Normal Distribution & Z-Scores\nSymmetric bell-shaped continuous curve determined by mean μ and standard deviation σ. Standardizing via Z = (X - μ) / σ transforms any normal distribution to mean 0, SD 1.\n• ≈ 68.26% falls within μ ± 1σ\n• ≈ 95.44% falls within μ ± 2σ\n• ≈ 99.74% falls within μ ± 3σ.\n\n2. Hypothesis Testing Steps\nState H₀ (null) and H₁ (alternative) → Choose significance level α (e.g., 0.05) → Compute test statistic Z = (x̄ - μ₀) / (σ/√n) → Reject H₀ if |Z| exceeds critical value (1.96 for two-tailed α = 0.05).`,
    definitions: [
      { term: 'Type I Error (α)', definition: 'Incorrectly rejecting a true null hypothesis H₀ (false positive).' },
      { term: 'Level of Significance (α)', definition: 'Maximum tolerated probability of committing a Type I error (commonly 0.05 or 0.01).' }
    ],
    short_questions: [
      { question: 'State four properties of the Normal Probability Curve.', answer: '1) Bell-shaped and symmetric about μ. 2) Mean = Median = Mode. 3) Asymptotic to the x-axis. 4) Total area under the curve equals 1.', marks: '3' }
    ],
    long_questions: [
      { question: 'Outline the six-step procedure for testing a population mean hypothesis when σ is known.', answer: 'H₀/H₁ formulation, α selection, Z-statistic formula, critical region check (±1.96 at 5%), calculation, and statistical decision in context.', marks: '10' }
    ],
    formulas: [
      { name: 'Standard Normal Z-Score', expression: 'Z = (X - μ) / σ', variables: 'For sample mean: Z = (x̄ - μ) / (σ / √n)' }
    ],
    numericals: [
      {
        title: 'One-Sample Z-Test',
        problem: 'A school claims average score is μ = 70 (σ = 10). A sample of n = 25 students yields x̄ = 75. Test at α = 0.05 (Z_crit = 1.96).',
        given: 'μ = 70, σ = 10, n = 25, x̄ = 75',
        formula: 'Z = (x̄ - μ) / (σ / √n)',
        solution: 'SE = 10 / √25 = 2. Z = (75 - 70) / 2 = 2.50. Since |2.50| > 1.96, reject H₀.',
        result: 'Z = 2.50 → Reject H₀ at 5% level'
      }
    ],
    key_points: [
      'Use t-distribution when population σ is unknown and sample size n < 30 (df = n - 1).',
      'Standard Error decreases proportionally to 1/√n.'
    ],
    exam_questions: [
      'Distinguish between Type I and Type II errors with an example.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'HSS-2',
    subject_name: 'Economics',
    chapter_number: 1,
    title: 'National Income Accounting & Monetary Policy',
    overview: 'GDP vs. GNP, NNP, circular flow of income, value-added/income/expenditure methods, central bank tools, and inflation control.',
    complete_notes: `Macroeconomics studies aggregate output, employment, price stability, and international trade balances.\n\n1. Core National Income Aggregates\n• GDP (Gross Domestic Product): Market value of all final goods and services produced within domestic borders in one year.\n• GNP = GDP + Net Factor Income from Abroad.\n• NNP = GNP - Depreciation.\n\n2. Three Measurement Approaches\n• Expenditure Method: Y = C + I + G + (X - M)\n• Income Method: Rent + Wages + Interest + Profit\n• Product / Value-Added Method: Avoids double counting by summing value added at each production stage.\n\n3. Central Bank Monetary Tools\nPolicy interest rate, Open Market Operations (OMO), and Cash Reserve Ratio (CRR) regulate money supply to curb inflation.`,
    definitions: [
      { term: 'Double Counting', definition: 'Error of counting intermediate goods multiple times when computing GDP; avoided by counting final goods or value added.' },
      { term: 'Disposable Personal Income', definition: 'Personal income remaining after deducting direct income taxes (DPI = PI - Direct Taxes).' }
    ],
    short_questions: [
      { question: 'Differentiate between Real GDP and Nominal GDP.', answer: 'Nominal GDP values output at current year prices; Real GDP adjusts for inflation using constant base-year prices.', marks: '3' }
    ],
    long_questions: [
      { question: 'Explain the three methods of measuring National Income and precautions needed to avoid double counting.', answer: 'Detail Product, Income, and Expenditure approaches; explain exclusion of transfer payments, second-hand sales, and intermediate inputs.', marks: '10' }
    ],
    formulas: [
      { name: 'Expenditure GDP Identity', expression: 'GDP = C + I + G + (X - M)', variables: 'C=Consumption, I=Investment, G=Government, X-M=Net Exports' },
      { name: 'GNP Relation', expression: 'GNP = GDP + Net Factor Income from Abroad', variables: 'Adjusts geographic output to resident citizen income' }
    ],
    numericals: [
      {
        title: 'Computing GDP & NNP',
        problem: 'Given C=500, I=180, G=150, X=90, M=110, Net Factor Income=+30, Depreciation=45 (all in billion $). Find GDP, GNP, and NNP.',
        given: 'C=500, I=180, G=150, X-M=-20, NFIA=30, Dep=45',
        formula: 'GDP = C+I+G+(X-M); GNP = GDP+NFIA; NNP = GNP-Dep',
        solution: 'GDP = 500 + 180 + 150 - 20 = 810. GNP = 810 + 30 = 840. NNP = 840 - 45 = 795.',
        result: 'GDP=810B, GNP=840B, NNP=795B'
      }
    ],
    key_points: [
      'Transfer payments (pensions, scholarships) are excluded from GDP because no current production occurs.',
      'Raising the central bank policy rate contracts credit to tame demand-pull inflation.'
    ],
    exam_questions: [
      'Explain how a central bank controls inflation using Open Market Operations and Reserve Ratios.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'HSS-2',
    subject_name: 'English',
    chapter_number: 1,
    title: 'Analytical Essays, Modern Prose & Idioms',
    overview: 'Reflective essays, novel theme synthesis, advanced phrasal verbs, and academic paragraph transitions.',
    complete_notes: `HSS Part 2 English evaluates sophisticated prose comprehension, nuanced biographical synthesis, and persuasive essay writing.\n\n1. Argumentative & Reflective Essays\nStructure essays around a sharp thesis, balanced counter-argument rebuttal, concrete historical or scientific evidence, and memorable synthesis.\n\n2. Idioms & Phrasal Verbs\nMaster idiomatic precision: "break the ice" (initiate conversation), "burn the midnight oil" (study late), "call it a day" (stop working), "put off" (postpone) vs. "put out" (extinguish).`,
    definitions: [
      { term: 'Thesis Statement', definition: 'Focused 1–2 sentence claim establishing an essay’s central argument and roadmap.' }
    ],
    short_questions: [
      { question: 'Use "at the eleventh hour" and "a blessing in disguise" in distinct sentences.', answer: '1) The team submitted the research paper at the eleventh hour. 2) Missing the crowded bus proved a blessing in disguise when a storm struck.', marks: '3' }
    ],
    long_questions: [
      { question: 'Explain how to craft a balanced 500-word argumentative essay with thesis, evidence, and counter-argument.', answer: 'Detail hook → context → thesis → 3 body paragraphs (topic sentence, evidence, analysis) → concession/refutation → synthesis conclusion.', marks: '10' }
    ],
    formulas: [
      { name: 'Body Paragraph PEEL Formula', expression: 'Point → Evidence → Explanation → Link', variables: 'Guarantees analytical depth in essay paragraphs' }
    ],
    numericals: [
      {
        title: 'Phrasal Verb Precision Check',
        problem: 'Choose the right preposition: "Never put ___ until tomorrow what you can revise today."',
        given: 'Options: off / out / up / in',
        formula: 'put off = postpone',
        solution: 'put off.',
        result: 'put off'
      }
    ],
    key_points: [
      'Vary sentence openings and transition signals (Furthermore, Conversely, Consequently).'
    ],
    exam_questions: [
      'Write a 450-word essay on "Digital Literacy and Critical Thinking in the Modern Classroom".'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'HSS-2',
    subject_name: 'Urdu',
    chapter_number: 1,
    title: 'Iqbal’s Philosophy & Modern Urdu Essays (English Guide)',
    overview: 'English-medium study notes on Allama Iqbal’s Khudi (selfhood), modern critical essays, and thematic synthesis.',
    complete_notes: `HSS Part 2 Urdu examines modern literary essays and the philosophical poetry of Allama Muhammad Iqbal.\n\n1. Concept of Khudi (Self-Realization)\nIn Iqbal’s poetry, Khudi signifies spiritual dignity, creative moral agency, fearless action, and purposeful aspiration—symbolized by the Shaheen (eagle) soaring above complacency.\n\n2. Modern Essay & Biography\nAnalyze how modern biographers blend historical authenticity with psychological empathy and crisp, unadorned prose.`,
    definitions: [
      { term: 'Khudi (Selfhood)', definition: 'Iqbal’s philosophical ideal of conscious moral willpower, creativity, and self-mastery.' }
    ],
    short_questions: [
      { question: 'Why does Iqbal use the Shaheen (eagle) as a recurring symbol?', answer: 'It represents independence, lofty vision, tireless energy, and refusal to feed on prey caught by others.', marks: '3' }
    ],
    long_questions: [
      { question: 'Discuss Iqbal’s message to youth regarding action, knowledge, and moral courage.', answer: 'Synthesize themes of self-reliance, continuous striving (ishq/passion), harmony of intellect and ethics, and constructive nation-building.', marks: '8' }
    ],
    formulas: [
      { name: 'Iqbal’s Triad of Action', expression: 'Self-Knowledge + Purposeful Effort + Moral Discipline', variables: 'Core pillars of Khudi' }
    ],
    numericals: [
      {
        title: 'Thematic Contrast Exercise',
        problem: 'Contrast the symbolism of the Eagle vs the Crow in Iqbal’s poetry.',
        given: 'Two poetic symbols',
        formula: 'Action & dignity vs dependency',
        solution: 'Eagle = lofty aspiration and self-reliance; Crow = narrow-minded scavenging and complacency.',
        result: 'Clear symbolic contrast'
      }
    ],
    key_points: [
      'Connect poetic couplets to broader historical and philosophical context in HSS essays.'
    ],
    exam_questions: [
      'Write a critical note on Iqbal’s concept of Khudi and youth leadership.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'HSS-2',
    subject_name: 'Pakistan Studies',
    chapter_number: 1,
    title: 'Islamic Provisions, Agriculture & Economic Integration',
    overview: 'Islamic clauses of the 1973 Constitution, Indus Basin irrigation, agricultural challenges, industrial corridors, and national unity.',
    complete_notes: `HSS Part 2 Pakistan Studies examines institutional governance alongside the country’s agricultural and trade foundations.\n\n1. Islamic Provisions of 1973 Constitution\nEstablishes Council of Islamic Ideology (CII), Federal Shariat Court, compulsory Islamic education, and state policy encouraging interest-free banking and social welfare.\n\n2. Indus Basin & Agriculture\nThe Indus Water Treaty (1960) allocated western rivers (Indus, Jhelum, Chenab) to Pakistan and eastern rivers to India, supported by Tarbela and Mangla dams and extensive canal networks.`,
    definitions: [
      { term: 'Council of Islamic Ideology', definition: 'Constitutional advisory body recommending legislation aligned with Quran and Sunnah.' }
    ],
    short_questions: [
      { question: 'Name the three western rivers allocated to Pakistan under the 1960 Indus Water Treaty.', answer: 'Indus, Jhelum, and Chenab.', marks: '2' }
    ],
    long_questions: [
      { question: 'Analyze the key challenges facing Pakistan’s agricultural sector and propose modern solutions.', answer: 'Address waterlogging/salinity, canal seepage, fragmented landholdings, and climate stress; propose drip irrigation, lined canals, high-yield seeds, and cold-chain storage.', marks: '8' }
    ],
    formulas: [
      { name: 'Crop Season Classification', expression: 'Rabi (Oct–Apr: Wheat)  |  Kharif (Apr–Oct: Rice, Cotton)', variables: 'Two primary agricultural cycles' }
    ],
    numericals: [
      {
        title: 'Seasonal Crop Classification',
        problem: 'Classify Wheat, Cotton, Rice, and Gram into Rabi and Kharif crops.',
        given: 'Four major crops',
        formula: 'Winter-harvested = Rabi; Monsoon-grown = Kharif',
        solution: 'Rabi: Wheat, Gram. Kharif: Cotton, Rice.',
        result: '2 Rabi, 2 Kharif'
      }
    ],
    key_points: [
      'Tarbela Dam on the Indus River is one of the largest earth-filled dams in the world.'
    ],
    exam_questions: [
      'Describe the role of CPEC and Gwadar Port in regional trade connectivity.'
    ],
    diagram_url: null,
    diagram_caption: null
  },
  {
    class_level: 'HSS-2',
    subject_name: 'Islamic Studies',
    chapter_number: 1,
    title: 'Islamic Economic System, Governance & Human Rights',
    overview: 'Halal livelihood, prohibition of Riba (interest), Bait-ul-Mal welfare, Farewell Sermon human rights charter, and rule of law.',
    complete_notes: `HSS Part 2 Islamic Studies examines systemic social justice, governance accountability, and universal human dignity.\n\n1. The Farewell Sermon (Khutbah Hajjat-ul-Wida)\nDeclared universal equality regardless of race or ethnicity ("An Arab has no superiority over a non-Arab except by piety"), sanctity of life and property, protection of women’s rights, and abolition of usury.\n\n2. Economic Justice\nBalances private property rights with social obligation via Zakat, Ushr (agricultural tithe), transparent trade, and risk-sharing partnership finance (Mudarabah/Musharakah) instead of exploitative Riba.`,
    definitions: [
      { term: 'Ushr', definition: 'Islamic agricultural levy on harvested produce (10% on rain-fed land, 5% on artificially irrigated land).' },
      { term: 'Shura (Consultation)', definition: 'Governance principle requiring leaders to consult qualified representatives in public affairs.' }
    ],
    short_questions: [
      { question: 'Differentiate between Zakat and Ushr rates.', answer: 'Zakat on annual savings/merchandise is 2.5%; Ushr is 10% on naturally rain-irrigated crops and 5% on artificially irrigated crops.', marks: '3' }
    ],
    long_questions: [
      { question: 'Summarize the human rights principles proclaimed in the Prophet’s Farewell Sermon.', answer: 'Cover sanctity of life/property, racial equality, abolition of blood feuds & usury, mutual rights of spouses, and adherence to Quran and Sunnah.', marks: '8' }
    ],
    formulas: [
      { name: 'Ushr Agricultural Rate', expression: '10% (Rain-fed / Barani)  |  5% (Irrigated)', variables: 'Calculated on gross harvest yield' }
    ],
    numericals: [
      {
        title: 'Ushr Yield Calculation',
        problem: 'A farmer harvests 2,000 kg of wheat from canal-irrigated land. Calculate the Ushr due.',
        given: 'Yield = 2,000 kg, Irrigated rate = 5%',
        formula: 'Ushr = Yield × 0.05',
        solution: '2,000 × 0.05 = 100 kg.',
        result: '100 kg'
      }
    ],
    key_points: [
      'Rule of law applies equally to rulers and ordinary citizens in Islamic governance.'
    ],
    exam_questions: [
      'Compare risk-sharing Mudarabah finance with interest-based lending.'
    ],
    diagram_url: null,
    diagram_caption: null
  }
];
