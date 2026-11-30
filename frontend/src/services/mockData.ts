import { Idea, Project } from '../types/project';

export const initialProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'DevTrack Dashboard',
    description:
      'Personal project tracker to organize active, completed, and upcoming software builds along with ideas and reference docs.',
    technologies: ['React', 'TypeScript', 'Vite', 'Express'],
    githubUrl: 'https://github.com/example/devtrack',
    liveUrl: 'https://devtrack.example.com',
    documents: [
      {
        id: 'doc-1',
        name: 'Project Overview',
        url: 'https://docs.example.com/devtrack-overview',
      },
    ],
    status: 'active',
    createdAt: '2026-11-15',
  },
  {
    id: 'proj-2',
    name: 'API Rate Limiter Middleware',
    description:
      'Lightweight Express middleware implementing a sliding-window rate limiter with Redis support.',
    technologies: ['Node.js', 'TypeScript', 'Express', 'Redis'],
    githubUrl: 'https://github.com/example/rate-limiter',
    liveUrl: '',
    documents: [
      {
        id: 'doc-2',
        name: 'Architecture Notes',
        url: 'https://docs.example.com/rate-limiter-notes',
      },
    ],
    status: 'active',
    createdAt: '2026-11-20',
  },
  {
    id: 'proj-3',
    name: 'Markdown Notes CLI',
    description:
      'Command-line tool for creating, tagging, and searching local markdown notes.',
    technologies: ['Node.js', 'TypeScript', 'Commander'],
    githubUrl: 'https://github.com/example/md-notes-cli',
    liveUrl: 'https://www.npmjs.com/package/md-notes-cli',
    documents: [],
    status: 'completed',
    createdAt: '2026-09-10',
  },
  {
    id: 'proj-4',
    name: 'Portfolio v2',
    description:
      'Minimal developer portfolio site with project showcase and contact form.',
    technologies: ['React', 'CSS', 'Vite'],
    githubUrl: 'https://github.com/example/portfolio-v2',
    liveUrl: 'https://portfolio.example.com',
    documents: [
      {
        id: 'doc-3',
        name: 'Design Spec',
        url: 'https://docs.example.com/portfolio-spec',
      },
    ],
    status: 'completed',
    createdAt: '2026-08-05',
  },
  {
    id: 'proj-5',
    name: 'Habit Streak Tracker',
    description:
      'Simple daily habit tracker with weekly summaries and local storage persistence.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    githubUrl: '',
    liveUrl: '',
    documents: [
      {
        id: 'doc-4',
        name: 'Wireframe Link',
        url: 'https://docs.example.com/habit-wireframes',
      },
    ],
    status: 'upcoming',
    createdAt: '2026-11-28',
  },
];

export const initialIdeas: Idea[] = [
  {
    id: 'idea-1',
    title: 'Snippet Manager Browser Extension',
    description:
      'Save and search code snippets directly from any webpage with keyboard shortcuts.',
    tags: ['Browser Extension', 'TypeScript'],
    createdAt: '2026-11-18',
  },
  {
    id: 'idea-2',
    title: 'Local Environment Port Viewer',
    description:
      'Small desktop/web utility showing active localhost ports and running dev servers.',
    tags: ['Developer Tools', 'Node.js'],
    createdAt: '2026-11-25',
  },
];
