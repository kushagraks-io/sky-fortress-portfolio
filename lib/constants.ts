// ============================================================
// FORTRESS CONSTANTS — Edit this file to personalize your site
// ============================================================

export const PERSONAL = {
  name: 'Kushagra Shukla',
  title: 'Full-Stack & AI Developer',
  taglines: [
    'Building Intelligent Digital Experiences',
    'Software Engineer • AI Enthusiast',
    'Creative Technologist',
  ],
  bio: `I'm a first-year engineering student at upGrad School of Technology, passionate about building scalable software, working with AI tools, and designing things people actually enjoy using. I communicate clearly, learn fast, and show up as a student leader in my cohort.`,
  mission: 'To craft intelligent, human-centered technology that bridges the gap between complex systems and beautiful user experiences.',
  email: 'kushrshukla@gmail.com',
  phone: '',
  github: 'kushagraks-io',
  linkedin: 'https://www.linkedin.com/in/kushagrashukla10/',
  portfolio: 'https://kushagrashukla.dev', // Future-proof domain placeholder
  resume: '#contact', // Directs to contact section or can be replaced with '/resume.pdf'
  location: 'India',
  available: true,
}

export const NAV_ITEMS = [
  { id: 'hero',           label: 'Grand Citadel',       icon: '🏰' },
  { id: 'about',          label: 'Hall of Knowledge',   icon: '📚' },
  { id: 'skills',         label: 'Artisan Guild',        icon: '⚒️' },
  { id: 'experience',     label: 'Blacksmith Quarter',  icon: '🔥' },
  { id: 'projects',       label: 'Innovation Lab',      icon: '🔬' },
  { id: 'research',       label: 'Royal Observatory',   icon: '🔭' },
  { id: 'certifications', label: 'Hall of Honors',      icon: '🏆' },
  { id: 'achievements',   label: 'Victory Plaza',       icon: '⚔️' },
  { id: 'github',         label: 'Sky Beacon',          icon: '✨' },
  { id: 'contact',        label: "Messenger's Harbor",  icon: '🚢' },
]

export const SKILLS = [
  {
    category: 'Programming Languages',
    icon: '💻',
    color: '#38BDF8',
    skills: ['HTML/CSS', 'JavaScript', 'Python', 'TypeScript'],
  },
  {
    category: 'Frameworks & Libraries',
    icon: '⚛️',
    color: '#06B6D4',
    skills: ['React', 'Next.js', 'Node.js', 'Tailwind CSS'],
  },
  {
    category: 'Artificial Intelligence',
    icon: '🤖',
    color: '#10B981',
    skills: ['Prompt Engineering', 'Claude API', 'GPT API', 'LLM Workflows'],
  },
  {
    category: 'Design & Creative',
    icon: '🎨',
    color: '#F59E0B',
    skills: ['UI/UX Design', 'Canva', 'Poster Design', 'Figma Basics'],
  },
  {
    category: 'Tools & Platforms',
    icon: '🛠️',
    color: '#84CC16',
    skills: ['Git & GitHub', 'VS Code', 'Vercel', 'Netlify'],
  },
  {
    category: 'Soft Skills',
    icon: '🌟',
    color: '#FBBF24',
    skills: ['Public Speaking', 'Team Leadership', 'Communication', 'Fast Learning'],
  },
]

export const EXPERIENCE = [
  {
    title: 'Student Leader — Cohort Representative',
    company: 'upGrad School of Technology',
    period: '2025 – Present',
    description: 'Leading cohort initiatives, organizing community events, and bridging communication between students and faculty.',
    tags: ['Leadership', 'Community', 'Communication'],
    icon: '🎓',
  },
  {
    title: 'Freelance Web Developer & Designer',
    company: 'Independent',
    period: '2024 – Present',
    description: 'Building responsive websites, AI-integrated tools, and custom poster designs for clients across various domains.',
    tags: ['Web Dev', 'AI', 'Design', 'Freelance'],
    icon: '💼',
  },
  {
    title: 'Full-Stack Engineering Student',
    company: 'upGrad School of Technology',
    period: '2025 – Present',
    description: 'First-year B.Tech student with strong foundations in mathematics, logic, and modern software engineering practices.',
    tags: ['B.Tech', 'Engineering', 'Learning'],
    icon: '🏫',
  },
]

export const PROJECTS = [
  {
    title: 'AI Chat Tool',
    description: 'Interactive, context-aware chatbot platform built with Claude API to deliver precise custom prompt actions.',
    tags: ['AI', 'Claude API', 'Next.js'],
    status: 'under-construction',
    color: '#38BDF8',
    icon: '🤖',
  },
  {
    title: 'Poster Design Series',
    description: 'Curated set of branded graphics designed for upGrad SOT official student community events.',
    tags: ['Design', 'Canva', 'Marketing'],
    status: 'under-construction',
    color: '#F59E0B',
    icon: '🎨',
  },
  {
    title: 'Full-Stack Productivity App',
    description: 'Interactive productivity board supporting task creation, data visualization, and student scheduling.',
    tags: ['Full-Stack', 'Database', 'Vite'],
    status: 'under-construction',
    color: '#10B981',
    icon: '⚡',
  },
  {
    title: 'Sky Fortress Portfolio',
    description: 'This very website — a cinematic, scroll-driven 3D portfolio experience inspired by ancient sky fortresses.',
    tags: ['Next.js', 'Three.js', 'GSAP', 'R3F'],
    status: 'live',
    color: '#84CC16',
    icon: '🏰',
    link: '#hero',
  },
]

export const RESEARCH_AREAS = [
  { title: 'Large Language Models', icon: '🧠', desc: 'Exploring prompt architectures, context management, and LLM fine-tuning strategies.' },
  { title: 'Human-Centered AI', icon: '🤝', desc: 'Designing AI interfaces that feel natural, accessible, and genuinely useful.' },
  { title: 'Full-Stack Architecture', icon: '🏗️', desc: 'Studying scalable systems, microservices, and modern deployment pipelines.' },
  { title: 'Creative Technology', icon: '✨', desc: 'Merging generative AI with interactive design and immersive web experiences.' },
]

export const CERTIFICATIONS: Array<{title: string; issuer: string; date: string; icon: string; status: 'earned' | 'in-progress' | 'planned'}> = [
  {
    title: 'Next Achievement',
    issuer: 'Learning in progress...',
    date: '2026',
    icon: '📜',
    status: 'in-progress',
  },
  {
    title: 'Your Certification Here',
    issuer: 'Customize this card',
    date: '—',
    icon: '🏅',
    status: 'planned',
  },
]

export const ACHIEVEMENTS = [
  { title: 'Cohort Leader', desc: 'Selected as representative leader for the inaugural upGrad SOT engineering cohort.', icon: '👑', year: '2025' },
  { title: 'Portfolio Launch', desc: 'Launched a production-grade portfolio website at 12th pass, ahead of college curriculum.', icon: '🚀', year: '2025' },
  { title: 'Sky Fortress Build', desc: 'Engineered a cinematic 3D portfolio experience with Three.js, GSAP & React Three Fiber.', icon: '🏰', year: '2026' },
  { title: 'Freelance Milestone', desc: 'Delivered multiple client projects across web development and graphic design domains.', icon: '💎', year: '2025–26' },
]

export const AI_RESPONSES: Record<string, string> = {
  default: "Welcome to the Sky Fortress! I'm your AI guide. Ask me about Kushagra's skills, projects, experience, or how to get in touch.",
  skills: "Kushagra specializes in Full-Stack Web Development, AI integration & Prompt Engineering, and Graphic Design. His strongest areas are HTML/CSS, React, Claude/GPT API workflows, and Canva design.",
  projects: "Current projects include an AI Chat Tool (Claude API), a Poster Design Series for upGrad SOT events, and a Full-Stack Productivity App. All are in active development!",
  experience: "Kushagra is a first-year B.Tech student at upGrad School of Technology, serving as his cohort's student leader. He also freelances in web development, AI integration, and graphic design.",
  contact: "You can reach Kushagra at kushrshukla@gmail.com, or connect on LinkedIn at linkedin.com/in/kushagrashukla10/. He's open to freelance work, collaborations, and community initiatives.",
  resume: "Kushagra's resume is currently being updated and will be uploaded soon. In the meantime, feel free to reach out directly via email or connect on LinkedIn!",
  about: "Kushagra is a passionate engineering student and creative technologist from India. He combines technical skills with strong communication and leadership, and is driven by building things that work beautifully.",
}
