// All the words on the site live here. Edit this file to update the content.

export const profile = {
  name: 'Haniyeh Jalayeri',
  title: 'Full stack and AI developer',
  location: 'Toronto, Ontario',
  github: 'https://github.com/HaniJal',
  linkedin: 'https://www.linkedin.com/in/haniyeh-jalayeri/',
  pdf: '/assets/Haniyeh_Jalayeri_Resume.pdf',
  intro:
    'I build web applications and AI agents with Python, C#/.NET, React and TypeScript. I came to software from research, so I care about answers you can check.',
}

export const about = {
  text: [
    'I am a full stack developer co-op at MEDIC, Mohawk College IDEAWORKS, where I build and maintain features across the frontend, APIs and database.',
    'Outside work I build AI applications: retrieval systems, tool-using agents and multi-agent pipelines. I like narrow tools, clear limits and answers that show their sources.',
    'Before software I earned a PhD in mining engineering and spent years analyzing research data. That habit of checking results is how I approach debugging and testing today.',
  ],
  facts: [
    { name: 'Current role', value: 'Full Stack Developer Co-op, MEDIC' },
    { name: 'Based in', value: 'Toronto, Ontario' },
    { name: 'Main stack', value: 'Python, FastAPI, React, TypeScript, Java, C#/.NET,' },
    { name: 'Education', value: 'Software development diploma, 93.5% GPA' },
    { name: 'Doctorate', value: 'PhD, Mining Engineering' },
    { name: 'Certification', value: 'Azure Fundamentals (AZ-900)' },
  ],
}

export const featured = {
  title: 'World Cup 2026 AI Analytics',
  image: '/projects/worldcup.jpg',
  alt: 'World Cup 2026 AI Analytics chat page with suggested questions',
  summary:
    'Ask about the tournament in plain English. An AI agent decides where to look, and the page shows which sources each answer came from.',
  decisions: [
    { title: 'No free-form SQL', text: 'The agent calls narrow functions and never writes its own queries, which keeps results predictable.' },
    { title: 'Limits in code', text: 'The tool loop stops after five rounds. Each visitor has a request limit and total API spending has a cap.' },
    { title: 'Safe re-indexing', text: 'Hash-based IDs mean that re-indexing updates existing vectors instead of duplicating them.' },
  ],
  tech: 'Python, FastAPI, Claude API, PostgreSQL, Qdrant, React, TypeScript, Docker',
  code: 'https://github.com/HaniJal/worldcup-ai-project',
}

export const projects = [
  {
    title: 'FlexCare',
    image: '/projects/flexcare.jpg',
    alt: 'FlexCare landing page',
    summary:
      'A recovery assistant for muscle and joint pain. Users mark pain on a body map, and a pipeline of agents assesses it, runs a safety check, then suggests a recovery plan or a provider. Built with a teammate at the GenAI Genesis 2026 hackathon.',
    tech: 'React, FastAPI, Gemini, Railtracks, Tailwind CSS',
    links: [
      { text: 'Open the app', href: 'https://flex-care.replit.app' },
      { text: 'Watch the demo', href: 'https://www.youtube.com/watch?v=e_RdboLkEEc' },
      { text: 'GitHub', href: 'https://github.com/HaniJal/FlexCare' },
    ],
  },
  {
    title: 'MedBot triage agent',
    image: '/projects/medbot.jpg',
    alt: 'MedBot terminal output showing a symptom triage report',
    summary:
      'A GPT-4o agent that chains four typed tools to go from symptoms to medications to the best-matched clinic, ranked by urgency and relevance. It uses mock medical data and is for education only.',
    tech: 'Python, OpenAI Agents SDK, GPT-4o',
    links: [{ text: 'GitHub', href: 'https://github.com/HaniJal/AI-Healthcare-Triage-Agent-MedBot-' }],
  },
]

export const moreProjects = [
  {
    title: 'Doctors Database',
    text: 'A desktop app that browses a SQL Server database of Doctor Who characters, episodes and photos.',
    tech: 'C#, .NET Framework, Entity Framework, LINQ, Windows Forms',
    link: { text: 'GitHub', href: 'https://github.com/HaniJal/Doctors-Database' },
  },
  {
    title: 'Sketch Town Trip',
    text: 'Draw a town with crayons and Gemini turns it into a playable 3D world.',
    tech: 'TypeScript, React, Three.js',
    link: { text: 'GitHub', href: 'https://github.com/HaniJal/Sketch-Town-Trip' },
  },
  {
    title: 'ML App',
    text: 'A command-line app that trains, saves and reloads models for house prices and phishing detection.',
    tech: 'Python, scikit-learn, pandas',
    link: { text: 'GitHub', href: 'https://github.com/HaniJal/MLApp' },
  },
  {
    title: 'Space Invaders',
    text: 'The arcade game drawn in SVG, with three difficulty levels.',
    tech: 'JavaScript, SVG, CSS',
    link: { text: 'Play the game', href: 'https://hanijal.github.io/Space-Invaders/' },
  },
  {
    title: 'Game of Life',
    text: 'Conway’s Game of Life as a desktop app, with an animated grid that can be randomized.',
    tech: 'Java, JavaFX',
    link: { text: 'GitHub', href: 'https://github.com/HaniJal/Game-of-Life' },
  },
]

export const jobs = [
  {
    role: 'Full Stack Developer Co-op',
    org: 'MEDIC / Mohawk College IDEAWORKS',
    when: 'May 2026 – Present',
    home: [
      'Build and maintain features with Python, FastAPI, PostgreSQL, React, TypeScript, Node.js and Remix.',
      'Develop multi-factor authentication, including TOTP verification and secure secret storage.',
      'Write test cases that catch regressions before code is merged, and trace bugs to their root cause.',
    ],
    full: [
      'Build and maintain application features across the stack using Python, FastAPI, PostgreSQL, React, TypeScript, Node.js and Remix.',
      'Develop multi-factor authentication (MFA), including TOTP-based verification and secure secret storage.',
      'Write test cases to verify new features and bug fixes and to catch regressions before code is merged.',
      'Diagnose and fix bugs across the frontend, REST APIs, database, authentication and development environment using systematic debugging and root-cause analysis.',
      'Build and integrate REST APIs and backend services that validate, process, store and retrieve application data.',
      'Collaborate with developers using Git branches, pull requests, code reviews, Docker and Agile practices.',
    ],
  },
  {
    role: 'Math Tutor',
    org: 'Mohawk College',
    when: 'May 2025 – Apr 2026',
    home: ['Explained technical and analytical concepts to students with varying levels of experience.'],
    full: ['Explained technical and analytical concepts clearly to students with varying levels of experience.'],
  },
  {
    role: 'Postdoctoral Fellow / Researcher',
    org: 'Université de Sherbrooke; University of Tehran, Iran',
    when: 'Sep 2018 – Feb 2022',
    home: ['Analyzed large datasets, validated results and managed data-driven research projects for multidisciplinary teams.'],
    full: [
      'Analyzed large datasets, validated results and prepared technical reports; managed data-driven research projects for multidisciplinary teams.',
    ],
  },
]

export const skills = [
  { group: 'Languages', items: 'Python, Java, C#/.NET, TypeScript, JavaScript, SQL' },  
  { group: 'Backend', items: 'FastAPI, Pydantic, SQLAlchemy (async), REST APIs, Node.js, Entity Framework, LINQ' },
  { group: 'Frontend', items: 'React, Remix, Vite, Tailwind CSS, Material UI, HTML, CSS' },
  { group: 'AI and data', items: 'RAG, LLM agents, Claude API (tool use), OpenAI Agents SDK, Gemini API, Qdrant, sentence-transformers, scikit-learn, pandas' },
  { group: 'AI coding tools', items: 'Claude Code, Codex' },
  { group: 'Databases', items: 'PostgreSQL, SQL Server, relational database design' },
  { group: 'Testing and practices', items: 'Test case design, debugging, root-cause analysis, data validation, code review, Agile' },
  { group: 'Cloud and tools', items: 'Microsoft Azure, Docker, Docker Compose, Git, GitHub, Bitbucket, Jira, Confluence' },
]

export const education = [
  { title: 'Advanced Diploma, Computer Systems Technology – Software Development', detail: 'Mohawk College, Hamilton, ON. GPA 93.5%' },
  { title: 'Ph.D., Mining Engineering', detail: 'Shahrood University of Technology, Iran' },
]

export const awards = [
  'Microsoft Certified: Azure Fundamentals (AZ-900), March 2026',
  'Dean’s Honours List, Mohawk College (Fall 2024, Winter 2025, Fall 2025, Winter 2026)',
  'Morris Epstein Entrance Scholarship (2025)',
  'Zonta Club of Hamilton 1 Bursary (2025)',
]

export const resume = {
  updated: 'September 2026',
  summary:
    'Full stack developer with hands-on experience building and maintaining production features in Python (FastAPI), PostgreSQL, React, TypeScript, Node.js and Remix. Skilled at debugging, root-cause analysis and writing test cases that keep code reliable. Also builds AI applications, including a retrieval-augmented generation (RAG) system and tool-calling LLM agents. Quick to learn unfamiliar codebases.',
  projects: [
    {
      title: 'World Cup 2026 AI Analytics (RAG + Agent)',
      href: 'https://github.com/HaniJal/worldcup-ai-project',
      tech: 'Python, FastAPI, Qdrant, PostgreSQL, Claude API, Docker',
      points: [
        'Built a RAG backend that answers natural-language questions about 48 teams, 104 matches and 1,248 players by embedding text summaries generated from PostgreSQL records with sentence-transformers and retrieving them from a Qdrant vector store using cosine similarity and metadata filters.',
        'Designed an indexing pipeline with deterministic, hash-based point IDs so re-indexing updates existing vectors instead of duplicating them.',
        'Built a Claude tool-use agent that routes each question to one of five fixed, parameterized database queries, the vector knowledge base, or live web search (Tavily), with a capped tool-call loop; avoided text-to-SQL to keep queries safe and predictable.',
        'Modeled the tournament data in async SQLAlchemy, seeded it from CSV files, and exposed teams, matches, RAG and agent endpoints through a FastAPI REST API; containerized the API, PostgreSQL and Qdrant with Docker Compose.',
      ],
    },
    {
      title: 'FlexCare – AI Recovery Assistant',
      href: 'https://github.com/HaniJal/FlexCare',
      tech: 'React, Python, FastAPI, Gemini API, Railtracks, Tailwind CSS',
      points: [
        'Built a full-stack AI recovery assistant at GenAI Genesis Hackathon 2026 with a team, coordinating a multi-agent pipeline (assessment, safety, recovery or referral) behind a React frontend and FastAPI backend.',
      ],
    },
    {
      title: 'AI Healthcare Triage Agent (MedBot)',
      href: 'https://github.com/HaniJal/AI-Healthcare-Triage-Agent-MedBot-',
      tech: 'Python, OpenAI Agents SDK',
      points: [
        'Developed an LLM-powered triage application using the OpenAI Agents SDK with custom tools and structured workflows.',
        'Designed typed tool interfaces and validation logic to improve reliability, and implemented Python ranking logic over structured data.',
      ],
    },
  ],
}
