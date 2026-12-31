import type { Project, Service, Skill } from '../types';

export const skills: Skill[] = [
  { name: 'HTML', icon: 'code' },
  { name: 'CSS', icon: 'palette' },
  { name: 'JavaScript', icon: 'braces' },
  { name: 'C++', icon: 'terminal' },
  { name: 'Java', icon: 'coffee' },
  { name: 'VS Code', icon: 'monitor' },
  { name: 'Git', icon: 'git' },
  { name: 'GitHub', icon: 'github' },
];

export const services: Service[] = [
  {
    title: 'Web Development',
    description: 'Build modern and responsive web applications.',
    icon: 'code',
  },
  {
    title: 'Software Engineering',
    description: 'Design and develop scalable software solutions.',
    icon: 'layers',
  },
  {
    title: 'Cybersecurity',
    description: 'Learn and apply security best practices.',
    icon: 'shield',
  },
  {
    title: 'UI/UX Design',
    description: 'Create user-friendly and beautiful interfaces.',
    icon: 'sparkles',
  },
];

export const projects: Project[] = [
  {
    title: 'Visit Ethiopia Website',
    description:
      "A tourism website designed to showcase Ethiopia's beautiful destinations, cultural heritage, historical attractions, and travel experiences. It helps visitors explore Ethiopia and discover different tourism opportunities.",
    image: '/images/visit.jpg',
    imageAlt: 'Preview of the Visit Ethiopia tourism website',
    technologies: ['HTML', 'CSS', 'Responsive Design'],
    demoUrl: 'https://visit-ethiopia-tau.vercel.app',
  },
  {
    title: 'Apple Homepage Clone',
    description:
      "A frontend recreation of Apple's official homepage, designed to practice modern web development. It features a clean layout, attractive product sections, navigation menu, and responsive design inspired by Apple's website.",
    image: '/images/apple.png',
    imageAlt: 'Preview of the Apple homepage recreation',
    technologies: ['HTML', 'CSS', 'Responsive Design'],
    demoUrl: 'https://apple-website-clone1-livid.vercel.app/',
  },
];

export const githubProfileUrl = 'https://github.com/DaniH-10';
export const linkedInProfileSearch =
  'https://www.linkedin.com/search/results/people/?keywords=Dani%20Tessema';
