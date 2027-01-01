export type IconName =
  | 'code'
  | 'palette'
  | 'braces'
  | 'terminal'
  | 'coffee'
  | 'monitor'
  | 'git'
  | 'github'
  | 'layers'
  | 'shield'
  | 'sparkles'
  | 'menu'
  | 'close'
  | 'arrow'
  | 'mail'
  | 'map'
  | 'send';

export interface Skill {
  name: string;
  icon: IconName;
}

export interface Service {
  title: string;
  description: string;
  icon: IconName;
}

export interface Project {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  demoUrl?: string;
}
