export interface ReachMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  positive: boolean;
  note?: string;
}

export interface PostShowcase {
  id: string;
  tag: 'AI TOOL' | 'AI DEMO' | 'VIRAL TAKE' | 'AI AGENTS';
  title: string;
  caption: string;
  url: string;
  thumbnail?: string;
  duration?: string;
  postedAgo: string;
  views: string;
  likes: string;
  bookmarks: string;
  replies: string;
  reposts: string;
}

export interface GitHubBuild {
  name: string;
  language: string;
  summary: string;
  origin: string;
  url: string;
  updated: string;
}

export interface RateTier {
  index: string;
  name: string;
  price: string;
  unit: string;
  featured?: boolean;
  badge?: string;
  summary: string;
  deliverables: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const mediaKitData = {
  identity: {
    name: 'RiF0',
    handle: '@0xrif0',
    xUrl: 'https://x.com/0xrif0',
    xDmUrl: 'https://x.com/messages/compose?recipient_id=1547045133140381698',
    telegramHandle: '@whatrifat',
    telegramUrl: 'https://t.me/whatrifat',
    githubHandle: '@whatrifatwhat',
    githubUrl: 'https://github.com/whatrifatwhat',
    avatar: '/media/avatar.jpg',
    status: 'OPEN FOR COLLABS · Q4 2026',
    headline: 'AI tools, workflows & demos that actually convert.',
    subhead:
      'Not the average vibe-coder & gamer. I break down breakout AI products, free creative tools, and open-source models for a fast-moving builder audience on X.',
    bioLine: 'AI TOOLS · MOTION & DEMOS · OPEN-SOURCE MODELS · VIBE-CODE',
    joined: 'Active on X since Jul 2022',
    location: 'Worldwide / Remote',
  },

  heroStats: [
    { label: '90D IMPRESSIONS', value: '22.1M', delta: '+38K%' },
    { label: '90D ENGAGEMENTS', value: '206.7K', delta: '+5K%' },
    { label: 'TOTAL FOLLOWERS', value: '5.7K', delta: '4.5K active 24h' },
  ],

  reach: {
    periodLabel: 'VERIFIED X ANALYTICS · 3 MONTHS (SEP 23 – DEC 21, 2026)',
    headlineMetric: {
      label: 'Total Impressions',
      value: '22.1M',
      delta: '↑ 38K% vs prior 90d',
      peakNote: 'Daily peak > 9.0M impressions (Dec 20)',
    },
    // Normalized relative bar heights from the 3M X Analytics daily impressions chart
    dailyBars: [
      1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
      4, 5, 11, 11, 6, 4, 3, 2, 2, 3, 9, 4, 3, 2, 2, 2, 11, 98, 32,
    ],
    metrics: [
      { id: 'engagements', label: 'Engagements', value: '206.7K', delta: '↑ 5K%', positive: true },
      { id: 'likes', label: 'Likes', value: '127.3K', delta: '↑ 5K%', positive: true },
      { id: 'bookmarks', label: 'Bookmarks', value: '37.6K', delta: '↑ 85K%', positive: true },
      { id: 'profile-visits', label: 'Profile Visits', value: '26.5K', delta: '↑ 5K%', positive: true },
      { id: 'replies', label: 'Replies', value: '8.1K', delta: '↑ 612%', positive: true },
      { id: 'reposts', label: 'Reposts', value: '4.6K', delta: '↑ 3K%', positive: true },
      { id: 'shares', label: 'Shares', value: '2.2K', delta: '↑ 10K%', positive: true },
      { id: 'eng-rate', label: 'Engagement Rate', value: '0.9%', delta: 'High-reach viral mix', positive: true },
    ] as ReachMetric[],
    followers: {
      total: '5.7K',
      active24h: '4.5K',
      activeRatio: '78.9%',
      verified: '1.7K',
      verifiedRatio: '29.8%',
    },
  },

  audience: {
    periodLabel: 'AUDIENCE DEMOGRAPHICS · BASED ON LIKES (3M)',
    ageSummary: '85.3% aged 18–34',
    ages: [
      { range: '25–34', pct: 43.9, highlight: true },
      { range: '18–24', pct: 41.4, highlight: true },
      { range: '35–44', pct: 7.5, highlight: false },
      { range: '13–17', pct: 4.0, highlight: false },
      { range: '45–54', pct: 1.6, highlight: false },
      { range: '65+', pct: 0.9, highlight: false },
      { range: '55–64', pct: 0.6, highlight: false },
    ],
    gender: [
      { label: 'Male', pct: 85.5 },
      { label: 'Female', pct: 13.8 },
      { label: 'Not specified', pct: 0.7 },
    ],
    countries: [
      { name: 'United States', code: 'US', pct: 12.6, top: true },
      { name: 'India', code: 'IN', pct: 10.6, top: false },
      { name: 'Brazil', code: 'BR', pct: 9.7, top: false },
      { name: 'Mexico', code: 'MX', pct: 5.3, top: false },
      { name: 'Argentina', code: 'AR', pct: 4.7, top: false },
      { name: 'Other Worldwide', code: 'GL', pct: 57.1, top: false },
    ],
    devices: [
      { name: 'Android', pct: 48.7 },
      { name: 'iOS', pct: 34.6 },
      { name: 'Web / Desktop', pct: 16.7 },
    ],
    // 7 days (Mo..Su) x 6 time bands (12A, 4A, 8A, 12P, 4P, 8P) intensity 1..4 from X Analytics
    activeMatrix: [
      [4, 2, 4, 2, 4, 2, 2], // 12 AM - 4 AM
      [4, 1, 2, 1, 2, 2, 1], // 4 AM - 8 AM
      [4, 1, 2, 3, 1, 1, 1], // 8 AM - 12 PM
      [2, 1, 1, 1, 1, 1, 3], // 12 PM - 4 PM
      [2, 2, 2, 2, 2, 2, 4], // 4 PM - 8 PM
      [2, 3, 4, 2, 2, 3, 4], // 8 PM - 12 AM
    ],
    activeRows: ['12A', '4A', '8A', '12P', '4P', '8P'],
    activeDays: ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'],
  },

  capabilities: [
    {
      index: '01',
      title: 'AI Tool Spotlights & Launch Clips',
      detail:
        'Hands-on product testing turned into concise, high-retention video clips and clear feature breakdowns built for X feeds.',
      tags: ['AI Video', 'AI Image', 'SaaS Launches'],
    },
    {
      index: '02',
      title: 'Open-Source & Model Coverage',
      detail:
        'Fast coverage of new open-weight LLMs, Hugging Face drops, and uncensored/local model releases while the conversation is peaking.',
      tags: ['Open LLMs', 'Hugging Face', 'Dev Tools'],
    },
    {
      index: '03',
      title: 'Vibe-Code & Systems Fluency',
      detail:
        'Not just a repost page — I actively ship React/TypeScript web builds and explore Rust gaming/compatibility layers on GitHub.',
      tags: ['React / TS', 'Rust OSS', 'Technical Cred'],
    },
  ],

  posts: [
    {
      id: 'post-celebs',
      tag: 'VIRAL TAKE',
      title: 'AI Video Realism & Cultural Commentary',
      caption: 'AI is becoming extremely horrible for celebrities.👀',
      url: 'https://x.com/0xrif0/status/2134601520037728551',
      thumbnail: '/media/post-celebs.jpg',
      duration: '00:09',
      postedAgo: '19h snapshot',
      views: '7.2K',
      likes: '33',
      bookmarks: '16',
      replies: '1',
      reposts: '1',
    },
    {
      id: 'post-museai',
      tag: 'AI TOOL',
      title: 'Muse AI Free Video Workflow Demo',
      caption:
        "Muse Ai really insane👀 — Made this video with Muse AI and it didn't cost me a single penny🤯",
      url: 'https://x.com/0xrif0/status/2134883336107835665',
      thumbnail: '/media/post-museai.jpg',
      duration: '02:00',
      postedAgo: '50m snapshot',
      views: '500',
      likes: '8',
      bookmarks: '3',
      replies: '3',
      reposts: '0',
    },
    {
      id: 'post-agents',
      tag: 'AI AGENTS',
      title: 'OpenAI Multi-Agent Experiment Quote',
      caption:
        'still single me😭 — Quote on viral OpenAI multi-agent training story',
      url: 'https://x.com/0xrif0/status/2134858676666315256',
      thumbnail: '/media/post-agents.jpg',
      duration: '00:12',
      postedAgo: '2h snapshot',
      views: '1.2K',
      likes: '12',
      bookmarks: '3',
      replies: '2',
      reposts: '0',
    },
    {
      id: 'post-dario',
      tag: 'VIRAL TAKE',
      title: 'AI Industry Viral Site Reaction',
      caption: 'Who made this😂 — Sharing trending AI community reaction link',
      url: 'https://x.com/0xrif0/status/2134673487147217317',
      postedAgo: '14h snapshot',
      views: '3.7K',
      likes: '9',
      bookmarks: '2',
      replies: '0',
      reposts: '0',
    },
    {
      id: 'post-zsky',
      tag: 'AI DEMO',
      title: 'zsky.ai Unlimited AI Video & Image Spotlight',
      caption:
        'Highlighting zsky.ai free-tier AI video and image generation workflow for creators.',
      url: 'https://x.com/0xrif0/status/2132702301362241648',
      postedAgo: 'Recent post',
      views: 'Live on X',
      likes: '—',
      bookmarks: '—',
      replies: '—',
      reposts: '—',
    },
    {
      id: 'post-deepseek',
      tag: 'AI DEMO',
      title: 'DeepSeek-V4.1-Flash-1214 Open-Weight Drop',
      caption:
        'Tracking @OpenUncensored release under 16 hours after launch on Hugging Face.',
      url: 'https://x.com/0xrif0/status/2132694556168855815',
      postedAgo: 'Recent post',
      views: 'Live on X',
      likes: '—',
      bookmarks: '—',
      replies: '—',
      reposts: '—',
    },
  ] as PostShowcase[],

  githubBuilds: [
    {
      name: 'foxhound',
      language: 'Rust',
      summary:
        'Compatibility layer running Xbox Series (GDK) executables on Windows via Direct3D 12/DXIL shader translation.',
      origin: 'Fork of sebbeeee/foxhound',
      url: 'https://github.com/whatrifatwhat/foxhound',
      updated: 'Dec 2026',
    },
    {
      name: 'ProjectGTAC',
      language: 'Systems / PC Port',
      summary:
        'Community-driven GTA VI PC port architecture & compatibility research repository.',
      origin: 'Fork of fallingstars78/projectgtac',
      url: 'https://github.com/whatrifatwhat/ProjectGTAC',
      updated: 'Dec 2026',
    },
    {
      name: 'seal',
      language: 'Rust',
      summary:
        'Decentralized secrets management and on-chain access control tooling in Rust.',
      origin: 'Fork of on-blockchain/seal',
      url: 'https://github.com/whatrifatwhat/seal',
      updated: '2025',
    },
  ] as GitHubBuild[],

  rates: [
    {
      index: '01',
      name: 'Repost',
      price: '$20',
      unit: 'USD · PER POST',
      summary:
        'Clean amplification of your launch announcement or demo directly into my active timeline.',
      deliverables: [
        'Instant repost to 5.7K+ followers (4.5K active 24h)',
        'Pinned timing window aligned with US/Global peaks',
        'Link to live post activity',
      ],
      ctaLabel: 'Book Repost ($20)',
      ctaHref: 'https://t.me/whatrifat',
    },
    {
      index: '02',
      name: 'Quote Post',
      price: '$40',
      unit: 'USD · PER POST',
      summary:
        'Authentic commentary framing why your AI tool or launch matters to builders and creators.',
      deliverables: [
        'Custom hook written in my own voice',
        'Direct tag + clear call-to-action',
        'Optimized for bookmarks & profile clicks',
      ],
      ctaLabel: 'Book Quote ($40)',
      ctaHref: 'https://t.me/whatrifat',
    },
    {
      index: '03',
      name: 'Full Post',
      price: '$100',
      unit: 'USD · DEDICATED',
      featured: true,
      badge: 'MOST IMPACT',
      summary:
        'Standalone product spotlight with hands-on walkthrough media, demo framing, and direct CTA.',
      deliverables: [
        'Dedicated original post (copy + product demo media)',
        'Feature testing & honest builder-first angle',
        'Top-of-feed timing during peak engagement hours',
        'Full disclosure & analytics follow-up on request',
      ],
      ctaLabel: 'Book Full Post ($100)',
      ctaHref: 'https://t.me/whatrifat',
    },
    {
      index: '04',
      name: 'Custom Campaign',
      price: 'Custom',
      unit: 'MULTI-POST / LAUNCH',
      summary:
        'Multi-day launch sequence, recurring product drops, or tailored brand partnerships.',
      deliverables: [
        '2–5 coordinated posts across launch week',
        'Short-form demo clips + follow-up quote boost',
        'Direct coordination via Telegram or X DM',
      ],
      ctaLabel: 'DM for Quote',
      ctaHref: 'https://x.com/messages/compose?recipient_id=1547045133140381698',
    },
  ] as RateTier[],
};
