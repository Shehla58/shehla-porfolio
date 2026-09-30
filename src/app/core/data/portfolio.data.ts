export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'mail' | 'whatsapp';
}

export interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools';
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  technologies: string[];
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  highlights: string[];
  repoUrl?: string;
}

export const PORTFOLIO = {
  name: 'Shehla Parveen',
  heroImage: 'assets/images/hero-office.jpg',
  heroImageAlt:
    'Young woman in hijab working at a desk with laptop in a bright modern office',
  title: 'Frontend Developer',
  tagline: 'Polished, fast UIs with Angular, React & .NET',
  email: 'shehlap106@gmail.com',
  phone: '0308040438',
  whatsapp: 'https://wa.me/923080406438',
  githubProfile: 'https://github.com/Shehla58',
  location: 'Islamabad, Pakistan',
  experienceYears: 2,
  company: {
    name: 'Merik Solution',
    location: 'Islamabad, Pakistan',
    role: 'Frontend Developer',
  },
  about:
    'Frontend developer with 2+ years shipping responsive apps at Merik Solution, Islamabad—Angular, React, and .NET APIs, with a focus on clean UI and performance.',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/Shehla58',
      icon: 'github' as const,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/shehla-parveen-95863329b',
      icon: 'linkedin' as const,
    },
    {
      label: 'WhatsApp',
      href: 'https://wa.me/92308040438',
      icon: 'whatsapp' as const,
    },
    {
      label: 'Email',
      href: 'mailto:shehlap106@gmail.com',
      icon: 'mail' as const,
    },
  ] satisfies SocialLink[],
  skills: [
    { name: 'Angular', level: 90, category: 'frontend' },
    { name: 'React', level: 85, category: 'frontend' },
    { name: 'TypeScript', level: 88, category: 'frontend' },
    { name: 'Tailwind CSS', level: 92, category: 'frontend' },
    { name: 'HTML & CSS', level: 95, category: 'frontend' },
    { name: 'RxJS', level: 80, category: 'frontend' },
    { name: '.NET / C#', level: 70, category: 'backend' },
    { name: 'REST APIs', level: 82, category: 'backend' },
    { name: 'Git', level: 85, category: 'tools' },
    { name: 'Figma', level: 75, category: 'tools' },
  ] satisfies Skill[],
  experience: [
    {
      role: 'Frontend Developer',
      company: 'Merik Solution',
      location: 'Islamabad, Pakistan',
      period: '2024 — Present',
      description: [
        'Ship Angular standalone apps and reusable UI with Tailwind.',
        'Integrate REST APIs with .NET teams on full-stack features.',
        'Tune performance, accessibility, and cross-browser quality.',
      ],
      technologies: ['Angular', 'React', 'TypeScript', '.NET', 'Tailwind CSS', 'RxJS'],
    },
  ] satisfies Experience[],
  projects: [
    {
      title: 'Job Seeker Platform',
      description:
        'Angular job-seeker portal with listings, smart filters, profiles, and apply flows.',
      tags: ['Angular', 'TypeScript', 'Tailwind CSS'],
      highlights: ['Job search & filters', 'Candidate profiles', 'Responsive UI'],
    },
    {
      title: 'Jeddah Harmain Website',
      description:
        'React website for Harmain with polished pages, navigation, and mobile-first layout.',
      tags: ['React', 'JavaScript', 'Responsive'],
      highlights: ['Component-based UI', 'Content pages', 'Modern UX'],
    },
    {
      title: 'My React App',
      description: 'React demo with modern components and responsive layout.',
      tags: ['React', 'JavaScript', 'GitHub'],
      highlights: ['Component UI', 'Open source'],
      repoUrl: 'https://github.com/Shehla58/my-react-app',
    },
    {
      title: 'Enterprise Dashboard',
      description: 'Angular analytics UI with charts and role-based views.',
      tags: ['Angular', 'Standalone', 'Tailwind', 'Charts'],
      highlights: ['Lazy routes', 'Signals', 'Dark mode'],
    },
    {
      title: 'E-Commerce Storefront',
      description: 'React shop with catalog, cart, and checkout flow.',
      tags: ['React', 'TypeScript', 'REST API'],
      highlights: ['Optimistic UI', 'Mobile-first'],
    },
    {
      title: 'Admin Portal',
      description: 'Angular admin for users, forms, and audit logs.',
      tags: ['Angular', '.NET', 'Material UI'],
      highlights: ['Reactive forms', 'JWT auth'],
    },
    {
      title: 'Portfolio & Landing Pages',
      description: 'Marketing sites with motion, SEO, and sharp design.',
      tags: ['Angular', 'Tailwind', 'Animations'],
      highlights: ['shadcn-style UI', 'Lighthouse 95+'],
    },
  ] satisfies Project[],
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
};
