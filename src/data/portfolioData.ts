export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  metricTag: string;
  headlinePrefix: string;
  headlineItalic: string;
  description: string;
  techStack: string[];
  watermarkText: string;
  bgColor: string;
  textColor: string;
  mutedColor: string;
  isDark?: boolean;
  hasDetails?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  highlights?: string[];
}

export interface ProcessStep {
  stepLabel: string;
  titlePrefix: string;
  titleItalic: string;
  description: string;
  tags: string[];
  bgColor: string;
}

export interface IdentityField {
  index: string;
  label: string;
  value: string;
}

export interface SkillCategory {
  index: string;
  titlePrefix: string;
  titleItalic: string;
  story: string;
  items: string[];
  bgColor: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialId: string;
  story: string;
}

export interface AchievementItem {
  index: string;
  title: string;
  context: string;
  year: string;
  story: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  duration: string;
  location: string;
  story: string;
  tags: string[];
}

export interface PortfolioConfig {
  meta: {
    brandName: string;
    portfolioYear: string;
    passNumber: string;
    passEdition: string;
    availabilityStatus: string;
    footerTagline: string;
  };
  profile: {
    firstName: string;
    fullName: string;
    title: string;
    shortRole: string;
    heroDescription: string;
    heroCtaLabel: string;
    avatarUrl: string;
    qrValue: string;
  };
  identity: {
    fields: IdentityField[];
    verifiedPrefix: string;
    verifiedItalic: string;
    bio: string;
    ctaLabel: string;
  };
  skills: {
    eyebrow: string;
    titlePrefix: string;
    titleItalic: string;
    subtitle: string;
    categories: SkillCategory[];
  };
  projectsHeader: {
    eyebrow: string;
    titlePrefix: string;
    titleItalic: string;
  };
  projects: ProjectItem[];
  certifications: {
    eyebrow: string;
    titlePrefix: string;
    titleItalic: string;
    items: CertificationItem[];
  };
  achievements: {
    eyebrow: string;
    titlePrefix: string;
    titleItalic: string;
    items: AchievementItem[];
  };
  experience: {
    eyebrow: string;
    titlePrefix: string;
    titleItalic: string;
    items: ExperienceItem[];
  };
  process: {
    eyebrow: string;
    titlePrefix: string;
    titleItalic: string;
    steps: ProcessStep[];
  };
  contact: {
    headlinePrefix: string;
    headlineItalic: string;
    subtitle: string;
    email: string;
    github: string;
    linkedin: string;
    resumeLabel: string;
    resumeUrl: string;
  };
}

export const portfolioData: PortfolioConfig = {
  meta: {
    brandName: 'NEHAL K S',
    portfolioYear: '2026',
    passNumber: '№ 0001',
    passEdition: 'CANDIDATE PASS • MMXXVI',
    availabilityStatus: 'Open to work',
    footerTagline: 'ACTIVELY SEEKING NEW OPPORTUNITIES • 2026',
  },
  profile: {
    firstName: 'Nehal',
    fullName: 'Nehal K S',
    title: 'Creative Developer',
    shortRole: 'a creative developer.',
    heroDescription:
      'Computer Science & Engineering student, full-stack developer, and AI agents builder crafting intelligent, scalable applications that solve real-world problems.',
    heroCtaLabel: 'GET IN TOUCH',
    avatarUrl: '/profile.jpeg',
    qrValue: 'https://chatgpt.com/s/i_6b30d94734208191a668a809e561d3d1',
  },
  identity: {
    fields: [
      { index: '01', label: 'NAME', value: 'Nehal K S' },
      { index: '02', label: 'TARGET ROLE', value: 'Creative Developer' },
      { index: '03', label: 'LOCATION', value: 'Salem, Tamil Nadu' },
      { index: '04', label: 'EDUCATION', value: 'BE CSE · Sona College (8.34 CGPA)' },
      { index: '05', label: 'FOCUS', value: 'Full-Stack & Agentic AI' },
      { index: '06', label: 'AVAILABILITY', value: 'Open to work' },
    ],
    verifiedPrefix: 'Identity',
    verifiedItalic: 'Verified.',
    bio: 'Computer Science and Engineering student (2024–2028) at Sona College of Technology, Salem. Passionate about full-stack engineering, AI/ML, and building intelligent, scalable applications that solve real-world problems.',
    ctaLabel: 'EXPLORE MY SKILLS & WORK',
  },
  skills: {
    eyebrow: 'Capabilities',
    titlePrefix: 'Skills I',
    titleItalic: 'have',
    subtitle:
      'Every tool in my kit was honed by building full-stack platforms, IoT safety systems, analytics workflows, and autonomous AI agents.',
    categories: [
      {
        index: '01',
        titlePrefix: 'Frontend &',
        titleItalic: 'Interfaces',
        story:
          'Crafting responsive, accessible web interfaces and interactive user experiences with modern React and utility-first styling.',
        items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'],
        bgColor: '#F2EFE9',
      },
      {
        index: '02',
        titlePrefix: 'Backend &',
        titleItalic: 'Databases',
        story:
          'Engineering reliable server APIs, business logic, and structured relational and NoSQL data layers.',
        items: ['Python', 'Node.js', 'Express.js', 'REST APIs', 'MySQL', 'PostgreSQL', 'MongoDB'],
        bgColor: '#E7EDE9',
      },
      {
        index: '03',
        titlePrefix: 'Agentic AI &',
        titleItalic: 'Intelligence',
        story:
          'Designing autonomous multi-step AI agents, RAG pipelines, and prompt-engineered workflows that automate real-world tasks.',
        items: ['Agentic AI', 'GenAI', 'LLMs', 'RAG', 'NLP', 'OCR', 'Prompt Engineering'],
        bgColor: '#E7ECF2',
      },
      {
        index: '04',
        titlePrefix: 'Data & Business',
        titleItalic: 'Analytics',
        story:
          'Transforming raw datasets into actionable insights, interactive dashboards, and clear visual reports.',
        items: ['SQL', 'Power BI', 'Microsoft Excel', 'Data Visualisation'],
        bgColor: '#F2EAE4',
      },
      {
        index: '05',
        titlePrefix: 'Platforms &',
        titleItalic: 'Dev Tools',
        story:
          'Managing version control, cloud infrastructure, and fast continuous deployments across modern developer platforms.',
        items: ['GitHub', 'VS Code', 'AWS', 'Netlify'],
        bgColor: '#EAE6DF',
      },
    ],
  },
  projectsHeader: {
    eyebrow: 'Portfolio',
    titlePrefix: 'Projects I',
    titleItalic: 'worked on',
  },
  projects: [
    {
      id: 'thermora',
      title: 'THERMORA',
      category: 'IoT & AI/ML',
      year: '2025',
      metricTag: 'Worker Safety',
      headlinePrefix: 'Predicting heat stress and fatigue',
      headlineItalic: 'before hazards strike.',
      description:
        'IoT-based worker safety system using AI/ML, environmental sensors, and GPS to predict heat stress and fatigue, complete with fall prevention, SOS alerts, smoke detection, and live location tracking.',
      techStack: ['Python', 'AI / ML', 'IoT Sensors', 'GPS'],
      watermarkText: 'THERMORA',
      bgColor: '#EAE6DF',
      textColor: '#1A1A1A',
      mutedColor: '#6E6D68',
      isDark: false,
      liveUrl: 'https://youtu.be/7F11xl91aUc?feature=shared',
      repoUrl: 'https://github.com/Nehal-1826',
      highlights: [
        'AI/ML-driven prediction of heat stress and worker fatigue levels',
        'Integrated fall prevention, SOS alerts, smoke detection, and live GPS tracking',
      ],
    },
    {
      id: 'resqfood',
      title: 'ResQFood',
      category: 'Full-Stack Platform',
      year: '2025',
      metricTag: 'PSG Tech Finalist',
      headlinePrefix: 'Connecting surplus food',
      headlineItalic: 'to communities in need.',
      description:
        'Community-based surplus food redistribution platform connecting restaurants, hotels, supermarkets, and households with NGOs and volunteers to streamline donation, collection, and reduce food waste.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
      watermarkText: 'ResQFood',
      bgColor: '#DCE6E0',
      textColor: '#1A1A1A',
      mutedColor: '#5B6660',
      isDark: false,
      liveUrl: 'https://lnkd.in/p/g3Tpht-F',
      repoUrl: 'https://github.com/Nehal-1826',
      highlights: [
        'End-to-end matching workflow between food donors, volunteers, and NGOs',
        'Earned Finalist recognition at PSG Tech for community impact',
      ],
    },
    {
      id: 'sales-marketing-agent',
      title: 'Sales & Marketing Agent',
      category: 'Agentic AI Automation',
      year: '2025',
      metricTag: 'LLM Workflow',
      headlinePrefix: 'Autonomous lead discovery',
      headlineItalic: 'and outreach at scale.',
      description:
        'Agentic AI automation built with Python, AGY, LLMs, APIs, and Excel/CSV to automate lead discovery, company research, website analysis, personalized cold emails, and phone-number enrichment.',
      techStack: ['Python', 'AGY', 'LLMs', 'REST APIs', 'Excel / CSV'],
      watermarkText: 'AGENTIC AI',
      bgColor: '#1D3C8A',
      textColor: '#F6F5F0',
      mutedColor: '#B8C6E8',
      isDark: true,
      hasDetails: false,
      repoUrl: 'https://github.com/Nehal-1826',
      highlights: [
        'Automated company research, website analysis, and opportunity scoring',
        'Generates personalized cold emails with phone-number enrichment for lead data',
      ],
    },
    {
      id: 'bloodbridge-web-apps',
      title: 'BloodBridge & Web Apps',
      category: 'Web Applications',
      year: '2024',
      metricTag: 'Full-Stack',
      headlinePrefix: 'Impact-driven web platforms',
      headlineItalic: 'built for real-world needs.',
      description:
        'Built BloodBridge alongside e-commerce and B2B web applications, focusing on clean data flows, responsive interfaces, and practical user journeys.',
      techStack: ['React.js', 'Node.js', 'PostgreSQL', 'Netlify'],
      watermarkText: 'BLOODBRIDGE',
      bgColor: '#E5D6C5',
      textColor: '#1A1A1A',
      mutedColor: '#6D6257',
      isDark: false,
      hasDetails: false,
      repoUrl: 'https://github.com/Nehal-1826',
      highlights: [
        'BloodBridge donor-recipient coordination platform',
        'Responsive E-commerce and B2B web application architectures',
      ],
    },
  ],
  certifications: {
    eyebrow: 'Credentials',
    titlePrefix: 'Verified',
    titleItalic: 'certifications',
    items: [
      {
        id: 'cert-ibm',
        title: 'Prompt Engineering',
        issuer: 'IBM',
        year: '2025',
        credentialId: 'IBM • GENAI',
        story:
          'Mastered structured prompting patterns, reasoning chains, and reliable LLM output control used directly in building agentic AI workflows.',
      },
      {
        id: 'cert-microsoft',
        title: 'Azure Administration',
        issuer: 'Microsoft',
        year: '2025',
        credentialId: 'MS • CLOUD',
        story:
          'Gained hands-on cloud administration skills across compute, storage, identity, and deployment pipelines on Microsoft Azure.',
      },
      {
        id: 'cert-nasscom',
        title: 'Data Visualisation & Digital 101',
        issuer: 'NASSCOM',
        year: '2024',
        credentialId: 'NASSCOM • DATA',
        story:
          'Built a strong foundation in translating raw datasets into clear visual insights and understanding modern digital ecosystems.',
      },
      {
        id: 'cert-nptel',
        title: 'Design Thinking',
        issuer: 'NPTEL',
        year: '2024',
        credentialId: 'NPTEL • UX',
        story:
          'Applied human-centered problem framing, rapid prototyping, and iterative user validation to software and IoT product design.',
      },
      {
        id: 'cert-qualcomm',
        title: 'Entrepreneurship Foundation',
        issuer: 'Qualcomm',
        year: '2024',
        credentialId: 'QUALCOMM • VENTURE',
        story:
          'Explored product-market fit, technical innovation, and turning engineering prototypes into viable, scalable solutions.',
      },
    ],
  },
  achievements: {
    eyebrow: 'Milestones',
    titlePrefix: 'Notable',
    titleItalic: 'achievements',
    items: [
      {
        index: '01',
        title: '1st Prize — Technical Presentation',
        context: 'Intra-College Competition · IoT Project',
        year: '2025',
        story:
          'Awarded 1st Prize in an intra-college technical presentation for pitching and demonstrating an IoT-based engineering solution.',
      },
      {
        index: '02',
        title: 'Finalist — PSG Tech',
        context: 'ResQFood · Surplus Food Redistribution',
        year: '2025',
        story:
          'Earned Finalist recognition at PSG Tech for presenting ResQFood, a community-driven platform reducing food waste through NGO & volunteer coordination.',
      },
      {
        index: '03',
        title: 'Organiser — Leef Literature Event',
        context: 'English Literature Club · Sona College',
        year: '2024',
        story:
          'Collaborated as an active member of the English Literature Club to successfully plan and organise Leef, a university-wide literature event.',
      },
    ],
  },
  experience: {
    eyebrow: 'Journey',
    titlePrefix: 'Work',
    titleItalic: 'experience',
    items: [
      {
        role: 'Software Developer & AI Agents Builder',
        organization: 'Shailog Technologies, Sona Incubation Centre',
        duration: '5+ Months',
        location: 'Salem, Tamil Nadu',
        story:
          'Contributed to the company’s growth by developing innovative full-stack applications and autonomous AI agent workflows from prototype to production.',
        tags: ['Python', 'Agentic AI', 'React.js', 'Node.js', 'REST APIs'],
      },
    ],
  },
  process: {
    eyebrow: 'Process',
    titlePrefix: 'How I',
    titleItalic: 'work',
    steps: [
      {
        stepLabel: 'First',
        titlePrefix: 'Understand',
        titleItalic: 'the problem',
        description:
          'Breaking down real-world requirements, user needs, and edge cases before writing a single line of code.',
        tags: ['Requirements', 'Users', 'Scope'],
        bgColor: '#F2EFE9',
      },
      {
        stepLabel: 'Then',
        titlePrefix: 'Design',
        titleItalic: 'the structure',
        description:
          'Planning clean component architecture, database schemas, and intuitive interfaces or agent workflows.',
        tags: ['Architecture', 'UI / UX', 'Data Flow'],
        bgColor: '#E7EDE9',
      },
      {
        stepLabel: 'Next',
        titlePrefix: 'Build',
        titleItalic: 'clean code',
        description:
          'Writing maintainable, scalable, and well-tested code across Python, React.js, Node.js, and AI/ML pipelines.',
        tags: ['Frontend', 'AI Agents', 'Backend'],
        bgColor: '#E7ECF2',
      },
      {
        stepLabel: 'Finally',
        titlePrefix: 'Ship &',
        titleItalic: 'iterate',
        description:
          'Optimizing performance, refining the user experience, and deploying reliable solutions that make an impact.',
        tags: ['Performance', 'Testing', 'Deploy'],
        bgColor: '#F2EAE4',
      },
    ],
  },
  contact: {
    headlinePrefix: "Let's Build Something",
    headlineItalic: 'Together.',
    subtitle:
      'Open to full-time, internship, and innovative developer roles where I can build intelligent software and grow with a great team.',
    email: 'nehalkannan06@gmail.com',
    github: 'github.com/Nehal-1826',
    linkedin: 'linkedin.com/in/nehal-k-s-119b83327',
    resumeLabel: 'Download Resume PDF',
    resumeUrl: '/Nehal_K_S_Resume.pdf',
  },
};
