export type Language = 'en' | 'fil'

export type SkillArea = {
  title: string
  summary: string
  details: string
  tags: string[]
}

export type ExperienceItem = {
  company: string
  role: string
  period: string
  location: string
  highlights: string[]
}

export type ProjectItem = {
  id: string
  title: string
  description: string
  stack: string[]
}

export type Education = {
  school: string
  degree: string
  period: string
}

export type TranslationContent = {
  nav: {
    about: string
    skills: string
    experience: string
    projects: string
  }
  hero: {
    eyebrow: string
    greeting: string
    rolePrefix: string
    title: string
    summary: string
    viewWork: string
  }
  skills: {
    heading: string
    label: string
    viewMore: string
    viewLess: string
    areas: SkillArea[]
  }
  experience: {
    heading: string
    label: string
    items: ExperienceItem[]
  }
  projects: {
    heading: string
    label: string
    items: ProjectItem[]
  }
  education: {
    heading: string
    label: string
    data: Education
  }
  certifications: {
    heading: string
    label: string
    items: string[]
  }
  footer: {
    rights: string
    builtWith: string
  }
  language: {
    switchTo: string
    en: string
    fil: string
  }
  theme: {
    switchToLight: string
    switchToDark: string
  }
  menu: {
    open: string
    close: string
  }
  resume: {
    download: string
  }
}

const en: TranslationContent = {
  nav: {
    about: 'About',
    skills: 'Skills',
    experience: 'Experience',
    projects: 'Projects',
  },
  hero: {
    eyebrow: 'Portfolio',
    greeting: "Hi, I'm Dean",
    rolePrefix: 'a',
    title: 'Senior Software Engineer',
    summary:
      'Senior Software Engineer experienced in building web applications, backend services, APIs, and modern user interfaces. Comfortable working across frontend, backend, databases, cloud infrastructure, and deployment. Experienced in working with international teams and clients and delivering reliable software from development through production.',
    viewWork: 'View Work',
  },
  skills: {
    heading: 'What I Do',
    label: 'Skills & focus areas',
    viewMore: 'View more',
    viewLess: 'View less',
    areas: [
      {
        title: 'Frontend Development',
        summary: 'TypeScript, React, HTML, CSS — responsive and modern user interfaces.',
        details:
          'Build performant, accessible browser applications with React and TypeScript. Experience with component-driven architecture, responsive layouts, and connecting UIs to REST APIs.',
        tags: ['TypeScript', 'JavaScript', 'React', 'HTML', 'CSS'],
      },
      {
        title: 'Backend & APIs',
        summary: 'Python, FastAPI, Java, Spring Boot, REST APIs.',
        details:
          'Design and implement backend services, business logic, and REST APIs. Work with authentication flows, database integration, and production-ready service architecture.',
        tags: ['Python', 'FastAPI', 'Java', 'Spring Boot', 'REST APIs'],
      },
      {
        title: 'AI & Intelligent Systems',
        summary: 'LLM APIs, RAG, AI Agents, embeddings, vector search, prompt workflows.',
        details:
          'Built internal RAG assistants, document processing workflows, and agentic systems that search documents, extract information, and complete multi-step tasks using LLM APIs and vector search.',
        tags: ['LLM APIs', 'RAG', 'AI Agents', 'Embeddings', 'Vector Search'],
      },
      {
        title: 'Cloud & DevOps',
        summary: 'AWS, Docker, Kubernetes, CI/CD — deploy and run services reliably.',
        details:
          'Containerize applications, deploy to cloud environments, and maintain consistent development and production pipelines with Docker, Kubernetes, and AWS.',
        tags: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
      },
    ],
  },
  experience: {
    heading: 'Experience',
    label: 'Professional journey',
    items: [
      {
        company: 'AELER',
        role: 'Senior Software Engineer',
        period: 'Jul 2023 — Present',
        location: 'Remote',
        highlights: [
          'Built full-stack features using TypeScript, React, Python, and REST APIs.',
          'Developed backend services with FastAPI and worked with PostgreSQL for application data.',
          'Built an internal RAG assistant that searched company documents and returned answers using an LLM.',
          'Created an LLM-based document workflow to extract, summarize, and organize information from business files.',
          'Built a small AI agent workflow that called APIs and completed multistep tasks based on user requests.',
          'Used AWS, Docker, and Kubernetes to deploy and run application services.',
        ],
      },
      {
        company: 'Upwork',
        role: 'Freelance Full Stack Developer',
        period: 'Apr 2020 — Jul 2023',
        location: 'Remote',
        highlights: [
          'Built web applications for clients in the US, UK, EU, Australia, and Canada.',
          'Developed responsive frontend features using React, JavaScript, and TypeScript.',
          'Created backend APIs and business logic using Python and Java.',
          'Built and maintained PostgreSQL databases, API integrations, and authentication flows.',
          'Deployed applications to cloud environments and used Docker for consistent development and deployment.',
          'Worked directly with founders and clients to plan features, fix issues, and deliver projects from start to finish.',
        ],
      },
      {
        company: 'Accenture',
        role: 'Software Engineer',
        period: 'Jan 2017 — Apr 2020',
        location: 'Remote',
        highlights: [
          'Developed and maintained enterprise web applications for business teams.',
          'Built backend services and REST APIs using Java and Spring Boot.',
          'Worked with frontend teams to connect web interfaces with backend services.',
          'Created SQL queries and worked with relational databases for application data.',
          'Fixed bugs, improved existing features, and supported production releases.',
          'Worked with developers, testers, and business teams in an Agile environment.',
        ],
      },
    ],
  },
  projects: {
    heading: 'Projects',
    label: 'Selected work & builds',
    items: [
      {
        id: 'enterprise-knowledge-assistant',
        title: 'Enterprise Knowledge Assistant',
        description:
          'Built an internal assistant that searched company documents and gave answers based on relevant content.',
        stack: ['Python', 'FastAPI', 'LLM APIs', 'RAG', 'Embeddings', 'Vector Search', 'PostgreSQL'],
      },
      {
        id: 'ai-document-processing',
        title: 'AI Document Processing Workflow',
        description:
          'Created a workflow that processed business documents, extracted useful information, generated summaries, and returned structured results.',
        stack: ['Python', 'LLM APIs', 'FastAPI', 'AWS'],
      },
      {
        id: 'full-stack-cloud',
        title: 'Full Stack Cloud Application',
        description:
          'Built a web application with a React and TypeScript frontend, backend APIs, PostgreSQL data storage, and containerized deployment.',
        stack: ['React', 'TypeScript', 'FastAPI', 'Spring Boot', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes'],
      },
      {
        id: 'agentic-ai-workflow',
        title: 'Agentic AI Workflow',
        description:
          'Built an AI workflow that could understand a request, choose the right tool or API, complete several steps, and return the final result.',
        stack: ['Python', 'LLM APIs', 'Tool Calling', 'REST APIs', 'Docker'],
      },
    ],
  },
  education: {
    heading: 'Education',
    label: 'Academic background',
    data: {
      school: 'National Taiwan University',
      degree: "Bachelor's Degree, Computer Science",
      period: 'Sep 2012 — Jun 2016',
    },
  },
  certifications: {
    heading: 'Certifications',
    label: 'Professional credentials',
    items: [
      'Artificial Intelligence Essentials V2',
      'Getting Started with Deep Learning by Using Power AI',
      'React Certificate',
      'Professional Scrum Product Owner I',
      'Microsoft Certified: Azure Fundamentals',
    ],
  },
  footer: {
    rights: 'All rights reserved.',
    builtWith: 'Built with React & TypeScript',
  },
  language: {
    switchTo: 'Switch language',
    en: 'EN',
    fil: 'FIL',
  },
  theme: {
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
  },
  menu: {
    open: 'Open menu',
    close: 'Close menu',
  },
  resume: {
    download: 'Resume',
  },
}

const fil: TranslationContent = {
  nav: {
    about: 'Tungkol',
    skills: 'Kasanayan',
    experience: 'Karanasan',
    projects: 'Mga Proyekto',
  },
  hero: {
    eyebrow: 'Portfolio',
    greeting: 'Kamusta, ako si Dean',
    rolePrefix: 'isang',
    title: 'Nangungunang Software Engineer',
    summary:
      'Nangungunang Software Engineer na may karanasan sa pagbuo ng web applications, backend services, APIs, at modernong user interfaces. Sanay sa frontend, backend, databases, cloud infrastructure, at deployment. May karanasan sa pakikipagtrabaho sa international teams at clients at sa paghahatid ng maaasahang software mula development hanggang production.',
    viewWork: 'Tingnan ang Trabaho',
  },
  skills: {
    heading: 'Ano ang Ginagawa Ko',
    label: 'Mga kasanayan at pokus',
    viewMore: 'Tingnan pa',
    viewLess: 'Bawasan',
    areas: [
      {
        title: 'Frontend Development',
        summary: 'TypeScript, React, HTML, CSS — responsive at modernong user interfaces.',
        details:
          'Gumagawa ng mabilis at accessible na browser applications gamit ang React at TypeScript. May karanasan sa component-driven architecture, responsive layouts, at pagkonekta ng UI sa REST APIs.',
        tags: ['TypeScript', 'JavaScript', 'React', 'HTML', 'CSS'],
      },
      {
        title: 'Backend at APIs',
        summary: 'Python, FastAPI, Java, Spring Boot, REST APIs.',
        details:
          'Nagdidisenyo at nagpapatupad ng backend services, business logic, at REST APIs. Sanay sa authentication flows, database integration, at production-ready service architecture.',
        tags: ['Python', 'FastAPI', 'Java', 'Spring Boot', 'REST APIs'],
      },
      {
        title: 'AI at Intelligent Systems',
        summary: 'LLM APIs, RAG, AI Agents, embeddings, vector search, prompt workflows.',
        details:
          'Nakagawa ng internal RAG assistants, document processing workflows, at agentic systems na naghahanap sa documents, kumukuha ng impormasyon, at tumutupad ng multi-step tasks gamit ang LLM APIs at vector search.',
        tags: ['LLM APIs', 'RAG', 'AI Agents', 'Embeddings', 'Vector Search'],
      },
      {
        title: 'Cloud at DevOps',
        summary: 'AWS, Docker, Kubernetes, CI/CD — maaasahang deployment at pagpapatakbo ng services.',
        details:
          'Nagko-containerize ng applications, nagde-deploy sa cloud environments, at nagpapanatili ng consistent development at production pipelines gamit ang Docker, Kubernetes, at AWS.',
        tags: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
      },
    ],
  },
  experience: {
    heading: 'Karanasan',
    label: 'Propesyonal na paglalakbay',
    items: [
      {
        company: 'AELER',
        role: 'Nangungunang Software Engineer',
        period: 'Hul 2023 — Kasalukuyan',
        location: 'Remote',
        highlights: [
          'Nakagawa ng full-stack features gamit ang TypeScript, React, Python, at REST APIs.',
          'Nag-develop ng backend services gamit ang FastAPI at nagtrabaho sa PostgreSQL para sa application data.',
          'Nakagawa ng internal RAG assistant na naghahanap sa company documents at nagbibigay ng sagot gamit ang LLM.',
          'Gumawa ng LLM-based document workflow para mag-extract, mag-summarize, at mag-organize ng impormasyon mula sa business files.',
          'Nakagawa ng maliit na AI agent workflow na tumatawag sa APIs at tumutupad ng multistep tasks batay sa user requests.',
          'Gumamit ng AWS, Docker, at Kubernetes para mag-deploy at magpatakbo ng application services.',
        ],
      },
      {
        company: 'Upwork',
        role: 'Freelance Full Stack Developer',
        period: 'Abr 2020 — Hul 2023',
        location: 'Remote',
        highlights: [
          'Nakagawa ng web applications para sa clients sa US, UK, EU, Australia, at Canada.',
          'Nag-develop ng responsive frontend features gamit ang React, JavaScript, at TypeScript.',
          'Gumawa ng backend APIs at business logic gamit ang Python at Java.',
          'Nagtayo at nag-maintain ng PostgreSQL databases, API integrations, at authentication flows.',
          'Nag-deploy ng applications sa cloud environments at gumamit ng Docker para sa consistent development at deployment.',
          'Direktang nakipagtrabaho sa founders at clients para magplano ng features, mag-ayos ng issues, at maghatid ng projects mula simula hanggang dulo.',
        ],
      },
      {
        company: 'Accenture',
        role: 'Software Engineer',
        period: 'Ene 2017 — Abr 2020',
        location: 'Remote',
        highlights: [
          'Nag-develop at nag-maintain ng enterprise web applications para sa business teams.',
          'Nakagawa ng backend services at REST APIs gamit ang Java at Spring Boot.',
          'Nakipagtulungan sa frontend teams para ikonekta ang web interfaces sa backend services.',
          'Gumawa ng SQL queries at nagtrabaho sa relational databases para sa application data.',
          'Nag-ayos ng bugs, nag-improve ng existing features, at sumuporta sa production releases.',
          'Nakipagtrabaho sa developers, testers, at business teams sa Agile environment.',
        ],
      },
    ],
  },
  projects: {
    heading: 'Mga Proyekto',
    label: 'Piniling trabaho at proyekto',
    items: [
      {
        id: 'enterprise-knowledge-assistant',
        title: 'Enterprise Knowledge Assistant',
        description:
          'Nakagawa ng internal assistant na naghahanap sa company documents at nagbibigay ng sagot batay sa relevant content.',
        stack: ['Python', 'FastAPI', 'LLM APIs', 'RAG', 'Embeddings', 'Vector Search', 'PostgreSQL'],
      },
      {
        id: 'ai-document-processing',
        title: 'AI Document Processing Workflow',
        description:
          'Gumawa ng workflow na nagpro-proseso ng business documents, kumukuha ng kapaki-pakinabang na impormasyon, gumagawa ng summaries, at nagbabalik ng structured results.',
        stack: ['Python', 'LLM APIs', 'FastAPI', 'AWS'],
      },
      {
        id: 'full-stack-cloud',
        title: 'Full Stack Cloud Application',
        description:
          'Nakagawa ng web application na may React at TypeScript frontend, backend APIs, PostgreSQL data storage, at containerized deployment.',
        stack: ['React', 'TypeScript', 'FastAPI', 'Spring Boot', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes'],
      },
      {
        id: 'agentic-ai-workflow',
        title: 'Agentic AI Workflow',
        description:
          'Nakagawa ng AI workflow na nakakaunawa ng request, pumipili ng tamang tool o API, tumutupad ng ilang hakbang, at nagbabalik ng final result.',
        stack: ['Python', 'LLM APIs', 'Tool Calling', 'REST APIs', 'Docker'],
      },
    ],
  },
  education: {
    heading: 'Edukasyon',
    label: 'Akademikong background',
    data: {
      school: 'National Taiwan University',
      degree: 'Bachelor\'s Degree, Computer Science',
      period: 'Set 2012 — Hun 2016',
    },
  },
  certifications: {
    heading: 'Mga Sertipikasyon',
    label: 'Propesyonal na credentials',
    items: [
      'Artificial Intelligence Essentials V2',
      'Getting Started with Deep Learning by Using Power AI',
      'React Certificate',
      'Professional Scrum Product Owner I',
      'Microsoft Certified: Azure Fundamentals',
    ],
  },
  footer: {
    rights: 'Lahat ng karapatan ay nakalaan.',
    builtWith: 'Ginawa gamit ang React at TypeScript',
  },
  language: {
    switchTo: 'Palitan ang wika',
    en: 'EN',
    fil: 'FIL',
  },
  theme: {
    switchToLight: 'Lumipat sa light mode',
    switchToDark: 'Lumipat sa dark mode',
  },
  menu: {
    open: 'Buksan ang menu',
    close: 'Isara ang menu',
  },
  resume: {
    download: 'I-download ang Resume',
  },
}

export const translations: Record<Language, TranslationContent> = { en, fil }

export const navLinks = [
  { key: 'about' as const, href: '#about' },
  { key: 'skills' as const, href: '#skills' },
  { key: 'experience' as const, href: '#experience' },
  { key: 'projects' as const, href: '#projects' },
]
