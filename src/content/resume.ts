export const resume = {
  headline: 'Full-Stack Software Developer',
  location: 'Cagayan de Oro, Philippines',
  website: 'https://www.jameschristopher.online',
  websiteLabel: 'jameschristopher.online',
  githubLabel: 'github.com/RiasGremoryHSDXD',
  linkedinLabel: 'linkedin.com/in/james-christopher-tagupa',
  summary:
    'BS Information Technology student at USTP focused on full-stack web development with React, Next.js, TypeScript, Python (FastAPI, Django), Node.js, and PostgreSQL. Seeking a Software Engineering Internship or Junior Developer role to build reliable, maintainable production applications.',
  skills: {
    languages: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'SQL', 'Java', 'C'],
    frontend: ['React', 'Next.js', 'React Native', 'Tailwind CSS', 'HTML5', 'CSS3'],
    backend: ['FastAPI', 'Django', 'Node.js', 'Express.js', 'REST APIs'],
    databases: ['PostgreSQL', 'MySQL', 'MongoDB'],
    tools: ['Git', 'GitHub', 'Docker', 'Firebase', 'Supabase', 'Vercel'],
  },
  projects: [
    {
      projectSlug: 'ai-chat-manager',
      title: 'AI Chat Manager',
      role: 'Sole Developer',
      tech: 'React, TypeScript, Tailwind CSS',
      repoLabel: 'github.com/RiasGremoryHSDXD/ai-chat-manager',
      repoUrl: 'https://github.com/RiasGremoryHSDXD/ai-chat-manager',
      bullets: [
        'Engineered a React and TypeScript single-page application to organize, tag, filter, and export AI conversations across ChatGPT, Claude, and Gemini.',
        'Implemented sub-50ms client-side fuzzy search indexing across nested Markdown and syntax-highlighted code blocks with one-click copy.',
        'Designed a privacy-first local storage architecture paired with bulk export utilities for structured JSON and Markdown files.',
      ],
    },
    {
      projectSlug: 'serbisure',
      title: 'SerbiSure',
      role: 'Backend Developer',
      tech: 'Python, FastAPI, PostgreSQL, TypeScript',
      repoLabel: 'github.com/RiasGremoryHSDXD/SerbiSure-Frontend',
      repoUrl: 'https://github.com/RiasGremoryHSDXD/SerbiSure-Frontend',
      bullets: [
        'Developed RESTful Python and FastAPI backend workflows for domestic service worker onboarding, authentication, and verification tracking.',
        'Designed normalized PostgreSQL schemas covering booking states, customer reviews, service rates, and user records.',
        'Collaborated with frontend developers to define API contracts, delivering an end-to-end verified helper search and booking workflow.',
      ],
    },
    {
      projectSlug: 'vibeo',
      title: 'Vibeo',
      role: 'Backend Developer',
      tech: 'JavaScript, Node.js, Express.js, ML Integration',
      repoLabel: 'github.com/RiasGremoryHSDXD/Vibeo',
      repoUrl: 'https://github.com/RiasGremoryHSDXD/Vibeo',
      bullets: [
        'Built Node.js and Express.js backend handlers for streaming catalog queries, session verification, and user watch history.',
        'Integrated machine-learning recommendation service outputs to surface personalized percentage match scores across movie discovery cards.',
        'Cached movie poster assets and metadata to minimize repeated model lookups and structure data flow across frontend, backend, and ML services.',
      ],
    },
  ],
  education: [
    {
      institution: 'University of Science and Technology of Southern Philippines (USTP)',
      degree: 'Bachelor of Science in Information Technology',
      location: 'Cagayan de Oro, Philippines',
      period: '2023 – 2027 (Expected)',
    },
    {
      institution: 'PHINMA Cagayan de Oro College (COC)',
      degree: 'Senior High School — ICT Programming (With Honors)',
      location: 'Cagayan de Oro, Philippines',
      period: '2021 – 2022',
    },
  ],
  leadership: [
    {
      organization: 'Society of Information Technology Enthusiasts (SITE — USTP)',
      role: 'Member & Event Organizer',
      period: '2024 – 2026',
      bullets: [
        'Contributed to the USTP student developer community over two years through technical events and peer collaboration.',
        'Served on the organizing team for USTP CDO’s inaugural HACK IT ON 2026 hackathon, coordinating logistics and event execution.',
      ],
    },
  ],
};
