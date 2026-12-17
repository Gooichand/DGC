/**
 * Central portfolio data — generated from Gopichand's resume & portfolio dump.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

/**
 * Where the standalone Creative portfolio lives.
 * Production: served as a folder on the same host (e.g. gooichand-github-io.vercel.app/Creative/).
 * For local testing, point this at the Creative dev server (e.g. 'http://localhost:5173/').
 */
export const creativePortfolioUrl = '/Creative/';

/**
 * Where the standalone Unknown portfolio lives.
 * Production: served as a folder on the same host (e.g. gooichand-github-io.vercel.app/Unknown/).
 * Its chat/admin backend ships as /api functions in the same deployment
 * (see api/ and Unknown/api-config.js).
 */
export const unknownPortfolioUrl = '/Unknown/';

export const profile = {
  fullName: 'Gopichand Dandimeni',
  displayName: 'Gopichand Dandimeni',
  firstName: 'GOPICHAND',
  lastName: 'DANDIMENI',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A DGC ORIGINAL',
  role: 'Cybersecurity & Digital Forensics',
  /** One line a recruiter can act on: what he is, when he graduates, what he wants. */
  headline: 'Final-year B.Tech Cybersecurity & Forensics — looking for DFIR / SOC roles',
  tagline: ['Digital Forensics', 'Incident Response', 'Security Research'],
  intro:
    'Final-year B.Tech Cybersecurity & Forensics student in Nashik, graduating 2027. I build forensic tooling and evidence systems, and I am looking for a DFIR or SOC role.',
  now: 'Now: my final-year project EVID-DGC, and the experiments for a DFRWS paper.',
  graduation: 'Graduating 2027',
  location: 'Nashik, Maharashtra',
  email: 'Dandimenigopichand6@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/dandimeni-gopichand',
    github: 'https://github.com/Gooichand',
  },
  resumePdf: '/assets/Gopichand_Dandimeni_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Gopichand Dandimeni',
  },
  interests: ['Threat Analysis', 'Digital Forensics', 'Incident Response', 'Malware Analysis'],
};

export const education = [
  {
    school: 'Sandip University',
    place: 'Nashik, Maharashtra',
    degree: 'Bachelor of Technology — Cybersecurity and Forensics (CSF)',
    period: 'Jul 2023 – 2027',
    score: 'Graduating 2027 · CGPA 7.2',
  },
  {
    school: "St Joseph's Jr College",
    place: 'Nashik, Maharashtra',
    degree: 'Higher Secondary Education — Mathematics',
    period: 'June 2021 – May 2023',
    score: 'Class XII · 2023',
  },
  {
    school: 'Sri Lakshmi School',
    place: 'Nashik, Maharashtra',
    degree: 'Secondary Education — Foundation Studies',
    period: '2019 – May 2021',
    score: 'Class X · 2021',
  },
];

export const experience = [
  {
    company: 'Amroha Police (APCSIP-2026)',
    role: 'Cyber Security Intern',
    place: 'Amroha, UP · In-person',
    period: 'Jun 2026 · 12-day programme',
    category: 'Security',
    status: 'Completed',
    points: [
      'Completed the 12-day Amroha Police cyber programme — cyber policing, digital forensics, mobile forensics, malware analysis, dark-web intelligence and cyber law.',
    ],
    evidence: ['Cyber Policing', 'Digital Forensics', 'OSINT', 'Cyber Law'],
  },
  {
    company: 'Naksh Foundation',
    role: 'Research & Content Team',
    place: 'Remote · Hybrid',
    period: 'Feb 2026 – Nov 2026',
    category: 'Research',
    status: 'Completed',
    points: [
      'Contributed to Project CyberShield — cybersecurity awareness, digital-safety research and clear public-facing content.',
    ],
    evidence: ['CyberShield', 'Cybersecurity Research', 'Content Strategy'],
  },
  {
    company: 'The Linux Foundation · LFX',
    role: 'Student Intern · Mentee & Mentor',
    place: 'Remote · Open Source',
    period: '2026',
    category: 'Open Source',
    status: 'Active',
    points: [
      'Contributing to cybersecurity and digital-forensics initiatives while supporting other open-source contributors through mentoring and code review.',
    ],
    evidence: ['Open Source', 'Mentorship', 'Code Review', 'Cybersecurity'],
  },
  {
    company: 'Cyber War Lab',
    role: 'Cybersecurity Intern',
    place: 'Remote',
    period: 'Dec 2025 – Jan 2026',
    category: 'Security',
    status: 'Completed',
    points: [
      'Performed web-application and infrastructure testing, mapped attack paths with OWASP, Cyber Kill Chain and MITRE ATT&CK, and documented findings.',
    ],
    evidence: ['OWASP', 'MITRE ATT&CK', 'Cyber Kill Chain', 'CTF'],
  },
  {
    company: 'Cyber Privilege',
    role: 'Cyber Forensics Specialist Intern',
    place: 'Remote',
    period: 'Aug 2025 – Jan 2026',
    category: 'Forensics',
    status: 'Completed',
    points: [
      'Supported digital-evidence acquisition, OSINT investigations, incident-response steps and basic log review under supervision.',
    ],
    evidence: ['Evidence Acquisition', 'OSINT', 'Incident Response', 'Log Review'],
  },
  {
    company: 'Shadow Fox',
    role: 'Cybersecurity & Digital Forensics Intern',
    place: 'Remote',
    period: 'Jun 2025 – Jul 2025',
    category: 'Security',
    status: 'Completed',
    points: [
      'Completed task-based modules in vulnerability assessment, malware analysis and digital-forensics workflows with documented write-ups.',
    ],
    evidence: ['Vulnerability Assessment', 'Malware Analysis', 'Digital Forensics'],
  },
  {
    company: 'GirlScript Summer of Code 2025',
    role: 'Open Source Mentor',
    place: 'Open Source',
    period: '2025',
    category: 'Open Source',
    status: 'Mentor',
    points: [
      'Mentored five open-source projects — Pouranik, NeoNest, Old School Game, DevNotes and Retail with Purpose — across planning, reviews and delivery.',
    ],
    evidence: ['Mentorship', 'Open Source', 'Code Review'],
  },
  {
    company: 'Cloud Counselage Pvt. Ltd.',
    role: 'Cybersecurity Intern',
    place: 'Remote',
    period: '2025 · 6-week live project',
    category: 'Security',
    status: 'Completed',
    points: ['Worked on live cybersecurity projects, gaining industry exposure and completing a project-based internship.'],
    evidence: ['Live Projects', 'Cybersecurity', 'Industry Exposure'],
  },
  {
    company: 'Edunet Foundation · VOIS',
    role: 'Cybersecurity Intern',
    place: 'Remote · Virtual',
    period: '2025 · 4 weeks',
    category: 'Security',
    status: 'Completed',
    points: [
      'Built cybersecurity fundamentals through expert mentorship and hands-on project work (VOIS & Vodafone Idea Foundation programme).',
    ],
    evidence: ['Industry Training', 'Security Fundamentals', 'Project Work'],
  },
  {
    company: 'IISDGP · Public Policy Research',
    role: 'Research Intern',
    place: 'Remote · Policy Research',
    period: '2025',
    category: 'Research',
    status: 'Published',
    points: [
      'Conducted structured policy research aligned with the UN Sustainable Development Goals and authored a published research paper.',
    ],
    evidence: ['SDG Research', 'Policy Analysis', 'Published Paper'],
  },
  {
    company: 'SUN Cybersecurity Club · Sandip University',
    role: 'Secretary',
    place: 'Campus Leadership',
    period: '2024 – Present',
    category: 'Leadership',
    status: 'Leadership',
    points: ['Supporting the cybersecurity club community and connecting students around security learning.'],
    evidence: ['Leadership', 'Cybersecurity Community', 'Coordination'],
  },
  {
    company: 'Campus Ambassador',
    role: 'LearnVern · Internshala · Great Learning · Ifortis · Coding Ninjas',
    place: 'Multi-organisation',
    period: '2024 – 2025',
    category: 'Leadership',
    status: 'Leadership',
    points: ['Represented learning and technology organisations on campus and ran student outreach.'],
    evidence: ['Community', 'Communication', 'Outreach'],
  },
  {
    company: 'Asia Youth International MUN (AYIMUN)',
    role: 'Vice Chairperson',
    place: 'International youth leadership',
    period: '2024 – 2025',
    category: 'Leadership',
    status: 'Diplomacy',
    points: ['Chaired committee sessions and developed diplomacy and negotiation practice with an international youth community.'],
    evidence: ['Diplomacy', 'Negotiation', 'Global Affairs'],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  /** Live deployment — shows a "Live" button when present. */
  live?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants' | 'chain' | 'eye';
  /** True for projects he wrote himself — the "Original" stamp is only honest there. */
  own?: boolean;
};

export const projects: Project[] = [
  {
    id: 'evid-dgc',
    title: 'EVID-DGC',
    year: '2026',
    genre: 'Blockchain · Forensics',
    logline:
      'Evidence management for small forensic teams: every handover writes a custody entry that cannot be edited after the fact.',
    stack: ['Node.js', 'Express', 'Web3', 'Polygon', 'Supabase', 'IPFS'],
    build: [
      'What it does: keeps a case file and its evidence chain in one place, so a handover from investigator to lab to court is written down when it happens instead of pieced together later.',
      'What I built: nine role dashboards with server-enforced permissions, dual MetaMask and email sign-in, evidence upload, a custody ledger anchored on the Polygon testnet with files on IPFS, and a role-scoped audit trail. Phases 1 and 2 of the roadmap are shipped and phase 3 is in progress.',
      'The number: nine roles, from public viewer to cloud custodian to admin. The database constraint and the permission matrix that guards every page both list the same nine.',
      'Still missing: deepfake and metadata tools for investigators, court-export formats, and a pilot on a real case file.',
    ],
    features: [
      '9-role RBAC, enforced server-side',
      'Custody ledger anchored on Polygon',
      'IPFS evidence storage',
      'Dual sign-in — MetaMask + email',
      'Role-scoped audit trail',
    ],
    metrics: [
      { value: '9', label: 'roles' },
      { value: '2', label: 'phases shipped' },
    ],
    github: 'https://github.com/Gooichand/blockchain-evidence',
    live: 'https://blockchain-evidence.onrender.com',
    palette: { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' },
    motif: 'chain',
    own: true,
  },
  {
    id: 'look-dgc',
    title: 'LOOK-DGC',
    year: '2026',
    genre: 'Image Forensics · Tooling',
    logline:
      'A desktop image-forensics workbench: 39 checks for tampering, forgery and compression traces, with a PDF report for each run.',
    stack: ['Python', 'PySide6', 'OpenCV', 'NumPy', 'PyTorch', 'Docker'],
    build: [
      'What it does: runs the checks an examiner would otherwise do in five different programs — JPEG ghosts, copy-move, splicing, resampling, PRNU noise, EXIF and thumbnail comparison — on one image, and collects what each found into a single report.',
      'What I built: a PySide6 application that puts 39 tools in 11 groups behind one workspace, adds TruFor for AI-based verification, exports a PDF report with the file hashes and the settings used, and ships as a Docker image so a lab machine runs it without setup.',
      'The number: 39 tools in 11 groups, from General through Tampering to Batch Processing. The tool tree in gui/tools.py is the list, and it is the same list the app shows.',
      'Still missing: validation against a published forgery dataset, and a signed installer for machines without Docker.',
    ],
    features: [
      '39 tools in 11 groups',
      'Copy-move, splicing and resampling detection',
      'TruFor AI verification',
      'PDF evidence reports',
      'Docker distribution',
    ],
    metrics: [
      { value: '39', label: 'analysis tools' },
      { value: '11', label: 'tool groups' },
    ],
    github: 'https://github.com/Gooichand/LOOK_DGC',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'eye',
    own: true,
  },
  {
    id: 'agripredict',
    title: 'AgriPredict',
    year: '2025',
    genre: 'Full-Stack · Data',
    logline:
      'A crop-yield dashboard for Indian farms: weather, market prices and yield estimates in one view, with an AI assistant for questions.',
    stack: ['Next.js', 'TypeScript', 'React', 'Leaflet', 'Hugging Face', 'Vercel'],
    build: [
      'Built the front end and data layer: farm setup by location and crop, yield and price views, weather maps and charts.',
      'Wired Hugging Face inference for the farming assistant and OpenWeatherMap for live conditions, then shipped it on Vercel.',
      'Kept it deliberately small — the point was shipping a full product end to end, not the model.',
    ],
    features: ['Location and crop setup', 'Weather and market views', 'AI assistant', 'Charts and maps'],
    metrics: [
      { value: 'Next.js', label: 'app router' },
      { value: 'Live', label: 'on Vercel' },
    ],
    github: 'https://github.com/Gooichand/AgriPredict',
    live: 'https://agri-predict-umber.vercel.app',
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'tenants',
    own: true,
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'apcsip-2026',
    title: 'APCSIP-2026',
    org: 'Amroha Police',
    detail: 'Completed the 12-day cyber security programme — forensics, OSINT and cyber law. June 2026.',
    laurel: 'Completed',
  },
  {
    id: 'isc2-cc',
    title: 'ISC2 CC',
    org: 'ISC2',
    detail: 'Certified in Cybersecurity — the entry certification for security operations work. 2025.',
    laurel: 'Certified',
  },
  {
    id: 'gssoc-25',
    title: 'GSSoC 2025',
    org: 'GirlScript Summer of Code',
    detail: 'Mentored five open-source projects through the full summer cycle. 2025.',
    laurel: 'Mentor',
  },
  {
    id: 'swoc-26',
    title: 'SWOC 2026',
    org: 'Social Winter of Code',
    detail: 'Mentor for open-source projects in the 2026 winter cohort.',
    laurel: 'Mentor',
  },
  {
    id: 'ewoc-26',
    title: 'ECWoC 2026',
    org: 'Elite Coders Winter of Code',
    detail: 'Mentor and contributor across security, health and developer-tool projects.',
    laurel: 'Open Source',
  },
  {
    id: 'opswat-cip',
    title: 'Critical Infrastructure',
    org: 'OPSWAT',
    detail: 'Introduction to Critical Infrastructure Protection certification. 2024.',
    laurel: 'Training',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'ISC2', name: 'Certified in Cybersecurity — CC (2025)' },
  { issuer: 'IBM', name: 'Cybersecurity Certification (2025)' },
  { issuer: 'Linux Foundation', name: 'Cybersecurity Essentials — LFC108 (2025)' },
  { issuer: 'TCS iON', name: 'Career Edge — Young Professional (2025)' },
  { issuer: 'Qualys', name: 'CSAM Combat Certificate (2025)' },
  { issuer: 'Postman', name: 'API Fundamentals — Student Expert (2025)' },
  { issuer: 'OPSWAT', name: 'Introduction to Critical Infrastructure Protection (2024)' },
  { issuer: 'Cyber Privilege', name: 'Cyber Forensics Internship Certificate (2025)' },
  { issuer: 'Shadow Fox', name: 'Cybersecurity Internship Certificate (2025)' },
];

export type Skill = {
  name: string;
  /** two-letter fallback shown if a tool has no mark */
  mono: string;
  note?: string;
  /** where it was actually used */
  where: string;
  /** search keywords: what the tool was used for */
  tags: string[];
};
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

/**
 * The toolkit. Every entry is something actually run in a project, an internship
 * or a lab — `where` says which, so nothing in here is a keyword on a list.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'forensics',
    title: 'Digital Forensics',
    subtitle: 'Acquire, examine, report',
    skills: [
      { name: 'Autopsy', mono: 'Au', where: 'Cyber Privilege · disk and image exams', tags: ['disk image', 'file carving', 'timeline'] },
      { name: 'Volatility', mono: 'Vo', where: 'Memory dumps · Cyber Privilege', tags: ['memory dump', 'RAM artefacts', 'process list'] },
      { name: 'Wireshark', mono: 'Ws', where: 'Shadow Fox · packet captures', tags: ['pcap', 'protocol filters', 'traffic'] },
      { name: 'OSINT', mono: 'Os', where: 'Amroha Police · Cyber Privilege', tags: ['open sources', 'recon', 'attribution'] },
      { name: 'Maltego', mono: 'Ml', where: 'Link analysis on OSINT cases', tags: ['link analysis', 'entity graph', 'transforms'] },
      { name: 'Android Forensics', mono: 'Ad', where: 'APCSIP-2026 · mobile evidence', tags: ['mobile extraction', 'app data', 'device artefacts'] },
      { name: 'Evidence Acquisition', mono: 'Ev', where: 'Chain of custody · Cyber Privilege', tags: ['chain of custody', 'imaging', 'hashing'] },
    ],
  },
  {
    id: 'offensive',
    title: 'Offensive Security',
    subtitle: 'Recon, test, exploit',
    skills: [
      { name: 'Burp Suite', mono: 'Bu', where: 'Cyber War Lab · web app testing', tags: ['proxy', 'request replay', 'web testing'] },
      { name: 'Nmap', mono: 'Nm', where: 'Network Port Scanner-DGC', tags: ['port scan', 'service detection', 'recon'] },
      { name: 'Metasploit', mono: 'Ms', where: 'Cyber War Lab · lab exploitation', tags: ['exploitation', 'payloads', 'sessions'] },
      { name: 'Kali Linux', mono: 'Kl', where: 'Daily driver for the lab', tags: ['pentest distro', 'tooling', 'lab'] },
      { name: 'OWASP Top 10', mono: 'Ow', where: 'Cyber War Lab · web assessments', tags: ['web risks', 'access control', 'injection'] },
      { name: 'Vulnerability Assessment', mono: 'Va', where: 'Shadow Fox · Cyber War Lab', tags: ['scanning', 'risk rating', 'remediation'] },
      { name: 'CTF Analysis', mono: 'Ct', where: 'Cyber War Lab · CTF tasks', tags: ['CTF tasks', 'puzzle analysis', 'lab practice'] },
    ],
  },
  {
    id: 'soc',
    title: 'SOC & Response',
    subtitle: 'Detect, triage, respond',
    skills: [
      { name: 'Splunk', mono: 'Sp', where: 'SOC training · log review', tags: ['log search', 'SIEM queries', 'alert review'] },
      { name: 'MITRE ATT&CK', mono: 'Mt', where: 'Cyber War Lab · mapping findings', tags: ['TTP mapping', 'techniques', 'detection'] },
      { name: 'Cyber Kill Chain', mono: 'Kc', where: 'Cyber War Lab · attack paths', tags: ['attack stages', 'intrusion path', 'analysis'] },
      { name: 'Incident Response', mono: 'Ir', where: 'Cyber Privilege · Amroha Police', tags: ['triage', 'containment', 'reporting'] },
      { name: 'Log Analysis', mono: 'La', where: 'Cyber Privilege · daily reports', tags: ['log review', 'event triage', 'daily reports'] },
      { name: 'Qualys CSAM', mono: 'Qc', where: 'CSAM Combat certificate, 2025', tags: ['asset inventory', 'CSAM', 'hygiene'] },
    ],
  },
  {
    id: 'code',
    title: 'Code & Automation',
    subtitle: 'Python first, then the rest',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Primary', where: 'LOOK-DGC · EVID-DGC · this site', tags: ['automation', 'scripting', 'tooling'] },
      { name: 'JavaScript', mono: 'Js', where: 'EVID-DGC · AgriPredict', tags: ['frontend', 'APIs', 'web apps'] },
      { name: 'TypeScript', mono: 'Ts', where: 'AgriPredict · this portfolio', tags: ['types', 'React apps', 'tooling'] },
      { name: 'Bash', mono: 'Sh', where: 'Linux automation · lab scripts', tags: ['shell scripts', 'Linux automation', 'lab setup'] },
      { name: 'PowerShell', mono: 'Ps', where: 'Windows forensics labs', tags: ['Windows scripting', 'forensics labs', 'automation'] },
      { name: 'SQL', mono: 'Sql', where: 'Supabase queries · case data', tags: ['queries', 'joins', 'schema'] },
      { name: 'Git & GitHub', mono: 'Git', where: 'GSSoC 2025 · SWOC 2026 · all projects', tags: ['version control', 'pull requests', 'open source'] },
    ],
  },
  {
    id: 'web',
    title: 'Web & Deployment',
    subtitle: 'Ship it end to end',
    skills: [
      { name: 'React', mono: 'Re', where: 'EVID-DGC · this portfolio', tags: ['components', 'hooks', 'UI'] },
      { name: 'Node.js', mono: 'No', where: 'EVID-DGC backend', tags: ['backend', 'REST APIs', 'server'] },
      { name: 'Next.js', mono: 'Nx', where: 'AgriPredict app router', tags: ['app router', 'SSR', 'routing'] },
      { name: 'Tailwind CSS', mono: 'Tw', where: 'This portfolio', tags: ['utility CSS', 'responsive', 'design system'] },
      { name: 'Vercel', mono: 'Vc', where: 'AgriPredict · this site', tags: ['deploy', 'CI from GitHub', 'previews'] },
      { name: 'Render', mono: 'Rn', where: 'EVID-DGC live deployment', tags: ['deploy', 'env vars', 'backend hosting'] },
    ],
  },
  {
    id: 'data',
    title: 'Data & AI',
    subtitle: 'Models, pixels, storage',
    skills: [
      { name: 'PyTorch', mono: 'Pt', where: 'LOOK-DGC · TruFor verification', tags: ['models', 'inference', 'tensors'] },
      { name: 'OpenCV', mono: 'Cv', where: 'LOOK-DGC · 39 image checks', tags: ['image ops', 'preprocessing', 'detection'] },
      { name: 'NumPy', mono: 'Np', where: 'LOOK-DGC · image maths', tags: ['arrays', 'image maths', 'stats'] },
      { name: 'PySide6', mono: 'Qt', where: 'LOOK-DGC desktop workbench', tags: ['desktop UI', 'Qt widgets', 'workbench'] },
      { name: 'Hugging Face', mono: 'Hf', where: 'AgriPredict assistant', tags: ['models', 'inference API', 'assistant'] },
      { name: 'Supabase', mono: 'Sb', where: 'EVID-DGC database and auth', tags: ['Postgres', 'auth', 'storage'] },
    ],
  },
  {
    id: 'systems',
    title: 'Systems & Infra',
    subtitle: 'Linux, containers, chains',
    skills: [
      { name: 'Linux', mono: 'Lx', where: 'Kali · Ubuntu lab', tags: ['Kali', 'Ubuntu', 'system admin'] },
      { name: 'Windows', mono: 'Win', where: 'CDAC forensics bootcamp', tags: ['forensics', 'PowerShell', 'artefacts'] },
      { name: 'Docker', mono: 'Dk', where: 'LOOK-DGC shipped image', tags: ['images', 'containers', 'packaging'] },
      { name: 'VMware & VirtualBox', mono: 'Vm', where: 'Practice labs', tags: ['VMs', 'snapshots', 'lab isolation'] },
      { name: 'IPFS', mono: 'Ip', where: 'EVID-DGC evidence storage', tags: ['pinning', 'CIDs', 'evidence storage'] },
      { name: 'Web3 / Polygon', mono: 'W3', where: 'EVID-DGC custody ledger', tags: ['smart contracts', 'testnet', 'ledger'] },
      { name: 'MetaMask', mono: 'Mm', where: 'EVID-DGC wallet sign-in', tags: ['wallet', 'sign-in', 'signing'] },
    ],
  },
];

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Degree',
    period: '2023 – 2027',
    synopsis: 'B.Tech in Cybersecurity and Forensics at Sandip University, Nashik — graduating 2027.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Specialist',
        description: 'Bachelor of Technology — CSE with a specialisation in Cybersecurity and Forensics (CSF). CGPA 7.2.',
        tags: ['B.Tech', 'CSF', 'Graduating 2027'],
        runtime: '2023 – 2027',
        palette: violet,
      },
      {
        code: 'S01 E02',
        title: 'The Secretary',
        description: 'Secretary of the SUN Cybersecurity Club at Sandip University.',
        tags: ['SUN Club', 'Leadership'],
        runtime: '2024 – Present',
        palette: crimson,
      },
    ],
  },
  {
    number: 2,
    title: 'Security Missions',
    period: '2025 – 2026',
    synopsis: 'Internships on the front lines — a police cyber programme, web-security testing and forensics work.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Programme',
        description: 'Completed the 12-day APCSIP-2026 programme at Amroha Police — cyber policing, forensics, OSINT and cyber law.',
        tags: ['Amroha Police', 'APCSIP-2026', 'Cyber Law'],
        runtime: 'Jun 2026',
        palette: ocean,
      },
      {
        code: 'S02 E02',
        title: 'The Tester',
        description: 'Web-application and infrastructure testing at Cyber War Lab — OWASP, MITRE ATT&CK and the Cyber Kill Chain.',
        tags: ['OWASP', 'MITRE ATT&CK', 'CTF'],
        runtime: 'Dec 2025 – Jan 2026',
        palette: crimson,
      },
      {
        code: 'S02 E03',
        title: 'The Analyst',
        description: 'Shadow Fox modules in vulnerability assessment and malware analysis, then forensics specialisation at Cyber Privilege.',
        tags: ['Vulnerability Assessment', 'Malware Analysis', 'Forensics'],
        runtime: 'Jun 2025 – Jan 2026',
        palette: violet,
      },
    ],
  },
  {
    number: 3,
    title: "What's Next",
    period: 'Now',
    synopsis: 'The next arc — a DFIR or SOC role, the final-year project, and the paper that comes out of it.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Next Mission',
        description: 'Finishing EVID-DGC with my final-year team and running the experiments for a DFRWS paper. Looking for a DFIR / SOC role.',
        tags: ['EVID-DGC', 'DFRWS paper', 'DFIR / SOC'],
        runtime: 'In production',
        palette: ocean,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Flagship', title: 'EVID-DGC', detail: 'Blockchain evidence · Polygon testnet', palette: crimson },
  { label: 'Forensics', title: 'LOOK-DGC', detail: '39-tool image-forensics suite', palette: jade },
  { label: 'Certified', title: 'ISC2 CC', detail: 'Certified in Cybersecurity · 2025', palette: violet },
  { label: 'Programme', title: 'APCSIP-2026', detail: 'Amroha Police · completed Jun 2026', palette: ocean },
  { label: 'Open source', title: 'GSSoC 2025', detail: 'Mentored five projects', palette: amber },
  { label: 'Degree', title: 'B.Tech CSF', detail: 'Sandip University · 2027', palette: violet },
  { label: 'Leadership', title: 'Secretary', detail: 'SUN Cybersecurity Club', palette: jade },
  { label: 'Stack', title: 'Python', detail: 'Linux · Autopsy · Wireshark', palette: crimson },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Identity',
    title: 'WHO IS DGC?',
    lines: ['Gopichand Dandimeni', 'Cybersecurity & Digital Forensics', 'Nashik, Maharashtra · graduating 2027'],
    chips: ['DFIR', 'SOC', 'Forensics'],
  },
  {
    kicker: 'Education',
    title: 'B.Tech · CSF',
    lines: ['Sandip University — CSE with Cybersecurity & Forensics', '2023 – 2027 · CGPA 7.2'],
    chips: ['B.Tech', 'CSF'],
  },
  {
    kicker: 'Projects',
    title: 'Two Originals',
    lines: ['EVID-DGC — blockchain evidence with an on-chain custody ledger', 'LOOK-DGC — 39-tool image-forensics workbench'],
    chips: ['Polygon', 'IPFS', 'PySide6'],
  },
  {
    kicker: 'Experience',
    title: 'The Missions',
    lines: ['APCSIP-2026 · Amroha Police — 12-day programme, Jun 2026', 'Cyber War Lab · Cyber Privilege · Shadow Fox', 'GSSoC 2025 mentor · LFX mentee'],
  },
  {
    kicker: 'Certified',
    title: 'The Paper Trail',
    lines: ['ISC2 CC · IBM · Linux Foundation · TCS iON · Qualys', 'OPSWAT CIP · Postman API Fundamentals'],
    chips: ['ISC2 CC', 'IBM', 'LFC108'],
  },
  {
    kicker: 'Current mission',
    title: 'Now',
    lines: ['Final-year project EVID-DGC and its DFRWS experiments paper', 'Open to DFIR / SOC roles from 2027'],
  },
];

export type ProfileId = 'recruiter' | 'friends' | 'unknown' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, skills & certifications first',
    color: '#4cc9ff',
    order: ['story', 'originals', 'skills', 'moments', 'about', 'journey', 'picks'],
  },
  {
    id: 'friends',
    name: "Friend's",
    blurb: 'The whole story, start to finish',
    color: '#ffb547',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'unknown',
    name: 'Unknown',
    blurb: "Don't know me? Start here",
    color: '#46e3a8',
    order: ['about', 'skills', 'originals', 'journey', 'picks', 'moments', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'Open the Creative portfolio — a different world',
    color: '#b98bff',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'Profile', card: 'The Profile', meta: 'The Pilot · Bio & identity', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Projects', card: 'My Projects', meta: `${projects.length} Originals • DGC`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: `${topPicks.length} from the profile`, palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Domains`, palette: ocean },
  moments: { nav: 'Recognition', card: 'Recognition', meta: `${achievements.length} moments • ${certifications.length} certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};