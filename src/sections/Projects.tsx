import { Code } from 'lucide-react';
import { projects } from '../data/portfolio';
import { ProjectCard } from '../components/ProjectCard';

export function Projects() {
  return (
    <section className="projects-section section-block" id="projects">
      <div className="section-shell">
        <div className="section-heading projects-heading">
          <p className="section-kicker">
            <Code className="icon" aria-hidden="true" focusable="false" strokeWidth={1.7} />
            Selected work
          </p>
          <h2>
            Some of my <span>Works.</span>
          </h2>
          <p>Here are two projects I have built using modern web technologies.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
