/**
 * EXAM BUDDY — Central PYQ Configuration
 * ---------------------------------------------------------------------------
 * This is the ONLY file you need to edit to:
 *   1. Add or update chapter PDFs for any subject.
 *   2. Add new chapters or subjects.
 *   3. Unlock future semesters (change `available: false` to `available: true`).
 *
 * PDF Folder Structure:
 *   public/pyqs/semester-<N>/<subject-id>/<file-name>.pdf
 *
 * IMPORTANT:
 *   - Store PDF paths WITHOUT a leading slash (e.g. "pyqs/semester-1/organic-chemistry/chapter-1.pdf")
 *     or WITH a leading slash — `resolveAssetUrl()` handles both safely for GitHub Pages!
 *   - Never add a fake/missing PDF entry. Only add a chapter object when the actual PDF file
 *     exists in `public/pyqs/...`.
 */

export function resolveAssetUrl(assetPath) {
  if (!assetPath || typeof assetPath !== 'string') return '';
  const trimmed = assetPath.trim();

  // Block dangerous schemes (javascript:, data:, vbscript:, etc.)
  if (/^(javascript|data|vbscript|file):/i.test(trimmed)) return '';

  // Allow external HTTPS URLs only (reject insecure http:// except local dev)
  if (/^https:\/\//i.test(trimmed)) return trimmed;
  if (/^http:\/\//i.test(trimmed)) return '';

  // Prevent path traversal segments in relative paths
  const cleaned = trimmed
    .replace(/^\/+/, '')
    .split('/')
    .filter((seg) => seg && seg !== '.' && seg !== '..')
    .join('/');

  if (!cleaned) return '';

  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${cleaned}`;
}

export const SITE_META = {
  name: 'EXAM BUDDY',
  tagline: 'Your buddy who helps you excel in exams.',
  founder: 'Piyush Sangwan',
  founderRole: 'Founder & Developer — Exam Buddy',
  founderPhoto: 'founder.jpg', // Optional: place your photo at public/founder.jpg
  instagramHandle: '@sangwan_164',
  instagramUrl: 'https://www.instagram.com/sangwan_164/',
  supportingLine: 'One platform. Your subjects. Better preparation.',
};

export const FAQS = [
  {
    q: 'Is Exam Buddy completely free to use?',
    a: 'Yes. Exam Buddy is a free, open-source, student-led initiative built to help Delhi University students access organised PYQs without paywalls, ads, or mandatory logins.',
  },
  {
    q: 'Why did you build Exam Buddy?',
    a: 'I personally struggled to find organised, chapter-wise previous year questions before exams. Realising many other students face the exact same problem, I decided to build one clean platform for everyone.',
  },
  {
    q: 'Why are Semesters 2 to 6 marked Coming Soon?',
    a: 'Semester 1 is being structured and published first with all 9 subjects indexed. Future semesters will be unlocked progressively as verified chapter-wise PDFs are organised.',
  },
  {
    q: 'Why do some subjects show no PDFs yet?',
    a: 'Exam Buddy never displays fake files or broken links. Chapters appear with View PDF and Download buttons only once the real PDF file is added to the repository.',
  },
  {
    q: 'How can I share feedback or suggest what to improve?',
    a: 'You can DM me directly on Instagram (@sangwan_164) with feedback, missing chapter requests, bugs, or ideas on how to make Exam Buddy even more useful.',
  },
];

export const SEMESTERS = [
  {
    number: 1,
    id: 'semester-1',
    label: 'Semester 1',
    shortLabel: 'SEM 01',
    available: true,
    description: 'Core Chemistry, General Electives, Value Addition Course & Hindi.',
    subjects: [
      {
        id: 'organic-chemistry',
        code: 'CHEM-01',
        name: 'Organic Chemistry',
        category: 'Core Discipline',
        motif: 'organic',
        accent: '#7C8CFF',
        tagline: 'Molecular structures, bonding & reaction mechanisms.',
        folderHint: 'public/pyqs/semester-1/organic-chemistry/',
        chapters: [
          {
            id: 'organic-pyqs-2022-2025',
            name: 'Chapterwise PYQs (DSC-2)',
            years: '2022–2025',
            pdf: 'pyqs/semester-1/organic-chemistry/organic-chemistry-pyqs-2022-2025.pdf',
          },
        ],
      },
      {
        id: 'inorganic-chemistry',
        code: 'CHEM-02',
        name: 'Inorganic Chemistry',
        category: 'Core Discipline',
        motif: 'inorganic',
        accent: '#38BDF8',
        tagline: 'Atomic structure, periodicity & chemical bonding.',
        folderHint: 'public/pyqs/semester-1/inorganic-chemistry/',
        chapters: [
          {
            id: 'inorganic-pyqs-2017-2025',
            name: 'Chapterwise PYQs (DSC-1)',
            years: '2017–2025',
            pdf: 'pyqs/semester-1/inorganic-chemistry/inorganic-chemistry-pyqs-2017-2025.pdf',
          },
        ],
      },
      {
        id: 'physical-chemistry',
        code: 'CHEM-03',
        name: 'Physical Chemistry',
        category: 'Core Discipline',
        motif: 'physical',
        accent: '#818CF8',
        tagline: 'Gaseous state, liquid state & ionic equilibria.',
        folderHint: 'public/pyqs/semester-1/physical-chemistry/',
        chapters: [
          {
            id: 'physical-solved-pyqs-2018-2025',
            name: 'Complete Solved PYQs & 80/20 Guide (DSC-3)',
            years: '2018–2025',
            pdf: 'pyqs/semester-1/physical-chemistry/physical-chemistry-solved-pyqs-2018-2025.pdf',
          },
        ],
      },
      {
        id: 'ge-english',
        code: 'GE-ENG',
        name: 'GE English',
        category: 'Generic Elective',
        motif: 'english',
        accent: '#A78BFA',
        tagline: 'Literary texts, critical essays & comprehension.',
        folderHint: 'public/pyqs/semester-1/ge-english/',
        chapters: [
          {
            id: 'ge-english-pyqs-2024-2025',
            name: 'Indian English Literatures — Solved PYQs',
            years: '2024–2025',
            pdf: 'pyqs/semester-1/ge-english/ge-english-indian-english-literatures-pyqs-2024-2025.pdf',
          },
        ],
      },
      {
        id: 'ge-mathematics',
        code: 'GE-MATH',
        name: 'GE Mathematics',
        category: 'Generic Elective',
        motif: 'math',
        accent: '#60A5FA',
        tagline: 'Calculus, differential equations & linear algebra.',
        folderHint: 'public/pyqs/semester-1/ge-mathematics/',
        chapters: [
          {
            id: 'ge-math-calculus-pyqs-2022-2025',
            name: 'GE-1(i): Fundamentals of Calculus — Solved PYQs',
            years: '2022–2025',
            pdf: 'pyqs/semester-1/ge-mathematics/ge-math-fundamentals-of-calculus-solved-pyqs-2022-2025.pdf',
          },
        ],
      },
      {
        id: 'vac-science-and-society',
        code: 'VAC-01',
        name: 'VAC — Science and Society',
        category: 'Value Addition',
        motif: 'vac',
        accent: '#34D399',
        tagline: 'Scientific temper, ethics & societal impact.',
        folderHint: 'public/pyqs/semester-1/vac-science-and-society/',
        chapters: [
          {
            id: 'vac-study-guide-pyqs-2022-2025',
            name: 'Complete Study Guide & PYQs',
            years: '2022–2025',
            pdf: 'pyqs/semester-1/vac-science-and-society/vac-science-and-society-study-guide-pyqs-2022-2025.pdf',
          },
        ],
      },
      {
        id: 'hindi-a',
        code: 'HIN-A',
        name: 'Hindi A',
        category: 'AEC — Hindi',
        motif: 'hindi-a',
        glyph: 'A',
        accent: '#94A3B8',
        tagline: '',
        folderHint: 'public/pyqs/semester-1/hindi-a/',
        chapters: [
          {
            id: 'hindi-a-pyqs-2022-2025',
            name: 'Chapterwise PYQs & Analysis (AEC-1)',
            years: '2022–2025',
            pdf: 'pyqs/semester-1/hindi-a/hindi-a-pyqs-2022-2025.pdf',
          },
        ],
      },
      {
        id: 'hindi-b',
        code: 'HIN-B',
        name: 'Hindi B',
        category: 'AEC — Hindi',
        motif: 'hindi-b',
        glyph: 'B',
        accent: '#94A3B8',
        tagline: '',
        folderHint: 'public/pyqs/semester-1/hindi-b/',
        chapters: [
          {
            id: 'hindi-b-pyqs-2022-2025',
            name: 'Chapterwise PYQs & Analysis (AEC-2)',
            years: '2022–2025',
            pdf: 'pyqs/semester-1/hindi-b/hindi-b-pyqs-2022-2025.pdf',
          },
        ],
      },
      {
        id: 'hindi-c',
        code: 'HIN-C',
        name: 'Hindi C',
        category: 'AEC — Hindi',
        motif: 'hindi-c',
        glyph: 'C',
        accent: '#94A3B8',
        tagline: '',
        folderHint: 'public/pyqs/semester-1/hindi-c/',
        chapters: [
          {
            id: 'hindi-c-pyqs-2022-2025',
            name: 'Chapterwise PYQs & Analysis (AEC-3)',
            years: '2022–2025',
            pdf: 'pyqs/semester-1/hindi-c/hindi-c-pyqs-2022-2025.pdf',
          },
        ],
      },
    ],
  },
  {
    number: 2,
    id: 'semester-2',
    label: 'Semester 2',
    shortLabel: 'SEM 02',
    available: false,
    description: 'Chapter-wise PYQ archive currently being curated.',
    subjects: [],
  },
  {
    number: 3,
    id: 'semester-3',
    label: 'Semester 3',
    shortLabel: 'SEM 03',
    available: false,
    description: 'Chapter-wise PYQ archive currently being curated.',
    subjects: [],
  },
  {
    number: 4,
    id: 'semester-4',
    label: 'Semester 4',
    shortLabel: 'SEM 04',
    available: false,
    description: 'Chapter-wise PYQ archive currently being curated.',
    subjects: [],
  },
  {
    number: 5,
    id: 'semester-5',
    label: 'Semester 5',
    shortLabel: 'SEM 05',
    available: false,
    description: 'Chapter-wise PYQ archive currently being curated.',
    subjects: [],
  },
  {
    number: 6,
    id: 'semester-6',
    label: 'Semester 6',
    shortLabel: 'SEM 06',
    available: false,
    description: 'Chapter-wise PYQ archive currently being curated.',
    subjects: [],
  },
];

export function countAvailableChapters(semester) {
  if (!semester?.subjects) return 0;
  return semester.subjects.reduce(
    (sum, subject) => sum + subject.chapters.filter((ch) => Boolean(ch.pdf)).length,
    0
  );
}
