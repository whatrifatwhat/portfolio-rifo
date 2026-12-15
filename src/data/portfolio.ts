export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'GitHub Repos' | 'AI & Content' | 'Gaming';
  year: string;
  tech: string[];
  metrics?: string;
  liveUrl: string;
  repoUrl?: string;
  featured?: boolean;
  accent: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

/**
 * Edit this file to customize every piece of text, link, project,
 * journey entry, and skill shown across your portfolio.
 */
export const portfolioData = {
  personal: {
    name: 'RiF0',
    fullName: 'RiF0',
    handle: '@0xrif0',
    githubHandle: '@whatrifatwhat',
    role: 'Vibe-Coder • AI Tech Creator • Gamer',
    headline: 'Not the average vibe-coder & gamer.',
    subheadline:
      'Surfing the bleeding edge of AI tools, open-source models, viral tech demos, and gaming compatibility layers — sharing high-signal discoveries with 5.3K+ builders and creators on X.',
    availability: 'Open for AI tool promos, collabs & vibe-code builds',
    location: 'Working from home • Since July 2022',
    telegramHandle: '@whatrifat',
    email: 'hello@0xrif0.dev',
    socials: {
      twitter: 'https://x.com/0xrif0',
      telegram: 'https://t.me/whatrifat',
      github: 'https://github.com/whatrifatwhat',
    },
  },

  stats: [
    { label: 'Followers on X', value: '5.3K+' },
    { label: 'Posts Shared', value: '38.3K+' },
    { label: 'GitHub Repos', value: '3+' },
    { label: 'Core Focus', value: 'AI & Gaming' },
  ],

  about: {
    title: 'Curating what’s next in AI, building fast, and gaming hard.',
    paragraphs: [
      "I'm RiF0 (@0xrif0) — a tech creator, vibe-coder, and gamer obsessed with spotting breakout AI tools, open-source LLM releases, and mind-blowing tech demos before they hit the mainstream.",
      'Whether I am vibe-coding sleek web apps, stress-testing free AI video and image generators, or exploring Rust-based console compatibility layers and PC ports on GitHub, I focus on real utility, speed, and high-signal sharing.',
    ],
    principles: [
      {
        title: 'AI & Model Radar',
        detail:
          'Tracking open-source LLMs, generative video/image tools, and viral tech demos the moment they drop.',
      },
      {
        title: 'Vibe-Coding & Shipping',
        detail:
          'Turning raw ideas into clean, interactive web apps and micro-tools rapidly using modern AI-assisted workflows.',
      },
      {
        title: 'Gaming & Open-Source Tech',
        detail:
          'Deep into PC gaming culture, Direct3D/GDK compatibility layers, and community-built performance tools.',
      },
    ],
  },

  projects: [
    {
      id: 'foxhound',
      title: 'foxhound',
      tagline: 'Xbox Series (GDK) compatibility layer for Windows in Rust',
      description:
        'A compatibility layer that runs Xbox Series (GDK) executables on Windows: translating console Direct3D 12 and GPU shaders to PC Direct3D 12/DXIL alongside memory, file, audio, and input APIs.',
      category: 'GitHub Repos',
      year: '2026',
      tech: ['Rust', 'Direct3D 12', 'DXIL', 'Windows', 'GDK'],
      metrics: 'Forked from sebbeeee/foxhound',
      liveUrl: 'https://github.com/whatrifatwhat/foxhound',
      repoUrl: 'https://github.com/whatrifatwhat/foxhound',
      featured: true,
      accent: 'from-[#3E8E7E]/40 via-[#123B36]/60 to-transparent',
    },
    {
      id: 'project-gtac',
      title: 'ProjectGTAC',
      tagline: 'The most advanced GTA VI PC Port community project',
      description:
        'Community-tracked open-source effort exploring PC port architecture, tooling, and compatibility research for next-gen console titles.',
      category: 'Gaming',
      year: '2026',
      tech: ['PC Port', 'Gaming Tech', 'Open Source'],
      metrics: 'Forked from fallingstars78/projectgtac',
      liveUrl: 'https://github.com/whatrifatwhat/ProjectGTAC',
      repoUrl: 'https://github.com/whatrifatwhat/ProjectGTAC',
      featured: true,
      accent: 'from-[#A9CDB8]/25 via-[#3E8E7E]/30 to-transparent',
    },
    {
      id: 'seal',
      title: 'seal',
      tagline: 'Rust blockchain & decentralized encryption tooling',
      description:
        'Open-source Rust repository exploring on-chain access control and decentralized secrets management (forked from on-blockchain/seal).',
      category: 'GitHub Repos',
      year: '2025',
      tech: ['Rust', 'Web3', 'Cryptography', 'Open Source'],
      metrics: 'Forked from on-blockchain/seal',
      liveUrl: 'https://github.com/whatrifatwhat/seal',
      repoUrl: 'https://github.com/whatrifatwhat/seal',
      featured: false,
      accent: 'from-[#3E8E7E]/30 via-[#A9CDB8]/15 to-transparent',
    },
    {
      id: 'ai-tool-spotlights',
      title: 'AI Tool Spotlights & Launches',
      tagline: 'High-reach demos and breakdowns for next-gen AI platforms',
      description:
        'Partnering with emerging AI image, video, and developer toolmakers to showcase real workflows, live clips, and honest takeaways to an engaged tech-native audience on X.',
      category: 'AI & Content',
      year: '2026',
      tech: ['AI Video', 'AI Image', 'Open-Weight LLMs', 'X Content'],
      metrics: '5.3K+ targeted audience',
      liveUrl: 'https://x.com/0xrif0',
      featured: true,
      accent: 'from-[#E4EEEA]/15 via-[#3E8E7E]/35 to-transparent',
    },
  ] as Project[],

  experience: [
    {
      role: 'AI Tech Creator & Curator',
      company: '@0xrif0 on X',
      period: '2022 — Present',
      location: 'Global / X',
      summary:
        'Building an engaged community around AI breakthroughs, free creative generators, open-source LLMs, and standout developer demos.',
      highlights: [
        'Grew to 5,300+ followers with 38.3K+ posts covering AI tools, open-source releases, and tech culture.',
        'Consistently surfaces viral AI video/image generators and open-weight model drops within hours of launch.',
        'Recognized across tech and gaming circles for sharp, no-fluff product picks.',
      ],
      tech: ['AI Tools', 'Open-Source LLMs', 'Tech Curation', 'X / Twitter'],
    },
    {
      role: 'Brand Collaborations & Product Showcases',
      company: 'Independent Partnerships',
      period: 'Ongoing',
      location: 'Remote • Telegram',
      summary:
        'Collaborating with AI startups, SaaS builders, and creative platforms to drive authentic awareness through video walkthroughs and launch posts.',
      highlights: [
        'Produces snappy, high-retention video demos and feature spotlights tailored for builders and creators.',
        'Direct communication and fast turnaround via Telegram (@whatrifat).',
      ],
      tech: ['Product Launches', 'Video Demos', 'Growth', 'Sponsorships'],
    },
    {
      role: 'Vibe-Coder & Open-Source Explorer',
      company: 'github.com/whatrifatwhat',
      period: 'Ongoing',
      location: 'Working from home',
      summary:
        'Experimenting with AI-assisted web builds alongside Rust-based gaming compatibility layers and open-source repos on GitHub.',
      highlights: [
        'Tracks and forks cutting-edge Rust & gaming projects including foxhound, ProjectGTAC, and seal.',
        'Combines modern frontend stacks with AI coding workflows to ship clean web interfaces fast.',
      ],
      tech: ['Rust', 'React', 'TypeScript', 'Tailwind CSS', 'AI Coding'],
    },
  ] as ExperienceItem[],

  skills: [
    {
      category: 'AI & Discovery',
      items: [
        'AI Video & Image Gen',
        'Open-Source LLMs',
        'Prompt Engineering',
        'Product Launches',
        'Tech Demo Curation',
      ],
    },
    {
      category: 'Vibe-Coding & Systems',
      items: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Vite',
        'Rust Ecosystem',
        'AI-Assisted Dev',
      ],
    },
    {
      category: 'Community & Gaming',
      items: [
        'X Content Strategy',
        'Brand Collabs',
        'PC Gaming',
        'GDK / Emulation Layers',
        'CR7 Fan',
      ],
    },
  ] as SkillGroup[],
};
