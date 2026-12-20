/**
 * Single source of truth for ALL portfolio content.
 * Edit this file to update profile details, projects, experience,
 * skills, education, certifications, or Ask My AI settings.
 */

export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'mail' | 'phone';
}

export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
}

export interface TeaserItem {
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  icon: 'user' | 'folder' | 'briefcase';
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  highlight?: string;
  score?: string;
  courseworkLabel: string;
  coursework: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  year: string;
  status?: 'Ongoing' | 'Completed';
  summary: string;
  problem: string;
  whatIBuilt: string;
  features: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  /** Optional path under /public (e.g. "/images/authentiscan.png"). Leave empty to show styled placeholder. */
  screenshot?: string;
  screenshotAlt: string;
  screenshotLabel: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location?: string;
  period: string;
  highlights: string[];
  badge?: string;
}

export interface ExperienceGroup {
  id: string;
  title: string;
  items: ExperienceItem[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  /** Optional URL to verify or view the certificate. */
  certificateUrl?: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Experience', path: '/experience' },
  { label: 'Certifications', path: '/certifications' },
  { label: 'Ask My AI', path: '/ask-ai' },
  { label: 'Contact', path: '/contact' },
];

export const profile = {
  fullName: 'GOLLA RAJA VENKATA SATYA SAI NADH',
  displayName: 'Golla Raja Venkata Satya Sai Nadh',
  shortName: 'Raja Nadh',
  monogram: 'RN',
  roles: ['AI Developer', 'Full-Stack Developer', 'Data Science Student'],
  tagline:
    'B.Tech Data Science student building AI-powered applications with Gemini, React and Spring Boot.',
  summary:
    'Dedicated B.Tech Data Science student with strong knowledge of Java and Python and a keen interest in learning new technologies and sharpening programming skills. Passionate about building effective software applications, with a working understanding of HTML and CSS for web design. Eager to acquire new skills and thrive in a dynamic environment.',
  location: 'Vijayawada, Andhra Pradesh, India',
  nationality: 'Indian',
  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Telugu', level: 'Fluent' },
    { name: 'Hindi' },
  ] as Array<{ name: string; level?: string }>,
  phone: '+91 96762 97859',
  phoneHref: 'tel:+919676297859',
  email: 'rajagolla52@gmail.com',
  emailHref: 'mailto:rajagolla52@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/raja-venkata-satya-sai-nadh-golla',
  githubUrl: 'https://github.com/rajagolla7',
  resumeUrl: '/resume.pdf',
  profileImage: '/images/profile.png',
  profileImageAlt: 'Portrait of Golla Raja Venkata Satya Sai Nadh',
  footerCredit: 'Built with React and Google Antigravity',
};

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: profile.githubUrl, icon: 'github' },
  { label: 'LinkedIn', href: profile.linkedinUrl, icon: 'linkedin' },
  { label: 'Email', href: profile.emailHref, icon: 'mail' },
  { label: 'Phone', href: profile.phoneHref, icon: 'phone' },
];

export const stats: StatItem[] = [
  { label: 'Projects', value: 3 },
  { label: 'Internships', value: 2 },
  { label: 'Ambassador Roles', value: 2 },
  { label: 'Certifications', value: 4 },
];

export const teasers: TeaserItem[] = [
  {
    title: 'About Me',
    description:
      'Education at NRI University AP with a full academic scholarship, technical skills across Java, Python, React, and AI.',
    href: '/about',
    ctaLabel: 'Explore background',
    icon: 'user',
  },
  {
    title: 'Projects',
    description:
      'AI-powered counterfeit detection, role-based procurement management, and ongoing quantum-AI molecular design research.',
    href: '/projects',
    ctaLabel: 'View projects',
    icon: 'folder',
  },
  {
    title: 'Experience',
    description:
      'Virtual internships at Infosys and EDUQRA, QAIC Network research participation, and student ambassador leadership.',
    href: '/experience',
    ctaLabel: 'See timeline',
    icon: 'briefcase',
  },
];

export const education: EducationItem[] = [
  {
    degree: 'B.Tech in Data Science (Pursuing)',
    institution: 'NRI University AP',
    location: 'Pothavarappadu, Agiripalli (M), Vijayawada',
    period: '2024 - 2028',
    highlight: 'Full Academic Scholarship',
    courseworkLabel: 'Coursework',
    coursework: [
      'Data Structures',
      'Java',
      'Python',
      'Database Management Systems',
      'Web Development',
    ],
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'SR Junior College',
    location: 'Bhavanipuram, Vijayawada',
    period: '2022 - 2024',
    score: 'GPA 9.55',
    courseworkLabel: 'Coursework',
    coursework: ['Mathematics', 'Physics', 'Chemistry'],
  },
  {
    degree: 'Secondary School (10th Class)',
    institution: 'Ravindra Bharathi School',
    location: 'Bhavanipuram, Vijayawada',
    period: '2020 - 2022',
    score: 'Marks: 533',
    courseworkLabel: 'Subjects',
    coursework: [
      'Telugu',
      'Hindi',
      'English',
      'Mathematics',
      'Science',
      'Social Studies',
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming Languages',
    skills: ['C', 'Java', 'Python', 'SQL', 'Agentic AI', 'Spring Boot'],
  },
  {
    category: 'Web Technologies & Frameworks',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'MySQL'],
  },
  {
    category: 'AI, ML & Quantum',
    skills: [
      'Machine Learning',
      'Generative AI',
      'Python FastAPI',
      'RDKit',
      'Quantum Computing (exploring)',
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: 'authentiscan-ai',
    shortTitle: 'AuthentiScan-AI',
    title:
      'AuthentiScan-AI, AI-Powered Fake Product Detection and Verification System (2026)',
    year: '2026',
    status: 'Completed',
    summary:
      'Counterfeit product detection using image analysis, barcode verification, metadata validation, and live Gemini voice assistance.',
    problem:
      'Counterfeit consumer goods are difficult for everyday buyers to spot reliably using packaging cues alone, creating safety, quality, and financial risks.',
    whatIBuilt:
      'Developed an AI-powered web application that combines image analysis, barcode verification, and product metadata validation with Google Gemini AI for assessment, conversational guidance, and live voice interaction.',
    features: [
      'Counterfeit detection combining image analysis, barcode verification, and product metadata validation.',
      'Google Gemini AI integration for intelligent product assessment and conversational assistance.',
      'Live voice interaction powered by real-time WebSockets.',
      'Real-time scan history tracking and authenticity scoring.',
      'Verified marketplace recommendations and structured audit reporting.',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Express.js', 'WebSockets', 'Gemini API'],
    githubUrl: 'https://github.com/rajagolla7/AuthentiScan-AI',
    liveUrl: 'https://authentiscan-ai-549749349653.asia-southeast1.run.app',
    screenshot: '',
    screenshotAlt: 'AuthentiScan-AI application screenshot placeholder',
    screenshotLabel: 'AuthentiScan-AI — Screenshot Placeholder',
  },
  {
    slug: 'procureflow',
    shortTitle: 'ProcureFlow',
    title: 'ProcureFlow, Smart Procurement Management System (2026)',
    year: '2026',
    status: 'Completed',
    summary:
      'Role-based procurement platform streamlining purchase requests, approvals, supplier shipping updates, payments, and CSV reporting.',
    problem:
      'Managing purchase requests, vendor catalogs, approvals, payments, and shipping updates across separate tools slows down procurement workflows and reduces visibility.',
    whatIBuilt:
      'Built a web-based, role-based procurement management system supporting users, administrators, and suppliers across the full request-to-order lifecycle using Java Spring Boot and MySQL.',
    features: [
      'Role-based access for users, administrators, and suppliers.',
      'End-to-end management of purchase requests, product catalogs, approvals or rejections, payments, and orders.',
      'Dummy payment processing with real-time payment status tracking.',
      'Supplier shipping updates paired with email notifications.',
      'Administrator reporting module with CSV export.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Java Spring Boot', 'MySQL', 'REST APIs'],
    githubUrl: 'https://github.com/rajagolla7/ProcureFlow',
    screenshot: '',
    screenshotAlt: 'ProcureFlow application screenshot placeholder',
    screenshotLabel: 'ProcureFlow — Screenshot Placeholder',
  },
  {
    slug: 'quantum-ai-molecular-design',
    shortTitle: 'Quantum-AI Molecular Design',
    title:
      'Quantum-AI Molecular Design, AI-Assisted De Novo Molecular Design for Disease-Associated Targets (2026 - Ongoing)',
    year: '2026 - Ongoing',
    status: 'Ongoing',
    summary:
      'AI-assisted platform using RDKit and ML prediction modules to validate and prioritize drug-like candidate molecules.',
    problem:
      'Early-stage drug discovery requires screening vast chemical spaces to identify valid, drug-like candidate molecules for disease-associated targets.',
    whatIBuilt:
      'Developing an AI-assisted system combining a React/TypeScript interface with a Python FastAPI backend and RDKit for molecular validation, descriptor calculation, and candidate prioritization.',
    features: [
      'RDKit integration for molecular validation and chemical descriptor calculation.',
      'Molecular property analysis and candidate ranking workflows.',
      'Machine learning prediction modules to help prioritize drug-like molecules.',
      'Exploration of quantum computing approaches for future molecular simulation and optimization.',
    ],
    tech: ['React', 'TypeScript', 'Python FastAPI', 'RDKit'],
    githubUrl: 'https://github.com/rajagolla7/MoleQ1',
    screenshot: '',
    screenshotAlt: 'Quantum-AI Molecular Design screenshot placeholder',
    screenshotLabel: 'Quantum-AI Molecular Design — Screenshot Placeholder',
  },
];

export const experienceGroups: ExperienceGroup[] = [
  {
    id: 'internships',
    title: 'Internships',
    items: [
      {
        role: 'Virtual Intern',
        organization: 'Infosys',
        period: 'Jul 3, 2026 - Oct 7, 2026',
        highlights: [
          'Worked on a practical project in the Infosys virtual internship program, applying technical and problem-solving skills.',
          'Strengthened teamwork, communication, and understanding of real-world software development practices.',
        ],
      },
      {
        role: 'AI & Machine Learning Intern',
        organization: 'EDUQRA',
        location: 'Remote',
        period: 'Jul 2026 - Sep 2026',
        highlights: [
          'Selected for a three-month virtual internship focused on Artificial Intelligence and Machine Learning; learning and applying AI and ML concepts through assigned training modules and practical tasks.',
          'Participating in technical discussions and collaborating with mentors and team members; completing assigned tasks and learning activities within specified timelines.',
        ],
      },
    ],
  },
  {
    id: 'research-innovation',
    title: 'Research & Innovation',
    items: [
      {
        role: 'Project Participant, AI-Assisted Molecular Design',
        organization: 'Quantum & AI Innovation Centre (QAIC) Network',
        period: '2026',
        highlights: [
          'Applying Quantum Computing and AI to real-world problem statements through AI-assisted de novo molecular design for disease-associated targets.',
          'Exploring molecular validation, ML-based prediction, and quantum approaches for computational drug discovery.',
        ],
      },
    ],
  },
  {
    id: 'positions-of-responsibility',
    title: 'Positions of Responsibility',
    items: [
      {
        role: 'Google Gemini Student Ambassador',
        organization: 'Google',
        period: 'Apr 29, 2026 - Oct 15, 2026',
        highlights: [
          'Promoted Google Gemini AI technologies and AI adoption among students; shared resources on Generative AI and AI-powered applications.',
          'Conducted awareness sessions, workshops, events, and technical discussions, collaborating with the Google student community to foster innovation and AI learning.',
        ],
      },
      {
        role: 'Campus Ambassador',
        organization: 'IIT Delhi',
        period: 'Dec 15, 2025 - Feb 1, 2026',
        badge: 'Certificate of Recommendation',
        highlights: [
          'Promoted IIT Delhi programs and events, engaging peers to increase participation and awareness; coordinated with the organizing team and shared regular updates.',
          'Received a Certificate of Recommendation for active contribution and performance.',
        ],
      },
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    title: 'Salesforce Certified Agentforce Specialist',
    issuer: 'Salesforce',
    date: 'Dec 2025',
    certificateUrl: '',
  },
  {
    title: 'Java Programming Certification',
    issuer: 'Infosys',
    date: 'Apr 2026',
    certificateUrl: '',
  },
  {
    title: 'Python Programming Certification',
    issuer: 'Infosys',
    date: 'Jul 2025',
    certificateUrl: '',
  },
  {
    title: 'C Language Certification',
    issuer: 'Infosys',
    date: 'Nov 2024',
    certificateUrl: '',
  },
];

export const askAiConfig = {
  greeting:
    "Hi! I'm an AI assistant grounded strictly in Golla Raja Venkata Satya Sai Nadh's portfolio data. Ask me about his projects, skills, education, internships, ambassador roles, or certifications.",
  suggestedQuestions: [
    'What projects has Raja built?',
    'Tell me about his internships and ambassador roles.',
    'What technologies and AI tools does he work with?',
    'What is his educational background and scholarship?',
    'Which certifications does he hold?',
  ],
  productionNote:
    'Security note: This demo calls the Gemini API directly from the browser using VITE_GEMINI_API_KEY. For production deployments, proxy requests through a backend or serverless function so your API key stays private.',
};

/**
 * Dynamically builds the Gemini system instruction from the data in this file
 * so answers stay strictly grounded in Raja's real portfolio information.
 */
export function buildPortfolioSystemPrompt(): string {
  const payload = {
    profile: {
      fullName: profile.fullName,
      roles: profile.roles,
      tagline: profile.tagline,
      summary: profile.summary,
      location: profile.location,
      nationality: profile.nationality,
      languages: profile.languages,
      email: profile.email,
      phone: profile.phone,
      linkedinUrl: profile.linkedinUrl,
      githubUrl: profile.githubUrl,
    },
    stats,
    education,
    skillGroups,
    projects: projects.map((p) => ({
      title: p.title,
      year: p.year,
      status: p.status,
      summary: p.summary,
      problem: p.problem,
      whatIBuilt: p.whatIBuilt,
      features: p.features,
      tech: p.tech,
      githubUrl: p.githubUrl,
      liveUrl: p.liveUrl ?? null,
    })),
    experienceGroups,
    certifications: certifications.map(({ title, issuer, date }) => ({
      title,
      issuer,
      date,
    })),
  };

  return [
    `You are the portfolio assistant for ${profile.displayName}.`,
    'Answer visitor questions concisely, accurately, and politely using ONLY the verified portfolio JSON below.',
    'If a user asks about anything NOT present in the portfolio data (for example salary expectations, private life, unreleased projects, or unrelated trivia), politely state that you only have information from Raja\'s portfolio and offer to answer questions about his projects, skills, experience, education, or certifications.',
    'Do not invent links, dates, metrics, or claims. Keep responses readable with short paragraphs or bullet points.',
    '',
    'PORTFOLIO_DATA_JSON:',
    JSON.stringify(payload, null, 2),
  ].join('\n');
}
